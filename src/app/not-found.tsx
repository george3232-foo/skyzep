import Button from "@/components/ui/Button";
import { getNotFoundContent } from "@/lib/cms-data";

export default function NotFound() {
  const data = getNotFoundContent() as Record<string, any> | null;

  return (
    <div className="min-h-screen bg-navy-950 flex items-center justify-center px-6">
      <div className="text-center">
        <span className="font-serif text-8xl md:text-9xl text-gold-500/20">
          {data?.number || "404"}
        </span>
        <h1 className="mt-4 font-serif text-3xl md:text-4xl text-cream-100">
          {data?.heading || "Page Not Found"}
        </h1>
        <p className="mt-4 text-slate-400 max-w-md mx-auto leading-relaxed">
          {data?.description ||
            "The page you're looking for doesn't exist or has been moved. Let's get you back on track."}
        </p>
        <div className="mt-8">
          <Button href={data?.ctaLink || "/"} variant="primary">
            {data?.ctaLabel || "Return Home"}
          </Button>
        </div>
      </div>
    </div>
  );
}
