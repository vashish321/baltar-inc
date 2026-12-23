import MetaFooter from './components/MetaStyleComponents/MetaFooter';
import HomePage from './home/HomePage';
import { facts, pageMeta, SITE_URL } from '../lib/seo';

export const metadata = pageMeta({
  title: 'Baltar Inc. | Websites, Water Engineering and Event Catering in Toronto',
  absolute: true,
  description: 'Baltar Inc. builds websites, designs water systems and caters events from Toronto. See what each business is working on now.',
  path: '/',
});

const FACTS = facts({
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: 'Baltar Inc.',
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/apple-touch-icon.png`,
      email: 'admin@baltar.ca',
      areaServed: 'Canada',
      knowsAbout: ['Web design', 'AI automation', 'Water and wastewater engineering', 'Event catering'],
      subOrganization: [
        { '@type': 'Organization', name: 'Toronto Media', url: `${SITE_URL}/toronto-media-inc` },
        { '@type': 'Organization', name: 'Baltar Consulting', url: `${SITE_URL}/baltar-engineering` },
        { '@type': 'Organization', name: 'Savour & Sip', url: `${SITE_URL}/savour-and-sip` },
        { '@type': 'Organization', name: 'Workloop', url: 'https://www.workloop.ca' },
        { '@type': 'Organization', name: 'Transac', url: `${SITE_URL}/transac` },
      ],
    },
    { '@type': 'WebSite', name: 'Baltar Inc.', url: `${SITE_URL}/`, publisher: { '@id': `${SITE_URL}/#organization` } },
  ],
});

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={FACTS} />
      <HomePage />
      <MetaFooter />
    </>
  );
}
