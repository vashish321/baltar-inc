import { pageMeta } from '../../lib/seo';

export const metadata = pageMeta({
  title: "Toronto Web Design for Small Business | Toronto Media Inc.",
  absolute: true,
  description:
    "Web design, SEO and AI lead generation for small businesses, retailers and tourism operators in Toronto and the GTA.",
  path: '/toronto-media-inc',
});

export default function Layout({ children }) {
  return children;
}
