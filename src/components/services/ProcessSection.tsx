import { MessageCircle, Search, CheckCircle, Sparkles } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import SectionHeading from "@/components/ui/SectionHeading";

interface ProcessStep {
  number: string;
  title: string;
  description: string;
  icon: string;
}

interface ProcessSectionProps {
  steps?: ProcessStep[];
  sectionData?: {
    sectionLabel: string;
    sectionTitle: string;
    sectionDescription: string;
  };
}

const DEFAULT_STEPS: ProcessStep[] = [
  { number: "01", title: "Consultation", description: "We begin with an in-depth conversation to understand your preferences, requirements, and vision.", icon: "message-circle" },
  { number: "02", title: "Curation", description: "Our team handpicks the finest options tailored to your specific needs and presents them for your consideration.", icon: "search" },
  { number: "03", title: "Confirmation", description: "Once you've selected your preferences, we handle every detail of the booking and logistics.", icon: "check-circle" },
  { number: "04", title: "Experience", description: "Arrive and enjoy a flawless, extraordinary experience with our team available around the clock.", icon: "sparkles" },
];

const DEFAULT_SECTION = {
  sectionLabel: "Our Process",
  sectionTitle: "Seamless from Start to Finish",
  sectionDescription: "Four simple steps to your extraordinary experience.",
};

const iconMap: Record<string, React.ReactNode> = {
  "message-circle": <MessageCircle size={24} />,
  search: <Search size={24} />,
  "check-circle": <CheckCircle size={24} />,
  sparkles: <Sparkles size={24} />,
};

export default function ProcessSection({
  steps = DEFAULT_STEPS,
  sectionData = DEFAULT_SECTION,
}: ProcessSectionProps) {
  return (
    <section className="bg-navy-900 section-padding">
      <div className="max-w-7xl mx-auto">
        <ScrollReveal>
          <SectionHeading
            label={sectionData.sectionLabel}
            title={sectionData.sectionTitle}
            description={sectionData.sectionDescription}
          />
        </ScrollReveal>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, i) => (
            <ScrollReveal key={step.number} delay={i * 0.15}>
              <div className="relative">
                {i < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-full w-full h-px bg-gradient-to-r from-navy-700 to-transparent z-0" />
                )}
                <div className="relative z-10">
                  <div className="flex items-center gap-4 mb-4">
                    <span className="text-gold-500 font-serif text-3xl">
                      {step.number}
                    </span>
                    <div className="w-10 h-10 border border-gold-500/30 flex items-center justify-center text-gold-500">
                      {iconMap[step.icon] || <Sparkles size={24} />}
                    </div>
                  </div>
                  <h3 className="font-serif text-xl text-cream-100">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm text-slate-400 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
