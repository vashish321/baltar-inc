import Link from 'next/link';
import own from '../../components/Own/Own.module.css';
import Shell from '../site/Shell';
import { POSTS } from './posts';

export default function BlogPage() {
  return (
    <Shell>
      <header className={own.title}><h1>Web design and SEO, explained.</h1><p>Project stories and guides for businesses in Toronto and the GTA.</p></header>
      <section className={own.wrap}>
        <ul className={own.rows}>
          {POSTS.map((p) => <li key={p.slug}><h2><Link href={`/toronto-media-inc/blog/${p.slug}`}>{p.title}</Link></h2><div><p>{p.excerpt}</p><p>{p.date}</p></div></li>)}
        </ul>
      </section>
    </Shell>
  );
}
