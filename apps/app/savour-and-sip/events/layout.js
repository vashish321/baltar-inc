import { pageMeta } from '../../../lib/seo';

export const metadata = pageMeta({
  title: "Event Catering, Bar and Hospitality Services | Savour & Sip",
  absolute: true,
  description:
    "Catering, bar service and staff for private dinners, weddings, clubs, offices and company events in Toronto and the GTA.",
  path: '/savour-and-sip/events',
});

export default function Layout({ children }) {
  return children;
}
