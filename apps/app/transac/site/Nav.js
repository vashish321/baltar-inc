'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';
import styles from './Transac.module.css';

export const LINKS = [['Shoppers', '/transac/shoppers'], ['Shops', '/transac/shops'], ['How it works', '/transac/how-it-works'], ['Security', '/transac/security'], ['Help', '/transac/help']];

export default function Nav() {
  const path = usePathname(), menu = useRef(null);
  useEffect(() => { if (menu.current) menu.current.open = false; }, [path]);
  const links = LINKS.map(([label, href]) => <Link key={href} href={href} aria-current={path === href ? 'page' : undefined}>{label}</Link>);
  return (
    <header className={styles.nav}>
      <Link href="/transac" className={styles.mark}>Transac</Link>
      <nav aria-label="Transac" className={styles.links}>{links}</nav>
      <Link href="/transac/early-access" className={styles.join}>Get early access</Link>
      <details className={styles.menu} ref={menu}>
        <summary>Menu</summary>
        <nav aria-label="Transac menu">{links}<Link href="/transac/about">About</Link></nav>
      </details>
    </header>
  );
}
