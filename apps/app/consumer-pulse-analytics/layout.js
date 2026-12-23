import { pageMeta } from '../../lib/seo';

export const metadata = pageMeta({
  title: "Consumer Pulse Analytics | Baltar Inc",
  absolute: true,
  description:
    "A page from Baltar Inc, a Canadian company based in Toronto.",
  path: '/consumer-pulse-analytics',
  index: false,
});

export default function Layout({ children }) {
  return children;
}
