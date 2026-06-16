"use client";

import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Settings2, Sparkles, Zap } from "lucide-react";
import { DropZone } from "@/components/upload/DropZone";
import { FilePreview } from "@/components/upload/FilePreview";
import { PresetStrip } from "@/components/options/PresetStrip";
import { EnhancementGrid } from "@/components/options/EnhancementGrid";
import { ScaleSelector } from "@/components/options/ScaleSelector";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { useStudioFlow } from "@/providers/StudioFlowProvider";

export function StudioWorkspace() {
  const router = useRouter();
  const {
    image,
    options,
    scale,
    activePreset,
    uploadError,
    processingError,
    setFile,
    toggleOption,
    selectPreset,
    setScale,
    prepareEnhancement,
    resetWorkspace,
  } = useStudioFlow();

  const activeCount = Object.values(options).filter(Boolean).length;

  const handleStart = () => {
    if (!image) {
      return;
    }

    prepareEnhancement();
    router.push("/processing");
  };

  return (
    <main className="mx-auto max-w-7xl px-4 pb-24 pt-4 md:px-6" role="main">
      {/* Page header */}
      <section className="mb-8 grid gap-8 pb-4 lg:grid-cols-[1fr_0.8fr] lg:items-start">
        <div>
          <div className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.3em] text-[var(--accent)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
            Step 1 — Studio
          </div>
          <h1 className="mt-4 font-display text-[clamp(2.4rem,5vw,4rem)] leading-[0.95] tracking-[-0.03em] text-[var(--text-main)]">
            Configure your reconstruction
          </h1>
          <p className="mt-4 max-w-xl text-[15px] leading-[1.8] text-[#9a9590]">
            Load the source image, choose the enhancement stack, and proceed to the generation page.
          </p>
        </div>

        {/* Compact Workflow Guide */}
        <div className="rounded-[20px] border border-white/6 bg-white/[0.02] p-5 lg:ml-auto lg:w-full lg:max-w-[380px]">
          <div className="mb-4 flex items-center gap-3 border-b border-white/6 pb-4">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-[rgba(185,28,28,0.15)] bg-[rgba(185,28,28,0.06)] text-[var(--accent)]">
              <Zap size={14} />
            </div>
            <div>
              <div className="text-[9px] font-semibold uppercase tracking-[0.25em] text-[#6b6560]">Workflow</div>
              <div className="mt-1 font-display text-[1.1rem] leading-none text-[var(--text-main)]">
                Cleaner steps
              </div>
            </div>
          </div>
          <div className="grid gap-2.5">
            {[
              "1. Set source frame and enhancement stack.",
              "2. Generation runs on a dedicated screen.",
              "3. Review and download on the result page.",
            ].map((tip) => (
              <div key={tip} className="text-[12px] leading-relaxed text-[#9a9590]">
                {tip}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="mb-8 h-px w-full bg-gradient-to-r from-[rgba(185,28,28,0.2)] via-white/6 to-transparent" />

      {/* Workspace grid */}
      <section id="workspace" className="grid gap-6 xl:grid-cols-[1.08fr_0.92fr] xl:items-start">
        {/* Left — Upload panel */}
        <Card className="min-h-[560px] rounded-[24px]">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/6 px-6 py-5">
            <div>
              <div className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#6b6560]">Source frame</div>
              <h2 className="mt-3 font-display text-[1.8rem] leading-none tracking-[-0.03em] text-[var(--text-main)]">
                Load the image to reconstruct
              </h2>
              <p className="mt-3 max-w-lg text-[13px] leading-[1.8] text-[#9a9590]">
                Drop in a single image to prepare before sending it into the render pass.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="default">PNG / JPG / WEBP</Badge>
              <Badge variant="accent">25MB max</Badge>
            </div>
          </div>

          <AnimatePresence mode="wait">
            {!image ? (
              <motion.div key="dropzone" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <div className="p-6">
                  <DropZone onFile={setFile} />
                </div>
              </motion.div>
            ) : (
              <motion.div key="preview" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
                <FilePreview image={image} onFile={setFile} />
              </motion.div>
            )}
          </AnimatePresence>

          {(uploadError || processingError) && (
            <div className="px-6 pb-6">
              <div
                className="rounded-[14px] border border-red-500/20 bg-red-500/5 px-4 py-3 text-sm text-red-300"
                role="alert"
              >
                {uploadError ?? processingError}
              </div>
            </div>
          )}
        </Card>

        {/* Right — Controls */}
        <div id="controls" className="space-y-6 xl:sticky xl:top-10">
          <Card className="rounded-[24px]">
            <div className="flex items-start gap-3 border-b border-white/6 px-6 py-5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[rgba(185,28,28,0.15)] bg-[rgba(185,28,28,0.06)] text-[var(--accent)]">
                <Settings2 size={16} />
              </div>
              <div className="flex-1">
                <div className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#6b6560]">Enhancement stack</div>
                <h2 className="mt-2 font-display text-[1.6rem] leading-none tracking-[-0.03em] text-[var(--text-main)]">
                  Build the output
                </h2>
                <p className="mt-2 text-[13px] leading-[1.7] text-[#9a9590]">
                  Start from a preset, then add or remove passes.
                </p>
              </div>
              <div className="rounded-full border border-[rgba(185,28,28,0.15)] bg-[rgba(185,28,28,0.06)] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--accent)]">
                {activeCount} active
              </div>
            </div>

            <div className="pt-4">
              <PresetStrip activePreset={activePreset} onSelect={selectPreset} />
            </div>
            <EnhancementGrid active={options} onToggle={toggleOption} />
            <ScaleSelector value={scale} onChange={setScale} />

            <div className="px-6 pb-6">
              <button
                onClick={handleStart}
                disabled={!image}
                className="inline-flex w-full items-center justify-center gap-3 rounded-[14px] bg-gradient-to-r from-[#b91c1c] via-[#991b1b] to-[#7f1d1d] px-6 py-4 text-[15px] font-bold text-[#050505] shadow-[0_14px_40px_rgba(185,28,28,0.18)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_20px_52px_rgba(185,28,28,0.26)] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:translate-y-0"
                aria-label="Continue to generation page"
              >
                <Sparkles size={18} aria-hidden="true" />
                Continue to generate
                <ArrowRight size={16} aria-hidden="true" />
              </button>

              {image && (
                <button
                  onClick={resetWorkspace}
                  className="mt-3 w-full rounded-[14px] border border-white/6 bg-white/[0.02] px-4 py-3 text-[13px] font-medium text-[#9a9590] transition-colors hover:border-white/12 hover:text-[var(--text-main)]"
                >
                  Reset workspace
                </button>
              )}
            </div>
          </Card>


        </div>
      </section>
    </main>
  );
}
