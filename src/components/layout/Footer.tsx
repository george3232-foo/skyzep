import Link from "next/link";
import { SITE_CONFIG, NAV_LINKS } from "@/lib/constants";

interface FooterProps {
  siteConfig?: any;
  navLinks?: { label: string; href: string }[];
  footerData?: any;
}

export default function Footer({
  siteConfig = SITE_CONFIG,
  navLinks = NAV_LINKS,
  footerData,
}: FooterProps) {
  const headings = footerData?.headings || {
    navigation: "Navigation",
    contact: "Contact",
    followUs: "Follow Us",
  };
  const legalLinks = footerData?.legalLinks || [
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
  ];

  return (
    <footer className="bg-navy-950 border-t border-navy-800/50">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          <div className="lg:col-span-1">
            <Link href="/">
              <span className="font-serif text-2xl tracking-[0.15em] text-cream-100">
                SKY<span className="text-gold-500">ZEP</span>
              </span>
            </Link>
            <p className="mt-4 text-sm text-slate-400 leading-relaxed max-w-xs">
              {siteConfig.tagline}. Ultra-premium concierge services for the
              world&apos;s most discerning travelers.
            </p>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] text-gold-500 mb-6">
              {headings.navigation}
            </h4>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-400 hover:text-gold-500 transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] text-gold-500 mb-6">
              {headings.contact}
            </h4>
            <ul className="space-y-3 text-sm text-slate-400">
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="hover:text-gold-500 transition-colors duration-300"
                >
                  {siteConfig.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${siteConfig.phone}`}
                  className="hover:text-gold-500 transition-colors duration-300"
                >
                  {siteConfig.phone}
                </a>
              </li>
              <li className="text-slate-500">{siteConfig.address}</li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] text-gold-500 mb-6">
              {headings.followUs}
            </h4>
            <div className="flex gap-4">
              {[
                { label: "IG", href: siteConfig.socials?.instagram },
                { label: "LI", href: siteConfig.socials?.linkedin },
                { label: "X", href: siteConfig.socials?.twitter },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 border border-navy-700 flex items-center justify-center text-xs text-slate-400 hover:text-gold-500 hover:border-gold-500/30 transition-all duration-300 tracking-wider"
                  aria-label={social.label}
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-navy-800/50 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-500">
            &copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <div className="flex gap-6 text-xs text-slate-500">
            {legalLinks.map((link: any) => (
              <Link
                key={link.label}
                href={link.href}
                className="hover:text-gold-500 transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
