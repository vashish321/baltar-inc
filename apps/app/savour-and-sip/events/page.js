import Link from 'next/link';
import { EVENTS, SERVICES } from '../events';
import styles from '../site/Savour.module.css';
import Shell from '../site/Shell';

const Grid = ({ items }) => <ul className={styles.grid}>{items.map(([name, line]) => <li key={name}><h3>{name}</h3><p>{line}</p></li>)}</ul>;

export default function EventsPage() {
  return (
    <Shell>
      <header className={styles.title}>
        <h1>Event catering across the GTA.</h1>
        <p>We bring the food, the bar and the people to serve it.</p>
      </header>
      <section className={styles.wrap}><h2>What we cater.</h2><Grid items={EVENTS} /></section>
      <section className={styles.wrap}><h2>What we bring.</h2><Grid items={SERVICES} /></section>
      <section className={styles.title}><p><Link href="/savour-and-sip#plan" className={styles.solid}>Plan an event</Link></p></section>
    </Shell>
  );
}
