import { pageMeta } from '../../lib/seo';

export const metadata = pageMeta({
  title: "Water & Process Engineering Consulting | Baltar Consulting",
  absolute: true,
  description:
    "Water system hydraulics, P&ID design, flow meter calibration and technical reports, with cited calculations behind every deliverable.",
  path: '/baltar-engineering',
});

export default function Layout({ children }) {
  return children;
}
