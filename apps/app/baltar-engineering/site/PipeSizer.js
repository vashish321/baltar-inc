'use client';
import { useEffect, useRef, useState } from 'react';
import { createPipe, solve } from './pipe';
import styles from './PipeSizer.module.css';

const SIZES = [100, 150, 200, 300];

const verdict = (v, loss) => {
  if (loss >= 40) return ['Not enough', 'Friction uses up all the pressure before the water reaches the far end. It needs a bigger pipe.'];
  if (v < 0.5) return ['Slow', 'Sediment can settle, and the water sits longer in the pipe. A smaller pipe may do the job for less.'];
  if (v <= 2) return ['Comfortable', 'It keeps moving without wasting much pressure.'];
  return ['Fast', 'Friction uses up pressure quickly, and sudden stops hit harder. Try a bigger pipe.'];
};

/* One kilometre of water main. The tubes show how much pressure is left along the way. */
export default function PipeSizer() {
  const [size, setSize] = useState(150);
  const [flow, setFlow] = useState(20);
  const [playing, setPlaying] = useState(true);
  const canvas = useRef(null), pipe = useRef(null);
  const { speed, loss } = solve(size, flow);
  const [word, why] = verdict(speed, loss);

  useEffect(() => {
    const p = createPipe(canvas.current);
    pipe.current = p;
    const ro = new ResizeObserver(() => { p.resize(); p.draw(); });
    ro.observe(canvas.current);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setPlaying(false);
    return () => ro.disconnect();
  }, []);

  useEffect(() => { pipe.current.set(size, flow, !playing); pipe.current.draw(); }, [size, flow, playing]);

  useEffect(() => {
    if (!playing) return undefined;
    let frame = 0, last = 0;
    const loop = (now) => {
      pipe.current.advance(Math.min((now - (last || now)) / 1000, 0.04)); last = now;
      pipe.current.draw(); frame = requestAnimationFrame(loop);
    };
    const seen = new IntersectionObserver(([e]) => { cancelAnimationFrame(frame); last = 0; if (e.isIntersecting) frame = requestAnimationFrame(loop); });
    seen.observe(canvas.current);
    return () => { cancelAnimationFrame(frame); seen.disconnect(); };
  }, [playing]);

  return (
    <div className={styles.sizer}>
      <canvas ref={canvas} className={styles.canvas} role="img" aria-label={`A cut-away water main, ${size} millimetres wide and one kilometre long. Water levels in tubes along it drop by ${loss.toFixed(1)} metres.`} />
      <div className={styles.panel}>
        <div className={styles.controls}>
          <div role="group" aria-label="Pipe size" className={styles.sizes}>
            <span>Pipe size</span>
            <div>{SIZES.map((d) => <button key={d} type="button" aria-pressed={d === size} onClick={() => setSize(d)}>{d} mm</button>)}</div>
          </div>
          <label><span>Water needed <output>{flow} litres a second</output></span>
            <input type="range" min="2" max="60" value={flow} onChange={(e) => setFlow(Number(e.target.value))} />
          </label>
          <button type="button" className={styles.pause} onClick={() => setPlaying((p) => !p)}>{playing ? 'Pause' : 'Play'}</button>
        </div>
        <dl className={styles.numbers}>
          <div><dt>Speed</dt><dd>{speed.toFixed(2)} <small>m/s</small></dd></div>
          <div><dt>Pressure lost per km</dt><dd>{loss < 10 ? loss.toFixed(1) : Math.round(loss)} <small>m</small></dd></div>
        </dl>
        <p className={styles.verdict} aria-live="polite"><strong>{word}.</strong> {why}</p>
      </div>
    </div>
  );
}
