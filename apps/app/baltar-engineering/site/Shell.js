import { Barlow_Semi_Condensed } from 'next/font/google';
import EmailForm from '../../components/Own/EmailForm';
import OwnShell from '../../components/Own/OwnShell';
import { SERVICES } from './content';

const display = Barlow_Semi_Condensed({ variable: '--display', subsets: ['latin'], weight: ['600', '700'] });
const HOME = '/baltar-engineering';
const COLOURS = { '--ground': '#f4f5f7', '--ink': '#18222c', '--soft': '#55616c', '--line': '#d0d6db', '--blue': '#b8380c', '--deep': '#18222c', '--track': '-0.025em' };

export default function Shell({ children }) {
  return (
    <OwnShell name="Baltar Consulting" home={HOME} className={display.variable} colours={COLOURS} cta={['Ask a question', `${HOME}#ask`]}
      links={[['Services', `${HOME}/services`], ['Projects', `${HOME}/projects`], ['How we work', `${HOME}/expertise`], ['Updates', `${HOME}/insights`]]}
      about="Water, process and metering engineering.">
      {children}
    </OwnShell>
  );
}

export function QuestionForm() {
  return (
    <EmailForm business="Baltar Consulting" fields={[
      { name: 'need', label: 'What is it about?', short: 'About', options: [...SERVICES.map(([n]) => n), 'Something else'] },
      { name: 'place', label: 'Where is the project?', short: 'Location', placeholder: 'Town or region' },
      { name: 'stage', label: 'How far along is it?', short: 'Stage', options: ['Just an idea', 'Early design', 'Detailed design', 'Under construction', 'Already running'] },
      { name: 'when', label: 'When do you need an answer?', short: 'Timing', placeholder: 'A date, or “no rush”' },
      { name: 'notes', label: 'What do you know so far?', short: 'Details', long: true, placeholder: 'Flows, pipe sizes, drawings you have, or what the utility told you' },
    ]} />
  );
}
