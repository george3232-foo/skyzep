import Image from "next/image";
import ScrollReveal from "@/components/ui/ScrollReveal";
import Button from "@/components/ui/Button";

interface AboutSnippetProps {
  data?: {
    image: string;
    imageAlt: string;
    eyebrow: string;
    heading: string;
    paragraph1: string;
    paragraph2: string;
    ctaLabel: string;
    ctaLink: string;
  };
}

const DEFAULT_DATA = {
  image: "/images/about/about-story.jpg",
  imageAlt: "Luxury travel experience",
  eyebrow: "About SkyZep",
  heading: "A Legacy of Extraordinary Service",
  paragraph1:
    "Founded with a singular vision — to redefine luxury travel for the world's most discerning individuals — SkyZep has become the trusted concierge partner for ultra-high-net-worth clients across the globe.",
  paragraph2:
    "Every journey we craft is a testament to our unwavering commitment to discretion, excellence, and the art of personalized service.",
  ctaLabel: "Learn More About Us",
  ctaLink: "/about",
};

export default function AboutSnippet({ data = DEFAULT_DATA }: AboutSnippetProps) {
  return (
    <section className="bg-navy-900 section-padding">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        <ScrollReveal direction="left">
          <div className="relative aspect-[4/3] overflow-hidden">
            <Image
              src={data.image}
              alt={data.imageAlt}
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-navy-950/40 to-transparent" />
          </div>
        </ScrollReveal>

        <ScrollReveal direction="right" delay={0.2}>
          <span className="text-gold-500 text-xs uppercase tracking-[0.3em] font-sans">
            {data.eyebrow}
          </span>
          <h2 className="mt-4 font-serif text-3xl md:text-4xl lg:text-5xl text-cream-100 leading-tight">
            {data.heading}
          </h2>
          <p className="mt-6 text-slate-300 leading-relaxed">
            {data.paragraph1}
          </p>
          <p className="mt-4 text-slate-300 leading-relaxed">
            {data.paragraph2}
          </p>
          <div className="mt-8">
            <Button href={data.ctaLink} variant="outline">
              {data.ctaLabel}
            </Button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
