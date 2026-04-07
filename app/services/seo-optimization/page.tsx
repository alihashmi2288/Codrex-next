import type { Metadata } from 'next';
import SeoContent from './SeoContent';

export const metadata: Metadata = {
  title: 'SEO Optimization | Parallel Designs - Data-Driven Visibility',
  description: 'Search engine dominance through strategic optimization and targeted PPC campaigns. Drive high-intent traffic to your brand.',
};

export default function SeoServicesPage() {
  return <SeoContent />;
}
