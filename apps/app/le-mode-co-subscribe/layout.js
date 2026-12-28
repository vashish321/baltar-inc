import { pageMeta } from '../../lib/seo';

export const metadata = pageMeta({
  title: "Ask About a Fashion Box | Le Mode Co",
  absolute: true,
  description:
    "Ask Le Mode Co about a monthly curated fashion box. Tell us which box you like and we will write back.",
  path: '/le-mode-co-subscribe',
});

export default function Layout({ children }) {
  return children;
}
