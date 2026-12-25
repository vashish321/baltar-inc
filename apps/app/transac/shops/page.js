import Link from 'next/link';
import { pageMeta } from '../../../lib/seo';
import Shell, { Join, Questions, Row, Top } from '../site/Shell';
import Paper from '../site/Paper';
import { SHOPS } from '../site/questions';
import styles from '../site/Transac.module.css';

export const metadata = pageMeta({
  title: 'Digital Receipts for Shops | Transac',
  absolute: true,
  description: 'Digital receipts that work with the till you have: less paper, easier returns and a clear end-of-day summary. In development for Canadian shops.',
  path: '/transac/shops',
});

// $1,520.00 at 13% is $197.60, and the two payments add up to the total.
const CLOSE = [
  ['Sales before tax', '$1,560.00'],
  ['Refunds', '−$40.00'],
  ['HST 13%', '$197.60'],
  ['Total', '$1,717.60', true],
  ['Paid by card', '$1,402.35'],
  ['Paid in cash', '$315.25'],
  ['Difference', '$0.00', true],
];

export default function ShopsPage() {
  return (
    <Shell>
      <Top title="Made for the shop you already run.">Keep your till, your terminal and your prices. Change what happens to the receipt.</Top>
      <section className={styles.split}>
        <div>
          <h2>How much paper do you go through?</h2>
          <p>Move the sliders to match your shop.</p>
        </div>
        <Paper />
      </section>
      <Row title="Works with your till">
        <dl className={styles.pairs}>
          <div><dt>Clover</dt><dd>First. Sample sales already come through from a Clover test account.</dd></div>
          <div><dt>Square and Lightspeed</dt><dd>Planned next.</dd></div>
          <div><dt>Older tills</dt><dd>The plan is an adapter that picks up the receipt on its way to the printer.</dd></div>
        </dl>
      </Row>
      <section className={styles.split}>
        <div>
          <h2>Close the day with fewer surprises.</h2>
          <p>Because Transac sees each sale as it happens, it can add up the day for you. Sales, refunds, tax and payments sit in one place, and anything that doesn’t match stands out.</p>
          <p className={styles.small}>Sample figures. This summary is part of our test version.</p>
        </div>
        <table className={styles.close}>
          <caption>Friday’s close</caption>
          <tbody>{CLOSE.map(([label, amount, total]) => <tr key={label} className={total ? styles.total : undefined}><th scope="row">{label}</th><td>{amount}</td></tr>)}</tbody>
        </table>
      </section>
      <Row title="At the returns counter">
        <p>Customers with a profile can bring the receipt up on their phone, so your staff see what was bought, when and for how much. Your return policy stays yours.</p>
      </Row>
      <Row title="For your records">
        <p>The Canada Revenue Agency accepts records kept electronically, as long as they stay readable. Businesses generally keep them for six years from the end of the tax year. We’re designing Transac receipts to carry the details those records need.</p>
        <a href="https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/keeping-records.html">Read the CRA’s guide to keeping records</a>
      </Row>
      <Row title="Questions shops ask"><Questions items={SHOPS} /></Row>
      <Join />
    </Shell>
  );
}
