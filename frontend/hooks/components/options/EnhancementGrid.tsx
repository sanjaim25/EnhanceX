// 6 option cards grid
"use client";
import { OptionCard } from "./OptionCard";
import { ENHANCEMENT_OPTIONS, type EnhancementKey } from "@/lib/constants";

interface Props {
  active: Record<EnhancementKey, boolean>;
  onToggle: (key: EnhancementKey) => void;
}

export function EnhancementGrid({ active, onToggle }: Props) {
  return (
    <div
      className="grid grid-cols-2 sm:grid-cols-3 gap-3 p-6"
      role="group"
      aria-label="Enhancement options"
    >
      {ENHANCEMENT_OPTIONS.map(opt => (
        <OptionCard
          key={opt.key}
          label={opt.label}
          desc={opt.desc}
          icon={opt.icon}
          active={active[opt.key as EnhancementKey]}
          onToggle={() => onToggle(opt.key as EnhancementKey)}
        />
      ))}
    </div>
  );
}