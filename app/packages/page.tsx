import type { Metadata } from 'next';
import PackagesContent from './PackagesContent';

export const metadata: Metadata = {
  title: 'Packages | Parallel Designs - Investment Portfolios',
  description: 'Explore our transparent, tiered web development packages designed for every ambition.',
};

export default function PackagesPage() {
  return <PackagesContent />;
}
