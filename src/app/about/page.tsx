import type { Metadata } from "next";
import AboutHero from "@/components/about/AboutHero";
import OurStory from "@/components/about/OurStory";
import Values from "@/components/about/Values";
import Stats from "@/components/about/Stats";
import CTASection from "@/components/home/CTASection";
import { getAboutPage, getStats } from "@/lib/cms-data";

export const metadata: Metadata = {
  title: "About | SkyZep — Luxury Concierge",
  description:
    "Learn about SkyZep's story, values, and commitment to delivering extraordinary luxury travel experiences for the world's most discerning individuals.",
};

export default function AboutPage() {
  const page = getAboutPage() as Record<string, any> | null;
  const stats = getStats() as any[] | null;

  return (
    <main>
      <AboutHero data={page?.hero} />
      <OurStory data={page?.ourStory} />
      <Values sectionData={page?.valuesSection} />
      <Stats stats={stats || undefined} />
      <CTASection data={page?.cta} />
    </main>
  );
}
