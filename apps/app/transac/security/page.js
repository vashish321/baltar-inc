import Link from 'next/link';
import { pageMeta } from '../../../lib/seo';
import Shell, { Join, Row, Top } from '../site/Shell';
import styles from '../site/Transac.module.css';

export const metadata = pageMeta({
  title: 'Security and Privacy | Transac',
  absolute: true,
  description: 'What Transac will and won’t collect, who can see a receipt, and how we’re designing digital receipts to protect shoppers in Canada.',
  path: '/transac/security',
});

const RULES = [
  ['We never see your full card number', 'Payment stays between you, the shop and its payment company. To match a receipt to your profile, we’re designing around a stand-in for the card, not its number.'],
  ['What you buy isn’t for sale', 'Not to advertisers, and not to anyone else.'],
  ['A profile is your choice', 'You’ll need one for receipts to arrive by themselves. Without one, you can take a receipt from a code or on paper, and we won’t ask who you are.'],
  ['One yes doesn’t cover everything', 'Linking a payment card, linking a rewards card and hearing about offers will each be a separate choice, and you can change your mind.'],
  ['You can leave', 'You’ll be able to download your receipts and delete your account. Shops still keep the sales records the law asks of them.'],
];
const SEES = [
  ['You', 'Every receipt on your profile', 'Anyone else’s'],
  ['The shop', 'Its own sales', 'What you bought anywhere else'],
  ['Transac', 'The receipts it keeps for you, and what it needs to deliver them', 'Your full card number or security code'],
  ['Advertisers', 'Nothing', 'Everything'],
];

export default function SecurityPage() {
  return (
    <Shell>
      <Top title="Your receipts are your business.">What you buy can reveal your health, your beliefs and your habits. We’re designing Transac around that.</Top>
      <section className={styles.block}>
        <ul className={styles.rules}>{RULES.map(([title, text]) => <li key={title}><h2>{title}</h2><p>{text}</p></li>)}</ul>
      </section>
      <Row title="Who can see what">
        <table className={styles.sees}>
          <thead><tr><th scope="col">Who</th><th scope="col">Can see</th><th scope="col">Can’t see</th></tr></thead>
          <tbody>{SEES.map(([who, can, cannot]) => <tr key={who}><th scope="row">{who}</th><td>{can}</td><td>{cannot}</td></tr>)}</tbody>
        </table>
      </Row>
      <Row title="How a receipt reaches the right person">
        <p>If you have a profile, the card you tap tells our system whose receipt it is. It goes to that profile and nobody else’s, and you sign in to see it.</p>
        <p>If you use a code instead, each receipt gets its own private link that’s meant to work once and expire within minutes if nobody opens it. The link holds no names, items or prices. If someone else tries it later, they learn nothing about the purchase.</p>
        <p>If someone without a profile loses their receipt, the shop will have to confirm the original sale before sending a new one.</p>
      </Row>
      <Row title="Before any shop goes live">
        <p>We’ll have the design reviewed against Canadian privacy law, including Quebec’s Law 25, and against the card industry’s security rules. That review hasn’t happened yet, and we’ll say here when it has.</p>
      </Row>
      <Row title="Report a problem">
        <p>If you find a security problem on this site or in anything we make, please <Link href="/contact-us">tell us</Link>.</p>
      </Row>
      <Join />
    </Shell>
  );
}
