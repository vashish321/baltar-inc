import { pageMeta } from '../../lib/seo';

export const metadata = pageMeta({
  title: "Le Mode Co: Coming Soon | Baltar Inc",
  absolute: true,
  description:
    "A page from Baltar Inc, a Canadian company based in Toronto.",
  path: '/le-mode-co-comingsoon',
  index: false,
});

export default function Layout({ children }) {
  return children;
}
