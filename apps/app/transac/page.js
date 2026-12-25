import Link from 'next/link';
import Scrub from '../components/Scrub/Scrub';
import Picture from '../components/Site/Picture';
import Shell, { Join, Questions, Row } from './site/Shell';
import { PRIVACY, SHOPPERS, SHOPS } from './site/questions';
import styles from './site/Transac.module.css';

const FRAMES = [[600, 600], [1000, 1000]];
const TASKS = [
  ['Keep my receipts', 'Find any purchase again, by item, shop or date.', '/transac/shoppers'],
  ['Bring it to my shop', 'Work with the till you have and buy less paper.', '/transac/shops'],
  ['See how it works', 'What happens between the tap and the receipt.', '/transac/how-it-works'],
  ['Know it’s private', 'What we collect, and what we never will.', '/transac/security'],
];

export default function TransacPage() {
  return (
    <Shell>
      <div className={styles.green}>
        <Scrub src="/transac/ribbon" count={44} rest={26} size={FRAMES} steps={['All that paper.', 'In your pocket.']}
          alt="Long paper receipts winding around a phone until every receipt is on its screen.">
          <div className={styles.hero}>
            <h1>Digital receipts for Canadian shops.</h1>
            <p>One tap to pay, and the receipt is in your wallet. We’re building it now.</p>
          </div>
        </Scrub>
      </div>

      <section className={styles.tasks} aria-label="What would you like to do?">
        <ul>{TASKS.map(([title, text, href]) => <li key={href}><Link href={href}>{title}</Link><p>{text}</p></li>)}</ul>
      </section>

      <section className={`${styles.green} ${styles.show}`}>
        <h2>You don’t need it. Until you do.</h2>
        <p>A return, a warranty, tax time. Receipts go straight in the bin, and the one you want has faded.</p>
        <Picture src="/transac/row" widths={[1100, 2200]} width={2200} height={1030} className={styles.wide} alt="A long row of paper receipts with one lifted out." />
      </section>

      <Row title="For shoppers">
        <p>Every receipt in one place, with the items, the tax and how you paid. Search it like your messages. It’s all on your profile, in the app or on the web.</p>
        <Link href="/transac/shoppers">Transac for shoppers</Link>
      </Row>
      <Row title="For shops">
        <p>Less paper to buy, fewer lost receipts at the returns counter, and an end-of-day summary that shows sales, tax and payments side by side.</p>
        <Link href="/transac/shops">Transac for shops</Link>
      </Row>

      <section className={`${styles.green} ${styles.show}`}>
        <h2>Tap once. Done.</h2>
        <p>The tap that pays also puts the receipt in your phone’s wallet and on your Transac profile. If a till can’t do that, a QR code is the backup.</p>
        <Picture src="/transac/tap" widths={[750, 1500]} width={1500} height={1260} sizes="(max-width: 900px) 100vw, 900px" className={styles.pair} alt="A phone showing a saved receipt beside a card terminal that says tap to pay." />
      </section>

      <Row title="Private by design">
        <p>A receipt can say a lot about you. We never see your full card number, a shop never sees what you bought elsewhere, and what you buy isn’t for sale.</p>
        <Link href="/transac/security">Security and privacy</Link>
      </Row>
      <Row title="Common questions">
        <Questions items={[SHOPPERS[1], SHOPPERS[2], SHOPS[0], PRIVACY[0]]} />
        <Link href="/transac/help">All questions</Link>
      </Row>
      <Join />
    </Shell>
  );
}
