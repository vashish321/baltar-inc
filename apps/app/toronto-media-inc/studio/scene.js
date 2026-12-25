import * as THREE from 'three';
import { FullScreenQuad } from 'three/examples/jsm/postprocessing/Pass.js';

/*
 * A small still-life renderer. While something moves it draws one plain frame.
 * Once the scene is still, it averages many frames, each lit from a slightly
 * different place, which gives soft shadows without a heavy engine. That work
 * happens out of sight and the result fades in, so the shadows never flicker.
 */
const SETTLED_FRAMES = 72;
const FADE = 420; // milliseconds from the plain frame to the soft one
const PAUSE = 140; // how long the scene and the page must be still first

function seeded(seed) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

export function woodTexture(base, dark, seed = 7) {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 1024;
  const g = c.getContext('2d');
  const r = seeded(seed);
  g.fillStyle = base;
  g.fillRect(0, 0, 512, 1024);
  for (let i = 0; i < 210; i++) {
    const x = r() * 512;
    const bend = (r() - 0.5) * 34;
    g.strokeStyle = dark;
    g.globalAlpha = 0.03 + r() * 0.13;
    g.lineWidth = 0.5 + r() * 2.6;
    g.beginPath();
    g.moveTo(x, -10);
    g.bezierCurveTo(x + bend, 340, x - bend, 680, x + bend * 0.4, 1034);
    g.stroke();
  }
  g.globalAlpha = 1;
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 8;
  return t;
}

