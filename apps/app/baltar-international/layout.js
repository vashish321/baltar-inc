import { pageMeta } from '../../lib/seo';

export const metadata = pageMeta({
  title: "Cross-Border Business Advisory | Baltar International",
  absolute: true,
  description:
    "Advice on mergers and acquisitions, global operations and entering new markets, from Toronto.",
  path: '/baltar-international',
});

export default function Layout({ children }) {
  return children;
}
