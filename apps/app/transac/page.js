import { Gabarito } from 'next/font/google';
import EmailForm from '../components/Own/EmailForm';
import own from '../components/Own/Own.module.css';
import OwnShell from '../components/Own/OwnShell';
import Scrub from '../components/Scrub/Scrub';
import Picture from '../components/Site/Picture';
import styles from './site/Transac.module.css';

const display = Gabarito({ variable: '--display', subsets: ['latin'] });
const FRAMES = [[600, 600], [1000, 1000]];

const FITS = [
  ['The till you have', 'We’re designing Transac to work with Clover, Square and Lightspeed.'],
  ['The printer you have', 'For older tills, the plan is an adapter that picks up the receipt on its way to the printer.'],
  ['The rewards you have', 'Points from different shops will sit beside the receipts they came from.'],
];

export default function TransacPage() {
  return (
    <OwnShell name="Transac" home="/transac" className={`${display.variable} ${styles.page}`} cta={['Get early access', '/transac#start']}
      links={[['The idea', '/transac#idea'], ['How it works', '/transac#tap']]} about="Digital receipts for Canadian shops, in development.">
      <Scrub src="/transac/ribbon" count={44} rest={26} size={FRAMES} steps={['All that paper.', 'In your pocket.']}
        alt="Long paper receipts winding around a phone until every receipt is on its screen.">
        <div className={styles.hero}>
          <h1>Digital receipts. No paper.</h1>
          <p>One tap to pay, and the receipt is on your phone. We’re building it now.</p>
        </div>
      </Scrub>

      <section className={styles.show} id="idea">
        <h2>You don’t need it. Until you do.</h2>
        <p>A return, a warranty, tax time. Receipts go straight in the bin, and the one you want has faded.</p>
        <Picture src="/transac/row" widths={[1100, 2200]} width={2200} height={1030} className={styles.wide} alt="A long row of paper receipts with one lifted out." />
      </section>

      <section className={styles.show} id="tap">
        <h2>Tap once. Done.</h2>
        <p>The plan is one tap for the payment and the receipt. If a till can’t do that, a QR code is the backup.</p>
        <Picture src="/transac/tap" widths={[750, 1500]} width={1500} height={1260} sizes="(max-width: 900px) 100vw, 900px" className={styles.pair} alt="A phone showing a saved receipt beside a card terminal that says tap to pay." />
      </section>

      <section className={own.wrap}>
        <h2>Made for the shop you already run.</h2>
        <ul className={own.grid}>{FITS.map(([n, l]) => <li key={n}><h3>{n}</h3><p>{l}</p></li>)}</ul>
      </section>

      <section className={own.wrap} id="start">
        <h2>Get early access.</h2>
        <p>Transac isn’t out yet. Tell us about your shop, and we’ll let you know when it’s ready.</p>
        <EmailForm business="Transac" fields={[
          { name: 'kind', label: 'What do you sell?', short: 'Business', options: ['Food and drink', 'Clothing and gifts', 'Groceries', 'Health and beauty', 'Something else'] },
          { name: 'places', label: 'How many locations?', short: 'Locations', options: ['One', 'Two to five', 'Six or more'] },
          { name: 'till', label: 'Which till do you use?', short: 'Till', options: ['Clover', 'Square', 'Lightspeed', 'An older till', 'Not sure'] },
          { name: 'count', label: 'Receipts in a month, roughly?', short: 'Receipts a month', placeholder: '500' },
          { name: 'notes', label: 'Anything else?', short: 'Notes', long: true, placeholder: 'What happens to your receipts today?' },
        ]} />
      </section>
    </OwnShell>
  );
}
