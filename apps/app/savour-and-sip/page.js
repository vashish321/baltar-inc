import Link from 'next/link';
import { facts, pageMeta, SITE_URL } from '../../lib/seo';
import Picture from '../components/Site/Picture';
import { EVENTS, QUOTES } from './events';
import { MENUS } from './menus';
import MenuCard from './site/MenuCard';
import Planner from './site/Planner';
import styles from './site/Savour.module.css';
import Shell from './site/Shell';

export const metadata = pageMeta({
  title: 'Event Catering and Bar Service in Toronto and the GTA | Savour & Sip',
  absolute: true,
  description: 'Catering and bar service for private dinners, weddings, clubs and company events in Toronto and the GTA. Five menus to start from.',
  path: '/savour-and-sip',
});

// The card shows four courses from each menu, by name. The menus page has the rest.
const CARDS = MENUS.map(({ id, name, line, href, courses }) => ({ id, name, line, href, courses: courses.slice(0, 4).map(([course, dishes]) => [course, dishes.slice(0, 3).map(([dish]) => dish)]) }));
const FACTS = facts({
  '@type': 'Service',
  name: 'Savour & Sip event catering and bar service',
  serviceType: ['Event catering', 'Bar service'],
  url: `${SITE_URL}/savour-and-sip`,
  areaServed: ['Toronto', 'Greater Toronto Area'],
  provider: { '@type': 'Organization', name: 'Savour & Sip', parentOrganization: { '@id': `${SITE_URL}/#organization` } },
});

const Quote = ([words, name, event]) => <li key={name}><blockquote>“{words}”</blockquote><p><b>{name}</b><br />{event}</p></li>;

export default function SavourPage() {
  return (
    <Shell>
      <script type="application/ld+json" dangerouslySetInnerHTML={FACTS} />
      <section className={styles.hero}>
        <Picture src="/savour-and-sip/lights" widths={[1200, 2400]} tall={[600, 1000]} width={2400} height={2037} priority
          alt="Bread, tomatoes and herbs on a wooden board beside a glass of whisky, under rows of string lights." />
        <div>
          <h1>The art of the shared table.</h1>
          <p>Event catering and bar service in Toronto and the GTA.</p>
          <p className={styles.buttons}><Link href="#plan" className={styles.solid}>Plan an event</Link><Link href="#menus" className={styles.outline}>See the menus</Link></p>
        </div>
      </section>

      <section className={styles.scene}>
        <h2>Food worth passing around.</h2>
        <p>Plated dinners, buffets, canapés and food stations, with the chefs and servers to run them.</p>
        <Picture src="/savour-and-sip/food" widths={[1200, 2400]} width={2400} height={729} alt="A plate of roasted vegetables, fresh bread and a cold drink on a wooden counter." />
      </section>

      <section className={styles.scene}>
        <h2>A full bar, wherever you are.</h2>
        <p>Cocktails, wine and alcohol-free drinks, with the bartenders, glasses and ice.</p>
        <Picture src="/savour-and-sip/bar" widths={[1200, 2400]} width={2400} height={733} alt="Three cocktails on a dark wooden bar between ice, shakers and brass taps." />
      </section>

      <section className={styles.wrap} id="menus">
        <h2>Five menus to start from.</h2>
        <MenuCard menus={CARDS} />
      </section>

      <section className={`${styles.wrap} ${styles.split}`}>
        <Picture src="/savour-and-sip/table" widths={[600, 1100]} width={1100} height={1390} sizes="(max-width: 900px) 100vw, 520px" alt="A candlelit round table set for dinner in a hall hung with string lights." />
        <div>
          <h2>Dinner for eight, or a full hall.</h2>
          <ul>{EVENTS.map(([name]) => <li key={name}>{name}</li>)}</ul>
          <Link href="/savour-and-sip/events" className={styles.more}>See what we cater</Link>
        </div>
      </section>

      <section className={styles.wrap} aria-label="What clients say">
        <ul className={styles.quotes}>
          {Quote(QUOTES[0])}
          <li><ul className={styles.rest}>{QUOTES.slice(1).map(Quote)}</ul></li>
        </ul>
      </section>

      <section className={`${styles.wrap} ${styles.plan}`} id="plan">
        <h2>Tell us about your event.</h2>
        <Planner events={EVENTS.map(([n]) => n)} menus={MENUS.map((m) => m.name)} />
      </section>
      <Picture src="/savour-and-sip/pantry" widths={[1200, 2400]} width={2400} height={991} className={styles.closing} />
    </Shell>
  );
}
