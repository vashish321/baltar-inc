import Link from 'next/link';
import own from '../../../components/Own/Own.module.css';
import Shell from '../../site/Shell';
import { POSTS } from '../posts';

const day = (date) => new Date(`${date} UTC`).toISOString().slice(0, 10);

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const post = POSTS.find((p) => p.slug === slug); // layout.js answers 404 for anything else
  const url = `https://www.baltar.ca/toronto-media-inc/blog/${slug}`;
  const org = { '@type': 'Organization', name: 'Toronto Media Inc.', url: 'https://www.baltar.ca/toronto-media-inc' };
  const jsonLd = {
    '@context': 'https://schema.org', '@type': 'BlogPosting', headline: post.title, description: post.excerpt, keywords: post.tags.join(', '),
    author: org, publisher: org, datePublished: day(post.date), dateModified: day(post.updated ?? post.date), mainEntityOfPage: url,
  };
  return (
    <Shell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <article className={own.article}>
        <h1>{post.title}</h1>
        <p className={own.lead}>{post.excerpt}</p>
        <p>{post.updated ? `Updated ${post.updated}` : post.date}</p>
        {post.body.map((b, i) => (b.type === 'h2' ? <h2 key={i}>{b.text}</h2> : <p key={i}>{b.text}{b.source ? <> Source: <a href={b.source[1]}>{b.source[0]}</a>.</> : null}</p>))}
        <h2>Want help with this?</h2>
        <p>Tell us about your business and we’ll suggest where to start.</p>
        <p><Link href="/toronto-media-inc#start" className={own.solid}>Start a project</Link></p>
      </article>
      <section className={own.wrap}>
        <h2>Read next.</h2>
        <ul className={own.rows}>{POSTS.filter((p) => p.slug !== slug).slice(0, 3).map((p) => <li key={p.slug}><h3><Link href={`/toronto-media-inc/blog/${p.slug}`}>{p.title}</Link></h3><p>{p.excerpt}</p></li>)}</ul>
      </section>
    </Shell>
  );
}
