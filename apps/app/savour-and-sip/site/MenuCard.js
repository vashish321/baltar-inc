'use client';
import Link from 'next/link';
import { useState } from 'react';
import styles from './Savour.module.css';

/* Pick a menu by name and read it on the card. */
export default function MenuCard({ menus }) {
  const [at, setAt] = useState(0);
  return (
    <div className={styles.picker}>
      <div className={styles.names} role="group" aria-label="Choose a menu">
        {menus.map((m, i) => <button key={m.id} type="button" aria-pressed={i === at} onClick={() => setAt(i)}>{m.name}</button>)}
      </div>
      <div className={styles.card} aria-live="polite">
        {menus.map((m, i) => (
          <article key={m.id} data-on={i === at} inert={i !== at}>
            <h3>{m.name}</h3>
            <p>{m.line}</p>
            <ul>{m.courses.map(([course, dishes]) => <li key={course}><h4>{course}</h4>{dishes.map((d) => <span key={d}>{d}</span>)}</li>)}</ul>
            <Link href={m.href} className={styles.more}>Read the full menu</Link>
          </article>
        ))}
      </div>
    </div>
  );
}
