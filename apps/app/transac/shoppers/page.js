import { pageMeta } from '../../../lib/seo';
import Picture from '../../components/Site/Picture';
import Shell, { Join, Questions, Row, Top } from '../site/Shell';
import Finder from '../site/Finder';
import { SHOPPERS } from '../site/questions';
import styles from '../site/Transac.module.css';

export const metadata = pageMeta({
  title: 'Keep Every Receipt on Your Phone | Transac',
  absolute: true,
  description: 'See how Transac will keep your receipts searchable for returns, warranties and taxes, in your phone’s wallet, in an app and on the web.',
  path: '/transac/shoppers',
});

export default function ShoppersPage() {
  return (
    <Shell>
      <Top title="Every receipt, when you need it.">No shoebox, no faded paper and no searching your inbox.</Top>
      <section className={styles.split}>
        <div>
          <h2>Find it in seconds.</h2>
          <p>Remember the boots but not the shop? Type “boots”. Open the receipt to see each item, the tax and how you paid.</p>
          <p className={styles.small}>This is a demonstration with made-up shops and purchases.</p>
        </div>
        <Finder />
      </section>
      <section className={`${styles.green} ${styles.show}`}>
        <h2>The one you want is in there somewhere.</h2>
        <Picture src="/transac/row" widths={[1100, 2200]} width={2200} height={1030} className={styles.wide} alt="A long row of paper receipts with one lifted out." />
      </section>
      <Row title="Where your receipts live">
        <dl className={styles.pairs}>
          <div><dt>Your phone’s wallet</dt><dd>A copy lands there when you tap to pay.</dd></div>
          <div><dt>The app</dt><dd>Your profile, with every receipt from every shop that uses Transac.</dd></div>
          <div><dt>The web</dt><dd>Sign in from any computer and see the same receipts.</dd></div>
        </dl>
      </Row>
      <Row title="What it’s for">
        <dl className={styles.pairs}>
          <div><dt>Returns</dt><dd>Show the receipt at the counter from your phone.</dd></div>
          <div><dt>Warranties</dt><dd>Proof of what you bought and when, still readable years later.</dd></div>
          <div><dt>Taxes and expenses</dt><dd>Pick the receipts you need and send them on together.</dd></div>
          <div><dt>Rewards</dt><dd>Later, points from different shops will sit beside the receipts they came from.</dd></div>
        </dl>
      </Row>
      <Row title="What you won’t have to do">
        <p>Spell your email address at the till, scan something every time, or agree to marketing. You set up a profile once, and after that you just pay. No profile? You can still take a receipt from a code, or on paper.</p>
      </Row>
      <Row title="Questions shoppers ask"><Questions items={SHOPPERS} /></Row>
      <Join title="Want it where you shop?">Tell us which shop, and we’ll let you know when Transac is ready.</Join>
    </Shell>
  );
}
