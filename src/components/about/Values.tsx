import { Shield, Star, Globe, Heart } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { VALUES } from "@/lib/constants";

interface ValuesProps {
  sectionData?: {
    sectionLabel: string;
    sectionTitle: string;
  };
}

const iconMap: Record<string, React.ReactNode> = {
  shield: <Shield size={24} />,
  star: <Star size={24} />,
  globe: <Globe size={24} />,
  heart: <Heart size={24} />,
};

const DEFAULT_SECTION = {
  sectionLabel: "Our Values",
  sectionTitle: "The Principles That Guide Us",
};

export default function Values({ sectionData = DEFAULT_SECTION }: ValuesProps) {
  return (
    <section className="bg-navy-900 section-padding">
      <div className="max-w-7xl mx-auto">
        <ScrollReveal>
          <SectionHeading
            label={sectionData.sectionLabel}
            title={sectionData.sectionTitle}
          />
        </ScrollReveal>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {VALUES.map((value, i) => (
            <ScrollReveal key={value.title} delay={i * 0.1}>
              <div className="text-center group">
                <div className="w-16 h-16 mx-auto border border-navy-700 flex items-center justify-center text-gold-500 group-hover:border-gold-500/50 transition-colors duration-300">
                  {iconMap[value.icon]}
                </div>
                <h3 className="mt-6 font-serif text-xl text-cream-100">
                  {value.title}
                </h3>
                <p className="mt-3 text-sm text-slate-400 leading-relaxed">
                  {value.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
