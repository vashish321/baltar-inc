import Link from 'next/link';
import own from '../../components/Own/Own.module.css';
import Shell from '../site/Shell';

const WAYS = [
  ['Agencies', 'You have the client and the strategy. We build the site, under your name if you prefer.'],
  ['Referrals', 'Accountants, coaches and advisors who send us a client earn a commission.'],
  ['Software companies', 'We build integrations, and set your product up for shared clients.'],
];
const TOOLS = [
  ['Next.js and Vercel', 'Building and hosting'], ['Sanity', 'Content you edit yourself'], ['Shopify', 'Online stores. We’re a certified Shopify development partner.'],
  ['Google Analytics and Search Console', 'Measuring what works. We’re an official integration partner.'], ['Semrush', 'Keyword research'], ['Figma', 'Design files you keep'],
  ['HubSpot', 'Customer lists and follow-up'], ['Claude and GPT', 'AI features'],
];

export default function PartnersPage() {
  return (
    <Shell>
      <header className={own.title}><h1>Partner with Toronto Media.</h1><p>Three ways to work with us, and the tools we build with.</p></header>
      <section className={own.wrap}><h2>Ways to work together.</h2><ul className={own.grid}>{WAYS.map(([n, l]) => <li key={n}><h3>{n}</h3><p>{l}</p></li>)}</ul></section>
      <section className={own.wrap}>
        <h2>What we build with.</h2>
        <ul className={own.rows}>{TOOLS.map(([n, l]) => <li key={n}><h3>{n}</h3><p>{l}</p></li>)}</ul>
        <p className={own.text}><Link href="/toronto-media-inc#start" className={own.solid}>Talk to us</Link></p>
      </section>
    </Shell>
  );
}
