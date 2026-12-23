import { pageMeta } from '../../lib/seo';

export const metadata = pageMeta({
  title: "Contact Baltar Inc | Toronto, Canada",
  absolute: true,
  description:
    "Get in touch with Baltar Inc about engineering, web design, event catering or another project.",
  path: '/contact-us',
});

export default function Layout({ children }) {
  return children;
}
