'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { createGlass } from './glass';
import styles from './Savour.module.css';

export default function MenuPicker({ menus }) {
  const [at, setAt] = useState(0);
  const canvas = useRef(null), play = useRef(null), root = useRef(null);
  const menu = menus[at];

  useEffect(() => {
    const glass = createGlass(canvas.current);
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frame = 0, last = 0;
    const loop = (now) => {
      const moving = glass.advance(Math.min((now - (last || now)) / 1000, 0.04));
      last = now; glass.draw();
      frame = moving ? requestAnimationFrame(loop) : 0;
    };
    const start = () => { if (!frame) { last = 0; frame = requestAnimationFrame(loop); } };
    play.current = (name) => { if (calm) { glass.set(name); glass.draw(); } else { glass.pour(name); start(); } };
    if (calm) { glass.set(menus[0].glass); glass.draw(); } else start();
    const size = new ResizeObserver(() => { glass.resize(); glass.draw(); });
    size.observe(canvas.current);
    return () => { cancelAnimationFrame(frame); size.disconnect(); };
  }, [menus]);

  const pick = (i) => {
    setAt(i);
    play.current?.(menus[i].glass);
    const page = root.current.closest('[data-savour]');
    page.style.setProperty('--accent', menus[i].accent);
    page.style.setProperty('--tint', menus[i].tint);
  };

  return (
    <div className={styles.picker} ref={root}>
      <div className={styles.choices} role="group" aria-label="Choose a menu">
        {menus.map((m, i) => <button key={m.id} type="button" aria-pressed={i === at} onClick={() => pick(i)}>{m.name}</button>)}
      </div>
      <canvas ref={canvas} className={styles.glass} role="img" aria-label={`A glass of ${menu.drink.toLowerCase()}`} />
      <div className={styles.chosen} aria-live="polite">
        <p className={styles.pouring}>Pouring: {menu.drink}</p>
        <p className={styles.line}>{menu.line}</p>
        <ul>{menu.dishes.map((d) => <li key={d}>{d}</li>)}</ul>
        <Link href={menu.href} className={styles.more}>See the {menu.name} menu</Link>
      </div>
    </div>
  );
}
