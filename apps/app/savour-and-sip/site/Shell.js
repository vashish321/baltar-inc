import { Gilda_Display } from 'next/font/google';
import Image from 'next/image';
import Link from 'next/link';
import logo from './logo.webp';
import styles from './Savour.module.css';

const display = Gilda_Display({ variable: '--display', weight: '400', subsets: ['latin'] });
const LINKS = [['Menus', '/savour-and-sip/menu'], ['Events', '/savour-and-sip/events']];
const Links = () => LINKS.map(([label, href]) => <Link key={href} href={href}>{label}</Link>);

export default function Shell({ children }) {
  return (
    <div className={`${styles.page} ${display.variable}`}>
      <header className={styles.nav}>
        <nav aria-label="Savour & Sip"><Links /></nav>
        <Link href="/savour-and-sip" className={styles.mark}><Image src={logo} alt="Savour & Sip" priority sizes="170px" /></Link>
        <Link href="/savour-and-sip#plan" className={styles.book}>Plan an event</Link>
      </header>
      <main>{children}</main>
      <footer className={styles.foot}>
        <Image src={logo} alt="Savour & Sip" sizes="300px" />
        <p>Catering and bar service in Toronto and the GTA.</p>
        <nav aria-label="Footer"><Links /><Link href="/privacy-policy">Privacy</Link><Link href="/terms-of-service">Terms</Link><Link href="/">Baltar Inc.</Link></nav>
      </footer>
    </div>
  );
}
