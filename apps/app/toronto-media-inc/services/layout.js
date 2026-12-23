import { pageMeta } from '../../../lib/seo';

export const metadata = pageMeta({
  title: "Web Design and SEO Services in Toronto | Toronto Media Inc.",
  absolute: true,
  description:
    "Web design, SEO, AI lead generation and brand strategy for small and medium businesses across the GTA.",
  path: '/toronto-media-inc/services',
});

export default function Layout({ children }) {
  return children;
}
