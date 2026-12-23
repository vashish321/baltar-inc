import { pageMeta } from '../../../lib/seo';

export const metadata = pageMeta({
  title: "Engineering Services: Hydraulics, P&ID and Metering | Baltar Consulting",
  absolute: true,
  description:
    "Fixed-scope engineering: EPANET hydraulic analysis, ISA-5.1 P&ID packages, flow meter calibration and regulatory submissions.",
  path: '/baltar-engineering/services',
});

export default function Layout({ children }) {
  return children;
}
