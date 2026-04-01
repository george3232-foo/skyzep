"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Trash2, Copy, Check } from "lucide-react";
import ImageUploader from "@/components/admin/ImageUploader";

export default function ImageManager() {
  const [images, setImages] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState<string | null>(null);

  const fetchImages = async () => {
    try {
      const res = await fetch("/api/cms/images");
      const data = await res.json();
      setImages(data);
    } catch {
      console.error("Failed to load images");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchImages();
  }, []);

  const handleDelete = async (imagePath: string) => {
    if (!confirm("Are you sure you want to delete this image?")) return;

    try {
      const res = await fetch(
        `/api/cms/images?path=${encodeURIComponent(imagePath)}`,
        { method: "DELETE" }
      );
      if (res.ok) {
        setImages((prev) => prev.filter((img) => img !== imagePath));
      }
    } catch {
      console.error("Failed to delete image");
    }
  };

  const handleCopy = (imagePath: string) => {
    navigator.clipboard.writeText(imagePath);
    setCopied(imagePath);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div>
      <h1 className="font-serif text-2xl text-cream-100 mb-2">
        Image Manager
      </h1>
      <p className="text-sm text-slate-400 mb-8">
        Upload and manage images for your website
      </p>

      <div className="mb-8">
        <h2 className="text-xs uppercase tracking-[0.2em] text-gold-500 mb-4">
          Upload New Image
        </h2>
        <div className="max-w-md">
          <ImageUploader
            subdir="general"
            onSelect={() => fetchImages()}
          />
        </div>
      </div>

      <div>
        <h2 className="text-xs uppercase tracking-[0.2em] text-gold-500 mb-4">
          All Images ({images.length})
        </h2>

        {loading ? (
          <p className="text-sm text-slate-400">Loading images...</p>
        ) : images.length === 0 ? (
          <p className="text-sm text-slate-400">
            No uploaded images yet. Upload your first image above.
          </p>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {images.map((imagePath) => (
              <div
                key={imagePath}
                className="group relative bg-navy-900/30 border border-navy-800/50 overflow-hidden"
              >
                <div className="relative aspect-square">
                  <Image
                    src={imagePath}
                    alt={imagePath}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="absolute inset-0 bg-navy-950/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
                  <button
                    onClick={() => handleCopy(imagePath)}
                    className="w-9 h-9 bg-navy-800 flex items-center justify-center text-slate-300 hover:text-gold-500 transition-colors"
                    title="Copy path"
                  >
                    {copied === imagePath ? (
                      <Check size={14} />
                    ) : (
                      <Copy size={14} />
                    )}
                  </button>
                  <button
                    onClick={() => handleDelete(imagePath)}
                    className="w-9 h-9 bg-navy-800 flex items-center justify-center text-slate-300 hover:text-red-400 transition-colors"
                    title="Delete"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
                <div className="p-2">
                  <p className="text-[10px] text-slate-500 truncate">
                    {imagePath}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
