import { pageMeta } from '../../../lib/seo';

export const metadata = pageMeta({
  title: "Website Packages and Pricing | Frontend Media",
  absolute: true,
  description:
    "Website packages and optional add-ons, with prices listed up front.",
  path: '/frontend-web-design/pricing',
});

export default function Layout({ children }) {
  return children;
}
