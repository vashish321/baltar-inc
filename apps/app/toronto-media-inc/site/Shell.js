import { Funnel_Display } from 'next/font/google';
import EmailForm from '../../components/Own/EmailForm';
import OwnShell from '../../components/Own/OwnShell';
import { SERVICES } from './content';

const display = Funnel_Display({ variable: '--display', subsets: ['latin'] });
const HOME = '/toronto-media-inc';
const COLOURS = { '--ground': '#eef2fc', '--ink': '#111a3d', '--soft': '#515b80', '--line': '#ccd5ee', '--blue': '#2543d6', '--deep': '#111a3d' };

export default function Shell({ children, ground }) {
  return (
    <OwnShell name="Toronto Media" home={HOME} className={display.variable} colours={ground ? { ...COLOURS, '--ground': ground } : COLOURS} cta={['Start a project', `${HOME}#start`]}
      links={[['Work', `${HOME}/past-work`], ['Services', `${HOME}/services`], ['AI', `${HOME}/ai-ready`], ['Blog', `${HOME}/blog`]]}
      about="Web design and development in Toronto and the GTA.">
      {children}
    </OwnShell>
  );
}

export function ProjectForm() {
  return (
    <EmailForm business="Toronto Media" fields={[
      { name: 'need', label: 'What do you need?', short: 'Needs', options: [...SERVICES.map(([n]) => n), 'Not sure yet'] },
      { name: 'who', label: 'What does your business do?', short: 'Business', placeholder: 'Bakery in Leslieville' },
      { name: 'site', label: 'Do you have a website now?', short: 'Current website', placeholder: 'Paste the address, or leave empty' },
      { name: 'when', label: 'When do you need it?', short: 'Timing', options: ['No rush', 'In the next month', 'In two or three months', 'Later this year'] },
      { name: 'notes', label: 'Anything else?', short: 'Notes', long: true, placeholder: 'What should the site do for you?' },
    ]} />
  );
}
