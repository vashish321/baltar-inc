import { pageMeta } from '../../lib/seo';

export const metadata = pageMeta({
  title: "Cre8ive Studio: Coming Soon | Baltar Inc",
  absolute: true,
  description:
    "A page from Baltar Inc, a Canadian company based in Toronto.",
  path: '/cre8ive-studio-comingsoon',
  index: false,
});

export default function Layout({ children }) {
  return children;
}
