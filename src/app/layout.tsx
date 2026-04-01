import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import { getSiteSettings, getNavLinks, getFooterContent } from "@/lib/cms-data";
import { SITE_CONFIG, NAV_LINKS } from "@/lib/constants";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/layout/WhatsAppButton";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const settings = getSiteSettings() as any;
  const meta = settings?.metadata;
  return {
    title: meta?.title || "SkyZep | Luxury Concierge — Private Jets, Yachts & Villas",
    description:
      meta?.description ||
      "SkyZep provides ultra-premium concierge services for high-net-worth individuals. Private jet charters, luxury yacht rentals, and exclusive villa bookings worldwide.",
    keywords: meta?.keywords || [
      "luxury concierge",
      "private jet charter",
      "yacht rental",
      "villa rental",
      "UHNW concierge",
      "luxury travel",
    ],
    openGraph: {
      title: meta?.ogTitle || meta?.title || "SkyZep | Luxury Concierge — Private Jets, Yachts & Villas",
      description:
        meta?.ogDescription ||
        meta?.description ||
        "Where extraordinary journeys begin. Ultra-premium concierge for the world's most discerning travelers.",
      type: "website",
      locale: "en_US",
      siteName: settings?.name || "SkyZep",
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const navLinks = (getNavLinks() as any[]) || NAV_LINKS;
  const siteSettings = (getSiteSettings() as any) || SITE_CONFIG;
  const footerData = getFooterContent() as any;

  return (
    <html lang="en">
      <body
        className={`${playfair.variable} ${inter.variable} font-sans antialiased bg-navy-950 text-cream-100`}
      >
        <Navbar navLinks={navLinks} />
        {children}
        <Footer siteConfig={siteSettings} navLinks={navLinks} footerData={footerData} />
        <WhatsAppButton siteConfig={siteSettings} />
      </body>
    </html>
  );
}
