import { Plane, Utensils, Shield, Car, Sparkles } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { ADDITIONAL_SERVICES } from "@/lib/constants";

interface AdditionalService {
  title: string;
  description: string;
  icon?: string;
}

interface AdditionalServicesProps {
  services?: AdditionalService[];
  sectionData?: {
    sectionLabel: string;
    sectionTitle: string;
    sectionDescription: string;
  };
}

const iconMap: Record<string, React.ReactNode> = {
  sparkles: <Sparkles size={20} />,
  shield: <Shield size={20} />,
  utensils: <Utensils size={20} />,
  car: <Car size={20} />,
  plane: <Plane size={20} />,
};

const titleIconMap: Record<string, React.ReactNode> = {
  "Event Planning": <Sparkles size={20} />,
  "Security & Protection": <Shield size={20} />,
  "Personal Chef": <Utensils size={20} />,
  "Ground Transportation": <Car size={20} />,
  "Wellness & Spa": <Plane size={20} />,
};

const DEFAULT_SECTION = {
  sectionLabel: "Also Available",
  sectionTitle: "Beyond the Horizon",
  sectionDescription: "Our concierge extends far beyond travel, offering a complete suite of luxury lifestyle services.",
};

export default function AdditionalServices({
  services = ADDITIONAL_SERVICES,
  sectionData = DEFAULT_SECTION,
}: AdditionalServicesProps) {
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

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <ScrollReveal key={service.title} delay={i * 0.1}>
              <div className="bg-navy-900/50 border border-navy-800/50 p-8 hover:border-gold-500/30 transition-all duration-500 group">
                <div className="w-10 h-10 border border-navy-700 flex items-center justify-center text-gold-500 group-hover:border-gold-500/50 transition-colors duration-300">
                  {iconMap[service.icon || ""] || titleIconMap[service.title] || <Sparkles size={20} />}
                </div>
                <h3 className="mt-5 font-serif text-xl text-cream-100">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm text-slate-400 leading-relaxed">
                  {service.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
