import type { Metadata } from 'next';
import ContactContent from './ContactContent';

export const metadata: Metadata = {
  title: 'Contact | Parallel Designs - Commission Your Vision',
  description: 'Reach out to Parallel Designs for high-stakes digital commissions. Let\'s architect your digital legacy together.',
};

export default function ContactPage() {
  return <ContactContent />;
}
