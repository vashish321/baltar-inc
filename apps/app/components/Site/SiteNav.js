'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import styles from './Site.module.css';

const LINKS = [
  ['Web design', '/toronto-media-inc'],
  ['Engineering', '/baltar-engineering'],
  ['Catering', '/savour-and-sip'],
  ['AI automation', 'https://www.workloop.ca'],
  ['Payments', '/transac'],
  ['Eyewear', '/vr'],
  ['Contact', '/contact-us'],
];

export default function SiteNav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return undefined;
    const esc = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', esc);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', esc);
    };
  }, [open]);

  return (
    <header className={`${styles.nav} ${open ? styles.navOpen : ''}`}>
      <div className={styles.navRow}>
        <Link href="/" className={styles.brand} onClick={() => setOpen(false)}>Baltar</Link>
        <nav id="site-links" className={styles.links} aria-label="Main">
          {LINKS.map(([label, href]) => (
            <Link key={href} href={href} onClick={() => setOpen(false)}>{label}</Link>
          ))}
        </nav>
        <button type="button" className={styles.menu} aria-expanded={open} aria-controls="site-links" onClick={() => setOpen((o) => !o)}>
          {open ? 'Close' : 'Menu'}
        </button>
      </div>
    </header>
  );
}
