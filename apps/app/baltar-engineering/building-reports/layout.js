import { pageMeta } from '../../../lib/seo';

export const metadata = pageMeta({
  title: 'Toronto Building Energy and Water Reporting | Baltar Consulting',
  absolute: true,
  description:
    'Toronto’s energy and water reporting by-law reaches buildings from 10,000 square feet in 2027. See if yours is included, what to report and when, and get help filing.',
  path: '/baltar-engineering/building-reports',
});

export default function Layout({ children }) {
  return children;
}
