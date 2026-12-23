import { pageMeta } from '../../../lib/seo';

export const metadata = pageMeta({
  title: "Private, Club and Corporate Event Catering | Savour & Sip",
  absolute: true,
  description:
    "Catering and bar service for private dinners, club events and corporate occasions in Toronto and the GTA.",
  path: '/savour-and-sip/events',
});

export default function Layout({ children }) {
  return children;
}
