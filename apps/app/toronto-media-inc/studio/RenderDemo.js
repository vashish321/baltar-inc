'use client';
import { useEffect, useRef, useState } from 'react';
import styles from './Studio.module.css';

const FINISH_OPTIONS = [
  ['oak', 'Oak'],
  ['walnut', 'Walnut'],
  ['white', 'White'],
];
const SLIDERS = [
  ['w', 'Width', 60, 240],
  ['h', 'Height', 60, 200],
  ['d', 'Depth', 25, 60],
];

// Setting up 3D takes long enough to be felt mid-scroll, so it waits until the
// page is still, or until someone touches the demo.
function untilStill(box) {
  return new Promise((resolve) => {
    let timer = setTimeout(done, 200);
    const again = () => { clearTimeout(timer); timer = setTimeout(done, 200); };
    function done() {
      clearTimeout(timer);
      window.removeEventListener('scroll', again);
      box.removeEventListener('pointerdown', done);
      box.removeEventListener('keydown', done);
      resolve();
    }
    window.addEventListener('scroll', again, { passive: true });
    box.addEventListener('pointerdown', done);
    box.addEventListener('keydown', done);
  });
}

export default function RenderDemo() {
  const stage = useRef(null);
  const canvas = useRef(null);
  const api = useRef(null);
  const [ready, setReady] = useState(false);
  const [dims, setDims] = useState({ w: 180, h: 150, d: 38 });
  const [finish, setFinish] = useState('oak');
  const [finished, setFinished] = useState(true);
  const latest = useRef(null);
  latest.current = { dims, finish, finished };
  const touched = useRef(false);

  useEffect(() => {
    const el = stage.current;
    let gone = false;
    let started = false;
    let cleanup = () => {};

    async function start() {
      const [{ createStudio }, { createCabinet }] = await Promise.all([import('./scene'), import('./cabinet')]);
      if (!touched.current) await untilStill(el.parentElement);
      if (gone) return;
      let studio;
      try {
        studio = createStudio(canvas.current, { wall: '#e4e3df', floor: '#dbdad5', onSettled: () => setReady(true) });
      } catch {
        return; // No WebGL: the still picture stays in place.
      }
      const cabinet = createCabinet(studio.scene);
      let angle = 0.42;
      let reveal = latest.current.finished ? 1 : 0; // starts finished, like the still picture it takes over from
      let raf = 0;

      const aim = () => {
        const s = cabinet.size();
        const narrow = studio.camera.aspect < 1;
        const tan = Math.tan((studio.camera.fov * Math.PI) / 360);
        const spanH = s.h * (narrow ? 1.75 : 1.42);
        const spanW = (s.w + s.d) * (narrow ? 1.15 : 1.45);
        const dist = Math.max(spanH / 2 / tan, spanW / 2 / (tan * studio.camera.aspect), 2.6);
        studio.camera.position.set(Math.sin(angle) * dist, s.h * 0.62 + dist * 0.13, Math.cos(angle) * dist);
        studio.camera.lookAt(0, s.h * (narrow ? 0.36 : 0.4), 0);
      };
      const redraw = () => {
        aim();
        cabinet.setReveal(reveal);
        studio.invalidate();
      };
      const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const sweep = (to) => {
        cancelAnimationFrame(raf);
        if (still) {
          reveal = to;
          redraw();
          return;
        }
        const from = reveal;
        const t0 = performance.now();
        const tick = (now) => {
          const t = Math.min(1, (now - t0) / 1500);
          reveal = from + (to - from) * (1 - Math.pow(1 - t, 3));
          if (t === 1) reveal = to;
          redraw();
          if (t < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      };

      const size = () => {
        studio.resize(el.clientWidth, el.clientHeight);
        redraw();
      };
      const ro = new ResizeObserver(size);
      const build = () => {
        cabinet.build({ ...latest.current.dims, finish: latest.current.finish });
        redraw();
      };
      build();
      ro.observe(el);

      const use = () => { studio.hurry(); setReady(true); };
      let grab = null;
      const c = canvas.current;
      const down = (e) => {
        use();
        grab = { x: e.clientX, angle };
        c.setPointerCapture(e.pointerId);
      };
      const move = (e) => {
        if (!grab) return;
        angle = Math.max(-0.95, Math.min(0.95, grab.angle - (e.clientX - grab.x) * 0.005));
        redraw();
      };
      const up = () => { grab = null; };
      c.addEventListener('pointerdown', down);
      c.addEventListener('pointermove', move);
      c.addEventListener('pointerup', up);
      c.addEventListener('pointercancel', up);

      const seen = new IntersectionObserver(([e]) => (e.isIntersecting ? studio.resume() : studio.pause()), { rootMargin: '100% 0px' });
      seen.observe(el);

      api.current = { build, sweep, use };
      if (touched.current) use();

      cleanup = () => {
        cancelAnimationFrame(raf);
        ro.disconnect();
        seen.disconnect();
        c.removeEventListener('pointerdown', down);
        c.removeEventListener('pointermove', move);
        c.removeEventListener('pointerup', up);
        c.removeEventListener('pointercancel', up);
        cabinet.dispose();
        studio.dispose();
        api.current = null;
      };
    }

    const near = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !started) {
          started = true;
          near.disconnect();
          start();
        }
      },
      { rootMargin: '100% 0px' } // get ready a screen early, behind the still picture
    );
    near.observe(el);
    return () => {
      gone = true;
      near.disconnect();
      cleanup();
    };
  }, []);

  useEffect(() => {
    if (dims.w !== 180 || dims.h !== 150 || dims.d !== 38 || finish !== 'oak') touched.current = true;
    if (!api.current) return;
    api.current.build();
    api.current.use();
  }, [dims, finish]);

  const toggle = (next) => {
    touched.current = true;
    setFinished(next);
    api.current?.use();
    api.current?.sweep(next ? 1 : 0);
  };

  return (
    <div className={styles.demo}>
      <div className={styles.stage} ref={stage}>
        <picture>
          <source media="(max-width: 600px)" srcSet="/toronto-media/cabinet-phone.webp" />
          <img src="/toronto-media/cabinet.webp" alt="A made-to-measure oak wall unit, drawn in 3D from its width, height and depth" loading="lazy" className={styles.poster} />
        </picture>
        <canvas ref={canvas} className={`${styles.canvas} ${ready ? styles.canvasOn : ''}`} aria-hidden="true" />
        <div className={styles.view} role="group" aria-label="View">
          <button type="button" aria-pressed={!finished} onClick={() => toggle(false)}>Drawing</button>
          <button type="button" aria-pressed={finished} onClick={() => toggle(true)}>Finished</button>
        </div>
      </div>
      <div className={styles.controls}>
        {SLIDERS.map(([k, label, min, max]) => (
          <label key={k} className={styles.slider}>
            <span>{label}</span>
            <output>{dims[k]} cm</output>
            <input type="range" min={min} max={max} value={dims[k]} onChange={(e) => setDims((s) => ({ ...s, [k]: Number(e.target.value) }))} />
          </label>
        ))}
        <div className={styles.finishes} role="group" aria-label="Finish">
          {FINISH_OPTIONS.map(([k, label]) => (
            <button key={k} type="button" aria-pressed={finish === k} data-finish={k} onClick={() => setFinish(k)}>
              <i aria-hidden="true" />{label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
