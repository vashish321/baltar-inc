import own from '../../components/Own/Own.module.css';
import EmailForm from '../../components/Own/EmailForm';
import { facts } from '../../../lib/seo';
import Shell from '../site/Shell';

const DELIVERABLES = [
  ['01 · Organized plant data', 'Available laboratory results, sampling dates, flow and operating logs, parameter names, measurement units, and source references tied back to each original file.'],
  ['02 · Discrepancy workbook', 'A structured Excel workbook flagging missing sample records, conflicting values across documents, inconsistent units, recorded-vs-reported differences, and averaging periods needing confirmation.'],
  ['03 · Compliance timeline', 'A chronological record of sampling dates, lab receipt dates, recorded exceedances, documented notifications, correspondence, corrective actions, and open items needing confirmation.'],
];

const ROLES = [
  ['Record collection', 'Owner and operator provide existing lab PDFs, spreadsheets, and notes.'],
  ['Data preparation', 'Baltar Inc. organizes records, builds the workbook, and flags discrepancies.'],
  ['Professional review', 'A licensed partner firm’s P.Eng. evaluates technical and treatment decisions.'],
  ['Decisions and action', 'Responsible parties determine and carry out required corrective measures.'],
];

const service = facts({
  '@type': 'Service',
  name: 'Private sewage plant exceedance data preparation',
  serviceType: 'Wastewater records and data preparation',
  url: 'https://www.baltar.ca/baltar-engineering/plant-records',
  areaServed: { '@type': 'AdministrativeArea', name: 'Ontario' },
  provider: { '@type': 'Organization', name: 'Baltar Inc.', url: 'https://www.baltar.ca/baltar-engineering' },
});

export default function PlantRecordsPage() {
  return (
    <Shell>
      <script type="application/ld+json" dangerouslySetInnerHTML={service} />
      <header className={`${own.title} ${own.tight}`}>
        <h1>Private sewage plant over its limit?</h1>
        <p>Get lab results, operating logs, and reporting history organized into one traceable package before professional review.</p>
        <a href="#plant-intake" className={own.solid} style={{ marginTop: 26 }}>Request a records review</a>
      </header>

      <section className={own.wrap}>
        <h2>Three deliverables. One consistent record.</h2>
        <ul className={own.rows}>
          {DELIVERABLES.map(([name, line]) => <li key={name}><h3>{name}</h3><p>{line}</p></li>)}
        </ul>
      </section>

      <section className={own.wrap}>
        <h2>From scattered records to a reviewable package.</h2>
        <ul className={own.rows}>
          {ROLES.map(([stage, resp]) => <li key={stage}><h3>{stage}</h3><p>{resp}</p></li>)}
        </ul>
        <p className={own.fine}>
          Baltar Inc. provides non-licensed data preparation support prepared for review by a licensed P.Eng.
          Professional opinions, process decisions, corrective design, and any required certification remain with appropriately qualified professionals.
          No seal, regulatory acceptance, or compliance outcome is promised. Continue all required reporting, notification, and operational obligations without delay.
        </p>
      </section>

      <section className={own.wrap} id="plant-intake">
        <h2>Start with the result that raised the concern.</h2>
        <p>Tell us what happened and what files exist. We’ll confirm what is needed for a scoped preparation quote.</p>
        <EmailForm business="Baltar Inc." fields={[
          { name: 'parameter', label: 'Which parameter exceeded the limit?', short: 'Parameter' },
          { name: 'received', label: 'When was the result received?', short: 'Date received', placeholder: 'e.g., December 2026' },
          { name: 'period', label: 'What reporting period is involved?', short: 'Period', placeholder: 'Monthly, quarterly, annual' },
          { name: 'licensed', label: 'Is a licensed P.Eng. already involved?', short: 'Licensed P.Eng.', options: ['Yes', 'Not yet', 'Not sure'] },
          { name: 'records', label: 'What records are available?', short: 'Records', long: true, placeholder: 'Lab reports, flow logs, spreadsheets, operator notes (no passwords or personal data)' },
        ]} />
      </section>
    </Shell>
  );
}
