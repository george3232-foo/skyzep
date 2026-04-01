"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { Upload, X } from "lucide-react";

interface ImageUploaderProps {
  subdir?: string;
  currentImage?: string;
  onSelect: (path: string) => void;
}

export default function ImageUploader({
  subdir = "general",
  currentImage,
  onSelect,
}: ImageUploaderProps) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [preview, setPreview] = useState<string | null>(currentImage || null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setPreview(currentImage || null);
  }, [currentImage]);

  const handleUpload = async (file: File) => {
    setUploading(true);
    setError("");

    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("subdir", subdir);

      const res = await fetch("/api/cms/upload", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Upload failed");
      }

      const data = await res.json();
      setPreview(data.path);
      onSelect(data.path);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setUploading(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith("image/")) {
      handleUpload(file);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleUpload(file);
    }
  };

  return (
    <div className="space-y-3">
      {preview && (
        <div className="relative aspect-video w-full max-w-xs overflow-hidden border border-navy-800/50">
          <Image
            src={preview}
            alt="Preview"
            fill
            className="object-cover"
          />
          <button
            type="button"
            onClick={() => {
              setPreview(null);
              onSelect("");
            }}
            className="absolute top-2 right-2 w-6 h-6 bg-navy-950/80 flex items-center justify-center text-red-400 hover:text-red-300"
          >
            <X size={12} />
          </button>
        </div>
      )}

      <div
        onDrop={handleDrop}
        onDragOver={(e) => e.preventDefault()}
        onClick={() => fileInputRef.current?.click()}
        className="border border-dashed border-navy-700 p-6 text-center cursor-pointer hover:border-gold-500/30 transition-colors duration-300"
      >
        <Upload size={20} className="mx-auto text-slate-500 mb-2" />
        <p className="text-sm text-slate-400">
          {uploading ? "Uploading..." : "Drop an image here or click to browse"}
        </p>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="hidden"
        />
      </div>

      {error && <p className="text-xs text-red-400">{error}</p>}
    </div>
  );
}
