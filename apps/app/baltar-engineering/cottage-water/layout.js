import { pageMeta } from '../../../lib/seo';

export const metadata = pageMeta({
  title: 'Cottage Water Planning Pack | Preliminary Sizing & Layout | Baltar Inc.',
  absolute: true,
  description:
    'Preliminary water sizing workbook, editable DXF schematic, sample planning doc, and intake questionnaire for Ontario cottage owners, architects, and licensed designers.',
  path: '/baltar-engineering/cottage-water',
});

export default function Layout({ children }) {
  return children;
}
