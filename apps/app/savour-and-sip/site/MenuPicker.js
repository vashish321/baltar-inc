'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import Picture from '../../components/Site/Picture';
import styles from './Savour.module.css';

/* The bar: one drink for each menu. Swipe along it, or pick a menu by name. */
export default function MenuPicker({ menus }) {
  const [at, setAt] = useState(0);
  const bar = useRef(null);

  useEffect(() => {
    const seen = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) setAt(Number(e.target.dataset.at)); });
    }, { root: bar.current, rootMargin: '0px -49% 0px -49%' });
    bar.current.querySelectorAll('[data-at]').forEach((el) => seen.observe(el));
    return () => seen.disconnect();
  }, []);

  const pick = (i) => {
    const card = bar.current.children[i];
    bar.current.scrollTo({ left: card.offsetLeft - (bar.current.clientWidth - card.clientWidth) / 2, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  };

  return (
    <section className={styles.picker} aria-labelledby="bar">
      <h2 id="bar">Pick a menu. Meet its drink.</h2>
      <div className={styles.choices} role="group" aria-label="Choose a menu">
        {menus.map((m, i) => <button key={m.id} type="button" aria-pressed={i === at} onClick={() => pick(i)}>{m.name}</button>)}
      </div>
      <ul className={styles.bar} ref={bar} tabIndex={0} aria-label="Menus and their drinks">
        {menus.map((m, i) => (
          <li key={m.id} data-at={i} data-on={i === at} style={{ '--accent': m.accent }}>
            <Picture src={`/savour-and-sip/${m.picture}`} widths={[450, 900]} width={900} height={756} sizes="(max-width: 900px) 82vw, 560px" alt={`${m.drink}, the drink for ${m.name}.`} />
            <h3>{m.drink}</h3>
            <p>{m.line}</p>
            <p className={styles.dishes}>{m.dishes.join(', ')}.</p>
            <Link href={m.href} className={styles.more}>See {m.name}</Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
