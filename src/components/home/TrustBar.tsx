import ScrollReveal from "@/components/ui/ScrollReveal";

interface TrustBarItem {
  value: string;
  label: string;
}

interface TrustBarProps {
  items?: TrustBarItem[];
}

const DEFAULT_ITEMS: TrustBarItem[] = [
  { value: "500+", label: "UHNW Clients" },
  { value: "24/7", label: "Global Availability" },
  { value: "50+", label: "Destinations Worldwide" },
];

export default function TrustBar({ items = DEFAULT_ITEMS }: TrustBarProps) {
  return (
    <section className="bg-navy-900 border-y border-navy-800/50">
      <div className="max-w-7xl mx-auto px-6 py-8">
        <ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-0 md:divide-x md:divide-navy-700/50">
            {items.map((item) => (
              <div key={item.label} className="text-center md:px-8">
                <span className="text-2xl md:text-3xl font-serif text-gold-500">
                  {item.value}
                </span>
                <p className="mt-1 text-xs uppercase tracking-[0.2em] text-slate-400 font-sans">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
