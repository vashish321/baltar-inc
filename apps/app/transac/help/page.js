import Link from 'next/link';
import { facts, pageMeta } from '../../../lib/seo';
import Shell, { Questions, Row, Top } from '../site/Shell';
import { PRIVACY, SHOPPERS, SHOPS } from '../site/questions';

export const metadata = pageMeta({
  title: 'Help and Common Questions | Transac',
  absolute: true,
  description: 'Answers about Transac digital receipts: whether you need an app, which tills it will work with, what it costs, and what happens to your information.',
  path: '/transac/help',
});

const DATA = facts({ '@type': 'FAQPage', mainEntity: [...SHOPPERS, ...SHOPS, ...PRIVACY].map(([name, text]) => ({ '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text } })) });

export default function HelpPage() {
  return (
    <Shell>
      <script type="application/ld+json" dangerouslySetInnerHTML={DATA} />
      <Top title="How can we help?">Transac isn’t in shops yet, so these answers describe how we’re building it.</Top>
      <Row id="shoppers" title="Shoppers"><Questions items={SHOPPERS} /></Row>
      <Row id="shops" title="Shops"><Questions items={SHOPS} /></Row>
      <Row id="privacy" title="Privacy"><Questions items={PRIVACY} /><Link href="/transac/security">Security and privacy</Link></Row>
      <Row title="Still wondering?"><p>Write to us and a person will answer.</p><Link href="/contact-us">Contact us</Link></Row>
    </Shell>
  );
}
