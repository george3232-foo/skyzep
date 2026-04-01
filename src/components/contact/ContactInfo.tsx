import { Mail, Phone, MapPin, MessageCircle } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";
import ScrollReveal from "@/components/ui/ScrollReveal";

interface ContactInfoProps {
  heading?: string;
  description?: string;
}

export default function ContactInfo({
  heading = "Get in Touch",
  description = "Our concierge team is available around the clock to assist with your luxury travel needs. Reach out through any channel below.",
}: ContactInfoProps) {
  const whatsappUrl = `https://wa.me/${SITE_CONFIG.whatsapp}?text=${encodeURIComponent(
    SITE_CONFIG.whatsappMessage
  )}`;

  return (
    <ScrollReveal direction="right" delay={0.2}>
      <div className="space-y-8">
        <div>
          <h3 className="font-serif text-2xl text-cream-100">{heading}</h3>
          <p className="mt-3 text-sm text-slate-400 leading-relaxed">
            {description}
          </p>
        </div>

        <div className="space-y-6">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 border border-navy-700 flex items-center justify-center text-gold-500 flex-shrink-0">
              <Mail size={16} />
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-slate-500 font-sans">
                Email
              </p>
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="text-sm text-cream-100 hover:text-gold-500 transition-colors duration-300"
              >
                {SITE_CONFIG.email}
              </a>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-10 h-10 border border-navy-700 flex items-center justify-center text-gold-500 flex-shrink-0">
              <Phone size={16} />
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-slate-500 font-sans">
                Phone
              </p>
              <a
                href={`tel:${SITE_CONFIG.phone}`}
                className="text-sm text-cream-100 hover:text-gold-500 transition-colors duration-300"
              >
                {SITE_CONFIG.phone}
              </a>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-10 h-10 border border-navy-700 flex items-center justify-center text-gold-500 flex-shrink-0">
              <MapPin size={16} />
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-slate-500 font-sans">
                Address
              </p>
              <p className="text-sm text-cream-100">{SITE_CONFIG.address}</p>
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-navy-800/50">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-6 py-3 bg-[#25D366]/10 border border-[#25D366]/30 text-[#25D366] text-sm hover:bg-[#25D366]/20 transition-all duration-300 font-sans"
          >
            <MessageCircle size={18} />
            Chat on WhatsApp
          </a>
        </div>
      </div>
    </ScrollReveal>
  );
}
