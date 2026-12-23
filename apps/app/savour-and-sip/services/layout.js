import { pageMeta } from '../../../lib/seo';

export const metadata = pageMeta({
  title: "Catering, Bar and Hospitality Services | Savour & Sip",
  absolute: true,
  description:
    "Food and beverage programs for private clubs, workplaces and events, from kitchen management to daily dining.",
  path: '/savour-and-sip/services',
});

export default function Layout({ children }) {
  return children;
}
