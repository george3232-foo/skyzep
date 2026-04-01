export const SITE_CONFIG = {
  name: "SkyZep",
  tagline: "Where Extraordinary Journeys Begin",
  description:
    "Ultra-premium concierge services for private jets, luxury yachts, and exclusive villas worldwide.",
  email: "concierge@skyzep.com",
  phone: "+1 (800) 555-0199",
  whatsapp: "+18005550199",
  whatsappMessage:
    "Hello SkyZep, I'm interested in your luxury concierge services.",
  address: "432 Park Avenue, New York, NY 10022",
  socials: {
    instagram: "https://instagram.com/skyzep",
    linkedin: "https://linkedin.com/company/skyzep",
    twitter: "https://twitter.com/skyzep",
  },
};

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const SERVICES = [
  {
    id: "jets",
    title: "Private Jets",
    subtitle: "Aviation Excellence",
    description:
      "Access the world's finest private aircraft with bespoke charter solutions tailored to your schedule, comfort, and privacy.",
    image: "/images/services/jet.jpg",
    features: [
      "Charter Flights",
      "Empty Leg Deals",
      "Group Charters",
      "Helicopter Transfers",
      "VIP Airport Services",
    ],
  },
  {
    id: "yachts",
    title: "Luxury Yachts",
    subtitle: "Nautical Splendor",
    description:
      "Explore the world's most breathtaking coastlines aboard a curated selection of premium crewed yachts.",
    image: "/images/services/yacht.jpg",
    features: [
      "Day Charters",
      "Weekly Voyages",
      "Event Yachts",
      "Crewed Yachts",
      "Expedition Vessels",
    ],
  },
  {
    id: "villas",
    title: "Premium Villas",
    subtitle: "Exclusive Retreats",
    description:
      "Discover handpicked luxury villas and private estates in the world's most coveted destinations.",
    image: "/images/services/villa.jpg",
    features: [
      "Beachfront Villas",
      "Mountain Retreats",
      "City Penthouses",
      "Private Islands",
      "Estate Properties",
    ],
  },
];

export const TESTIMONIALS = [
  {
    quote:
      "SkyZep transformed our anniversary into an unforgettable journey. From the private jet to the secluded villa in Santorini, every detail was impeccable.",
    name: "Alexandra M.",
    title: "Private Client",
  },
  {
    quote:
      "The level of discretion and excellence SkyZep provides is unmatched. They've been our go-to concierge for over five years now.",
    name: "Jonathan R.",
    title: "Family Office Director",
  },
  {
    quote:
      "When we needed a last-minute yacht charter for a corporate event, SkyZep delivered beyond expectations in under 48 hours.",
    name: "Sarah L.",
    title: "CEO, Private Equity Firm",
  },
];

export const DESTINATIONS = [
  { name: "Dubai", image: "/images/destinations/dubai.jpg" },
  { name: "Monaco", image: "/images/destinations/monaco.jpg" },
  { name: "Maldives", image: "/images/destinations/maldives.jpg" },
  { name: "Santorini", image: "/images/destinations/santorini.jpg" },
];

export const VALUES = [
  {
    title: "Discretion",
    description:
      "Absolute privacy and confidentiality are the foundation of every interaction. Your trust is sacred.",
    icon: "shield",
  },
  {
    title: "Excellence",
    description:
      "We pursue perfection in every detail, ensuring each experience exceeds the highest expectations.",
    icon: "star",
  },
  {
    title: "Global Reach",
    description:
      "With partners across 50+ destinations, we deliver seamless luxury experiences worldwide.",
    icon: "globe",
  },
  {
    title: "Personalization",
    description:
      "Every journey is crafted uniquely for you, reflecting your individual preferences and desires.",
    icon: "heart",
  },
];

export const STATS = [
  { value: 500, suffix: "+", label: "UHNW Clients" },
  { value: 50, suffix: "+", label: "Destinations" },
  { value: 24, suffix: "/7", label: "Availability" },
  { value: 10, suffix: "+", label: "Years of Excellence" },
];

export const ADDITIONAL_SERVICES = [
  { title: "Event Planning", description: "Bespoke events in extraordinary venues worldwide." },
  { title: "Security & Protection", description: "Discreet executive protection and risk assessment." },
  { title: "Personal Chef", description: "World-class private chefs for any occasion." },
  { title: "Ground Transportation", description: "Luxury vehicles and chauffeur services globally." },
  { title: "Wellness & Spa", description: "Exclusive spa treatments and wellness retreats." },
];
