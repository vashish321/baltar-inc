import { pageMeta } from '../../lib/seo';

export const metadata = pageMeta({
  title: "Privacy Policy | Baltar Inc",
  absolute: true,
  description:
    "How Baltar Inc collects, uses and protects your information.",
  path: '/privacy-policy',
});

export default function Layout({ children }) {
  return children;
}
