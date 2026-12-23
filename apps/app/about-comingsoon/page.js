import ComingSoon from '../components/ComingSoon/ComingSoon';

export const metadata = {
  title: 'About Baltar Inc.',
  description: 'Learn more about Baltar Inc. — a Canadian multi-division company.',
  robots: { index: false, follow: true },
};

export default function AboutComingSoonPage() {
  return (
    <ComingSoon
      name="About Baltar Inc."
      description="The story behind one of Canada's most ambitious multi-division companies."
    />
  );
}
