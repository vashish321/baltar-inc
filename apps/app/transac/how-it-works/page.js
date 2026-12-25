import Link from 'next/link';
import { pageMeta } from '../../../lib/seo';
import Picture from '../../components/Site/Picture';
import Shell, { Join, Row, Top } from '../site/Shell';
import styles from '../site/Transac.module.css';

export const metadata = pageMeta({
  title: 'How Digital Receipts Work | Transac',
  absolute: true,
  description: 'How Transac is being built to put a receipt in your wallet and on your profile with one tap, what happens at the till, and what happens when something goes wrong.',
  path: '/transac/how-it-works',
});

const STEPS = [
  ['Set up your profile once', 'Sign up and choose the cards you pay with. You won’t have to do it again at the till.'],
  ['Tap to pay', 'With your card or phone, on the shop’s own terminal. Transac doesn’t touch the money.'],
  ['The same tap files the receipt', 'A copy goes to your phone’s digital wallet, and the full receipt goes to your profile.'],
  ['Find it anywhere', 'Open the app or sign in on the web. Every receipt is there, with the items, the tax and the total.'],
];

export default function HowItWorksPage() {
  return (
    <Shell>
      <Top title="From the till to your phone.">You pay the way you always do. The receipt follows you, and the printer stays quiet.</Top>
      <section className={styles.block}>
        <ol className={styles.steps}>{STEPS.map(([title, text]) => <li key={title}><h2>{title}</h2><p>{text}</p></li>)}</ol>
      </section>
      <section className={`${styles.green} ${styles.show}`}>
        <h2>Tap first. QR as backup.</h2>
        <p>Not every till can pass a receipt along with a tap, and not everyone will have a profile. The till can show a code instead, and any phone camera can open it.</p>
        <Picture src="/transac/tap" widths={[750, 1500]} width={1500} height={1260} sizes="(max-width: 900px) 100vw, 900px" className={styles.pair} alt="A phone showing a saved receipt beside a card terminal that says tap to pay." />
      </section>
      <Row title="What’s on the receipt">
        <p>Everything the paper one carries: the shop and its address, the date and time, each item, any discount, the tax, the total and how you paid. Where a shop is registered for GST/HST, its number goes on too.</p>
      </Row>
      <Row title="When things go wrong">
        <dl className={styles.pairs}>
          <div><dt>The internet is down</dt><dd>The sale goes through and the shop prints a receipt.</dd></div>
          <div><dt>Someone else scans the code</dt><dd>Each code is meant to open once and expire within minutes. After that it shows nothing about the purchase.</dd></div>
          <div><dt>You return an item</dt><dd>The receipt shows the refund once the shop confirms it.</dd></div>
          <div><dt>You’d rather have paper</dt><dd>Ask for it. Paper stays an option.</dd></div>
        </dl>
      </Row>
      <Row title="How much of this exists">
        <p>We have a test version. It takes a sample sale from a Clover test account or a Stripe test reader and opens the receipt on a phone from a code. The single tap, the wallet copy and the customer app are still being designed, and no shop is using Transac yet.</p>
        <Link href="/transac/about#progress">See our progress</Link>
      </Row>
      <Join />
    </Shell>
  );
}
