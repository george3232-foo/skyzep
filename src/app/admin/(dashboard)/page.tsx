import Link from "next/link";
import {
  listCollections,
  listPages,
  getCollection,
  getPageContent,
} from "@/lib/cms";

export default async function AdminDashboard() {
  const collections = listCollections();
  const pages = listPages();

  return (
    <div>
      <h1 className="font-serif text-3xl text-cream-100 mb-2">Dashboard</h1>
      <p className="text-sm text-slate-400 mb-8">
        Manage your SkyZep website content
      </p>

      <div className="mb-10">
        <h2 className="text-xs uppercase tracking-[0.2em] text-gold-500 mb-4">
          Content Collections
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {collections.map((collection) => {
            const data = getCollection(collection.name);
            const count = Array.isArray(data) ? data.length : null;
            return (
              <Link
                key={collection.name}
                href={`/admin/${collection.name}`}
                className="bg-navy-900/30 border border-navy-800/50 p-5 hover:border-gold-500/30 transition-all duration-300 group"
              >
                <h3 className="text-sm text-cream-100 group-hover:text-gold-500 transition-colors">
                  {collection.name}
                </h3>
                <div className="mt-2 flex items-center justify-between">
                  <span className="text-xs text-slate-500 capitalize">
                    {collection.type}
                  </span>
                  {count !== null && (
                    <span className="text-xs text-gold-500/70">
                      {count} {count === 1 ? "item" : "items"}
                    </span>
                  )}
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      <div className="mb-10">
        <h2 className="text-xs uppercase tracking-[0.2em] text-gold-500 mb-4">
          Page Content
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {pages.map((page) => {
            const data = getPageContent(page) as Record<string, unknown> | null;
            const sectionCount = data ? Object.keys(data).length : 0;
            return (
              <Link
                key={page}
                href={`/admin/pages/${page}`}
                className="bg-navy-900/30 border border-navy-800/50 p-5 hover:border-gold-500/30 transition-all duration-300 group"
              >
                <h3 className="text-sm text-cream-100 group-hover:text-gold-500 transition-colors capitalize">
                  {page} Page
                </h3>
                <span className="text-xs text-slate-500">
                  {sectionCount} sections
                </span>
              </Link>
            );
          })}
        </div>
      </div>

      <div>
        <h2 className="text-xs uppercase tracking-[0.2em] text-gold-500 mb-4">
          Quick Actions
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <Link
            href="/admin/images"
            className="bg-navy-900/30 border border-navy-800/50 p-5 hover:border-gold-500/30 transition-all duration-300 group"
          >
            <h3 className="text-sm text-cream-100 group-hover:text-gold-500 transition-colors">
              Image Manager
            </h3>
            <span className="text-xs text-slate-500">
              Upload and manage images
            </span>
          </Link>
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-navy-900/30 border border-navy-800/50 p-5 hover:border-gold-500/30 transition-all duration-300 group"
          >
            <h3 className="text-sm text-cream-100 group-hover:text-gold-500 transition-colors">
              View Site
            </h3>
            <span className="text-xs text-slate-500">
              Open the live website
            </span>
          </a>
        </div>
      </div>
    </div>
  );
}
