import ComingSoon from '../components/ComingSoon/ComingSoon';

export const metadata = {
  title: 'Careers — Baltar Inc.',
  description: 'Join the Baltar Inc. team.',
  robots: { index: false, follow: true },
};

export default function CareersComingSoonPage() {
  return (
    <ComingSoon
      name="Careers"
      description="We are building something exceptional. Opportunities across technology, hospitality, fashion, and consultancy — coming soon."
    />
  );
}
