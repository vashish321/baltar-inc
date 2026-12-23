import { pageMeta } from '../../lib/seo';

export const metadata = pageMeta({
  title: "Digital Receipts for Canadian Shops | Transac",
  absolute: true,
  description:
    "Transac is building digital receipts for Canadian shops: one tap to pay, and the receipt is on your phone. Ask for early access.",
  path: '/transac',
});

export default function Layout({ children }) {
  return children;
}
