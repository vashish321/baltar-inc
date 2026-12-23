import { pageMeta } from '../../../lib/seo';

export const metadata = pageMeta({
  title: "Web Design and SEO Blog for GTA Businesses | Toronto Media Inc.",
  absolute: true,
  description:
    "Guides to web design, SEO and AI search for small and medium businesses in Toronto and the GTA.",
  path: '/toronto-media-inc/blog',
});

export default function Layout({ children }) {
  return children;
}
