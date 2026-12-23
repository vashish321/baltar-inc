import Link from 'next/link';
import { SITE_URL, pageMeta } from '../../../../lib/seo';
import MetaFooter from '../../../components/MetaStyleComponents/MetaFooter';
import Picture from '../../../components/Site/Picture';
import SiteNav from '../../../components/Site/SiteNav';
import site from '../../../components/Site/Site.module.css';
import story from '../../../components/Site/Story.module.css';
import RenderDemo from '../../studio/RenderDemo';
import { POSTS } from '../posts';
import styles from './Project.module.css';

const PATH = '/toronto-media-inc/blog/measurements-to-3d-model';
const post = POSTS.find((p) => p.slug === 'measurements-to-3d-model');

export const metadata = pageMeta({
  title: 'From Measurements to a 3D Model on Your Website | Toronto Media',
  absolute: true,
  description: post.excerpt,
  path: PATH,
});

const PARTS = [
  ['The website', 'We redeveloped the Pionare Enterprises site, so there was a proper home for everything else.'],
  ['The augmented reality app', 'It shows people what their own home would look like with the products they chose.'],
  ['The rendering software', 'It takes a set of dimensions and produces a full 3D model of the finished design.'],
];

const FITS = [
  ['You sell made-to-measure', 'Kitchens, closets, windows, blinds, fences, decks and signs all start with a few numbers.'],
  ['Customers ask for a drawing first', 'If someone on your team draws every option by hand, a tool like this can produce the first version.'],
  ['The product is hard to picture', 'A size on a page means little to most people. Seeing it in a room answers the question.'],
];

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  headline: post.title,
  description: post.excerpt,
  datePublished: new Date(`${post.date} UTC`).toISOString().slice(0, 10),
  image: `${SITE_URL}/home/cabinet-2200.webp`,
  author: { '@type': 'Organization', name: 'Toronto Media Inc.', url: `${SITE_URL}/toronto-media-inc` },
  mainEntityOfPage: `${SITE_URL}${PATH}`,
};

export default function ProjectPage() {
  return (
    <div className={site.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <SiteNav />
      <main>
        <div className={styles.top}>
          <header className={story.head}>
            <p className={story.kicker}><Link href="/toronto-media-inc">Toronto Media</Link></p>
            <h1>Type the size. See the piece.</h1>
            <p className={story.lead}>For Pionare Enterprises, we built software that turns measurements into a 3D model. Here is what it does, and where the same idea could help you.</p>
          </header>
          <div className={story.wide}>
            <Picture src="/home/cabinet" widths={[1100, 2200]} tall={[600, 1000]} width={2200} height={1050} priority alt="A wall unit that is a blue line drawing on the left and finished oak on the right." />
          </div>
        </div>

        <section className={story.section}>
          <h2>Three pieces of work for one client.</h2>
          <ul className={story.rows}>
            {PARTS.map(([name, line]) => <li key={name}><h3>{name}</h3><p>{line}</p></li>)}
          </ul>
        </section>

        <section className={story.section}>
          <h2>Try the idea.</h2>
          <p>Change a measurement and the piece rebuilds itself. We made this demonstration for this page. It is not Pionare’s own software.</p>
        </section>
        <div className={styles.demo}><RenderDemo /></div>

        <section className={story.section}>
          <h2>Would it work for your business?</h2>
          <p>It tends to suit companies like these.</p>
          <ul className={story.rows}>
            {FITS.map(([name, line]) => <li key={name}><h3>{name}</h3><p>{line}</p></li>)}
          </ul>
        </section>

        <section className={story.close}>
          <h2>Tell us what your customers struggle to picture.</h2>
          <p>We’ll tell you whether a 3D tool is worth building, or whether a better web page would do.</p>
          <div className={site.buttons}>
            <Link href="/contact-us" className={site.solid}>Start a project</Link>
            <Link href="/toronto-media-inc" className={site.outline}>Web design services</Link>
          </div>
        </section>
      </main>
      <MetaFooter />
    </div>
  );
}
