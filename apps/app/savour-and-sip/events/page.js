import Link from 'next/link';
import Picture from '../../components/Site/Picture';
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
      <Picture src="/savour-and-sip/food" widths={[1200, 2400]} width={2400} height={729} priority className={styles.strip} />
      <section className={styles.wrap}><h2>What we cater.</h2><Grid items={EVENTS} /></section>
      <Picture src="/savour-and-sip/bar" widths={[1200, 2400]} width={2400} height={733} className={styles.strip} />
      <section className={styles.wrap}><h2>What we bring.</h2><Grid items={SERVICES} /></section>
      <p className={styles.end}><Link href="/savour-and-sip#plan" className={styles.solid}>Plan an event</Link></p>
    </Shell>
  );
}
