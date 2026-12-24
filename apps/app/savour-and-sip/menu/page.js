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
      {MENUS.map((m) => (
        <article key={m.id} id={m.id} className={`${styles.card} ${styles.full}`}>
          <h2>{m.name}</h2>
          <p>{m.line} Goes with a {m.drink.toLowerCase()}.</p>
          <ul>
            {m.courses.map(([course, dishes]) => (
              <li key={course}><h3>{course}</h3>{dishes.map(([dish, about]) => <p key={dish}><b>{dish}</b>{about}</p>)}</li>
            ))}
          </ul>
        </article>
      ))}
      <p className={styles.end}><Link href="/savour-and-sip#plan" className={styles.solid}>Plan an event</Link></p>
    </Shell>
  );
}
