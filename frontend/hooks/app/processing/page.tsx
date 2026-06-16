"use client";

import { useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowLeft, RefreshCw } from "lucide-react";
import { Navbar } from "@/components/navbar/Navbar";
import { ProcessingPanel } from "@/components/processing/ProcessingPanel";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { ENHANCEMENT_OPTIONS } from "@/lib/constants";
import { useStudioFlow } from "@/providers/StudioFlowProvider";

export default function ProcessingPage() {
  const router = useRouter();
  const {
    image,
    options,
    scale,
    activePreset,
    processingState,
    processingError,
    stepIndex,
    prepareEnhancement,
    startEnhancement,
  } = useStudioFlow();

  const activeModules = useMemo(
    () => ENHANCEMENT_OPTIONS.filter((option) => options[option.key]).map((option) => option.label),
    [options]
  );

  useEffect(() => {
    if (!image) {
      router.replace("/studio");
      return;
    }

    if (processingState === "idle") {
      void startEnhancement();
      return;
    }

    if (processingState === "done") {
      router.replace("/result");
    }
  }, [image, processingState, router, startEnhancement]);

  const handleRetry = () => {
    prepareEnhancement();
    void startEnhancement();
  };

  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 pb-24 pt-4 md:px-6" role="main">
        {/* Page header */}
        <section className="mb-8">
          <div className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.3em] text-[var(--accent)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
            Step 2 — Generate
          </div>
          <h1 className="mt-4 font-display text-[clamp(2.4rem,5vw,4rem)] leading-[0.95] tracking-[-0.03em] text-[var(--text-main)]">
            Running the enhancement pass
          </h1>
          <p className="mt-4 max-w-xl text-[15px] leading-[1.8] text-[#9a9590]">
            The render runs on its own dedicated screen so progress stays separate from the setup.
          </p>
        </section>

        {/* Divider */}
        <div className="mb-8 h-px w-full bg-gradient-to-r from-[rgba(185,28,28,0.2)] via-white/6 to-transparent" />

        <section className="grid gap-6 xl:grid-cols-[1.02fr_0.98fr] xl:items-start">
          <div className="space-y-6">
            <ProcessingPanel stepIndex={stepIndex} />

            {processingState === "error" && (
              <Card className="rounded-[24px]">
                <div className="px-6 py-6">
                  <div className="text-[10px] font-semibold uppercase tracking-[0.28em] text-red-400">Render issue</div>
                  <div className="mt-3 font-display text-[1.6rem] leading-none tracking-[-0.03em] text-[var(--text-main)]">
                    The generation did not complete
                  </div>
                  <p className="mt-4 text-[13px] leading-[1.7] text-[#9a9590]">{processingError}</p>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <Button onClick={handleRetry}>
                      <RefreshCw size={16} aria-hidden="true" />
                      Retry generation
                    </Button>
                    <Button variant="ghost" onClick={() => router.push("/studio")}>
                      <ArrowLeft size={16} aria-hidden="true" />
                      Back to studio
                    </Button>
                  </div>
                </div>
              </Card>
            )}
          </div>

          {/* Summary panel */}
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
            <Card className="rounded-[24px]">
              <div className="border-b border-white/6 px-6 py-5">
                <div className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#6b6560]">Queued render</div>
                <div className="mt-3 font-display text-[1.6rem] leading-none tracking-[-0.03em] text-[var(--text-main)]">
                  Source and stack summary
                </div>
              </div>

              <div className="px-6 py-6">
                {image && (
                  <div className="overflow-hidden rounded-[16px] border border-white/6 bg-[#0f0f12]">
                    <img
                      src={image.previewUrl}
                      alt="Queued source frame"
                      className="aspect-[16/10] w-full object-contain"
                    />
                  </div>
                )}

                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-[14px] border border-white/6 bg-white/[0.02] px-4 py-3">
                    <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#6b6560]">Preset</div>
                    <div className="mt-1.5 text-[13px] font-semibold uppercase tracking-[0.12em] text-[var(--text-main)]">
                      {activePreset}
                    </div>
                  </div>
                  <div className="rounded-[14px] border border-white/6 bg-white/[0.02] px-4 py-3">
                    <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#6b6560]">Scale</div>
                    <div className="mt-1.5 text-[13px] font-semibold uppercase tracking-[0.12em] text-[var(--text-main)]">{scale}</div>
                  </div>
                </div>

                <div className="mt-5 rounded-[14px] border border-white/6 bg-white/[0.02] px-4 py-3">
                  <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#6b6560]">Active modules</div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {activeModules.map((module) => (
                      <span
                        key={module}
                        className="rounded-full border border-[rgba(185,28,28,0.15)] bg-[rgba(185,28,28,0.06)] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--accent)]"
                      >
                        {module}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        </section>
      </main>
    </>
  );
}
