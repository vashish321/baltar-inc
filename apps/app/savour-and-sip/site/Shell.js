import { Bricolage_Grotesque } from 'next/font/google';
import Link from 'next/link';
import styles from './Savour.module.css';

const display = Bricolage_Grotesque({ variable: '--font-savour', subsets: ['latin'] });
const LINKS = [['Menus', '/savour-and-sip/menu'], ['Events', '/savour-and-sip/events'], ['Services', '/savour-and-sip/services']];

export default function Shell({ children, accent, tint }) {
  return (
    <div className={`${styles.page} ${display.variable}`} data-savour="" style={accent ? { '--accent': accent, '--tint': tint } : undefined}>
      <header className={styles.nav}>
        <Link href="/savour-and-sip" className={styles.mark}>Savour <i>&amp;</i> Sip</Link>
        <nav aria-label="Savour & Sip">{LINKS.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}</nav>
        <Link href="/savour-and-sip#plan" className={styles.book}>Plan an event</Link>
      </header>
      <main>{children}</main>
      <footer className={styles.foot}>
        <p className={styles.mark}>Savour <i>&amp;</i> Sip</p>
        <nav aria-label="Footer">{LINKS.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}<Link href="/privacy-policy">Privacy</Link><Link href="/terms-of-service">Terms</Link></nav>
        <p>Catering and bar service in Toronto and the GTA. Part of <Link href="/">Baltar Inc.</Link></p>
      </footer>
    </div>
  );
}

export function Courses({ courses }) {
  return courses.map(([course, dishes]) => (
    <section key={course} className={styles.course}>
      <h3>{course}</h3>
      <ul>{dishes.map(([name, line]) => <li key={name}><h4>{name}</h4><p>{line}</p></li>)}</ul>
    </section>
  ));
}
