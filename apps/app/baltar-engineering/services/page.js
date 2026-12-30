import Link from 'next/link';
import own from '../../components/Own/Own.module.css';
import { SERVICES } from '../site/content';
import Shell, { QuestionForm } from '../site/Shell';

export default function ServicesPage() {
  return (
    <Shell>
      <header className={own.title}><h1>Water, process and metering engineering services.</h1><p>Each one ends with something you can use: a model, a drawing set, a formula or a report.</p></header>
      <section className={own.wrap}>
        <ul className={own.rows}>
          {SERVICES.map(([name, line, points, suits]) => <li key={name}><div><h2>{name}</h2><p>For {suits[0].toLowerCase() + suits.slice(1)}</p></div><div><p>{line}</p><ul>{points.map((p) => <li key={p}>{p}</li>)}</ul></div></li>)}
        </ul>
        <Link href="/baltar-engineering/building-reports" className={own.link}>Own a building in Toronto? See our energy and water reports</Link>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 14 }}>
          <Link href="/baltar-engineering/plant-records" className={own.link}>Private sewage plant over its limit? See our exceedance data support</Link>
          <Link href="/baltar-engineering/cottage-water" className={own.link}>Planning a cottage water system? See the Cottage Water Planning Pack</Link>
        </div>
      </section>
      <section className={own.wrap}><h2>Ask us about your project.</h2><QuestionForm /></section>
    </Shell>
  );
}
