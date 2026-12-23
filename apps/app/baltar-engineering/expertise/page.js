import Link from 'next/link';
import own from '../../components/Own/Own.module.css';
import Shell from '../site/Shell';

const HABITS = [
  ['We show the calculation', 'You get the working, not only the answer, so another engineer can check it.'],
  ['We check it a second way', 'For pipes, that means two different friction formulas. If they disagree, we find out why before you see a number.'],
  ['We name the clause', 'When a standard requires something, we point to the exact clause and edition.'],
  ['We look for the pattern', 'Two meters with the same error suggest a problem with the model, not two faulty meters.'],
  ['We write for the reader', 'A planner, a utility and a lawyer need different reports from the same work.'],
];
const TOOLS = [
  ['Water networks', 'EPANET 2.2, Hazen-Williams and Darcy-Weisbach. EN 805 for water supply systems.'],
  ['Process drawings', 'ISA-5.1 symbols. PDF, DXF and SVG files.'],
  ['Flow meters', 'Test data analysis and error correction. OIML R 49 and ISO 4064 for water meters.'],
  ['Calculation', 'Python and Excel, with statistics to show how sure we are.'],
];

export default function ExpertisePage() {
  return (
    <Shell>
      <header className={own.title}><h1>How we work, and what we work with.</h1><p>Engineering advice is only useful if someone else can check it.</p></header>
      <section className={own.wrap}><ul className={own.rows}>{HABITS.map(([n, l]) => <li key={n}><h2>{n}</h2><p>{l}</p></li>)}</ul></section>
      <section className={own.wrap}>
        <h2>Tools and standards, by discipline.</h2>
        <ul className={own.rows}>{TOOLS.map(([n, l]) => <li key={n}><h3>{n}</h3><p>{l}</p></li>)}</ul>
        <p className={own.text}><Link href="/baltar-engineering#ask" className={own.solid}>Ask a question</Link></p>
      </section>
    </Shell>
  );
}
