import Link from 'next/link';
import own from '../../components/Own/Own.module.css';
import Shell from '../site/Shell';

// Private clients stay unnamed, and so do their locations.
const PROJECTS = [
  {
    name: 'Does this street need a pipe that big?', who: 'Private client, Ireland, 2026',
    text: ['A water utility asked for a much larger main to serve a housing development. A pipe that is too big costs more, and water moves through it so slowly that it can go stale.', 'We modelled the network, calculated the pressure loss two independent ways, and compared the pipe sizes against the European standard for water supply. Our calculations supported a pipe half the width.'],
    got: ['A network model in EPANET', 'A technical report citing each requirement by clause'],
  },
  {
    name: 'Drawing a process plant, sheet by sheet', who: 'Private client, Canada, 2025',
    text: ['The client needed a full set of piping and instrumentation diagrams for a plant with several process areas.', 'We drew seven sheets to ISA-5.1, the standard for instrument symbols, and took them through three revisions. The files keep equipment, piping and instruments on separate layers, so another engineer can carry on from them.'],
    got: ['Seven sheets in PDF', 'Layered CAD files for AutoCAD'],
  },
  {
    name: 'Four flow meters that read wrong', who: 'Aqualink, Europe, 2025',
    text: ['Four meters on customer sites were outside the accuracy they needed. Replacing them would have been slow and expensive.', 'We compared each meter with its test data across the full range of flow, found what kind of error it was, and derived a correction for each one. By our calculation, all four came back within the target with no new hardware.'],
    got: ['Four corrected formulas, ready to load', 'A note on the cause of each error'],
  },
];

export default function ProjectsPage() {
  return (
    <Shell>
      <header className={own.title}><h1>Engineering projects.</h1><p>Pipelines, process drawings and flow meters: the problem, what we did, and what the client got.</p></header>
      <section className={own.wrap}>
        <ul className={own.rows}>
          {PROJECTS.map((p) => <li key={p.name}><div><h2>{p.name}</h2><p>{p.who}</p></div><div>{p.text.map((t) => <p key={t}>{t}</p>)}<ul>{p.got.map((g) => <li key={g}>{g}</li>)}</ul></div></li>)}
        </ul>
        <p className={own.text}><Link href="/baltar-engineering#ask" className={own.solid}>Ask a question</Link></p>
      </section>
    </Shell>
  );
}
