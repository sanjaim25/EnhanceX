"use client";

import { useCompareSlider } from "@/hooks/useCompareSlider";
import { CompareHandle } from "./CompareHandle";

interface Props {
  beforeUrl: string;
  afterUrl: string;
}

export function BeforeAfterSlider({ beforeUrl, afterUrl }: Props) {
  const { position, onMouseDown, onMouseMove, onMouseUp, onTouchStart, onTouchMove, onTouchEnd } =
    useCompareSlider();

  return (
    <div
      className="relative aspect-video cursor-ew-resize select-none overflow-hidden rounded-[20px] border border-white/6 bg-[#0f0f12]"
      style={{ boxShadow: "0 16px 48px rgba(0,0,0,0.35), 0 0 40px rgba(185,28,28,0.04)" }}
      onMouseDown={onMouseDown}
      onMouseMove={onMouseMove}
      onMouseUp={onMouseUp}
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
      role="img"
      aria-label="Before and after comparison. Drag slider to reveal enhanced image."
    >
      <img src={afterUrl} alt="Enhanced image" className="absolute inset-0 h-full w-full object-contain" loading="lazy" />

      <div
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        aria-hidden="true"
      >
        <img src={beforeUrl} alt="Original image" className="absolute inset-0 h-full w-full object-contain" loading="lazy" />
      </div>

      <span className="absolute bottom-4 left-4 z-10 rounded-full border border-white/8 bg-[rgba(10,10,11,0.8)] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#9a9590] backdrop-blur-xl">
        Before
      </span>
      <span className="absolute bottom-4 right-4 z-10 rounded-full border border-[rgba(185,28,28,0.2)] bg-[rgba(185,28,28,0.08)] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--accent)] backdrop-blur-xl">
        After
      </span>

      <div
        className="absolute bottom-0 top-0 z-20 w-[2px]"
        style={{
          left: `${position}%`,
          transform: "translateX(-50%)",
          background: "linear-gradient(180deg, rgba(185,28,28,0.15), rgba(185,28,28,0.8), rgba(185,28,28,0.15))",
          boxShadow: "0 0 14px rgba(185,28,28,0.25)",
        }}
        aria-hidden="true"
      >
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          <CompareHandle />
        </div>
      </div>
    </div>
  );
}
