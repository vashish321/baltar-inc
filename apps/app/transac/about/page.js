import { pageMeta } from '../../../lib/seo';
import Picture from '../../components/Site/Picture';
import Shell, { Join, Row, Top } from '../site/Shell';
import styles from '../site/Transac.module.css';

export const metadata = pageMeta({
  title: 'About Transac: why we’re replacing paper receipts',
  absolute: true,
  description: 'Why we’re building digital receipts for Canadian shops, what works in our test version today, and what still has to happen before launch.',
  path: '/transac/about',
});

const PROGRESS = [
  ['Opening a receipt on a phone from a code', 'Working in tests'],
  ['Sample sales from Clover and Stripe test accounts', 'Working in tests'],
  ['End-of-day summary for shops', 'Working in tests'],
  ['One tap for payment and receipt', 'In design'],
  ['Copy in your phone’s wallet', 'In design'],
  ['Customer profile, app and web sign-in', 'In design'],
  ['Square and Lightspeed', 'Planned'],
  ['Adapter for older tills', 'Planned'],
  ['First shops', 'Not started'],
];

export default function AboutPage() {
  return (
    <Shell>
      <Top title="It started with a bin full of paper.">Every day, shops print receipts that nobody needs until the day somebody does.</Top>
      <Row title="Why we’re doing this">
        <p>Watch a till for ten minutes. The receipt prints, the customer says no thanks, and it goes in the bin. Weeks later the same customer wants to return something and has nothing to show.</p>
        <p>The information was right, and the paper was wrong. Transac keeps the first and drops the second.</p>
      </Row>
      <section className={`${styles.green} ${styles.show}`}>
        <h2>Printed, handed over, thrown away.</h2>
        <Picture src="/transac/row" widths={[1100, 2200]} width={2200} height={1030} className={styles.wide} alt="A long row of paper receipts with one lifted out." />
      </section>
      <Row id="progress" title="Where we are">
        <table className={styles.sees}>
          <thead><tr><th scope="col">Part</th><th scope="col">Status</th></tr></thead>
          <tbody>{PROGRESS.map(([part, status]) => <tr key={part}><th scope="row">{part}</th><td>{status}</td></tr>)}</tbody>
        </table>
        <p className={styles.small}>Updated December 2026. Tests use sample sales only, never real customers.</p>
      </Row>
      <Row title="What we won’t become">
        <p>Transac isn’t a bank, a lender or a payment company. It doesn’t hold your money, and it won’t take away the choice of paper.</p>
      </Row>
      <Row title="Who we are">
        <p>Transac is part of Baltar Inc., a Toronto company that also designs websites, engineers water systems and caters events.</p>
      </Row>
      <Join />
    </Shell>
  );
}
