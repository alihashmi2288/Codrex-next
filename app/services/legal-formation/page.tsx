import type { Metadata } from 'next';
import LegalFormationContent from './LegalFormationContent';

export const metadata: Metadata = {
  title: 'Legal & Formation | Parallel Designs - Corporate Integrity',
  description: 'Comprehensive legal support for modern brands. We handle trademark registration and LLC formation to secure your corporate legacy.',
};

export default function LegalServicesPage() {
  return <LegalFormationContent />;
}
