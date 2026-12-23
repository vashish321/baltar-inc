'use client';
import { useEffect, useRef, useState } from 'react';
import { CYCLE } from '../../baltar-engineering/insights/sbr-detailed-design/project';
import { createTank } from './tankScene';
import styles from './Tank.module.css';

export default function TankViewer({ explain = false }) {
  const canvas = useRef(null), tank = useRef(null), bars = useRef(null), run = useRef(true);
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    const t = createTank(canvas.current);
    tank.current = t;
    let frame = 0, last = 0, visible = false, shown = -1;
    const paint = () => {
      t.draw();
      if (t.step !== shown) { shown = t.step; setStep(shown); }
      bars.current?.style.setProperty('--p', t.progress.toFixed(3));
    };
    const loop = (now) => {
      frame = 0;
      if (!visible) return;
      if (run.current) { t.advance((now - (last || now)) / 1000); paint(); }
      last = now;
      frame = requestAnimationFrame(loop);
    };
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { run.current = false; setPlaying(false); t.go(2); t.skip(5.5); }
    else t.skip(1.5);
    paint();
    t.paint = paint;
    const seen = new IntersectionObserver(([e]) => { visible = e.isIntersecting; last = 0; if (visible && !frame) frame = requestAnimationFrame(loop); }, { rootMargin: '80px' });
    const size = new ResizeObserver(() => { t.resize(); paint(); });
    seen.observe(canvas.current); size.observe(canvas.current);
    return () => { cancelAnimationFrame(frame); visible = false; seen.disconnect(); size.disconnect(); };
  }, []);

  const pick = (i) => {
    const t = tank.current;
    t.go(i);
    if (!run.current) t.skip(i === 4 ? 2 : 4);
    t.paint();
  };
  const toggle = () => { run.current = !run.current; setPlaying(run.current); };

  return (
    <>
      <canvas ref={canvas} className={styles.tank} role="img" aria-label="Cross-section of a treatment tank running through its five steps: fill, react, settle, decant and idle." />
      <div className={styles.cycle}>
        <div className={styles.steps} role="group" aria-label="Steps in the cycle" ref={bars}>
          {CYCLE.map(([name], i) => <button key={name} type="button" aria-pressed={i === step} onClick={() => pick(i)}>{name}</button>)}
        </div>
        <button type="button" className={styles.pause} onClick={toggle}>{playing ? 'Pause' : 'Play'}</button>
      </div>
      {explain ? (
        <div className={styles.explain}>
          {CYCLE.map(([name, line], i) => <p key={name} data-on={i === step} aria-hidden={i !== step}>{line}</p>)}
        </div>
      ) : null}
    </>
  );
}
