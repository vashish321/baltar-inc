import { pageMeta } from '../../../lib/seo';

export const metadata = pageMeta({
  title: "About Savour & Sip | Event Hospitality in Ontario",
  absolute: true,
  description:
    "The team behind Savour & Sip: bartending, culinary, restaurant and event experience for Ontario events.",
  path: '/savour-and-sip/about',
});

export default function Layout({ children }) {
  return children;
}
