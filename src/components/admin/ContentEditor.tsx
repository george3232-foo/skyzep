"use client";

import { useState } from "react";

interface ContentEditorProps {
  data: Record<string, unknown>;
  onSave: (data: Record<string, unknown>) => Promise<void>;
}

function renderField(
  key: string,
  value: unknown,
  onChange: (key: string, value: unknown) => void
) {
  if (typeof value === "string") {
    if (value.length > 100) {
      return (
        <textarea
          value={value}
          onChange={(e) => onChange(key, e.target.value)}
          rows={4}
          className="w-full bg-navy-900/50 border border-navy-800/50 px-3 py-2 text-sm text-cream-100 placeholder:text-slate-500 focus:outline-none focus:border-gold-500/50 transition-colors duration-300 font-sans resize-y"
        />
      );
    }
    return (
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(key, e.target.value)}
        className="w-full bg-navy-900/50 border border-navy-800/50 px-3 py-2 text-sm text-cream-100 placeholder:text-slate-500 focus:outline-none focus:border-gold-500/50 transition-colors duration-300 font-sans"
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

  if (typeof value === "boolean") {
    return (
      <label className="flex items-center gap-3 cursor-pointer">
        <input
          type="checkbox"
          checked={value}
          onChange={(e) => onChange(key, e.target.checked)}
          className="w-4 h-4 accent-gold-500"
        />
        <span className="text-sm text-slate-400">{value ? "Yes" : "No"}</span>
      </label>
    );
  }

  if (Array.isArray(value)) {
    return (
      <div className="space-y-2">
        {value.map((item, i) => (
          <div key={i} className="flex gap-2">
            {typeof item === "string" ? (
              <input
                type="text"
                value={item}
                onChange={(e) => {
                  const newArr = [...value];
                  newArr[i] = e.target.value;
                  onChange(key, newArr);
                }}
                className="flex-1 bg-navy-900/50 border border-navy-800/50 px-3 py-2 text-sm text-cream-100 focus:outline-none focus:border-gold-500/50 transition-colors duration-300 font-sans"
              />
            ) : (
              <span className="text-xs text-slate-500 italic">
                Nested object — edit as JSON below
              </span>
            )}
            <button
              type="button"
              onClick={() => {
                const newArr = value.filter((_, j) => j !== i);
                onChange(key, newArr);
              }}
              className="px-2 text-red-400 hover:text-red-300 text-sm"
            >
              &times;
            </button>
          </div>
        ))}
        <button
          type="button"
          onClick={() => {
            const newArr = [...value, typeof value[0] === "string" ? "" : {}];
            onChange(key, newArr);
          }}
          className="text-xs text-gold-500 hover:text-gold-400"
        >
          + Add item
        </button>
      </div>
    );
  }

  if (typeof value === "object" && value !== null) {
    return (
      <textarea
        value={JSON.stringify(value, null, 2)}
        onChange={(e) => {
          try {
            onChange(key, JSON.parse(e.target.value));
          } catch {}
        }}
        rows={4}
        className="w-full bg-navy-900/50 border border-navy-800/50 px-3 py-2 text-sm text-cream-100 focus:outline-none focus:border-gold-500/50 transition-colors duration-300 font-mono resize-y"
      />
    );
  }

  return (
    <span className="text-xs text-slate-500 italic">
      Unsupported type: {typeof value}
    </span>
  );
}

export default function ContentEditor({ data, onSave }: ContentEditorProps) {
  const [formData, setFormData] = useState<Record<string, unknown>>({ ...data });
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (key: string, value: unknown) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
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

  return (
    <div className="space-y-6">
      {Object.entries(formData).map(([key, value]) => (
        <div key={key}>
          <label className="block text-xs uppercase tracking-[0.2em] text-slate-400 font-sans mb-2">
            {key}
          </label>
          {renderField(key, value, handleChange)}
        </div>
      ))}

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
