// Glue: UI events, file handling, depth estimation, scene updates.
import { DepthScene } from './scene.js';
import {
  getDepthEstimator,
  estimateDepth,
  getActiveBackend,
} from './depth.js';

const $ = (id) => document.getElementById(id);

const scene = new DepthScene($('three-canvas'));

// Cached sources so we can rebuild the mesh when segment/smoothness change.
let currentImage = null;
let currentDepth = null;

const SAMPLES = {
  portrait: 'https://picsum.photos/seed/img2three-portrait/640/800',
  landscape: 'https://picsum.photos/seed/img2three-land/900/600',
  street: 'https://picsum.photos/seed/img2three-street/900/600',
};

/* ----------------------------- UI helpers ----------------------------- */
function setStatus(text) {
  $('status').textContent = text;
}
function setOverlay(show, text = 'Loading…') {
  const el = $('overlay');
  $('overlayText').textContent = text;
  el.classList.toggle('hide', !show);
}
function setProgress(pct) {
  const wrap = $('progressWrap');
  if (pct == null) {
    wrap.classList.add('hidden');
    return;
  }
  wrap.classList.remove('hidden');
  $('progressBar').style.width = `${Math.round(pct * 100)}%`;
}
function setBackendBadge(text) {
  $('backendBadge').textContent = text;
}

/* ----------------------------- Image loading ----------------------------- */
function loadImage(src, crossOrigin) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    if (crossOrigin) img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Failed to load image'));
    img.src = src;
  });
}

function showOriginalPreview(img) {
  const frame = $('origFrame');
  frame.innerHTML = '';
  const el = document.createElement('img');
  el.src = img.src;
  frame.appendChild(el);
}

function showDepthPreview(canvas) {
  const frame = $('depthFrame');
  frame.innerHTML = '';
  const clone = document.createElement('canvas');
  clone.width = canvas.width;
  clone.height = canvas.height;
  clone.getContext('2d').drawImage(canvas, 0, 0);
  clone.style.width = '100%';
  clone.style.height = '100%';
  clone.style.objectFit = 'cover';
  frame.appendChild(clone);
}

/* ----------------------------- Core pipeline ----------------------------- */
async function processImage(src, { crossOrigin = false } = {}) {
  setOverlay(true, 'Loading image…');
  setStatus('Loading image…');
  setProgress(null);

  let img;
  try {
    img = await loadImage(src, crossOrigin);
  } catch (e) {
    setStatus('✗ Could not load image: ' + e.message);
    setOverlay(false);
    return;
  }

  showOriginalPreview(img);
  setOverlay(true, 'Loading depth model (first run downloads ~100 MB)…');
  setStatus('Preparing depth model…');

  try {
    // First call downloads + caches the model; progress streams to the bar.
    await getDepthEstimator((p) => {
      if (p.status === 'progress') {
        setOverlay(true, 'Downloading depth model…');
        setStatus(`Downloading model… ${Math.round(p.progress * 100)}%`);
        setProgress(p.progress);
      } else if (p.status === 'ready') {
        setBackendBadge(getActiveBackend());
      }
    });
    setBackendBadge(getActiveBackend());

    setOverlay(true, 'Estimating depth…');
    setStatus('Running depth estimation…');
    setProgress(null);

    const depth = await estimateDepth(img.src);
    showDepthPreview(depth.canvas);

    setOverlay(true, 'Building 3D mesh…');
    setStatus('Building 3D mesh…');

    currentImage = img;
    currentDepth = depth.canvas;
    scene.setSource(img, depth.canvas);

    setOverlay(false);
    setStatus(
      `✓ 3D scene ready · ${img.naturalWidth}×${img.naturalHeight}px · ` +
        `depth range ${depth.range.min.toFixed(2)}–${depth.range.max.toFixed(2)}`
    );
  } catch (e) {
    console.error(e);
    setStatus('✗ Depth estimation failed: ' + e.message);
    setOverlay(false);
  }
}

/* ----------------------------- File input ----------------------------- */
function handleFile(file) {
  if (!file || !file.type.startsWith('image/')) {
    setStatus('✗ Please choose an image file.');
    return;
  }
  const url = URL.createObjectURL(file);
  processImage(url);
}

const dropzone = $('dropzone');
const fileInput = $('fileInput');

dropzone.addEventListener('click', () => fileInput.click());
fileInput.addEventListener('change', (e) => handleFile(e.target.files[0]));

['dragenter', 'dragover'].forEach((ev) =>
  dropzone.addEventListener(ev, (e) => {
    e.preventDefault();
    dropzone.classList.add('drag');
  })
);
['dragleave', 'drop'].forEach((ev) =>
  dropzone.addEventListener(ev, (e) => {
    e.preventDefault();
    dropzone.classList.remove('drag');
  })
);
dropzone.addEventListener('drop', (e) => {
  const file = e.dataTransfer.files[0];
  if (file) handleFile(file);
});

// Paste from clipboard.
window.addEventListener('paste', (e) => {
  const item = [...(e.clipboardData?.items || [])].find((i) =>
    i.type.startsWith('image/')
  );
  if (item) handleFile(item.getAsFile());
});

// Sample chips.
document.querySelectorAll('.chip[data-sample]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const url = SAMPLES[btn.dataset.sample];
    processImage(url, { crossOrigin: true });
  });
});

/* ----------------------------- 3D controls ----------------------------- */
function bindRange(id, valId, fn) {
  const el = $(id);
  const out = $(valId);
  const apply = () => {
    out.textContent = parseFloat(el.value).toFixed(
      el.step.includes('.') ? 2 : 0
    );
    fn(parseFloat(el.value));
  };
  el.addEventListener('input', apply);
  apply();
}

bindRange('depthScale', 'depthScaleVal', (v) => scene.setDepthScale(v));
bindRange('segments', 'segmentsVal', (v) => {
  scene.setSegments(v);
  if (currentImage && currentDepth) scene.rebuild(currentImage, currentDepth);
});
bindRange('smooth', 'smoothVal', (v) => {
  scene.setSmooth(v);
  if (currentImage && currentDepth) scene.rebuild(currentImage, currentDepth);
});

$('wireframe').addEventListener('change', (e) =>
  scene.setWireframe(e.target.checked)
);
$('autorotate').addEventListener('change', (e) =>
  scene.setAutorotate(e.target.checked)
);
$('invert').addEventListener('change', (e) => scene.setInvert(e.target.checked));
$('bgDark').addEventListener('change', (e) => scene.setBgDark(e.target.checked));
$('resetView').addEventListener('click', () => scene.resetView());

// Initial state.
setBackendBadge('idle');
setOverlay(false);
setStatus('Idle. Upload an image to begin.');
