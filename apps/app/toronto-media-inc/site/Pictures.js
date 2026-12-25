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
