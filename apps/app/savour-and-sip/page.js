import { pageMeta } from '../../lib/seo';
import { EVENTS } from './events';
import { MENUS } from './menus';
import MenuPicker from './site/MenuPicker';
import Planner from './site/Planner';
import styles from './site/Savour.module.css';
import Shell from './site/Shell';

export const metadata = pageMeta({
  title: 'Event Catering and Bar Service in Toronto and the GTA | Savour & Sip',
  absolute: true,
  description: 'Catering and bar service for private dinners, weddings, clubs and company events in Toronto and the GTA. Six menus, from winter roasts to Caribbean carnival food.',
  path: '/savour-and-sip',
});

// The picker needs four dishes from each menu, one per course.
const PICKS = MENUS.map(({ courses, ...menu }) => ({ ...menu, dishes: courses.slice(0, 4).map(([, dishes]) => dishes[0][0]) }));

export default function SavourPage() {
  return (
    <Shell>
      <section className={styles.hero}>
        <h1>Event catering in Toronto, with a drink to match.</h1>
        <p>Pick a menu and we’ll pour its drink.</p>
      </section>
      <MenuPicker menus={PICKS} />

      <section className={styles.wrap}>
        <h2>Dinner for eight, or a room full.</h2>
        <ul className={styles.grid}>{EVENTS.map(([name, line]) => <li key={name}><h3>{name}</h3><p>{line}</p></li>)}</ul>
      </section>

      <section className={styles.wrap} id="plan">
        <h2>Tell us about your event.</h2>
        <p>We’ll suggest a menu around it, including vegan, halal and gluten-free dishes.</p>
        <Planner events={EVENTS.map(([n]) => n)} menus={MENUS.map((m) => m.name)} />
      </section>
    </Shell>
  );
}
