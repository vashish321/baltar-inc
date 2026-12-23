import Link from 'next/link';
import SiteNav from '../../components/Site/SiteNav';
import { pageMeta } from '../../../lib/seo';
import { INSIGHTS, INSIGHTS_PATH, formatDate } from './posts';
import styles from './insights.module.css';

export const metadata = pageMeta({
  title: 'Water Engineering Insights | Baltar Consulting',
  absolute: true,
  description:
    'Plain-language articles on water and wastewater engineering in Ontario: rule changes, design questions and what they mean for a project.',
  path: INSIGHTS_PATH,
});

export default function InsightsPage() {
  return (
    <div className={styles.page}>
      <SiteNav />
      <div className={styles.column}>
        <h1 className={styles.title}>Insights</h1>
        <p className={styles.intro}>
          Project updates, rule changes and design questions in water and wastewater engineering, explained with sources.
        </p>
        <ul className={styles.list}>
          {INSIGHTS.map((post) => (
            <li key={post.slug} className={styles.listItem}>
              <time dateTime={post.date} className={styles.meta}>{formatDate(post.date)}</time>
              <h2 className={styles.listTitle}>
                <Link href={`${INSIGHTS_PATH}/${post.slug}`}>{post.title}</Link>
              </h2>
              <p className={styles.listText}>{post.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
