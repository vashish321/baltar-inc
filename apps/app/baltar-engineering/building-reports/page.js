import own from '../../components/Own/Own.module.css';
import EmailForm from '../../components/Own/EmailForm';
import { facts } from '../../../lib/seo';
import Shell from '../site/Shell';
import BuildingCheck from './BuildingCheck';

/*
 * Every rule here comes from Toronto Municipal Code Chapter 367 (version dated January 1, 2026)
 * or the City's reporting page, both read on December 30, 2026. The by-law says 2027 for buildings
 * from 929 m²; the City's page still says "future phases". Update the note once the City confirms.
 */
const BYLAW = 'https://www.toronto.ca/legdocs/municode/toronto-code-367.pdf';
const CITY = 'https://www.toronto.ca/business-economy/business-operation-growth/green-your-business/energy-and-water-reporting-for-buildings/';

const STEPS = [
  ['We check that you need to report', 'You send the address and size. We tell you if the by-law covers the building, and say so if it doesn’t.'],
  ['We collect the numbers', 'You sign a letter that lets us ask for your data. We gather a year of electricity, gas and water use.'],
  ['We prepare the report', 'We enter everything in Energy Star Portfolio Manager, the free tool the City uses, and look for gaps and odd readings.'],
  ['You approve it, then we file it', 'Nothing goes to the City until you’ve seen it. You get a copy of everything, because owners must keep records for six years.'],
];

const DATES = [
  ['March 1', 'Enbridge Gas starts answering requests for whole-building gas data. They take about four weeks.'],
  ['April 30', 'The last day Toronto Hydro recommends for asking for electricity data.'],
  ['May 3', 'The last day to ask the City for an exemption or more time.'],
  ['July 2', 'The report is due.'],
];

const QUESTIONS = [
  ['Can I do it myself?', 'Yes. The tool is free, and the City has step-by-step videos. We’re for owners who would rather hand it over.'],
  ['What if my tenants pay the bills?', 'The report still covers the whole building. Owners can ask the utilities for combined totals.'],
  ['What if I can’t get the gas data?', 'Enbridge may not provide it for smaller buildings. You can ask the City to excuse that part, and still report the rest.'],
  ['I own a condo. Does this apply?', 'For now the City applies the size limit to each unit or common area, not the whole tower. City staff plan to ask Council to change that.'],
  ['What happens if I don’t report?', 'The by-law allows fines of up to $100,000 on conviction, and up to $10,000 for each day an offence continues. Owners stay responsible even when someone else files for them.'],
];

const service = facts({
  '@type': 'Service',
  name: 'Toronto building energy and water reporting',
  serviceType: 'Building energy and water reporting',
  url: 'https://www.baltar.ca/baltar-engineering/building-reports',
  areaServed: { '@type': 'City', name: 'Toronto' },
  provider: { '@type': 'Organization', name: 'Baltar Consulting', url: 'https://www.baltar.ca/baltar-engineering' },
});

export default function BuildingReportsPage() {
  return (
    <Shell>
      <script type="application/ld+json" dangerouslySetInnerHTML={service} />
      <header className={`${own.title} ${own.tight}`}>
        <h1>Toronto building energy and water reports, done for you.</h1>
        <p>The City’s reporting by-law reaches buildings from 10,000 square feet in 2027. Slide to your building’s size to see where you stand.</p>
        <a href="#ask" className={own.solid} style={{ marginTop: 26 }}>Ask about your building</a>
      </header>
      <BuildingCheck />
      <div className={own.wrap} style={{ paddingTop: 0 }}>
        <p className={own.fine}>The 2027 start is in <a href={BYLAW}>the by-law</a>. <a href={CITY}>The City’s web page</a> says only “future phases” for buildings under 50,000 square feet. Condos and some other buildings are treated differently.</p>
      </div>

      <section className={own.wrap}>
        <h2>We do the paperwork. You approve it.</h2>
        <ul className={own.rows}>{STEPS.map(([name, line]) => <li key={name}><h3>{name}</h3><p>{line}</p></li>)}</ul>
        <a href="#ask" className={own.solid} style={{ marginTop: 20 }}>Get a price for your building</a>
      </section>

      <section className={own.wrap}>
        <h2>Dates to know in 2027.</h2>
        <p>The report is due in July, but the data takes time to arrive.</p>
        <ul className={own.rows}>{DATES.map(([day, line]) => <li key={day}><h3>{day}</h3><p>{line}</p></li>)}</ul>
      </section>

      <section className={own.wrap}>
        <h2>Questions owners ask.</h2>
        <ul className={own.rows}>{QUESTIONS.map(([q, a]) => <li key={q}><h3>{q}</h3><p>{a}</p></li>)}</ul>
        <p className={own.fine}>Written by Vashish Ramoutar from the by-law and the City’s guidance, checked December 30, 2026. This isn’t legal advice. The City doesn’t endorse any reporting service, including ours. We don’t provide the certified check that buildings of 100,000 square feet and up need.</p>
      </section>

      <section className={own.wrap} id="ask">
        <h2>Tell us about your building.</h2>
        <p>An address and a rough size are enough to start. We’ll tell you if you need to report, and what it would cost for us to do it.</p>
        <EmailForm business="Baltar Consulting" fields={[
          { name: 'size', label: 'How big is it?', short: 'Building report, size', options: ['10,000 to 49,999 sq ft', '50,000 to 99,999 sq ft', '100,000 sq ft or more', 'Under 10,000 sq ft', 'Not sure'] },
          { name: 'address', label: 'Where is it?', short: 'Address', placeholder: 'Street address in Toronto' },
          { name: 'type', label: 'What is it used for?', short: 'Use', options: ['Apartments', 'Offices', 'Shops', 'Industrial or storage', 'Condo', 'A mix', 'Something else'] },
          { name: 'bills', label: 'Who pays the utility bills?', short: 'Bills', options: ['The owner', 'The tenants', 'Some of each', 'Not sure'] },
          { name: 'notes', label: 'Anything else?', short: 'Details', long: true, placeholder: 'How many buildings, or how many meters' },
        ]} />
      </section>
    </Shell>
  );
}
