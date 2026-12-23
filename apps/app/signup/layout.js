import { pageMeta } from '../../lib/seo';

export const metadata = pageMeta({
  title: "Create an Account | Baltar Inc",
  absolute: true,
  description:
    "A page from Baltar Inc, a Canadian company based in Toronto.",
  path: '/signup',
  index: false,
});

export default function Layout({ children }) {
  return children;
}
