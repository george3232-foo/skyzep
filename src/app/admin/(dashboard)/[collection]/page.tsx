"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import ContentEditor from "@/components/admin/ContentEditor";
import RichListEditor from "@/components/admin/RichListEditor";

interface CollectionData {
  name: string;
  data: unknown;
  type?: string;
}

const collectionLabels: Record<string, string> = {
  "site-settings": "Site Settings",
  nav: "Navigation",
  footer: "Footer",
  services: "Main Services",
  "additional-services": "Additional Services",
  testimonials: "Testimonials",
  destinations: "Destinations",
  values: "Values",
  stats: "Statistics",
  "trust-bar": "Trust Bar",
  "process-steps": "Process Steps",
  "contact-form": "Contact Form",
  "404": "404 Page",
};

const listCollections = [
  "nav",
  "services",
  "additional-services",
  "testimonials",
  "destinations",
  "values",
  "stats",
  "trust-bar",
  "process-steps",
];

export default function CollectionEditor() {
  const params = useParams();
  const collectionName = params.collection as string;
  const [data, setData] = useState<CollectionData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await fetch(
          `/api/cms/content?collection=${collectionName}`
        );
        if (!res.ok) {
          const err = await res.json();
          throw new Error(err.error || "Failed to load data");
        }
        const result = await res.json();
        setData(result);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load data");
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, [collectionName]);

  const handleSingletonSave = async (
    formData: Record<string, unknown>
  ) => {
    const res = await fetch(
      `/api/cms/content?collection=${collectionName}`,
      {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      }
    );
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.error || "Save failed");
    }
  };

  const handleListSave = async (items: Record<string, unknown>[]) => {
    const res = await fetch(
      `/api/cms/content?collection=${collectionName}`,
      {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(items),
      }
    );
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
        <h1 className="font-serif text-2xl text-cream-100 mb-4">
          {collectionLabels[collectionName] || collectionName}
        </h1>
        <p className="text-sm text-red-400">{error}</p>
      </div>
    );
  }

  if (!data) return null;

  const isList = listCollections.includes(collectionName);

  return (
    <div>
      <h1 className="font-serif text-2xl text-cream-100 mb-2">
        {collectionLabels[collectionName] || collectionName}
      </h1>
      <p className="text-sm text-slate-400 mb-8">
        {isList ? "Edit list items below" : "Edit the fields below"}
      </p>

      {isList ? (
        <RichListEditor
          items={data.data as Record<string, unknown>[]}
          onSave={handleListSave}
          itemLabel={
            collectionLabels[collectionName]?.replace(/s$/, "") || "Item"
          }
        />
      ) : (
        <ContentEditor
          data={data.data as Record<string, unknown>}
          onSave={handleSingletonSave}
        />
      )}
    </div>
  );
}
