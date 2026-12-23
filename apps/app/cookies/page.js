import Link from 'next/link';
import styles from '../legal.module.css';

export default function CookiesPage() {
  return (
    <main className={styles.page}>
      <h1>Cookie Policy</h1>
      <p className={styles.date}>Last updated: December 2026</p>
      <p>
        We do not use advertising or analytics cookies on www.baltar.ca, so there is no cookie banner to accept.
      </p>
      <p>
        Some interactive features, such as polls, save a setting in your browser so they keep working. You can clear
        it at any time in your browser settings.
      </p>
      <p>
        If we add analytics or advertising tools later, we will update this page first and ask for your consent where
        the law requires it. See also our <Link href="/privacy-policy">privacy policy</Link>.
      </p>
    </main>
  );
}
