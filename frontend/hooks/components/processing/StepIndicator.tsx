import { cn } from "@/lib/utils";

interface Props {
  stepIndex: number;
}

const STEP_LABELS = ["Upload", "Upscale", "Face repair", "Denoise", "Finalize"];

export function StepIndicator({ stepIndex }: Props) {
  return (
    <div className="mt-8 flex flex-wrap justify-center gap-3" role="list">
      {STEP_LABELS.map((label, index) => {
        const done = index < stepIndex;
        const active = index === stepIndex;

        return (
          <div
            key={label}
            role="listitem"
            className={cn(
              "flex items-center gap-2 rounded-full px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] transition-all duration-300",
              done && "bg-[rgba(185,28,28,0.1)] text-[var(--accent)]",
              active && "bg-[rgba(185,28,28,0.15)] text-[var(--accent)] shadow-[0_0_12px_rgba(185,28,28,0.1)]",
              !done && !active && "bg-white/[0.03] text-[#5a5550]"
            )}
          >
            <span
              className={cn(
                "h-1.5 w-1.5 rounded-full transition-all duration-300",
                done && "bg-[var(--accent)]",
                active && "bg-[var(--accent)] shadow-[0_0_8px_rgba(185,28,28,0.6)]",
                !done && !active && "bg-current"
              )}
              aria-hidden="true"
            />
            {label}
          </div>
        );
      })}
    </div>
  );
}
