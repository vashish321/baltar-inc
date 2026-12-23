import { pageMeta } from '../../lib/seo';

export const metadata = pageMeta({
  title: "Get a Website Quote | Frontend Media",
  absolute: true,
  description:
    "Tell us about your website project and ask for a quote.",
  path: '/frontend-web-design-contact-us',
});

export default function Layout({ children }) {
  return children;
}
