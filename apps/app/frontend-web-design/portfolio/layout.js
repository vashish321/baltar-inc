import { pageMeta } from '../../../lib/seo';

export const metadata = pageMeta({
  title: "Website Portfolio | Frontend Media",
  absolute: true,
  description:
    "Websites we have designed across different industries and business types.",
  path: '/frontend-web-design/portfolio',
});

export default function Layout({ children }) {
  return children;
}
