import own from '../../components/Own/Own.module.css';
import { RESULTS } from '../site/content';
import Shell, { ProjectForm } from '../site/Shell';

const PARTS = [
  ['Pages AI search can read', 'Google’s AI answers, ChatGPT and Perplexity quote pages that are clear about who you are, what you do and where. We structure yours that way and add the labels machines look for.'],
  ['A chat assistant that knows your business', 'It answers from your own services, prices and policies, books appointments, and passes a visitor to you when it should.'],
  ['Leads that sort themselves', 'New enquiries are checked against what you’re looking for, added to your customer list and answered while they’re still interested.'],
  ['Clean data underneath', 'We set up what your site records, and connect it to your CRM, so the tools have something reliable to work from.'],
];
const STEPS = [
  ['Check', 'We review your site, content and data, and tell you what to do first.'],
  ['Build', 'We fix the structure and connect the systems you already use.'],
  ['Switch on', 'The assistant and lead tools go live, with a person able to step in.'],
  ['Adjust', 'Each month we look at what worked and change what didn’t.'],
];

export default function AiReadyPage() {
  return (
    <Shell>
      <header className={own.title}>
        <h1>Get your business ready for AI search.</h1>
        <p>People now ask an assistant before they open a website. We help it find you, and help your site answer back.</p>
      </header>
      <section className={own.wrap}><ul className={own.rows}>{PARTS.map(([n, l]) => <li key={n}><h2>{n}</h2><p>{l}</p></li>)}</ul></section>
      <section className={own.wrap} aria-label="Results"><ul className={own.figures}>{RESULTS.map(([n, l]) => <li key={n}><b>{n}</b><p>{l}</p></li>)}</ul></section>
      <section className={own.wrap}><h2>How it goes.</h2><ol className={own.grid}>{STEPS.map(([n, l]) => <li key={n}><h3>{n}</h3><p>{l}</p></li>)}</ol></section>
      <section className={own.wrap}><h2>Ask us where to start.</h2><ProjectForm /></section>
    </Shell>
  );
}
