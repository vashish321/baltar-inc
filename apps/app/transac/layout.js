import { pageMeta } from '../../lib/seo';

export const metadata = pageMeta({
  title: "Digital Receipts and Loyalty for Retailers | Transac",
  absolute: true,
  description:
    "Transac turns each purchase into a secure digital receipt and brings loyalty rewards into one place for merchants and shoppers.",
  path: '/transac',
});

export default function Layout({ children }) {
  return children;
}
