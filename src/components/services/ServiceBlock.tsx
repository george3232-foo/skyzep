import Image from "next/image";
import { Check } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { Service } from "@/types";

interface ServiceBlockProps {
  service: Service;
  index: number;
  reversed?: boolean;
}

export default function ServiceBlock({
  service,
  index,
  reversed = false,
}: ServiceBlockProps) {
  return (
    <section
      className={`section-padding ${
        index % 2 === 0 ? "bg-navy-950" : "bg-navy-900"
      }`}
    >
      <div
        className={`max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center ${
          reversed ? "lg:direction-rtl" : ""
        }`}
      >
        <ScrollReveal direction={reversed ? "right" : "left"}>
          <div className="relative aspect-[4/3] overflow-hidden">
            <Image
              src={service.image}
              alt={service.title}
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-navy-950/40 to-transparent" />
          </div>
        </ScrollReveal>

        <ScrollReveal
          direction={reversed ? "left" : "right"}
          delay={0.2}
        >
          <span className="text-gold-500 text-xs uppercase tracking-[0.3em] font-sans">
            {service.subtitle}
          </span>
          <h2 className="mt-4 font-serif text-3xl md:text-4xl text-cream-100 leading-tight">
            {service.title}
          </h2>
          <p className="mt-6 text-slate-300 leading-relaxed">
            {service.description}
          </p>
          <ul className="mt-8 space-y-3">
            {service.features.map((feature) => (
              <li key={feature} className="flex items-center gap-3">
                <Check size={16} className="text-gold-500 flex-shrink-0" />
                <span className="text-sm text-slate-300">{feature}</span>
              </li>
            ))}
          </ul>
        </ScrollReveal>
      </div>
    </section>
  );
}
