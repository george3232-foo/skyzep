import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { SERVICES } from "@/lib/constants";

interface Service {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
}

interface ServicesPreviewProps {
  services?: Service[];
  sectionData?: {
    sectionLabel: string;
    sectionTitle: string;
    sectionDescription: string;
    ctaText: string;
  };
}

const DEFAULT_SECTION = {
  sectionLabel: "Our Services",
  sectionTitle: "Curated Luxury, Delivered Flawlessly",
  sectionDescription:
    "From private aviation to secluded villas, we orchestrate extraordinary experiences for the world's most discerning individuals.",
  ctaText: "Discover More",
};

export default function ServicesPreview({
  services = SERVICES,
  sectionData = DEFAULT_SECTION,
}: ServicesPreviewProps) {
  return (
    <section className="bg-navy-950 section-padding">
      <div className="max-w-7xl mx-auto">
        <ScrollReveal>
          <SectionHeading
            label={sectionData.sectionLabel}
            title={sectionData.sectionTitle}
            description={sectionData.sectionDescription}
          />
        </ScrollReveal>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <ScrollReveal key={service.id} delay={i * 0.15}>
              <Link href="/services" className="group block">
                <div className="relative aspect-[3/4] overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/30 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                    <span className="text-xs uppercase tracking-[0.3em] text-gold-500 font-sans">
                      {service.subtitle}
                    </span>
                    <h3 className="mt-2 font-serif text-2xl md:text-3xl text-cream-100">
                      {service.title}
                    </h3>
                    <p className="mt-3 text-sm text-slate-300 leading-relaxed line-clamp-2">
                      {service.description}
                    </p>
                    <div className="mt-4 flex items-center gap-2 text-gold-500 text-sm font-sans opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
                      {sectionData.ctaText}
                      <ArrowUpRight size={14} />
                    </div>
                  </div>
                </div>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
