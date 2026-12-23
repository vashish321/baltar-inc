import Link from 'next/link';
import { pageMeta } from '../../../../lib/seo';
import MetaFooter from '../../../components/MetaStyleComponents/MetaFooter';
import Picture from '../../../components/Site/Picture';
import SiteNav from '../../../components/Site/SiteNav';
import site from '../../../components/Site/Site.module.css';
import story from '../../../components/Site/Story.module.css';
import { COURSES } from './menu';
import styles from './Winter.module.css';

export const metadata = pageMeta({
  title: 'Winter Catering Menu, Toronto and the GTA | Savour & Sip',
  absolute: true,
  description:
    'A winter event menu from Savour & Sip: slow-roasted beef ribs, curry goat, honey garlic roots, rum cake, and sorrel with ginger. Catering across Toronto and the GTA.',
  path: '/savour-and-sip/menu/winter',
});

export default function WinterMenuPage() {
  return (
    <div className={site.page}>
      <SiteNav />
      <main>
        <div className={styles.top}>
          <header className={story.head}>
            <p className={story.kicker}><Link href="/savour-and-sip">Savour &amp; Sip</Link></p>
            <h1>Winter catering menu.</h1>
            <p className={story.lead}>Slow-cooked mains, roasted roots and Caribbean favourites, for holiday parties and winter events in Toronto and the GTA.</p>
            <div className={site.buttons}>
              <Link href="/contact-us" className={site.solid}>Plan an event</Link>
              <Link href="/savour-and-sip/menu" className={site.outline}>See every menu</Link>
            </div>
          </header>
          <div className={story.wide}>
            <Picture src="/home/winter" widths={[1100, 2200]} tall={[600, 1000]} width={2200} height={1216} priority alt="Two glasses of red sorrel with ice, orange and cinnamon, set among cranberries and pine." />
          </div>
        </div>

        <section className={story.section}>
          <h2>The drink of the season is sorrel.</h2>
          <p>In the Caribbean, sorrel means Christmas. It is steeped from the deep red flower of a hibiscus plant. Ours comes with ginger, and you choose whether it has rum.</p>
        </section>

        {COURSES.map(([course, dishes]) => (
          <section key={course} className={styles.course}>
            <h2>{course}</h2>
            <ul>
              {dishes.map(([name, line]) => <li key={name}><h3>{name}</h3><p>{line}</p></li>)}
            </ul>
          </section>
        ))}

        <section className={story.close}>
          <h2>Tell us the date and the number of guests.</h2>
          <p>We’ll suggest a menu around them, including vegan, halal and gluten-free dishes.</p>
          <div className={site.buttons}>
            <Link href="/contact-us" className={site.solid}>Plan an event</Link>
          </div>
        </section>
      </main>
      <MetaFooter />
    </div>
  );
}
