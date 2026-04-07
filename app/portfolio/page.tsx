import type { Metadata } from 'next';
import PortfolioContent from './PortfolioContent';

export const metadata: Metadata = {
  title: 'Portfolio | Parallel Designs - Digital Masterpieces',
  description: 'Explore our curated archive of high-end digital projects, where precision meets artistic vision.',
};

export default function PortfolioPage() {
  return <PortfolioContent />;
}
