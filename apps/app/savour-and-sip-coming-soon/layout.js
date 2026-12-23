import { pageMeta } from '../../lib/seo';

export const metadata = pageMeta({
  title: "Savour & Sip: Coming Soon | Baltar Inc",
  absolute: true,
  description:
    "A page from Baltar Inc, a Canadian company based in Toronto.",
  path: '/savour-and-sip-coming-soon',
  index: false,
});

export default function Layout({ children }) {
  return children;
}
