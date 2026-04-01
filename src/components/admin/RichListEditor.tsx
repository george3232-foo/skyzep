"use client";

import { useState } from "react";

interface RichListEditorProps {
  items: Record<string, unknown>[];
  onSave: (items: Record<string, unknown>[]) => Promise<void>;
  itemLabel?: string;
}

function renderInput(
  key: string,
  value: unknown,
  onChange: (key: string, value: unknown) => void
) {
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

  if (Array.isArray(value)) {
    return (
      <div className="space-y-2">
        {value.map((item, i) => (
          <div key={i} className="flex gap-2">
            <input
              type="text"
              value={typeof item === "string" ? item : JSON.stringify(item)}
              onChange={(e) => {
                const newArr = [...value];
                newArr[i] = typeof item === "string" ? e.target.value : e.target.value;
                onChange(key, newArr);
              }}
              className="flex-1 bg-navy-900/50 border border-navy-800/50 px-3 py-2 text-sm text-cream-100 focus:outline-none focus:border-gold-500/50 transition-colors duration-300 font-sans"
            />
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
          onClick={() => onChange(key, [...value, ""])}
          className="text-xs text-gold-500 hover:text-gold-400"
        >
          + Add item
        </button>
      </div>
    );
  }

  return (
    <span className="text-xs text-slate-500 italic">
      Unsupported type: {typeof value}
    </span>
  );
}

export default function RichListEditor({
  items,
  onSave,
  itemLabel = "Item",
}: RichListEditorProps) {
  const [formData, setFormData] = useState<Record<string, unknown>[]>([
    ...items.map((item) => ({ ...item })),
  ]);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  const handleFieldChange = (
    index: number,
    key: string,
    value: unknown
  ) => {
    setFormData((prev) => {
      const updated = [...prev];
      updated[index] = { ...updated[index], [key]: value };
      return updated;
    });
  };

  const handleAdd = () => {
    if (formData.length === 0) return;
    const template: Record<string, unknown> = {};
    for (const [key, value] of Object.entries(formData[0])) {
      if (typeof value === "string") template[key] = "";
      else if (typeof value === "number") template[key] = 0;
      else if (Array.isArray(value)) template[key] = [""];
      else template[key] = "";
    }
    setFormData((prev) => [...prev, template]);
  };

  const handleRemove = (index: number) => {
    setFormData((prev) => prev.filter((_, i) => i !== index));
  };

  const handleMove = (index: number, direction: "up" | "down") => {
    const target = direction === "up" ? index - 1 : index + 1;
    if (target < 0 || target >= formData.length) return;
    setFormData((prev) => {
      const updated = [...prev];
      [updated[index], updated[target]] = [updated[target], updated[index]];
      return updated;
    });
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
      {formData.map((item, index) => (
        <div
          key={index}
          className="bg-navy-900/30 border border-navy-800/50 p-6 space-y-4"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs uppercase tracking-[0.2em] text-gold-500 font-sans">
              {itemLabel} #{index + 1}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => handleMove(index, "up")}
                disabled={index === 0}
                className="px-2 py-1 text-xs text-slate-400 hover:text-cream-100 disabled:opacity-30"
              >
                ↑
              </button>
              <button
                type="button"
                onClick={() => handleMove(index, "down")}
                disabled={index === formData.length - 1}
                className="px-2 py-1 text-xs text-slate-400 hover:text-cream-100 disabled:opacity-30"
              >
                ↓
              </button>
              <button
                type="button"
                onClick={() => handleRemove(index)}
                className="px-2 py-1 text-xs text-red-400 hover:text-red-300"
              >
                Remove
              </button>
            </div>
          </div>

          {Object.entries(item).map(([key, value]) => (
            <div key={key}>
              <label className="block text-[11px] uppercase tracking-[0.15em] text-slate-500 font-sans mb-1">
                {key}
              </label>
              {renderInput(key, value, (k, v) =>
                handleFieldChange(index, k, v)
              )}
            </div>
          ))}
        </div>
      ))}

      <button
        type="button"
        onClick={handleAdd}
        className="w-full py-3 border border-dashed border-navy-700 text-sm text-slate-400 hover:text-gold-500 hover:border-gold-500/30 transition-colors duration-300"
      >
        + Add {itemLabel}
      </button>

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
