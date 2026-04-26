"use client";

import { Mode } from "../lib/types";

interface ModeToggleProps {
  value: Mode;
  onChange: (mode: Mode) => void;
}

const modes: { value: Mode; label: string }[] = [
  { value: "tfidf", label: "TF-IDF" },
  { value: "embedding", label: "Embedding" },
  { value: "both", label: "Both" },
];

export default function ModeToggle({ value, onChange }: ModeToggleProps) {
  return (
    <div className="flex gap-1 bg-surface rounded-lg p-1">
      {modes.map((m) => (
        <button
          key={m.value}
          onClick={() => onChange(m.value)}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
            value === m.value
              ? "bg-primary text-white"
              : "text-gray-600 hover:text-primary"
          }`}
          type="button"
        >
          {m.label}
        </button>
      ))}
    </div>
  );
}