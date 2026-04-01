"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Send, CheckCircle } from "lucide-react";
import Button from "@/components/ui/Button";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().optional(),
  service: z.string().min(1, "Please select a service"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactFormData = z.infer<typeof contactSchema>;

const DEFAULT_SERVICES = [
  "Private Jet Charter",
  "Yacht Charter",
  "Villa Rental",
  "Event Planning",
  "Full Concierge Package",
  "Other",
];

interface ContactFormProps {
  serviceOptions?: string[];
  successMessage?: {
    heading: string;
    message: string;
  };
}

export default function ContactForm({
  serviceOptions = DEFAULT_SERVICES,
  successMessage,
}: ContactFormProps) {
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const [error, setError] = useState<string | null>(null);

  const onSubmit = async (data: ContactFormData) => {
    setError(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await res.json();

      if (!res.ok) {
        setError(result.error || "Something went wrong. Please try again.");
        return;
      }

      setSubmitted(true);
    } catch {
      setError("Network error. Please check your connection and try again.");
    }
  };

  if (submitted) {
    return (
      <div className="bg-navy-900/50 border border-navy-800/50 p-12 text-center">
        <CheckCircle size={48} className="text-gold-500 mx-auto" />
        <h3 className="mt-6 font-serif text-2xl text-cream-100">
          {successMessage?.heading || "Inquiry Received"}
        </h3>
        <p className="mt-4 text-slate-300 leading-relaxed">
          {successMessage?.message ||
            "Thank you for your interest in SkyZep. A member of our concierge team will be in touch within 24 hours."}
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-xs uppercase tracking-[0.2em] text-slate-400 font-sans mb-2">
            Full Name *
          </label>
          <input
            {...register("name")}
            className="w-full bg-navy-900/50 border border-navy-800/50 px-4 py-3 text-sm text-cream-100 placeholder:text-slate-500 focus:outline-none focus:border-gold-500/50 transition-colors duration-300 font-sans"
            placeholder="John Doe"
          />
          {errors.name && (
            <p className="mt-1 text-xs text-red-400">{errors.name.message}</p>
          )}
        </div>

        <div>
          <label className="block text-xs uppercase tracking-[0.2em] text-slate-400 font-sans mb-2">
            Email *
          </label>
          <input
            {...register("email")}
            type="email"
            className="w-full bg-navy-900/50 border border-navy-800/50 px-4 py-3 text-sm text-cream-100 placeholder:text-slate-500 focus:outline-none focus:border-gold-500/50 transition-colors duration-300 font-sans"
            placeholder="john@example.com"
          />
          {errors.email && (
            <p className="mt-1 text-xs text-red-400">{errors.email.message}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-xs uppercase tracking-[0.2em] text-slate-400 font-sans mb-2">
            Phone
          </label>
          <input
            {...register("phone")}
            type="tel"
            className="w-full bg-navy-900/50 border border-navy-800/50 px-4 py-3 text-sm text-cream-100 placeholder:text-slate-500 focus:outline-none focus:border-gold-500/50 transition-colors duration-300 font-sans"
            placeholder="+1 (555) 000-0000"
          />
        </div>

        <div>
          <label className="block text-xs uppercase tracking-[0.2em] text-slate-400 font-sans mb-2">
            Service Interest *
          </label>
          <select
            {...register("service")}
            className="w-full bg-navy-900/50 border border-navy-800/50 px-4 py-3 text-sm text-cream-100 focus:outline-none focus:border-gold-500/50 transition-colors duration-300 font-sans appearance-none"
          >
            <option value="">Select a service</option>
            {serviceOptions.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
          {errors.service && (
            <p className="mt-1 text-xs text-red-400">
              {errors.service.message}
            </p>
          )}
        </div>
      </div>

      <div>
        <label className="block text-xs uppercase tracking-[0.2em] text-slate-400 font-sans mb-2">
          Message *
        </label>
        <textarea
          {...register("message")}
          rows={5}
          className="w-full bg-navy-900/50 border border-navy-800/50 px-4 py-3 text-sm text-cream-100 placeholder:text-slate-500 focus:outline-none focus:border-gold-500/50 transition-colors duration-300 font-sans resize-none"
          placeholder="Tell us about your ideal experience..."
        />
        {errors.message && (
          <p className="mt-1 text-xs text-red-400">
            {errors.message.message}
          </p>
        )}
      </div>

      {error && (
        <div className="bg-red-500/10 border border-red-500/30 px-4 py-3 text-sm text-red-400">
          {error}
        </div>
      )}

      <Button type="submit" variant="primary" size="lg" disabled={isSubmitting}>
        {isSubmitting ? (
          "Sending..."
        ) : (
          <>
            Send Inquiry
            <Send size={14} className="ml-2" />
          </>
        )}
      </Button>
    </form>
  );
}
