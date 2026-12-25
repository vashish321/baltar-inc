import { Gilda_Display, Instrument_Sans } from 'next/font/google';
import EmailForm from '../../components/Own/EmailForm';
import OwnShell from '../../components/Own/OwnShell';
import { SERVICES } from './content';

const display = Instrument_Sans({ variable: '--display', subsets: ['latin'] });
const serif = Gilda_Display({ variable: '--serif', weight: '400', subsets: ['latin'], preload: false });
const HOME = '/toronto-media-inc';
const COLOURS = { '--ground': '#f5f5f3', '--ink': '#111112', '--soft': '#5d5d61', '--line': '#d9d9d6', '--blue': '#111112', '--press': '#45454a', '--deep': '#111112', '--weight': 500, '--track': '-0.038em', '--round': '4px' };

export default function Shell({ children, ground }) {
  return (
    <OwnShell name="Toronto Media" home={HOME} className={`${display.variable} ${serif.variable}`} colours={ground ? { ...COLOURS, '--ground': ground } : COLOURS} cta={['Start a project', `${HOME}#start`]}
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
