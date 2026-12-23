import { pageMeta } from '../../../lib/seo';

export const metadata = pageMeta({
  title: "Web Design and Development Services | Frontend Media",
  absolute: true,
  description:
    "Website design, development and the extra services available for larger projects.",
  path: '/frontend-web-design/services',
});

export default function Layout({ children }) {
  return children;
}
