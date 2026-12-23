import { pageMeta } from '../../lib/seo';

export const metadata = pageMeta({
  title: "Consumer Pulse: Coming Soon | Baltar Inc",
  absolute: true,
  description:
    "A page from Baltar Inc, a Canadian company based in Toronto.",
  path: '/consumer-pulse-comingsoon',
  index: false,
});

export default function Layout({ children }) {
  return children;
}
