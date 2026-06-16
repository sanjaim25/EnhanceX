"use client";

import { SCALE_OPTIONS, type ScaleOption } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface Props {
  value: ScaleOption;
  onChange: (value: ScaleOption) => void;
}

export function ScaleSelector({ value, onChange }: Props) {
  return (
    <div className="px-6 pb-6">
      <div className="mb-3 flex items-end justify-between gap-3">
        <div>
          <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#6b6560]">Output scale</div>
          <div className="mt-1 text-[13px] text-[#9a9590]">Choose how aggressively the engine rebuilds detail.</div>
        </div>
      </div>

      <div className="grid gap-2 sm:grid-cols-2">
        {SCALE_OPTIONS.map((option) => (
          <button
            key={option.value}
            onClick={() => onChange(option.value)}
            aria-pressed={value === option.value}
            className={cn(
              "rounded-[14px] border px-4 py-3 text-left transition-all duration-200",
              value === option.value
                ? "border-[rgba(185,28,28,0.28)] bg-[rgba(185,28,28,0.06)] text-[var(--text-main)]"
                : "border-white/6 bg-white/[0.02] text-[#9a9590] hover:border-white/12 hover:text-[var(--text-main)]"
            )}
          >
            <div className="text-[13px] font-semibold uppercase tracking-[0.12em]">{option.label}</div>
          </button>
        ))}
      </div>
    </div>
  );
}
