import { pageMeta } from '../../../lib/seo';

export const metadata = pageMeta({
  title: "Client Portal for Web Projects | Frontend Media",
  absolute: true,
  description:
    "See how clients share files, follow progress and work with us during a website project.",
  path: '/frontend-web-design/client-portal',
});

export default function Layout({ children }) {
  return children;
}
