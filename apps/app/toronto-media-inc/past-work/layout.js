import { pageMeta } from '../../../lib/seo';

export const metadata = pageMeta({
  title: "Web Design Projects | Toronto Media Inc.",
  absolute: true,
  description:
    "Website and app projects by Toronto Media for Pionare Enterprises, the Ontario Clean Water Agency and U of T's Leslie Dan Faculty of Pharmacy.",
  path: '/toronto-media-inc/past-work',
});

export default function Layout({ children }) {
  return children;
}
