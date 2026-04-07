import type { Metadata } from 'next';
import MarketingContent from './MarketingContent';

export const metadata: Metadata = {
  title: 'Social Media Marketing | Parallel Designs - Strategic Digital Growth',
  description: 'Strategic growth across major platforms. We manage your presence, curate content, and build communities that turn followers into brand advocates.',
};

export default function MarketingPage() {
  return <MarketingContent />;
}
