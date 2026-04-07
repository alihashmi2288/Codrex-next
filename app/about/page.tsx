import type { Metadata } from 'next';
import AboutContent from './AboutContent';

export const metadata: Metadata = {
  title: 'About | Parallel Designs - The Digital Atelier',
  description: 'Learn about Parallel Designs, a high-end digital agency dedicated to architectural precision and luxury digital craftsmanship.',
};

export default function AboutPage() {
  return <AboutContent />;
}
