"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import PageEditor from "@/components/admin/PageEditor";

interface Section {
  key: string;
  label: string;
  fields: Record<string, unknown>;
}

export default function PageEditorPage() {
  const params = useParams();
  const pageName = params.page as string;
  const [sections, setSections] = useState<Section[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await fetch(`/api/cms/content/page?page=${pageName}`);
        if (!res.ok) {
          const err = await res.json();
          throw new Error(err.error || "Failed to load page data");
        }
        const result = await res.json();
        const data = result.data as Record<string, unknown>;

        const sectionList: Section[] = Object.entries(data).map(
          ([key, fields]) => ({
            key,
            label: key
              .replace(/([A-Z])/g, " $1")
              .replace(/^./, (s) => s.toUpperCase()),
            fields: fields as Record<string, unknown>,
          })
        );

        setSections(sectionList);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to load page data"
        );
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, [pageName]);

  const handleSave = async (formData: Record<string, unknown>) => {
    const res = await fetch(`/api/cms/content/page?page=${pageName}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });

    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.error || "Save failed");
    }
  };

  if (loading) {
    return (
      <div>
        <p className="text-sm text-slate-400">Loading...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div>
        <h1 className="font-serif text-2xl text-cream-100 mb-4 capitalize">
          {pageName} Page
        </h1>
        <p className="text-sm text-red-400">{error}</p>
      </div>
    );
  }

  return (
    <div>
      <h1 className="font-serif text-2xl text-cream-100 mb-2 capitalize">
        {pageName} Page Content
      </h1>
      <p className="text-sm text-slate-400 mb-8">
        Edit each section of the {pageName} page
      </p>

      <PageEditor
        sections={sections}
        subdir={pageName}
        onSave={handleSave}
      />
    </div>
  );
}
