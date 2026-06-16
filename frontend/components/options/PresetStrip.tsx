"use client";

import { PRESETS } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface Props {
  activePreset: string | null;
  onSelect: (key: string) => void;
}

export function PresetStrip({ activePreset, onSelect }: Props) {
  return (
    <div className="flex gap-3 overflow-x-auto px-6 pb-1" role="group" aria-label="Enhancement presets">
      {PRESETS.map((preset) => (
        <button
          key={preset.key}
          onClick={() => onSelect(preset.key)}
          aria-pressed={activePreset === preset.key}
          className={cn(
            "min-w-[150px] flex-shrink-0 rounded-[14px] border px-4 py-3.5 text-left transition-all duration-200",
            activePreset === preset.key
              ? "border-[rgba(185,28,28,0.28)] bg-[rgba(185,28,28,0.06)] text-[var(--text-main)] shadow-[0_0_0_1px_rgba(185,28,28,0.08)]"
              : "border-white/6 bg-white/[0.02] text-[#9a9590] hover:border-white/12 hover:text-[var(--text-main)]"
          )}
        >
          <div className={cn(
            "text-[10px] font-semibold uppercase tracking-[0.22em]",
            activePreset === preset.key ? "text-[var(--accent)]" : "text-[#6b6560]"
          )}>
            {preset.tag}
          </div>
          <div className="mt-2 text-[14px] font-semibold">{preset.label}</div>
        </button>
      ))}
    </div>
  );
}
