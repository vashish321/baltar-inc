import Link from 'next/link';
import styles from './Own.module.css';

/* Header and footer of a business's own website. */
export default function OwnShell({ name, home, links, cta, about, className, colours, children }) {
  return (
    <div className={`${styles.page} ${className}`} style={colours}>
      <header className={styles.nav}>
        <Link href={home} className={styles.mark}>{name}</Link>
        <nav aria-label={name}>{links.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}</nav>
        <Link href={cta[1]} className={styles.book}>{cta[0]}</Link>
      </header>
      <main>{children}</main>
      <footer className={styles.foot}>
        <p className={styles.mark}>{name}</p>
        <nav aria-label="Footer">
          {links.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
          <Link href="/privacy-policy">Privacy</Link><Link href="/terms-of-service">Terms</Link>
        </nav>
        <p>{about} Part of <Link href="/">Baltar Inc.</Link></p>
      </footer>
    </div>
  );
}
