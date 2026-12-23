import { pageMeta } from '../../../lib/seo';

export const metadata = pageMeta({
  title: "Web Design Questions Answered | Frontend Media",
  absolute: true,
  description:
    "Answers to common questions about our website packages, process and support.",
  path: '/frontend-web-design/faq',
});

export default function Layout({ children }) {
  return children;
}
