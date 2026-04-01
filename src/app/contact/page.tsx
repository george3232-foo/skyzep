import type { Metadata } from "next";
import Image from "next/image";
import ContactForm from "@/components/contact/ContactForm";
import ContactInfo from "@/components/contact/ContactInfo";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { getContactPage, getContactForm } from "@/lib/cms-data";

export const metadata: Metadata = {
  title: "Contact | SkyZep — Request a Consultation",
  description:
    "Contact SkyZep for ultra-premium concierge services. Private jets, luxury yachts, exclusive villas — your extraordinary journey begins here.",
};

export default function ContactPage() {
  const page = getContactPage() as Record<string, any> | null;
  const hero = page?.hero;
  const formSection = page?.formSection;
  const contactInfo = page?.contactInfo;
  const contactForm = getContactForm() as Record<string, any> | null;

  return (
    <main>
      <section className="relative h-[50vh] min-h-[350px] w-full overflow-hidden">
        <Image
          src={hero?.image || "/images/destinations/monaco.jpg"}
          alt={hero?.imageAlt || "Contact SkyZep"}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-navy-950/70 via-navy-950/50 to-navy-950" />
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
          <ScrollReveal>
            <span className="text-gold-500 text-xs uppercase tracking-[0.3em] font-sans">
              {hero?.eyebrow || "Contact Us"}
            </span>
            <h1 className="mt-4 font-serif text-4xl md:text-6xl text-cream-100 tracking-wide">
              {hero?.heading || "Begin Your Journey"}
            </h1>
            <p className="mt-6 text-lg text-cream-100/70 max-w-xl leading-relaxed font-sans">
              {hero?.subheading || "Your extraordinary experience starts with a single conversation."}
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className="bg-navy-950 section-padding">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-20">
          <div className="lg:col-span-3">
            <ScrollReveal>
              <span className="text-gold-500 text-xs uppercase tracking-[0.3em] font-sans">
                {formSection?.eyebrow || "Inquiry Form"}
              </span>
              <h2 className="mt-4 font-serif text-2xl md:text-3xl text-cream-100">
                {formSection?.heading || "Request a Consultation"}
              </h2>
              <p className="mt-3 text-sm text-slate-400 leading-relaxed">
                {formSection?.description || "Share your vision and our team will craft a bespoke experience tailored to your preferences."}
              </p>
              <div className="mt-8">
                <ContactForm
                  serviceOptions={contactForm?.serviceOptions}
                  successMessage={contactForm?.successMessage}
                />
              </div>
            </ScrollReveal>
          </div>
          <div className="lg:col-span-2">
            <ContactInfo
              heading={contactInfo?.heading}
              description={contactInfo?.description}
            />
          </div>
        </div>
      </section>
    </main>
  );
}
