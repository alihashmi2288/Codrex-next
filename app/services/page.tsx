import type { Metadata } from 'next';
import ServicesContent from './ServicesContent';

export const metadata: Metadata = {
  title: 'Services | Parallel Designs - Digital Craftsmanship',
  description: 'Explore our curated suite of digital services including web development, mobile apps, branding, and strategic marketing.',
};

export default function ServicesPage() {
  return <ServicesContent />;
}
