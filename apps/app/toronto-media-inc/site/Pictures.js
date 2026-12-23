import SeenOnce from '../studio/SeenOnce';
import styles from './Pictures.module.css';

const TOPICS = ['Services', 'Contracts', 'Emergencies', 'Education'];
const spread = (i, n) => { const v = Math.sin((i + 1) * n) * 43758.5453; return v - Math.floor(v); };
const SHEETS = Array.from({ length: 48 }, (_, i) => ({
  '--x': `${Math.round((spread(i, 12.9) - 0.5) * 520)}%`, '--y': `${Math.round((spread(i, 78.2) - 0.5) * 460)}%`,
  '--a': `${Math.round((spread(i, 39.4) - 0.5) * 150)}deg`, '--d': `${Math.round(spread(i, 5.7) * 500)}ms`,
}));

/* Loose pages fly into four labelled piles. */
export function Sorter() {
  return (
    <SeenOnce className={styles.sorter} aria-hidden="true">
      {TOPICS.map((t, c) => <div key={t}><div className={styles.sheets}>{SHEETS.slice(c * 12, c * 12 + 12).map((s, i) => <i key={i} style={s} />)}</div><b>{t}</b></div>)}
    </SeenOnce>
  );
}

/* Someone lost, the route they took, and the page that fixes it. */
export function Storyboard() {
  const p = { pathLength: 1 };
  return (
    <SeenOnce className={styles.board} aria-hidden="true">
      <svg viewBox="0 0 360 250"><path {...p} d="M70 215c0-46 18-66 48-66s48 20 48 66" /><circle {...p} cx="118" cy="112" r="27" /><path {...p} d="M190 60h130v94H190zM190 80h130M206 100h60M206 116h84M206 132h40" /><path {...p} d="M108 62c-8-20 24-24 20-6-2 10-11 9-11 20M117 84v1" /></svg>
      <svg viewBox="0 0 360 250"><path {...p} d="M40 200c40 0 34-60 74-60s26 60 66 60 32-104 72-104h36" /><path {...p} d="M276 82l18 14-18 14" /><circle {...p} cx="40" cy="200" r="8" /><path {...p} d="M102 104l24 24M126 104l-24 24" /><path {...p} d="M170 160l24 24M194 160l-24 24" /><path {...p} d="M304 60v70" /></svg>
      <svg viewBox="0 0 360 250"><path {...p} d="M60 46h240v158H60zM60 72h240" /><path {...p} d="M84 98h90M84 118h70" /><path {...p} d="M84 146h84v34H84z" /><circle {...p} cx="236" cy="136" r="34" /><path {...p} d="M220 136l12 12 22-25" /></svg>
    </SeenOnce>
  );
}
