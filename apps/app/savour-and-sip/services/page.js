import Link from 'next/link';
import { SERVICES } from '../events';
import styles from '../site/Savour.module.css';
import Shell from '../site/Shell';

export default function ServicesPage() {
  return (
    <Shell>
      <header className={styles.title}>
        <h1>Catering, bar and kitchen services.</h1>
        <p>For one evening, one season or all year, in Toronto and the GTA.</p>
      </header>
      <section className={styles.wrap}>
        <h2>What we do.</h2>
        <ul className={styles.grid}>
          {SERVICES.map(([name, line, points]) => <li key={name}><h3>{name}</h3><p>{line}</p><ul>{points.map((p) => <li key={p}>{p}</li>)}</ul></li>)}
        </ul>
      </section>
      <section className={styles.title}>
        <p>Not sure which one fits? Tell us what you are planning.</p>
        <p><Link href="/savour-and-sip#plan" className={styles.solid}>Plan an event</Link></p>
      </section>
    </Shell>
  );
}
