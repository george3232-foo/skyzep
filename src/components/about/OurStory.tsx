import Image from "next/image";
import ScrollReveal from "@/components/ui/ScrollReveal";

interface OurStoryProps {
  data?: {
    eyebrow: string;
    heading: string;
    image: string;
    imageAlt: string;
    paragraph1: string;
    paragraph2: string;
    paragraph3: string;
  };
}

const DEFAULT_DATA = {
  eyebrow: "Who We Are",
  heading: "Redefining Luxury Travel Since 2016",
  image: "/images/services/jet-interior.jpg",
  imageAlt: "Luxury jet interior",
  paragraph1:
    "SkyZep was born from a simple yet profound belief: that the world's most extraordinary experiences should be accessible to those who demand nothing less than perfection.",
  paragraph2:
    "Founded by a team of seasoned luxury travel professionals, we recognized that ultra-high-net-worth individuals required more than a travel agency — they needed a trusted partner who understood the nuances of discretion, the importance of personalization, and the art of making the impossible possible.",
  paragraph3:
    "Today, SkyZep serves a select clientele of over 500 distinguished individuals and families across the globe, orchestrating everything from private jet charters to exclusive villa experiences, always with the same unwavering commitment to excellence that has defined us from day one.",
};

export default function OurStory({ data = DEFAULT_DATA }: OurStoryProps) {
  return (
    <section className="bg-navy-950 section-padding">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        <ScrollReveal direction="left">
          <span className="text-gold-500 text-xs uppercase tracking-[0.3em] font-sans">
            {data.eyebrow}
          </span>
          <h2 className="mt-4 font-serif text-3xl md:text-4xl text-cream-100 leading-tight">
            {data.heading}
          </h2>
          <div className="mt-6 space-y-4 text-slate-300 leading-relaxed">
            <p>{data.paragraph1}</p>
            <p>{data.paragraph2}</p>
            <p>{data.paragraph3}</p>
          </div>
        </ScrollReveal>

        <ScrollReveal direction="right" delay={0.2}>
          <div className="relative aspect-[4/5] overflow-hidden">
            <Image
              src={data.image}
              alt={data.imageAlt}
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-navy-950/40 to-transparent" />
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
