import Link from 'next/link';
import { facts, pageMeta, SITE_URL } from '../../lib/seo';
import Scrub from '../components/Scrub/Scrub';
import Picture from '../components/Site/Picture';
import { EVENTS, QUOTES } from './events';
import { MENUS } from './menus';
import MenuPicker from './site/MenuPicker';
import Planner from './site/Planner';
import styles from './site/Savour.module.css';
import Shell from './site/Shell';

export const metadata = pageMeta({
  title: 'Event Catering and Bar Service in Toronto and the GTA | Savour & Sip',
  absolute: true,
  description: 'Catering and bar service for private dinners, weddings, clubs and company events in Toronto and the GTA. Five menus, each with a drink to match.',
  path: '/savour-and-sip',
});

// The bar needs three dishes from each menu, one per course.
const PICKS = MENUS.map(({ courses, ...menu }) => ({ ...menu, dishes: courses.slice(0, 3).map(([, dishes]) => dishes[0][0]) }));
const FACTS = facts({
  '@type': 'Service',
  name: 'Savour & Sip event catering and bar service',
  serviceType: ['Event catering', 'Bar service'],
  url: `${SITE_URL}/savour-and-sip`,
  areaServed: ['Toronto', 'Greater Toronto Area'],
  provider: { '@type': 'Organization', name: 'Savour & Sip', parentOrganization: { '@id': `${SITE_URL}/#organization` } },
});
const FRAMES = [[540, 594], [800, 880]];

const Quote = ([words, name, event]) => <li key={name}><blockquote>“{words}”</blockquote><p><b>{name}</b><br />{event}</p></li>;

export default function SavourPage() {
  return (
    <Shell>
      <script type="application/ld+json" dangerouslySetInnerHTML={FACTS} />
      <Scrub src="/savour-and-sip/slider" count={32} rest={24} size={FRAMES} steps={['Every layer, made for your party.', 'Small bites. Big plates. A full bar.']}
        alt="A roast beef slider on a sesame bun, with its layers lifting apart.">
        <div className={styles.hero}>
          <h1>Event catering in Toronto.</h1>
          <p>Food, drinks and the people to serve them.</p>
        </div>
      </Scrub>

      <MenuPicker menus={PICKS} />

      <section className={styles.sweets}>
        <h2>Save room.</h2>
        <p>Mini cheesecakes, mango domes and sorrel jelly cups. <Link href="/savour-and-sip/menu" className={styles.more}>See every dish</Link></p>
        <Picture src="/savour-and-sip/sweets" widths={[650, 1300]} width={1300} height={1300} sizes="(max-width: 900px) 100vw, 820px" className={styles.stand}
          alt="A three-tier stand of small cheesecakes, fruit tarts and red jelly cups." />
      </section>

      <section className={styles.wrap} aria-label="What clients say">
        <ul className={styles.quotes}>
          {Quote(QUOTES[0])}
          <li><ul className={styles.rest}>{QUOTES.slice(1).map(Quote)}</ul></li>
        </ul>
      </section>

      <section className={styles.wrap} id="plan">
        <h2>Tell us about your event.</h2>
        <p>Dinner for eight or a full hall. <Link href="/savour-and-sip/events" className={styles.more}>See what we cater</Link></p>
        <Planner events={EVENTS.map(([n]) => n)} menus={MENUS.map((m) => m.name)} />
      </section>
    </Shell>
  );
}
