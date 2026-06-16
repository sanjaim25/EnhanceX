import type { EnhanceResult } from "@/lib/api";

interface Props {
  result: EnhanceResult;
}

export function StatsRow({ result }: Props) {
  const scaleLabel = result.scale === "hd" ? "HD max" : result.scale;

  return (
    <div className="grid gap-3 border-t border-white/6 px-6 py-6 md:grid-cols-3" role="list" aria-label="Enhancement statistics">
      {[
        { value: scaleLabel, label: "Upscale profile" },
        { value: `+${result.psnr_gain} dB`, label: "Detail gain" },
        { value: `${(result.processing_time_ms / 1000).toFixed(1)}s`, label: "Render time" },
      ].map((item) => (
        <div key={item.label} className="rounded-[14px] border border-white/6 bg-white/[0.02] px-4 py-4" role="listitem">
          <div className="font-display text-2xl font-bold text-[var(--accent)]">{item.value}</div>
          <div className="mt-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#6b6560]">{item.label}</div>
        </div>
      ))}
    </div>
  );
}
