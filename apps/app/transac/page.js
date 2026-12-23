import { Gabarito } from 'next/font/google';
import own from '../components/Own/Own.module.css';
import EmailForm from '../components/Own/EmailForm';
import OwnShell from '../components/Own/OwnShell';
import Till from './site/Till';

const display = Gabarito({ variable: '--display', subsets: ['latin'] });
const COLOURS = { '--ground': '#e8f3ee', '--ink': '#0f2b21', '--soft': '#486359', '--line': '#bfd6cb', '--blue': '#0b6b47', '--deep': '#0f2b21', '--track': '-0.035em' };

const FITS = [
  ['The till you have', 'Transac is designed to work with Clover, Square and Lightspeed.'],
  ['The printer you have', 'An adapter picks up receipts from older printers, so you don’t have to replace the till.'],
  ['The rewards you have', 'Points from different programs sit together, so customers see one balance.'],
];
const PLANS = [
  ['Starter', 'From $29 a month', 'For a shop with one location.', ['500 receipts a month', 'Works with Square', 'Basic loyalty', 'Help by email']],
  ['Growth', 'From $99 a month', 'For a shop that’s adding locations.', ['5,000 receipts a month', 'Works with Clover and Lightspeed', 'Your own loyalty rules', 'Priority chat']],
  ['Enterprise', 'Ask us', 'For chains and franchises.', ['Unlimited receipts', 'Works with older tills', 'Access for your developers', 'Your own account manager']],
];

export default function TransacPage() {
  return (
    <OwnShell name="Transac" home="/transac" className={display.variable} colours={COLOURS} cta={['Get early access', '/transac#start']}
      links={[['How it fits', '/transac#fits'], ['Pricing', '/transac#pricing']]} about="Digital receipts and loyalty for Canadian retailers.">
      <header className={`${own.title} ${own.tight}`}>
        <h1>Digital receipts that remember the tax and the points.</h1>
        <p>Ring something up, then send the receipt to your phone.</p>
      </header>
      <Till />

      <section className={own.wrap} id="fits">
        <h2>It fits the shop you already run.</h2>
        <ul className={own.grid}>{FITS.map(([n, l]) => <li key={n}><h3>{n}</h3><p>{l}</p></li>)}</ul>
      </section>

      <section className={own.wrap} id="pricing">
        <h2>Pricing.</h2>
        <ul className={own.grid}>{PLANS.map(([n, price, l, points]) => <li key={n}><h3>{n}</h3><p>{l}</p><b>{price}</b><ul>{points.map((p) => <li key={p}>{p}</li>)}</ul></li>)}</ul>
        <p className={own.fine}>Planned prices, in Canadian dollars, before tax.</p>
      </section>

      <section className={own.wrap} id="start">
        <h2>Get early access.</h2>
        <p>Transac isn’t out yet. Tell us about your shop, and we’ll let you know when it’s ready and how it would fit.</p>
        <EmailForm business="Transac" fields={[
          { name: 'kind', label: 'What do you sell?', short: 'Business', options: ['Food and drink', 'Clothing and gifts', 'Groceries', 'Health and beauty', 'Something else'] },
          { name: 'places', label: 'How many locations?', short: 'Locations', options: ['One', 'Two to five', 'Six or more'] },
          { name: 'till', label: 'Which till do you use?', short: 'Till', options: ['Clover', 'Square', 'Lightspeed', 'An older till', 'Not sure'] },
          { name: 'count', label: 'Receipts in a month, roughly?', short: 'Receipts a month', placeholder: '500' },
          { name: 'notes', label: 'Anything else?', short: 'Notes', long: true, placeholder: 'What takes too long today?' },
        ]} />
      </section>
    </OwnShell>
  );
}
