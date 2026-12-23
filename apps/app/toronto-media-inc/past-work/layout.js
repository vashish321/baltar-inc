import { pageMeta } from '../../../lib/seo';

export const metadata = pageMeta({
  title: "Web Design Projects | Toronto Media Inc.",
  absolute: true,
  description:
    "Selected website and digital projects from Toronto Media Inc.",
  path: '/toronto-media-inc/past-work',
});

export default function Layout({ children }) {
  return children;
}
