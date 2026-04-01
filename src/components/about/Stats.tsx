import ScrollReveal from "@/components/ui/ScrollReveal";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import { STATS } from "@/lib/constants";

interface Stat {
  value: number;
  suffix: string;
  label: string;
}

interface StatsProps {
  stats?: Stat[];
}

export default function Stats({ stats = STATS }: StatsProps) {
  return (
    <section className="bg-navy-950 section-padding border-y border-navy-800/30">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat, i) => (
            <ScrollReveal key={stat.label} delay={i * 0.1}>
              <div className="text-center">
                <div className="font-serif text-4xl md:text-5xl text-gold-500">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </div>
                <p className="mt-2 text-xs uppercase tracking-[0.2em] text-slate-400 font-sans">
                  {stat.label}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
