import { pageMeta } from '../../../lib/seo';

export const metadata = pageMeta({
  title: "Engineering Projects: Pipelines, P&ID, Flow Meters | Baltar Consulting",
  absolute: true,
  description:
    "Selected water, process and instrumentation projects, each with its method, findings and the standards applied.",
  path: '/baltar-engineering/projects',
});

export default function Layout({ children }) {
  return children;
}
