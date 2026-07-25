// Three.js scene: renders the image as a displaced 3D mesh using the depth map.
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

export class DepthScene {
  constructor(canvas) {
    this.canvas = canvas;
    this.mesh = null;
    this.colorTexture = null;
    this.dispTexture = null;
    this.imageAspect = 1;
    this.params = {
      depthScale: 0.6,
      segments: 320,
      smooth: 1.0,
      wireframe: false,
      autorotate: true,
      invert: false,
      bgDark: true,
    };

    this._init();
    this._animate();
  }

  _init() {
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x08090d);

    const w = this.canvas.clientWidth || 800;
    const h = this.canvas.clientHeight || 600;

    this.camera = new THREE.PerspectiveCamera(45, w / h, 0.1, 1000);
    this.camera.position.set(0, 0, 5.5);

    try {
      this.renderer = new THREE.WebGLRenderer({
        canvas: this.canvas,
        antialias: true,
      });
    } catch (e) {
      this.webglFailed = true;
      this._showFatal(
        'WebGL is unavailable in this environment. Open the page in a ' +
          'GPU-enabled browser (Chrome/Edge/Firefox) to view the 3D scene.'
      );
      return;
    }
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.setSize(w, h, false);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;

    // Lighting — a key directional light plus soft fill.
    const key = new THREE.DirectionalLight(0xffffff, 2.2);
    key.position.set(2, 3, 4);
    this.scene.add(key);
    const fill = new THREE.DirectionalLight(0x88aaff, 0.6);
    fill.position.set(-3, -1, 2);
    this.scene.add(fill);
    this.scene.add(new THREE.AmbientLight(0xffffff, 0.35));

    this.controls = new OrbitControls(this.camera, this.canvas);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.08;
    this.controls.autoRotate = true;
    this.controls.autoRotateSpeed = 0.8;
    this.controls.minDistance = 1.5;
    this.controls.maxDistance = 20;

    window.addEventListener('resize', () => this._resize());
  }

  _resize() {
    if (this.webglFailed) return;
    const w = this.canvas.clientWidth;
    const h = this.canvas.clientHeight;
    if (!w || !h) return;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h, false);
  }

  _animate() {
    if (this.webglFailed) return;
    this._raf = requestAnimationFrame(() => this._animate());
    this.controls.update();
    this.renderer.render(this.scene, this.camera);
  }

  _showFatal(message) {
    const el = document.getElementById('overlay');
    if (!el) return;
    el.classList.remove('hide');
    const card = el.querySelector('.overlay-card');
    if (card) {
      card.innerHTML = `<div style="font-size:28px">⚠️</div><p style="max-width:320px">${message}</p>`;
    }
  }

  /**
   * Build / rebuild the displaced mesh from an image and a depth canvas.
   * @param {HTMLImageElement|HTMLCanvasElement} imageSource
   * @param {HTMLCanvasElement} depthCanvas
   */
  setSource(imageSource, depthCanvas) {
    if (this.webglFailed) return;
    // Dispose previous mesh + textures.
    if (this.mesh) {
      this.scene.remove(this.mesh);
      this.mesh.geometry.dispose();
      this.mesh.material.dispose();
    }
    if (this.colorTexture) this.colorTexture.dispose();
    if (this.dispTexture) this.dispTexture.dispose();

    // Color texture from the original image.
    this.colorTexture = new THREE.Texture(imageSource);
    this.colorTexture.colorSpace = THREE.SRGBColorSpace;
    this.colorTexture.needsUpdate = true;
    this.colorTexture.anisotropy = 4;

    // Displacement texture: optionally blur the depth canvas for smoother relief.
    const dispSource = this._smoothCanvas(depthCanvas);
    this.dispTexture = new THREE.CanvasTexture(dispSource);
    this.dispTexture.needsUpdate = true;

    // Determine image aspect ratio. For <img>, use naturalWidth/Height.
    const iw =
      imageSource.naturalWidth || imageSource.width || depthCanvas.width;
    const ih =
      imageSource.naturalHeight || imageSource.height || depthCanvas.height;
    this.imageAspect = iw / ih || 1;

    // Normalize plane size so the longest side ≈ 4 units, centered.
    const MAX = 4;
    let planeW, planeH;
    if (this.imageAspect >= 1) {
      planeW = MAX;
      planeH = MAX / this.imageAspect;
    } else {
      planeH = MAX;
      planeW = MAX * this.imageAspect;
    }

    const seg = Math.max(8, Math.floor(this.params.segments));
    // Match segment density to aspect ratio so displacement detail is even.
    const segX = Math.floor(seg * Math.max(this.imageAspect, 1));
    const segY = Math.floor(seg * Math.max(1 / this.imageAspect, 1));

    const geometry = new THREE.PlaneGeometry(planeW, planeH, segX, segY);

    const sign = this.params.invert ? -1 : 1;
    const material = new THREE.MeshStandardMaterial({
      map: this.colorTexture,
      displacementMap: this.dispTexture,
      displacementScale: this.params.depthScale * sign,
      displacementBias: -0.0,
      roughness: 0.85,
      metalness: 0.05,
      wireframe: this.params.wireframe,
      side: THREE.DoubleSide,
    });

    this.mesh = new THREE.Mesh(geometry, material);
    this.scene.add(this.mesh);

    // Frame the camera based on plane size.
    this._frameCamera(planeW, planeH);
    this._resize();
  }

  _smoothCanvas(src) {
    const s = this.params.smooth;
    if (!s) return src;
    const out = document.createElement('canvas');
    out.width = src.width;
    out.height = src.height;
    const ctx = out.getContext('2d');
    ctx.filter = `blur(${s}px)`;
    ctx.drawImage(src, 0, 0);
    return out;
  }

  _frameCamera(planeW, planeH) {
    const maxDim = Math.max(planeW, planeH);
    const dist = (maxDim / 2) / Math.tan((this.camera.fov * Math.PI) / 360) + 1.4;
    this.camera.position.set(0, 0, dist);
    this.controls.target.set(0, 0, 0);
    this.controls.update();
  }

  resetView() {
    if (!this.mesh) return;
    this.mesh.geometry.computeBoundingBox();
    const bb = this.mesh.geometry.boundingBox;
    const size = new THREE.Vector3();
    bb.getSize(size);
    this._frameCamera(size.x, size.y);
  }

  // --- live param updates (no recompute of geometry unless needed) ---
  setDepthScale(v) {
    this.params.depthScale = v;
    if (this.mesh) {
      const sign = this.params.invert ? -1 : 1;
      this.mesh.material.displacementScale = v * sign;
    }
  }
  setInvert(v) {
    this.params.invert = v;
    this.setDepthScale(this.params.depthScale);
  }
  setWireframe(v) {
    this.params.wireframe = v;
    if (this.mesh) this.mesh.material.wireframe = v;
  }
  setAutorotate(v) {
    this.params.autorotate = v;
    this.controls.autoRotate = v;
  }
  setBgDark(v) {
    this.params.bgDark = v;
    this.scene.background = new THREE.Color(v ? 0x08090d : 0x9aa3b2);
  }
  /** Rebuild geometry with a new segment count (requires setSource). */
  setSegments(v) {
    this.params.segments = v;
  }
  setSmooth(v) {
    this.params.smooth = v;
  }

  /** Re-apply smoothness + segments — call after changing those, then rebuild. */
  rebuild(imageSource, depthCanvas) {
    this.setSource(imageSource, depthCanvas);
  }

  dispose() {
    cancelAnimationFrame(this._raf);
    this.renderer.dispose();
  }
}
