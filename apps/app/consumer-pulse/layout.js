import { pageMeta } from '../../lib/seo';

export const metadata = pageMeta({
  title: "Consumer Pulse News | Baltar Inc",
  absolute: true,
  description:
    "A page from Baltar Inc, a Canadian company based in Toronto.",
  path: '/consumer-pulse',
  index: false,
});

export default function Layout({ children }) {
  return children;
}
