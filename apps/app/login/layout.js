import { pageMeta } from '../../lib/seo';

export const metadata = pageMeta({
  title: "Log In | Baltar Inc",
  absolute: true,
  description:
    "A page from Baltar Inc, a Canadian company based in Toronto.",
  path: '/login',
  index: false,
});

export default function Layout({ children }) {
  return children;
}
