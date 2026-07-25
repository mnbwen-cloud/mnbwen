import { defineConfig } from 'vite';

export default defineConfig({
  // NOTE: COEP/COOP headers are intentionally omitted so cross-origin sample
  // images (e.g. picsum) can load without tainting the WebGL canvas.
  // transformers.js still runs on WebGPU or single-threaded WASM without them.
  optimizeDeps: {
    exclude: ['@huggingface/transformers'],
  },
  build: {
    target: 'esnext',
    chunkSizeWarningLimit: 4000,
  },
});
