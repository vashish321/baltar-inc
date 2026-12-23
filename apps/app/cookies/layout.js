import { pageMeta } from '../../lib/seo';

export const metadata = pageMeta({
  title: "Cookie Policy | Baltar Inc",
  absolute: true,
  description:
    "How Baltar Inc uses cookies on this website.",
  path: '/cookies',
});

export default function Layout({ children }) {
  return children;
}
