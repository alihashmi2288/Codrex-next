import type { Metadata } from 'next';
import AnimationContent from './AnimationContent';

export const metadata: Metadata = {
  title: 'Animation | Parallel Designs - Kinetic Excellence',
  description: 'Immersive 2D and 3D motion design. We bring your vision to life with cinematic animation and high-end visual effects.',
};

export default function AnimationPage() {
  return <AnimationContent />;
}
