import { pageMeta } from '../../lib/seo';

export const metadata = pageMeta({
  title: "Sign Up for Consumer Pulse | Baltar Inc",
  absolute: true,
  description:
    "A page from Baltar Inc, a Canadian company based in Toronto.",
  path: '/consumer-pulse-signup',
  index: false,
});

export default function Layout({ children }) {
  return children;
}
