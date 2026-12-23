import { pageMeta } from '../../lib/seo';

export const metadata = pageMeta({
  title: "VR Eyewear and Accessories | Baltar Inc",
  absolute: true,
  description:
    "Eyewear and leather accessories from VR, with a virtual try-on.",
  path: '/vr',
});

export default function Layout({ children }) {
  return children;
}
