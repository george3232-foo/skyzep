import type { Metadata } from "next";
import ServiceHero from "@/components/services/ServiceHero";
import ServiceBlock from "@/components/services/ServiceBlock";
import AdditionalServices from "@/components/services/AdditionalServices";
import ProcessSection from "@/components/services/ProcessSection";
import CTASection from "@/components/home/CTASection";
import { getServicesPage, getProcessSteps } from "@/lib/cms-data";
import { SERVICES } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Services | SkyZep — Private Jets, Yachts & Villas",
  description:
    "Explore SkyZep's ultra-premium concierge services: private jet charters, luxury yacht rentals, exclusive villa bookings, and bespoke lifestyle experiences.",
};

export default function ServicesPage() {
  const page = getServicesPage() as Record<string, any> | null;
  const processSteps = getProcessSteps() as any[] | null;

  return (
    <main>
      <ServiceHero data={page?.hero} />
      {SERVICES.map((service, i) => (
        <ServiceBlock
          key={service.id}
          service={service}
          index={i}
          reversed={i % 2 !== 0}
        />
      ))}
      <AdditionalServices sectionData={page?.additionalServicesSection} />
      <ProcessSection
        steps={processSteps || undefined}
        sectionData={page?.processSection}
      />
      <CTASection data={page?.cta} />
    </main>
  );
}
