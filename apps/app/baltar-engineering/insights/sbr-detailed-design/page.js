import Link from 'next/link';
import { SITE_URL, pageMeta } from '../../../../lib/seo';
import MetaFooter from '../../../components/MetaStyleComponents/MetaFooter';
import SiteNav from '../../../components/Site/SiteNav';
import site from '../../../components/Site/Site.module.css';
import story from '../../../components/Site/Story.module.css';
import { INSIGHTS_PATH, formatDate } from '../posts';
import post from '../posts/sbr-detailed-design';
import CycleViewer from './CycleViewer';
import { CURRENT, NEXT, NOW, SETBACKS, SOURCES, STAGES } from './project';
import styles from './Status.module.css';

const PATH = `${INSIGHTS_PATH}/${post.slug}`;
const PDF = '/baltar-engineering/sbr-design-stages.pdf';

export const metadata = pageMeta({ title: post.metaTitle, absolute: true, description: post.description, path: PATH });

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: post.title,
  description: post.description,
  datePublished: post.date,
  dateModified: post.updated ?? post.date,
  image: `${SITE_URL}/baltar-engineering/sbr-decant-1500.webp`,
  author: post.author ? { '@type': 'Person', name: post.author } : { '@type': 'Organization', name: 'Baltar Inc', url: SITE_URL },
  mainEntityOfPage: `${SITE_URL}${PATH}`,
};

const stateOf = (i) => (i < CURRENT ? 'done' : i === CURRENT ? 'now' : 'later');
const STATE_LABEL = { done: 'Done', now: 'We are here', later: 'To come' };

export default function SbrStatusPage() {
  return (
    <div className={site.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <SiteNav />
      <main>
        <div className={`${styles.top} ${site.dark}`}>
          <header className={story.head}>
            <p className={story.kicker}><Link href="/baltar-engineering">Baltar Consulting</Link></p>
            <h1>One tank. Five jobs.</h1>
            <p className={story.lead}>A sequencing batch reactor, or SBR, treats wastewater one batch at a time in a single tank. This update follows a typical SBR plant that has reached detailed design.</p>
            <div className={site.buttons}>
              <a href="#stage" className={site.solid}>See where it stands</a>
              <a href={PDF} className={site.outline}>Get the one-page PDF</a>
            </div>
          </header>
          <CycleViewer />
        </div>

        <section className={story.section} id="stage">
          <h2>Four of eight: detailed design.</h2>
          <p>These are the stages of a typical design like this one, from the first data to a running plant.</p>
          <ol className={styles.stages}>
            {STAGES.map(([name, line], i) => (
              <li key={name} data-state={stateOf(i)}>
                <span>{STATE_LABEL[stateOf(i)]}</span>
                <h3>{name}</h3>
                <p>{line}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className={story.section}>
          <h2>On the drawing board now.</h2>
          <ul className={story.rows}>{NOW.map(([name, line]) => <li key={name}><h3>{name}</h3><p>{line}</p></li>)}</ul>
        </section>

        <section className={story.section}>
          <h2>What comes next.</h2>
          <ul className={story.rows}>{NEXT.map(([name, line]) => <li key={name}><h3>{name}</h3><p>{line}</p></li>)}</ul>
        </section>

        <section className={story.section}>
          <h2>What usually causes setbacks.</h2>
          <p>Most delays start earlier than the stage where they show up. This is where each one is easiest to prevent.</p>
          <ul className={`${story.rows} ${styles.setbacks}`}>
            {SETBACKS.map(([name, line, stage]) => <li key={name}><h3>{name}</h3><div><p>{line}</p><small>Prevent it at: {stage}</small></div></li>)}
          </ul>
        </section>

        <p className={story.fine}>
          Published <time dateTime={post.date}>{formatDate(post.date)}</time>. This page describes a typical SBR design. It does not describe or identify any one client’s project, and it is general information, not engineering advice. The pictures are computer renderings, and the page was drafted with the help of AI.
        </p>
        <p className={story.fine}>
          Sources: {SOURCES.map(([label, url], i) => <span key={url}>{i ? '; ' : ''}<a href={url}>{label}</a></span>)}.
        </p>

        <section className={story.close}>
          <h2>Planning a small treatment plant?</h2>
          <p>Send us what you have, even if it is only a flow estimate. We’ll tell you which stage you are at and what is missing.</p>
          <div className={site.buttons}>
            <Link href="/contact-us" className={site.solid}>Talk to us</Link>
            <Link href={INSIGHTS_PATH} className={site.outline}>All updates</Link>
          </div>
        </section>
      </main>
      <MetaFooter />
    </div>
  );
}
