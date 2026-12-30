import { pageMeta } from '../../../lib/seo';

export const metadata = pageMeta({
  title: 'Private Sewage Plant Exceedance Data Support | Baltar Inc.',
  absolute: true,
  description:
    'Organize lab results, flow logs, discrepancies, and compliance timelines into a traceable package supporting your operator and licensed P.Eng. review.',
  path: '/baltar-engineering/plant-records',
});

export default function Layout({ children }) {
  return children;
}
