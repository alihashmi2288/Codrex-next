import type { Metadata } from 'next';
import BrandingContent from './BrandingContent';

export const metadata: Metadata = {
  title: 'Branding & Design | Parallel Designs - Visual Authority',
  description: 'Premium visual identities that command authority. Our designs are rooted in strategy, ensuring your brand resonates with your audience.',
};

export default function BrandingPage() {
  return <BrandingContent />;
}
