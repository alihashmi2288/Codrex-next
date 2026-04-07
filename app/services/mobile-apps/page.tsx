import type { Metadata } from 'next';
import MobileAppsContent from './MobileAppsContent';

export const metadata: Metadata = {
  title: 'Mobile App Development | Parallel Designs - Native Excellence',
  description: 'Custom native iOS and Android experiences. We build high-performance applications that provide exceptional user journeys across all platforms.',
};

export default function MobileAppsPage() {
  return <MobileAppsContent />;
}
