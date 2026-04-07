import type { Metadata } from "next";
import HomeHero from "@/src/components/HomeHero";
import AgencyIntro from "@/src/components/AgencyIntro";
import Expertise from "@/src/components/Expertise";
import Pricing from "@/src/components/Pricing";

export const metadata: Metadata = {
  title: 'Parallel Designs | Premium Digital Arts & Development Agency',
  description: 'Experience high-end digital craftsmanship. Parallel Designs specializes in luxury web development, strategic branding, and immersive 3D experiences.',
};

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <AgencyIntro />
      <Expertise />
      <Pricing />
    </>
  );
}
