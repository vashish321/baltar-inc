import { pageMeta } from '../../lib/seo';

export const metadata = pageMeta({
  title: "Website Design and Development | Frontend Media",
  absolute: true,
  description:
    "Website design, development and digital strategy from Frontend Media, part of Baltar Technologies.",
  path: '/frontend-web-design',
});

export default function Layout({ children }) {
  return children;
}
