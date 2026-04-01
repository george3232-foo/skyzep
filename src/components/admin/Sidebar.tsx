"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  FileText,
  Image as ImageIcon,
  LogOut,
  Settings,
  List,
  ChevronRight,
} from "lucide-react";

const collections = [
  { name: "site-settings", label: "Site Settings", icon: Settings },
  { name: "nav", label: "Navigation", icon: List },
  { name: "footer", label: "Footer", icon: FileText },
  { name: "services", label: "Main Services", icon: List },
  { name: "additional-services", label: "Additional Services", icon: List },
  { name: "testimonials", label: "Testimonials", icon: List },
  { name: "destinations", label: "Destinations", icon: List },
  { name: "values", label: "Values", icon: List },
  { name: "stats", label: "Statistics", icon: List },
  { name: "trust-bar", label: "Trust Bar", icon: List },
  { name: "process-steps", label: "Process Steps", icon: List },
  { name: "contact-form", label: "Contact Form", icon: FileText },
  { name: "404", label: "404 Page", icon: FileText },
];

const pages = [
  { name: "home", label: "Home Page" },
  { name: "services", label: "Services Page" },
  { name: "about", label: "About Page" },
  { name: "contact", label: "Contact Page" },
];

export default function Sidebar() {
  const pathname = usePathname();

  const handleLogout = async () => {
    await fetch("/api/cms/auth", { method: "DELETE" });
    window.location.href = "/admin/login";
  };

  return (
    <aside className="w-64 min-h-screen bg-navy-950 border-r border-navy-800/50 flex flex-col">
      <div className="p-6 border-b border-navy-800/50">
        <Link href="/admin">
          <span className="font-serif text-xl tracking-[0.15em] text-cream-100">
            CMS
          </span>
          <span className="text-gold-500 font-serif text-xl">Panel</span>
        </Link>
      </div>

      <nav className="flex-1 overflow-y-auto p-4 space-y-1">
        <Link
          href="/admin"
          className={`flex items-center gap-3 px-3 py-2.5 text-sm transition-colors duration-200 ${
            pathname === "/admin"
              ? "bg-gold-500/10 text-gold-500"
              : "text-slate-400 hover:text-cream-100 hover:bg-navy-900/50"
          }`}
        >
          <LayoutDashboard size={16} />
          Dashboard
        </Link>

        <div className="pt-4">
          <p className="px-3 text-[10px] uppercase tracking-[0.2em] text-slate-500 mb-2">
            Collections
          </p>
          {collections.map((item) => {
            const isActive = pathname === `/admin/${item.name}`;
            const Icon = item.icon;
            return (
              <Link
                key={item.name}
                href={`/admin/${item.name}`}
                className={`flex items-center gap-3 px-3 py-2 text-sm transition-colors duration-200 ${
                  isActive
                    ? "bg-gold-500/10 text-gold-500"
                    : "text-slate-400 hover:text-cream-100 hover:bg-navy-900/50"
                }`}
              >
                <Icon size={14} />
                <span className="flex-1">{item.label}</span>
                <ChevronRight size={12} className="opacity-50" />
              </Link>
            );
          })}
        </div>

        <div className="pt-4">
          <p className="px-3 text-[10px] uppercase tracking-[0.2em] text-slate-500 mb-2">
            Pages
          </p>
          {pages.map((item) => {
            const isActive = pathname === `/admin/pages/${item.name}`;
            return (
              <Link
                key={item.name}
                href={`/admin/pages/${item.name}`}
                className={`flex items-center gap-3 px-3 py-2 text-sm transition-colors duration-200 ${
                  isActive
                    ? "bg-gold-500/10 text-gold-500"
                    : "text-slate-400 hover:text-cream-100 hover:bg-navy-900/50"
                }`}
              >
                <FileText size={14} />
                <span className="flex-1">{item.label}</span>
                <ChevronRight size={12} className="opacity-50" />
              </Link>
            );
          })}
        </div>

        <div className="pt-4">
          <p className="px-3 text-[10px] uppercase tracking-[0.2em] text-slate-500 mb-2">
            Media
          </p>
          <Link
            href="/admin/images"
            className={`flex items-center gap-3 px-3 py-2 text-sm transition-colors duration-200 ${
              pathname === "/admin/images"
                ? "bg-gold-500/10 text-gold-500"
                : "text-slate-400 hover:text-cream-100 hover:bg-navy-900/50"
            }`}
          >
            <ImageIcon size={14} />
            <span className="flex-1">Image Manager</span>
            <ChevronRight size={12} className="opacity-50" />
          </Link>
        </div>
      </nav>

      <div className="p-4 border-t border-navy-800/50">
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-3 py-2.5 text-sm text-slate-400 hover:text-red-400 hover:bg-navy-900/50 w-full transition-colors duration-200"
        >
          <LogOut size={16} />
          Logout
        </button>
      </div>
    </aside>
  );
}
