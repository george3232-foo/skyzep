import Image from "next/image";
import ScrollReveal from "@/components/ui/ScrollReveal";

interface ServiceHeroProps {
  data?: {
    image: string;
    imageAlt: string;
    eyebrow: string;
    heading: string;
    subheading: string;
  };
}

const DEFAULT_DATA = {
  image: "/images/hero/hero-yacht.jpg",
  imageAlt: "Luxury yacht services",
  eyebrow: "SkyZep Services",
  heading: "Our Services",
  subheading:
    "Bespoke luxury experiences crafted for the world's most discerning individuals.",
};

export default function ServiceHero({ data = DEFAULT_DATA }: ServiceHeroProps) {
  return (
    <section className="relative h-[60vh] min-h-[400px] w-full overflow-hidden">
      <Image
        src={data.image}
        alt={data.imageAlt}
        fill
        className="object-cover"
        priority
      />
      <div className="absolute inset-0 bg-gradient-to-b from-navy-950/70 via-navy-950/50 to-navy-950" />

      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
        <ScrollReveal>
          <span className="text-gold-500 text-xs uppercase tracking-[0.3em] font-sans">
            {data.eyebrow}
          </span>
          <h1 className="mt-4 font-serif text-4xl md:text-6xl text-cream-100 tracking-wide">
            {data.heading}
          </h1>
          <p className="mt-6 text-lg text-cream-100/70 max-w-xl leading-relaxed font-sans">
            {data.subheading}
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}
