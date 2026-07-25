// Depth estimation via transformers.js (Depth Anything v2, runs in-browser on WASM/WebGPU).
import {
  pipeline,
  env,
  RawImage,
} from '@huggingface/transformers';

// Allow remote models from the HF Hub; cache them in-browser for repeat runs.
env.allowLocalModels = false;
env.useBrowserCache = true;

const MODEL_ID = 'onnx-community/depth-anything-v2-small';

let estimatorPromise = null;
let activeBackend = 'wasm';

/**
 * Lazily create (and cache) the depth-estimation pipeline.
 * Tries WebGPU first, falls back to WASM.
 * @param {(p:{status:string,progress:number,name?:string})=>void} onProgress
 */
export async function getDepthEstimator(onProgress = () => {}) {
  if (estimatorPromise) return estimatorPromise;

  estimatorPromise = (async () => {
    // Prefer WebGPU when available for a big speedup.
    let backend = 'wasm';
    try {
      if (
        typeof navigator !== 'undefined' &&
        navigator.gpu &&
        (await navigator.gpu.requestAdapter())
      ) {
        backend = 'webgpu';
      }
    } catch {
      backend = 'wasm';
    }
    activeBackend = backend;

    const estimator = await pipeline('depth-estimation', MODEL_ID, {
      device: backend,
      dtype: backend === 'webgpu' ? 'fp32' : 'q8',
      progress_callback: (p) => {
        if (p.status === 'progress' && typeof p.progress === 'number') {
          onProgress({
            status: 'progress',
            progress: p.progress,
            name: p.file,
          });
        } else if (p.status === 'ready') {
          onProgress({ status: 'ready' });
        }
      },
    });
    onProgress({ status: 'ready' });
    return estimator;
  })();

  return estimatorPromise;
}

export function getActiveBackend() {
  return activeBackend;
}

/**
 * Estimate depth for an image URL / blob URL.
 * Returns a canvas with the normalized depth map (grayscale) plus metadata.
 * @param {string} src
 */
export async function estimateDepth(src) {
  const estimator = await getDepthEstimator();
  const image = await RawImage.read(src);
  const { depth, predicted_depth } = await estimator(image);

  // `depth` is a RawImage (grayscale, 0-255). Render it to a canvas so we can
  // use it both as a preview and as a Three.js displacement texture.
  const canvas = depthToCanvas(depth);

  // Also expose normalized raw depth stats for fine-tuning displacement scale.
  const pd = predicted_depth.data;
  let min = Infinity;
  let max = -Infinity;
  for (let i = 0; i < pd.length; i++) {
    const v = pd[i];
    if (v < min) min = v;
    if (v > max) max = v;
  }

  return {
    canvas,
    width: depth.width,
    height: depth.height,
    range: { min, max, span: max - min || 1 },
  };
}

/** Render a grayscale RawImage to a fresh canvas. */
function depthToCanvas(img) {
  const c = document.createElement('canvas');
  c.width = img.width;
  c.height = img.height;
  const ctx = c.getContext('2d');
  const imageData = new ImageData(
    new Uint8ClampedArray(img.data),
    img.width,
    img.height
  );
  ctx.putImageData(imageData, 0, 0);
  return c;
}
