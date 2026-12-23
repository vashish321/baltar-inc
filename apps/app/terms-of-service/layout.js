import { pageMeta } from '../../lib/seo';

export const metadata = pageMeta({
  title: "Terms of Service | Baltar Inc",
  absolute: true,
  description:
    "The terms that apply when you use Baltar Inc's website and services.",
  path: '/terms-of-service',
});

export default function Layout({ children }) {
  return children;
}
