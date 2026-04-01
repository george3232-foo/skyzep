"use client";

import { useState } from "react";
import ImageUploader from "./ImageUploader";

interface Section {
  key: string;
  label: string;
  fields: Record<string, unknown>;
}

interface PageEditorProps {
  sections: Section[];
  subdir: string;
  onSave: (data: Record<string, unknown>) => Promise<void>;
}

function renderField(
  key: string,
  value: unknown,
  subdir: string,
  onChange: (key: string, value: unknown) => void
) {
  if (/^image\d*$/i.test(key) && typeof value === "string") {
    return (
      <ImageUploader
        subdir={subdir}
        currentImage={value}
        onSelect={(path) => onChange(key, path)}
      />
    );
  }

  if (typeof value === "string") {
    if (value.length > 80) {
      return (
        <textarea
          value={value}
          onChange={(e) => onChange(key, e.target.value)}
          rows={3}
          className="w-full bg-navy-900/50 border border-navy-800/50 px-3 py-2 text-sm text-cream-100 focus:outline-none focus:border-gold-500/50 transition-colors duration-300 font-sans resize-y"
        />
      );
    }
    return (
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(key, e.target.value)}
        className="w-full bg-navy-900/50 border border-navy-800/50 px-3 py-2 text-sm text-cream-100 focus:outline-none focus:border-gold-500/50 transition-colors duration-300 font-sans"
      />
    );
  }

  if (typeof value === "number") {
    return (
      <input
        type="number"
        value={value}
        onChange={(e) => onChange(key, parseFloat(e.target.value) || 0)}
        className="w-full bg-navy-900/50 border border-navy-800/50 px-3 py-2 text-sm text-cream-100 focus:outline-none focus:border-gold-500/50 transition-colors duration-300 font-sans"
      />
    );
  }

  return (
    <span className="text-xs text-slate-500 italic">
      Unsupported type: {typeof value}
    </span>
  );
}

export default function PageEditor({
  sections,
  subdir,
  onSave,
}: PageEditorProps) {
  const [activeTab, setActiveTab] = useState(0);
  const [formData, setFormData] = useState<Record<string, unknown>>(() => {
    const data: Record<string, unknown> = {};
    for (const section of sections) {
      data[section.key] = { ...section.fields };
    }
    return data;
  });
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  const handleFieldChange = (
    sectionKey: string,
    fieldKey: string,
    value: unknown
  ) => {
    setFormData((prev) => ({
      ...prev,
      [sectionKey]: {
        ...(prev[sectionKey] as Record<string, unknown>),
        [fieldKey]: value,
      },
    }));
  };

  const handleSave = async () => {
    setSaving(true);
    setMessage("");
    try {
      await onSave(formData);
      setMessage("Saved successfully!");
      setTimeout(() => setMessage(""), 3000);
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Save failed"
      );
    } finally {
      setSaving(false);
    }
  };

  const currentSection = sections[activeTab];

  return (
    <div className="space-y-6">
      <div className="flex gap-1 border-b border-navy-800/50 overflow-x-auto">
        {sections.map((section, i) => (
          <button
            key={section.key}
            onClick={() => setActiveTab(i)}
            className={`px-4 py-3 text-xs uppercase tracking-[0.15em] whitespace-nowrap transition-colors duration-200 ${
              activeTab === i
                ? "text-gold-500 border-b-2 border-gold-500"
                : "text-slate-400 hover:text-cream-100"
            }`}
          >
            {section.label}
          </button>
        ))}
      </div>

      {currentSection && (
        <div className="space-y-4">
          {Object.entries(
            formData[currentSection.key] as Record<string, unknown>
          ).map(([fieldKey, fieldValue]) => (
            <div key={fieldKey}>
              <label className="block text-xs uppercase tracking-[0.2em] text-slate-400 font-sans mb-2">
                {fieldKey}
              </label>
              {renderField(fieldKey, fieldValue, subdir, (k, v) =>
                handleFieldChange(currentSection.key, k, v)
              )}
            </div>
          ))}
        </div>
      )}

      <div className="flex items-center gap-4 pt-4 border-t border-navy-800/50">
        <button
          onClick={handleSave}
          disabled={saving}
          className="px-6 py-2.5 text-sm uppercase tracking-[0.15em] bg-gold-500 text-navy-950 hover:bg-gold-400 disabled:opacity-50 transition-all duration-300 font-sans"
        >
          {saving ? "Saving..." : "Save Changes"}
        </button>
        {message && (
          <span
            className={`text-sm ${
              message.includes("success") ? "text-green-400" : "text-red-400"
            }`}
          >
            {message}
          </span>
        )}
      </div>
    </div>
  );
}
