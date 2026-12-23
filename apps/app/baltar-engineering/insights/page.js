import Link from 'next/link';
import own from '../../components/Own/Own.module.css';
import Shell from '../site/Shell';
import { pageMeta } from '../../../lib/seo';
import { INSIGHTS, INSIGHTS_PATH, formatDate } from './posts';

export const metadata = pageMeta({
  title: 'Water Engineering Insights | Baltar Consulting',
  absolute: true,
  description:
    'Plain-language articles on water and wastewater engineering in Ontario: rule changes, design questions and what they mean for a project.',
  path: INSIGHTS_PATH,
});

export default function InsightsPage() {
  return (
    <Shell>
      <header className={own.title}><h1>Water engineering updates.</h1><p>Projects, rule changes and design questions, explained with sources.</p></header>
      <section className={own.wrap}>
        <ul className={own.rows}>
          {INSIGHTS.map((p) => <li key={p.slug}><h2><Link href={`${INSIGHTS_PATH}/${p.slug}`}>{p.title}</Link></h2><div><p>{p.description}</p><p><time dateTime={p.date}>{formatDate(p.date)}</time></p></div></li>)}
        </ul>
      </section>
    </Shell>
  );
}
