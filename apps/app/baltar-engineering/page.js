import Link from 'next/link';
import own from '../components/Own/Own.module.css';
import TankViewer from '../components/Tank/TankViewer';
import { SERVICES } from './site/content';
import PipeSizer from './site/PipeSizer';
import Shell, { QuestionForm } from './site/Shell';

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'Baltar Consulting',
  description: 'Technical engineering consultancy specialising in water infrastructure hydraulics, process P&ID design, and instrumentation & metering engineering.',
  url: 'https://www.baltar.ca/baltar-engineering',
  parentOrganization: { '@type': 'Organization', name: 'Baltar Inc.' },
  serviceType: ['Water Infrastructure Engineering', 'Process Engineering', 'Instrumentation Engineering', 'Technical Documentation'],
  areaServed: ['Canada', 'Ireland', 'European Union'],
};

export default function BaltarConsultingPage() {
  return (
    <Shell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <header className={`${own.title} ${own.tight}`}>
        <h1>Water engineering that shows its work.</h1>
        <p>Pick a pipe, turn up the flow, and watch the pressure drop.</p>
      </header>
      <PipeSizer />
      <div className={own.wrap} style={{ paddingTop: 0 }}>
        <p className={own.fine}>For one kilometre of smooth plastic pipe, starting with 40 metres of pressure. It’s a simplified picture for learning, not a design.</p>
      </div>

      <section className={own.wrap}>
        <h2>What we help with.</h2>
        <ul className={own.rows}>{SERVICES.map(([name, line]) => <li key={name}><h3>{name}</h3><p>{line}</p></li>)}</ul>
        <Link href="/baltar-engineering/services" className={own.link}>See what each one includes</Link>
      </section>

      <section className={own.wrap}>
        <h2>On the drawing board: a one-tank treatment plant.</h2>
        <p>Follow a typical design from the first study to a running plant, with what comes next and what usually causes setbacks.</p>
        <Link href="/baltar-engineering/insights/sbr-detailed-design" className={own.link}>Read the update</Link>
      </section>
      <TankViewer />

      <section className={own.wrap} id="ask">
        <h2>Ask us about your project.</h2>
        <p>A cottage, a subdivision or a treatment plant. Send what you have, even if it’s only a rough flow.</p>
        <QuestionForm />
      </section>
    </Shell>
  );
}
