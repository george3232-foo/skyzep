"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import Image from "next/image";
import Button from "@/components/ui/Button";

interface HeroSectionProps {
  data?: {
    image: string;
    imageAlt: string;
    eyebrow: string;
    tagline: string;
    ctaLabel: string;
    ctaLink: string;
  };
}

const DEFAULT_DATA = {
  image: "/images/hero/hero-jet.jpg",
  imageAlt: "Private jet luxury travel",
  eyebrow: "Ultra-Premium Concierge",
  tagline: "Where Extraordinary Journeys Begin",
  ctaLabel: "Request a Consultation",
  ctaLink: "/contact",
};

export default function HeroSection({ data = DEFAULT_DATA }: HeroSectionProps) {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      <Image
        src={data.image}
        alt={data.imageAlt}
        fill
        className="object-cover"
        priority
        quality={90}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-navy-950/70 via-navy-950/50 to-navy-950/90" />

      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          <span className="inline-block text-gold-500 text-xs uppercase tracking-[0.4em] mb-6 font-sans">
            {data.eyebrow}
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="font-serif text-5xl md:text-7xl lg:text-8xl text-cream-100 tracking-wide leading-tight"
        >
          SKY<span className="text-gold-500">ZEP</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.7 }}
          className="mt-6 text-lg md:text-xl text-cream-100/80 font-sans max-w-xl leading-relaxed"
        >
          {data.tagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.9 }}
          className="mt-10"
        >
          <Button href={data.ctaLink} variant="outline" size="lg">
            {data.ctaLabel}
          </Button>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="text-gold-500/60" size={28} />
        </motion.div>
      </motion.div>
    </section>
  );
}
