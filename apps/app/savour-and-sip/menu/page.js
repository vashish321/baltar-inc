import Link from 'next/link';
import { MENUS } from '../menus';
import styles from '../site/Savour.module.css';
import Shell from '../site/Shell';

export default function MenuPage() {
  return (
    <Shell>
      <header className={styles.title}>
        <h1>Five catering menus.</h1>
        <p>Start with one and change what you like. Ask us about vegan, halal and gluten-free dishes.</p>
        <nav className={styles.jump} aria-label="Menus">{MENUS.map((m) => <a key={m.id} href={`#${m.id}`}>{m.name}</a>)}</nav>
      </header>
      {MENUS.map((m, i) => (
        <article key={m.id} id={m.id} className={styles.menu} style={{ '--accent': m.accent, '--tint': m.tint, '--next': (MENUS[i + 1] || MENUS[0]).tint }}>
          <header><h2>{m.name}</h2><p>{m.line}</p></header>
          <ul className={styles.courses}>
            {m.courses.map(([course, dishes]) => <li key={course}><h3>{course}</h3><ul>{dishes.map(([dish]) => <li key={dish}>{dish}</li>)}</ul></li>)}
          </ul>
        </article>
      ))}
      <section className={styles.title}><p><Link href="/savour-and-sip#plan" className={styles.solid}>Plan an event</Link></p></section>
    </Shell>
  );
}