export function createStudio(canvas, { wall = '#d9d2c8', floor = '#cfc6ba', fov = 28, maxRatio = 2, onSettled } = {}) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.localClippingEnabled = true;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(wall);
  const camera = new THREE.PerspectiveCamera(fov, 1, 0.1, 60);

  // The backdrop is one curved sheet, like a photographer's paper roll.
  const curve = new THREE.Shape();
  curve.moveTo(9, 0);
  curve.lineTo(-1.2, 0);
  curve.quadraticCurveTo(-2.2, 0, -2.2, 1);
  curve.lineTo(-2.2, 9);
  const pts = curve.getPoints(40);
  const verts = [];
  const index = [];
  pts.forEach((p) => verts.push(-16, p.y, p.x, 16, p.y, p.x));
  for (let i = 0; i < pts.length - 1; i++) {
    const a = i * 2;
    index.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
  }
  const sheet = new THREE.BufferGeometry();
  sheet.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
  sheet.setIndex(index);
  sheet.computeVertexNormals();
  const sheetMat = new THREE.MeshStandardMaterial({ color: floor, roughness: 0.95, side: THREE.DoubleSide });
  const backdrop = new THREE.Mesh(sheet, sheetMat);
  backdrop.receiveShadow = true;
  scene.add(backdrop);

  const makeLight = (color, intensity) => {
    const l = new THREE.DirectionalLight(color, intensity);
    l.castShadow = true;
    l.shadow.mapSize.set(2048, 2048);
    l.shadow.camera.left = -3.2;
    l.shadow.camera.right = 3.2;
    l.shadow.camera.top = 3.4;
    l.shadow.camera.bottom = -2.2;
    l.shadow.camera.near = 0.5;
    l.shadow.camera.far = 22;
    l.shadow.bias = -0.0004;
    l.shadow.normalBias = 0.012;
    l.target.position.set(0, 0.7, 0);
    scene.add(l, l.target);
    return l;
  };
  const key = makeLight('#fff1dd', 2.5);
  const dome = makeLight('#fff7ec', 1.35);
  scene.add(new THREE.HemisphereLight('#ffffff', '#b9a993', 0.55));

  const frame = new THREE.WebGLRenderTarget(2, 2, { type: THREE.HalfFloatType, samples: 4 });
  const held = new THREE.WebGLRenderTarget(2, 2, { type: THREE.HalfFloatType, samples: 4 }); // the plain frame on show
  const sum = new THREE.WebGLRenderTarget(2, 2, { type: THREE.FloatType, depthBuffer: false });
  renderer.getContext().getExtension('EXT_float_blend');

  const add = new FullScreenQuad(
    new THREE.ShaderMaterial({
      uniforms: { t: { value: frame.texture } },
      vertexShader: 'varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }',
      fragmentShader: 'uniform sampler2D t; varying vec2 v; void main(){ gl_FragColor=vec4(texture2D(t,v).rgb,1.); }',
      blending: THREE.CustomBlending,
      blendSrc: THREE.OneFactor,
      blendDst: THREE.OneFactor,
      depthTest: false,
      depthWrite: false,
    })
  );
  const show = new FullScreenQuad(
    new THREE.ShaderMaterial({
      uniforms: { t: { value: sum.texture }, plain: { value: held.texture }, k: { value: 0 } },
      vertexShader: 'varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }',
      fragmentShader: `uniform sampler2D t, plain; uniform float k; varying vec2 v;
        vec3 film(vec3 x){ return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.); }
        void main(){
          vec4 s=texture2D(t,v);
          vec3 c=film(mix(texture2D(plain,v).rgb,s.rgb/max(s.a,1.),k)*.86);
          c=mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c));
          float d=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453);
          gl_FragColor=vec4(c+(d-.5)/255.,1.);
        }`,
      depthTest: false,
      depthWrite: false,
    })
  );

  let n = 0; // frames averaged so far
  let moved = true; // the plain frame is out of date
  let since = performance.now(); // when the scene or the page last moved
  let waiting = true; // the first frame is the slow one, so it waits for the page to stop
  let fade = 0;
  let raf = 0;
  let live = true;
  let rand = seeded(11);

  function placeLights(i) {
    key.shadow.radius = dome.shadow.radius = i < 0 ? 7 : 1;
    if (i < 0) {
      key.position.set(-3.4, 5.2, 4.2);
      dome.position.set(1.5, 7, 3);
      return;
    }
    key.position.set(-3.4 + (rand() - 0.5) * 2.4, 5.2 + (rand() - 0.5) * 1.6, 4.2 + (rand() - 0.5) * 2.4);
    const a = rand() * Math.PI * 2;
    const y = 0.15 + rand() * 0.85;
    const rad = Math.sqrt(1 - y * y);
    dome.position.set(Math.cos(a) * rad * 8, y * 8, Math.abs(Math.sin(a)) * rad * 8);
  }

  const queue = () => { if (!raf && live) raf = requestAnimationFrame(step); };

  function present(k) {
    show.material.uniforms.k.value = k;
    renderer.setRenderTarget(null);
    show.render(renderer);
  }

  function step(now) {
    raf = 0;
    if (!live) return;
    if (waiting && now - since < PAUSE) { queue(); return; }
    waiting = false;
    if (moved) {
      moved = false;
      n = 0;
      fade = 0;
      since = now;
      rand = seeded(11);
      placeLights(-1);
      camera.clearViewOffset();
      renderer.setRenderTarget(held);
      renderer.render(scene, camera);
      present(0);
      queue();
      return;
    }
    if (n < SETTLED_FRAMES) {
      queue();
      if (now - since < PAUSE) return;
      placeLights(n);
      const { width, height } = frame;
      camera.setViewOffset(width, height, rand() - 0.5, rand() - 0.5, width, height);
      renderer.setRenderTarget(frame);
      renderer.render(scene, camera);
      renderer.setRenderTarget(sum);
      if (n === 0) {
        renderer.setClearColor(0x000000, 0);
        renderer.clear();
      }
      renderer.autoClear = false;
      add.render(renderer);
      renderer.autoClear = true;
      n += 1;
      return;
    }
    fade = fade || now;
    const t = Math.min(1, (now - fade) / FADE);
    present(t * t * (3 - 2 * t));
    if (t < 1) queue();
    else onSettled?.();
  }

  // Leave the page all the time it needs while it scrolls.
  const onScroll = () => { since = performance.now(); };
  window.addEventListener('scroll', onScroll, { passive: true });

  return {
    THREE,
    scene,
    camera,
    sheetMat,
    /** Call after any change. Shows one plain frame, then the soft picture once things are still. */
    invalidate() {
      moved = true;
      queue();
    },
    resize(w, h) {
      const ratio = Math.min(window.devicePixelRatio || 1, maxRatio);
      renderer.setPixelRatio(ratio);
      renderer.setSize(w, h, false);
      held.setSize(Math.round(w * ratio), Math.round(h * ratio));
      frame.setSize(Math.round(w * ratio), Math.round(h * ratio));
      sum.setSize(Math.round(w * ratio), Math.round(h * ratio));
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    },
    pause() {
      live = false;
      cancelAnimationFrame(raf);
      raf = 0;
    },
    resume() {
      if (live) return;
      live = true;
      if (moved || n < SETTLED_FRAMES || show.material.uniforms.k.value < 1) queue();
    },
    /** Someone is using it: don't wait for the page to stop scrolling. */
    hurry() { waiting = false; },
    settled: () => show.material.uniforms.k.value === 1,
    dispose() {
      this.pause();
      window.removeEventListener('scroll', onScroll);
      held.dispose();
      frame.dispose();
      sum.dispose();
      renderer.dispose();
    },
  };
}
