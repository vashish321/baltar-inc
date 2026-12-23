import Link from 'next/link';
import { notFound } from 'next/navigation';
import SiteNav from '../../../components/Site/SiteNav';
import { SITE_URL, pageMeta } from '../../../../lib/seo';
import { INSIGHTS, INSIGHTS_PATH, formatDate, getInsight } from '../posts';
import ArticleBody from '../ArticleBody';
import styles from '../insights.module.css';

export const dynamicParams = false;

export function generateStaticParams() {
  return INSIGHTS.filter((post) => !post.ownPage).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const post = getInsight((await params).slug);
  if (!post) return {};
  return pageMeta({
    title: post.metaTitle,
    absolute: true,
    description: post.description,
    path: `${INSIGHTS_PATH}/${post.slug}`,
  });
}

export default async function InsightPage({ params }) {
  const post = getInsight((await params).slug);
  if (!post) notFound();

  const publisher = { '@type': 'Organization', name: 'Baltar Inc', url: SITE_URL };
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.updated ?? post.date,
    author: post.author ? { '@type': 'Person', name: post.author } : publisher,
    publisher,
    mainEntityOfPage: `${SITE_URL}${INSIGHTS_PATH}/${post.slug}`,
  };

  return (
    <div className={styles.page}>
      <SiteNav />
      <article className={styles.column}>
        <Link href={INSIGHTS_PATH} className={styles.back}>All insights</Link>
        <h1 className={styles.title}>{post.title}</h1>
        <p className={styles.meta}>
          {post.author ? `${post.author}, ` : ''}
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          {post.updated ? <> (updated <time dateTime={post.updated}>{formatDate(post.updated)}</time>)</> : null}
        </p>
        <p className={styles.intro}>{post.intro}</p>
        <ArticleBody blocks={post.body} />
        <h2 className={styles.h2}>Sources</h2>
        <ul className={styles.ul}>
          {post.sources.map((source) => (
            <li key={source.url}><a href={source.url}>{source.label}</a></li>
          ))}
        </ul>
        <aside className={styles.cta}>
          <p>Planning a water or wastewater project? Tell us the current and planned capacity, and we can help you work out what it needs.</p>
          <Link href="/contact-us" className={styles.button}>Contact us</Link>
        </aside>
      </article>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
    </div>
  );
}
