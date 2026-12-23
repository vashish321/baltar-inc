import { pageMeta } from '../../../lib/seo';

export const metadata = pageMeta({
  title: "Event Catering Menus | Savour & Sip",
  absolute: true,
  description:
    "Customizable event menus with vegan, halal and gluten-free options from Savour & Sip.",
  path: '/savour-and-sip/menu',
});

export default function Layout({ children }) {
  return children;
}
