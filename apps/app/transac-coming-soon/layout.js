import { pageMeta } from '../../lib/seo';

export const metadata = pageMeta({
  title: "Transac: Coming Soon | Baltar Inc",
  absolute: true,
  description:
    "A page from Baltar Inc, a Canadian company based in Toronto.",
  path: '/transac-coming-soon',
  index: false,
});

export default function Layout({ children }) {
  return children;
}
