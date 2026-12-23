import { pageMeta } from '../../lib/seo';

export const metadata = pageMeta({
  title: "Baltar Finance: Coming Soon | Baltar Inc",
  absolute: true,
  description:
    "A page from Baltar Inc, a Canadian company based in Toronto.",
  path: '/baltar-finance-comingsoon',
  index: false,
});

export default function Layout({ children }) {
  return children;
}
