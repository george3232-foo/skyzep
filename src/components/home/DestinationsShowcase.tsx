import Image from "next/image";
import ScrollReveal from "@/components/ui/ScrollReveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { DESTINATIONS } from "@/lib/constants";

interface Destination {
  name: string;
  image: string;
}

interface DestinationsShowcaseProps {
  destinations?: Destination[];
}

export default function DestinationsShowcase({
  destinations = DESTINATIONS,
}: DestinationsShowcaseProps) {
  return (
    <section className="bg-navy-900 section-padding">
      <div className="max-w-7xl mx-auto">
        <ScrollReveal>
          <SectionHeading
            label="Destinations"
            title="The World's Most Coveted Escapes"
          />
        </ScrollReveal>

        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4">
          {destinations.map((dest, i) => (
            <ScrollReveal key={dest.name} delay={i * 0.1}>
              <div className="group relative aspect-[3/4] overflow-hidden cursor-pointer">
                <Image
                  src={dest.image}
                  alt={dest.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6">
                  <h3 className="font-serif text-lg md:text-xl text-cream-100">
                    {dest.name}
                  </h3>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
