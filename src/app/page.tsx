import HeroSection from "@/components/home/HeroSection";
import TrustBar from "@/components/home/TrustBar";
import ServicesPreview from "@/components/home/ServicesPreview";
import AboutSnippet from "@/components/home/AboutSnippet";
import Testimonials from "@/components/home/Testimonials";
import DestinationsShowcase from "@/components/home/DestinationsShowcase";
import CTASection from "@/components/home/CTASection";
import {
  getHomePage,
  getTrustBar,
  getServices,
  getTestimonials,
  getDestinations,
} from "@/lib/cms-data";

export default function Home() {
  const page = getHomePage() as Record<string, any> | null;
  const trustBar = getTrustBar() as any[] | null;
  const services = getServices() as any[] | null;
  const testimonials = getTestimonials() as any[] | null;
  const destinations = getDestinations() as any[] | null;

  return (
    <main>
      <HeroSection data={page?.hero} />
      <TrustBar items={trustBar || undefined} />
      <ServicesPreview
        services={services || undefined}
        sectionData={page?.servicesPreview}
      />
      <AboutSnippet data={page?.aboutSnippet} />
      <Testimonials testimonials={testimonials || undefined} />
      <DestinationsShowcase destinations={destinations || undefined} />
      <CTASection data={page?.cta} />
    </main>
  );
}
