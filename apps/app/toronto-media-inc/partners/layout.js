import { pageMeta } from '../../../lib/seo';

export const metadata = pageMeta({
  title: "Technology and Partnership Programs | Toronto Media Inc.",
  absolute: true,
  description:
    "The platforms Toronto Media Inc. builds on, and how to work with us as a partner.",
  path: '/toronto-media-inc/partners',
});

export default function Layout({ children }) {
  return children;
}
