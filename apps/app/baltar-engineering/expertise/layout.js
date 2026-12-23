import { pageMeta } from '../../../lib/seo';

export const metadata = pageMeta({
  title: "Engineering Expertise by Discipline | Baltar Consulting",
  absolute: true,
  description:
    "What Baltar Consulting does in hydraulics, process design, instrumentation and technical documentation, with project evidence.",
  path: '/baltar-engineering/expertise',
});

export default function Layout({ children }) {
  return children;
}
