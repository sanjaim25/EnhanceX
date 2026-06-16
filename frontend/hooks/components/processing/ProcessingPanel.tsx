"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { ProgressBar } from "./ProgressBar";
import { StepIndicator } from "./StepIndicator";
import { PROCESSING_STEPS } from "@/lib/constants";
import { Card } from "@/components/ui/Card";

interface Props {
  stepIndex: number;
}

export function ProcessingPanel({ stepIndex }: Props) {
  const progress = Math.round((stepIndex / PROCESSING_STEPS.length) * 100);
  const statusMsg = PROCESSING_STEPS[stepIndex] ?? "Enhancement complete.";

  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
      <Card className="rounded-[24px]">
        <div className="px-6 py-10 text-center" role="status" aria-live="polite">
          {/* Animated icon */}
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-[rgba(185,28,28,0.2)] bg-[rgba(185,28,28,0.08)] text-[var(--accent)] shadow-[0_12px_32px_rgba(0,0,0,0.2)] animate-pulse-ring">
            <Sparkles size={24} className="animate-pulse-glow" />
          </div>

          <div className="mt-6 font-display text-[1.8rem] leading-none tracking-[-0.03em] text-[var(--text-main)]">
            Reconstructing your frame
          </div>
          <div className="mt-3 text-[13px] leading-[1.7] text-[#9a9590]" aria-label={statusMsg}>
            {statusMsg}
          </div>

          <div className="mt-7">
            <ProgressBar value={progress} />
            <div className="mt-3 flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.2em] text-[#6b6560]">
              <span>{progress}% / 100%</span>
              <span>{progress === 100 ? "Complete" : `Est: ~${Math.max(0.5, (PROCESSING_STEPS.length - stepIndex) * 1.2).toFixed(1)}s`}</span>
            </div>
          </div>
          <StepIndicator stepIndex={stepIndex} />
        </div>
      </Card>
    </motion.div>
  );
}
