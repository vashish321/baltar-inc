import { MENUS } from '../menus';
import styles from '../site/Savour.module.css';
import Shell, { Courses } from '../site/Shell';

export default function MenuPage() {
  return (
    <Shell>
      <header className={styles.title}>
        <h1>Six catering menus.</h1>
        <p>Start with one and change what you like. Most can be made vegan, halal or gluten-free.</p>
        <nav className={styles.jump} aria-label="Menus">{MENUS.map((m) => <a key={m.id} href={`#${m.id}`}>{m.name}</a>)}</nav>
      </header>
      {MENUS.map((m, i) => (
        <article key={m.id} id={m.id} className={styles.menu} style={{ '--accent': m.accent, '--tint': m.tint, '--next': (MENUS[i + 1] || MENUS[0]).tint }}>
          <header><h2>{m.name}</h2><p>{m.line}</p></header>
          <Courses courses={m.courses} />
        </article>
      ))}
    </Shell>
  );
}
