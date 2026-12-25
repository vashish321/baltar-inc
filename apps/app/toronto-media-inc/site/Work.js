import Link from 'next/link';
import Picture from '../../components/Site/Picture';
import styles from './Media.module.css';

/* Websites we built for our own group, shown on the devices people use. */
export default function Work() {
  return (
    <>
      <section className={styles.case}>
        <div>
          <h2>A phone screen is the first impression.</h2>
          <p>Transac and Savour & Sip share nothing but the care that went into them. Each was designed for a phone first, with its own type, colour and pictures.</p>
          <p className={styles.links}><Link href="/transac" target="_blank">Visit Transac</Link><Link href="/savour-and-sip" target="_blank">Visit Savour & Sip</Link></p>
        </div>
        <Picture src="/toronto-media/phones" widths={[900, 1800]} width={1800} height={1294} sizes="(max-width: 900px) 100vw, 60vw" alt="Two phones side by side, one showing the Transac website and one showing Savour & Sip." />
      </section>
      <section className={`${styles.case} ${styles.flip}`}>
        <Picture src="/toronto-media/consulting" widths={[900, 1800]} width={1800} height={1180} sizes="(max-width: 900px) 100vw, 60vw" alt="A laptop showing the Baltar Consulting website, with water moving through a pipe." />
        <div>
          <h2>Show it working.</h2>
          <p>Baltar Consulting sizes water pipes. So its homepage has a real one: visitors pick a pipe, turn up the flow and watch the pressure drop.</p>
          <p className={styles.links}><Link href="/baltar-engineering" target="_blank">Visit Baltar Consulting</Link></p>
        </div>
      </section>
    </>
  );
}
