"use client";

import {
  Check,
  Expand,
  Focus,
  Palette,
  ScanFace,
  Star,
  Wind,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface Props {
  label: string;
  desc: string;
  icon: string;
  active: boolean;
  onToggle: () => void;
}

const ICONS: Record<string, LucideIcon> = {
  Expand,
  Focus,
  Palette,
  ScanFace,
  Star,
  Wind,
  Zap,
};

export function OptionCard({ label, desc, icon, active, onToggle }: Props) {
  const Icon = ICONS[icon] ?? Zap;

  return (
    <button
      onClick={onToggle}
      role="checkbox"
      aria-checked={active}
      aria-label={label}
      className={cn(
        "relative overflow-hidden rounded-[16px] border p-4 text-left transition-all duration-200",
        active
          ? "border-[rgba(185,28,28,0.28)] bg-[rgba(185,28,28,0.05)] shadow-[0_0_0_1px_rgba(185,28,28,0.08),0_12px_32px_rgba(0,0,0,0.2)]"
          : "border-white/6 bg-white/[0.02] hover:-translate-y-0.5 hover:border-white/12"
      )}
    >
      {/* Active glow */}
      {active && (
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(185,28,28,0.08),transparent_60%)]" />
      )}

      {active && (
        <div className="absolute right-3 top-3 flex h-5 w-5 items-center justify-center rounded-full bg-[var(--accent)] text-[#050505]">
          <Check size={11} strokeWidth={3} />
        </div>
      )}

      <div
        className={cn(
          "relative mb-3 flex h-10 w-10 items-center justify-center rounded-xl border transition-all",
          active
            ? "border-[rgba(185,28,28,0.2)] bg-[rgba(185,28,28,0.1)] text-[var(--accent)]"
            : "border-white/6 bg-[rgba(18,18,20,0.9)] text-[#6b6560]"
        )}
        aria-hidden="true"
      >
        <Icon size={18} />
      </div>

      <div className="relative text-[13px] font-bold uppercase tracking-[0.12em] text-[var(--text-main)]">
        {label}
      </div>
      <div className="relative mt-1.5 text-[12px] leading-[1.6] text-[#9a9590]">{desc}</div>
    </button>
  );
}
