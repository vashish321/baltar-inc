'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import styles from './Studio.module.css';

const LINKS = [
  ['Work', '/toronto-media-inc/past-work'],
  ['Services', '/toronto-media-inc/services'],
  ['AI ready', '/toronto-media-inc/ai-ready'],
  ['Partners', '/toronto-media-inc/partners'],
  ['Blog', '/toronto-media-inc/blog'],
];

export default function StudioNav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 24);
    fn();
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);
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
    <header className={`${styles.nav} ${scrolled || open ? styles.navSolid : ''}`}>
      <Link href="/toronto-media-inc" className={styles.brand}>Toronto Media</Link>
      <nav className={`${styles.links} ${open ? styles.linksOpen : ''}`} id="studio-links" aria-label="Toronto Media">
        {LINKS.map(([label, href]) => <Link key={href} href={href} onClick={() => setOpen(false)}>{label}</Link>)}
        <Link href="/" className={styles.parent}>Baltar Inc.</Link>
      </nav>
      <Link href="/contact-us" className={styles.navCta}>Start a project</Link>
      <button type="button" className={styles.menu} aria-expanded={open} aria-controls="studio-links" onClick={() => setOpen((o) => !o)}>
        {open ? 'Close' : 'Menu'}
      </button>
    </header>
  );
}
