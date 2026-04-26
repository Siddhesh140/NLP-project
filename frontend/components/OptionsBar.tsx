"use client";

import { ScreenOptions, Mode } from "../lib/types";
import ModeToggle from "./ModeToggle";

interface OptionsBarProps {
  options: ScreenOptions;
  onChange: (opts: ScreenOptions) => void;
}

export default function OptionsBar({ options, onChange }: OptionsBarProps) {
  return (
    <div className="flex flex-wrap items-center gap-4 p-4 bg-surface rounded-lg">
      <div className="flex items-center gap-2">
        <span className="text-sm font-medium text-gray-600">Mode:</span>
        <ModeToggle
          value={options.mode}
          onChange={(mode: Mode) => onChange({ ...options, mode })}
        />
      </div>

      <div className="flex items-center gap-2">
        <label className="text-sm font-medium text-gray-600">Top N:</label>
        <input
          type="number"
          min={1}
          max={100}
          value={options.topN}
          onChange={(e) =>
            onChange({ ...options, topN: Math.max(1, parseInt(e.target.value) || 10) })
          }
          className="w-16 px-2 py-1 border border-gray-300 rounded-md text-sm"
        />
      </div>

      <div className="flex items-center gap-2">
        <label className="text-sm font-medium text-gray-600">Skills:</label>
        <button
          onClick={() => onChange({ ...options, skillsEnabled: !options.skillsEnabled })}
          className={`w-12 h-6 rounded-full transition-colors relative ${
            options.skillsEnabled ? "bg-primary" : "bg-gray-300"
          }`}
          type="button"
        >
          <span
            className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${
              options.skillsEnabled ? "left-7" : "left-1"
            }`}
          />
        </button>
      </div>
    </div>
  );
}