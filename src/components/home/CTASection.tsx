import ScrollReveal from "@/components/ui/ScrollReveal";
import Button from "@/components/ui/Button";

interface CTASectionProps {
  data?: {
    eyebrow: string;
    heading: string;
    description: string;
    primaryCtaLabel: string;
    primaryCtaLink: string;
    secondaryCtaLabel: string;
    secondaryCtaLink: string;
  };
}

const DEFAULT_DATA = {
  eyebrow: "Begin Your Journey",
  heading: "Ready to Experience the Extraordinary?",
  description:
    "Let us craft a bespoke journey tailored to your every desire. Your extraordinary experience begins with a single conversation.",
  primaryCtaLabel: "Request a Consultation",
  primaryCtaLink: "/contact",
  secondaryCtaLabel: "Explore Services",
  secondaryCtaLink: "/services",
};

export default function CTASection({ data = DEFAULT_DATA }: CTASectionProps) {
  return (
    <section className="relative bg-navy-950 section-padding overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-gold-500 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gold-500 rounded-full blur-3xl" />
      </div>

      <div className="max-w-4xl mx-auto relative z-10 text-center">
        <ScrollReveal>
          <span className="text-gold-500 text-xs uppercase tracking-[0.3em] font-sans">
            {data.eyebrow}
          </span>
          <h2 className="mt-6 font-serif text-3xl md:text-5xl lg:text-6xl text-cream-100 leading-tight">
            {data.heading}
          </h2>
          <p className="mt-6 text-slate-300 text-lg max-w-2xl mx-auto leading-relaxed">
            {data.description}
          </p>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button href={data.primaryCtaLink} variant="primary" size="lg">
              {data.primaryCtaLabel}
            </Button>
            <Button href={data.secondaryCtaLink} variant="outline" size="lg">
              {data.secondaryCtaLabel}
            </Button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
