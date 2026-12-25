import { Libre_Franklin } from 'next/font/google';
import Link from 'next/link';
import own from '../../components/Own/Own.module.css';
import Nav from './Nav';
import styles from './Transac.module.css';

const display = Libre_Franklin({ variable: '--display', subsets: ['latin'] });

const FOOT = [
  ['Transac', [['Shoppers', '/transac/shoppers'], ['Shops', '/transac/shops'], ['How it works', '/transac/how-it-works']]],
  ['Support', [['Help', '/transac/help'], ['Security and privacy', '/transac/security'], ['Early access', '/transac/early-access']]],
  ['Company', [['About', '/transac/about'], ['Baltar Inc.', '/'], ['Privacy policy', '/privacy-policy'], ['Terms', '/terms-of-service']]],
];

export default function Shell({ children }) {
  return (
    <div className={`${own.page} ${display.variable} ${styles.page}`}>
      <p className={styles.notice}>Transac is in development and isn’t in shops yet. <Link href="/transac/about#progress">See where we are</Link></p>
      <Nav />
      <main>{children}</main>
      <footer className={styles.foot}>
        <div>
          {FOOT.map(([title, links]) => (
            <nav key={title} aria-label={title}>
              <h2>{title}</h2>
              {links.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
            </nav>
          ))}
        </div>
        <p>Transac is part of Baltar Inc. in Toronto. It isn’t a bank. It doesn’t hold money, lend it or process payments. Clover, Square, Lightspeed and Stripe are trademarks of their owners, who don’t endorse Transac.</p>
      </footer>
    </div>
  );
}

/* The top of every page after the first. */
export function Top({ title, children }) {
  return <section className={styles.top}><div><h1>{title}</h1><p>{children}</p></div></section>;
}

/* A heading on the left and its explanation on the right. */
export function Row({ id, title, children }) {
  return <section className={styles.row} id={id}><h2>{title}</h2><div>{children}</div></section>;
}

export function Join({ title = 'Be first to try it.', children = 'Tell us about your shop. We’ll write when there’s something to use.' }) {
  return (
    <section className={styles.joinBand}>
      <div><h2>{title}</h2><p>{children}</p></div>
      <Link href="/transac/early-access" className={styles.join}>Get early access</Link>
    </section>
  );
}

export function Questions({ items }) {
  return <div className={styles.questions}>{items.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>;
}
