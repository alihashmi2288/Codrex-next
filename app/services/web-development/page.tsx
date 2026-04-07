import type { Metadata } from 'next';
import WebDevelopmentContent from './WebDevelopmentContent';

export const metadata: Metadata = {
  title: 'Web Development | Parallel Designs - Engineering Digital Dominance',
  description: 'High-performance digital platforms. We combine stunning aesthetic vision with technical precision to build websites that dominate the digital landscape.',
};

export default function WebDevelopmentPage() {
  return <WebDevelopmentContent />;
}
