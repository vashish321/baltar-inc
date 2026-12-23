import Link from 'next/link';
import styles from './Site.module.css';

/* Each business has its own website, so links to one open in a new tab. */
export default function BusinessLink({ children, ...props }) {
  return (
    <Link {...props} target="_blank" rel="noopener">
      {children}<span className={styles.hidden}> (opens in a new tab)</span>
    </Link>
  );
}
