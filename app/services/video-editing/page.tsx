import type { Metadata } from 'next';
import VideoEditingContent from './VideoEditingContent';

export const metadata: Metadata = {
  title: 'Video Editing | Parallel Designs - Cinematic Post-Production',
  description: 'High-end post-production for modern brands. We transform raw footage into cinematic masterpieces with precision editing and color grading.',
};

export default function VideoEditingPage() {
  return <VideoEditingContent />;
}
