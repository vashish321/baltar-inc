import { pageMeta } from '../../lib/seo';

export const metadata = pageMeta({
  title: "Zeitgeist Media: Coming Soon | Baltar Inc",
  absolute: true,
  description:
    "A page from Baltar Inc, a Canadian company based in Toronto.",
  path: '/zeitgeist-media-comingsoon',
  index: false,
});

export default function Layout({ children }) {
  return children;
}
