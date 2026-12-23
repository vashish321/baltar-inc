import { pageMeta } from '../../lib/seo';

export const metadata = pageMeta({
  title: "Consumer Pulse Surveys | Baltar Inc",
  absolute: true,
  description:
    "A page from Baltar Inc, a Canadian company based in Toronto.",
  path: '/consumer-pulse-surveys',
  index: false,
});

export default function Layout({ children }) {
  return children;
}
