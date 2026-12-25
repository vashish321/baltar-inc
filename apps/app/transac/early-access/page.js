import EmailForm from '../../components/Own/EmailForm';
import { pageMeta } from '../../../lib/seo';
import Shell, { Row, Top } from '../site/Shell';
import styles from '../site/Transac.module.css';

export const metadata = pageMeta({
  title: 'Get Early Access | Transac',
  absolute: true,
  description: 'Tell us about your shop and we’ll let you know when Transac digital receipts are ready to try. It’s free to ask.',
  path: '/transac/early-access',
});

const FIELDS = [
  { name: 'kind', label: 'What do you sell?', short: 'Business', options: ['Food and drink', 'Clothing and gifts', 'Groceries', 'Health and beauty', 'Something else', 'I’m a shopper'] },
  { name: 'places', label: 'How many locations?', short: 'Locations', options: ['One', 'Two to five', 'Six or more'] },
  { name: 'till', label: 'Which till do you use?', short: 'Till', options: ['Clover', 'Square', 'Lightspeed', 'An older till', 'Not sure'] },
  { name: 'count', label: 'Receipts in a month, roughly?', short: 'Receipts a month', placeholder: '500' },
  { name: 'notes', label: 'Anything else?', short: 'Notes', long: true, placeholder: 'What happens to your receipts today?' },
];

export default function EarlyAccessPage() {
  return (
    <Shell>
      <Top title="Get early access.">Transac isn’t out yet. Tell us about your shop, and we’ll let you know when it’s ready.</Top>
      <section className={styles.block}>
        <EmailForm business="Transac" fields={FIELDS} />
      </section>
      <Row title="What happens next">
        <p>Your answers go into an email that you send yourself, so you can see exactly what we get. We’ll reply, and we’ll write again when there’s something to try. Asking is free and commits you to nothing.</p>
      </Row>
    </Shell>
  );
}
