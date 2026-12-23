import { EVENTS } from '../events';
import { MENUS } from '../menus';
import Planner from '../site/Planner';
import styles from '../site/Savour.module.css';
import Shell from '../site/Shell';

export default function EventsPage() {
  return (
    <Shell>
      <header className={styles.title}>
        <h1>Event catering across the GTA.</h1>
        <p>We bring the food, the bar and the people to serve it.</p>
      </header>
      <section className={styles.wrap}>
        <h2>What we cater.</h2>
        <ul className={styles.grid}>{EVENTS.map(([name, line]) => <li key={name}><h3>{name}</h3><p>{line}</p></li>)}</ul>
      </section>
      <section className={styles.wrap}>
        <h2>Tell us about yours.</h2>
        <Planner events={EVENTS.map(([n]) => n)} menus={MENUS.map((m) => m.name)} />
      </section>
    </Shell>
  );
}
