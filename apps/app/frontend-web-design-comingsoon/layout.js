import { pageMeta } from '../../lib/seo';

export const metadata = pageMeta({
  title: "Frontend Web Design: Coming Soon | Baltar Inc",
  absolute: true,
  description:
    "A page from Baltar Inc, a Canadian company based in Toronto.",
  path: '/frontend-web-design-comingsoon',
  index: false,
});

export default function Layout({ children }) {
  return children;
}
