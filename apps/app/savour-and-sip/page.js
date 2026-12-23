import Link from 'next/link';
import { pageMeta } from '../../lib/seo';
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

// The picker needs four dishes from each menu, one per course.
const PICKS = MENUS.map(({ courses, ...menu }) => ({ ...menu, dishes: courses.slice(0, 4).map(([, dishes]) => dishes[0][0]) }));

const Quote = ([words, name, event]) => <li key={name}><blockquote>“{words}”</blockquote><p><b>{name}</b><br />{event}</p></li>;

export default function SavourPage() {
  return (
    <Shell>
      <section className={styles.hero}>
        <h1>Event catering in Toronto, with a drink to match.</h1>
        <p>Pick a menu and we’ll pour its drink.</p>
      </section>
      <MenuPicker menus={PICKS} />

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
