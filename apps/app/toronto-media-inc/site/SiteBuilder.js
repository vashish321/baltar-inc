'use client';
import { useEffect, useRef, useState } from 'react';
import Art from './Art';
import styles from './SiteBuilder.module.css';

const KINDS = [
  { id: 'bakery', label: 'Bakery', name: 'Early Loaf', line: 'Bread worth getting up for.', go: 'Order for Saturday', nav: ['Bread', 'Cakes', 'Visit'], bg: '#ffd9d2', ink: '#5b1531', pop: '#c5304d' },
  { id: 'dentist', label: 'Dentist', name: 'Bloor Smiles', line: 'A dentist you won’t dread.', go: 'Book a visit', nav: ['Care', 'Team', 'Fees'], bg: '#cdeee8', ink: '#0b4742', pop: '#0f7a70' },
  { id: 'builder', label: 'Builder', name: 'Northline Homes', line: 'Additions that look original.', go: 'Get a quote', nav: ['Projects', 'Process', 'Areas'], bg: '#214a3b', ink: '#f2fbf6', pop: '#e8663d' },
  { id: 'shop', label: 'Shop', name: 'Kiln & Field', line: 'Made by hand, for every day.', go: 'Shop the glazes', nav: ['Shop', 'Classes', 'Visit'], bg: '#ddd6ff', ink: '#2c1d73', pop: '#5a3fd0' },
  { id: 'tours', label: 'Tours', name: 'Harbour Loop', line: 'See Toronto from the water.', go: 'Pick a sailing', nav: ['Sailings', 'Groups', 'Dock'], bg: '#b9e1fb', ink: '#0a3157', pop: '#0b63a8' },
];

function Mock({ kind, name, sketch }) {
  return (
    <div className={`${styles.mock} ${sketch ? styles.sketch : ''}`} style={sketch ? undefined : { '--bg': kind.bg, '--fg': kind.ink, '--pop': kind.pop }}>
      <div className={styles.bar}><b><span>{name}</span></b>{kind.nav.map((n) => <i key={n}><span>{n}</span></i>)}</div>
      <div className={styles.copy}><strong><span>{kind.line}</span></strong><em><span>{kind.go}</span></em></div>
      <Art kind={kind.id} />
    </div>
  );
}

const Screen = ({ className, ...rest }) => (
  <div className={`${styles.screen} ${className}`}><Mock {...rest} /><Mock {...rest} sketch /><s /></div>
);

/* Visitors name a business and drag its website from sketch to finished. */
export default function SiteBuilder() {
  const [at, setAt] = useState(0);
  const [typed, setTyped] = useState('');
  const [built, setBuilt] = useState(50);
  const frame = useRef(0);
  const kind = KINDS[at];
  const name = typed.trim() || kind.name;

  const draw = () => {
    cancelAnimationFrame(frame.current);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setBuilt(100); return; }
    setBuilt(0);
    const t0 = performance.now();
    const tick = (now) => {
      const t = Math.min(1, Math.max(0, (now - t0 - 500) / 1700));
      setBuilt(100 * (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2));
      if (t < 1) frame.current = requestAnimationFrame(tick);
    };
    frame.current = requestAnimationFrame(tick);
  };
  useEffect(() => { draw(); return () => cancelAnimationFrame(frame.current); }, []);

  return (
    <div className={styles.builder}>
      <div className={styles.ask}>
        <label>Your business name
          <input type="text" value={typed} maxLength={24} placeholder={kind.name} autoComplete="off" onChange={(e) => setTyped(e.target.value)} />
        </label>
        <div role="group" aria-label="Kind of business" className={styles.kinds}>
          {KINDS.map((k, i) => <button key={k.id} type="button" aria-pressed={i === at} onClick={() => { setAt(i); draw(); }}>{k.label}</button>)}
        </div>
      </div>
      <div className={styles.screens} style={{ '--built': `${built}%` }} role="img" aria-label={`A sample ${kind.label.toLowerCase()} website for ${name}, on a computer and a phone`}>
        <Screen className={styles.wide} kind={kind} name={name} />
        <Screen className={styles.tall} kind={kind} name={name} />
      </div>
      <label className={styles.drag}><span>Sketch</span>
        <input type="range" min="0" max="100" step="any" value={built} aria-label="From sketch to finished" aria-valuetext={`${Math.round(built)}% finished`} onChange={(e) => { cancelAnimationFrame(frame.current); setBuilt(Number(e.target.value)); }} />
        <span>Finished</span>
      </label>
    </div>
  );
}
