import own from '../../components/Own/Own.module.css';
import EmailForm from '../../components/Own/EmailForm';
import { facts } from '../../../lib/seo';
import Shell from '../site/Shell';

const FILES = [
  ['Word intake questionnaire', 'Collect site details, fixture information, seasonal use, and available measurements in one structured form.'],
  ['Excel calculation workbook', 'Review preliminary sizing estimates, inputs, and assumptions before quoting equipment.'],
  ['DXF preliminary schematic', 'Discuss the proposed layout with your contractor, architect, or licensed designer using an editable drawing.'],
  ['Sample planning document', 'Preview how the information, assumptions, and open questions are presented clearly.'],
];

const STEPS = [
  ['1 · Complete the intake form', 'Share approximate distances, elevation changes, cottage layout, and seasonal use. A rough sketch is welcome.'],
  ['2 · Prepare the preliminary package', 'Baltar Inc. organizes your supplied details into preliminary calculations, a layout schematic, and clearly marked open questions.'],
  ['3 · Review with your project team', 'Bring the pack to your architect, contractor, or licensed designer for verification and final design.'],
];

const service = facts({
  '@type': 'Service',
  name: 'Cottage Water Planning Pack',
  serviceType: 'Preliminary cottage water sizing and layout planning',
  url: 'https://www.baltar.ca/baltar-engineering/cottage-water',
  areaServed: { '@type': 'AdministrativeArea', name: 'Ontario' },
  provider: { '@type': 'Organization', name: 'Baltar Inc.', url: 'https://www.baltar.ca/baltar-engineering' },
});

export default function CottageWaterPage() {
  return (
    <Shell>
      <script type="application/ld+json" dangerouslySetInnerHTML={service} />
      <header className={`${own.title} ${own.tight}`}>
        <h1>Planning your cottage water system? Start before you buy the pump.</h1>
        <p>The Cottage Water Planning Pack organizes your site details, expected water use, and preliminary layout for review with your architect, contractor, or licensed designer.</p>
        <a href="#cottage-intake" className={own.solid} style={{ marginTop: 26 }}>Request the sample and intake form</a>
      </header>

      <section className={own.wrap}>
        <h2>Four practical documents.</h2>
        <ul className={own.rows}>
          {FILES.map(([name, line]) => <li key={name}><h3>{name}</h3><p>{line}</p></li>)}
        </ul>
      </section>

      <section className={own.wrap}>
        <h2>How it works.</h2>
        <ul className={own.rows}>
          {STEPS.map(([step, line]) => <li key={step}><h3>{step}</h3><p>{line}</p></li>)}
        </ul>
        <p className={own.fine}>
          Prepared by Baltar Inc. for preliminary homeowner, architect, and licensed designer review.
          Outside scope: stamped permit drawings, final equipment selection, certified system sizing, site suitability approval, drinking water safety certification, and construction authorization.
        </p>
      </section>

      <section className={own.wrap} id="cottage-intake">
        <h2>Start with what you already have.</h2>
        <p>Send your rough distances, water source, and seasonal use. We’ll reply with what can be prepared and which measurements need confirmation.</p>
        <EmailForm business="Baltar Inc." fields={[
          { name: 'source', label: 'Proposed water source', short: 'Water source', options: ['Lake / surface water', 'Drilled well', 'Dug well', 'Not sure yet'] },
          { name: 'use', label: 'Occupancy', short: 'Occupancy', options: ['Seasonal cottage', 'Year-round home', 'Renovation / expansion', 'Not sure'] },
          { name: 'distance', label: 'Approximate distance and lift', short: 'Distance / lift', placeholder: 'e.g., 40 m run, 6 m rise' },
          { name: 'notes', label: 'Anything else?', short: 'Details', long: true, placeholder: 'Number of fixtures, bathrooms, or rough sketch notes' },
        ]} />
      </section>
    </Shell>
  );
}
