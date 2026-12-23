import { pageMeta } from '../../lib/seo';

export const metadata = pageMeta({
  title: "Contact Le Mode Co",
  absolute: true,
  description:
    "Questions about Le Mode Co fashion boxes, orders or partnerships? Contact the team.",
  path: '/le-mode-co-contact-us',
});

export default function Layout({ children }) {
  return children;
}
