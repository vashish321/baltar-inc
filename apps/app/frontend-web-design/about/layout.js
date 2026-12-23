import { pageMeta } from '../../../lib/seo';

export const metadata = pageMeta({
  title: "About Our Web Design Team | Frontend Media",
  absolute: true,
  description:
    "How Baltar Technologies builds websites for professionals and small businesses, from design to launch.",
  path: '/frontend-web-design/about',
});

export default function Layout({ children }) {
  return children;
}
