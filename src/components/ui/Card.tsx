import { cn } from "@/lib/utils";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}

export default function Card({
  children,
  className = "",
  hover = true,
}: CardProps) {
  return (
    <div
      className={cn(
        "bg-navy-800/50 border border-navy-700/50 rounded-lg overflow-hidden",
        hover &&
          "transition-all duration-500 hover:border-gold-500/30 hover:shadow-lg hover:shadow-gold-500/5 hover:-translate-y-1",
        className
      )}
    >
      {children}
    </div>
  );
}
