import { pageMeta } from '../../lib/seo';

export const metadata = pageMeta({
  title: "Curated Monthly Fashion Boxes | Le Mode Co",
  absolute: true,
  description:
    "Fashion collections and monthly curated fashion boxes from Le Mode Co.",
  path: '/le-mode-co',
});

export default function Layout({ children }) {
  return children;
}
