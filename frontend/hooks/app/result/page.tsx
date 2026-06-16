"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Download, Plus } from "lucide-react";
import { Navbar } from "@/components/navbar/Navbar";
import { BeforeAfterSlider } from "@/components/compare/BeforeAfterSlider";
import { StatsRow } from "@/components/compare/StatsRow";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { useStudioFlow } from "@/providers/StudioFlowProvider";
import type { EnhanceResult } from "@/lib/api";

export default function ResultPage() {
  const router = useRouter();
  const { image, result: flowResult } = useStudioFlow();
  const [result, setResult] = useState<EnhanceResult | null>(flowResult);
  const [beforeUrl, setBeforeUrl] = useState<string | null>(image?.previewUrl ?? null);

  useEffect(() => {
    const storedResult = sessionStorage.getItem("lumin_result");
    const storedBefore = sessionStorage.getItem("lumin_before");

    const nextResult = flowResult ?? (storedResult ? (JSON.parse(storedResult) as EnhanceResult) : null);
    const nextBefore = image?.previewUrl ?? storedBefore ?? null;

    if (!nextResult || !nextBefore) {
      router.replace("/studio");
      return;
    }

    setResult(nextResult);
    setBeforeUrl(nextBefore);
  }, [flowResult, image, router]);

  if (!result || !beforeUrl) {
    return null;
  }

  const handleDownload = async () => {
    try {
      const response = await fetch(result.output_url);
      const blob = await response.blob();
      const blobUrl = window.URL.createObjectURL(blob);
      
      const a = document.createElement("a");
      a.href = blobUrl;
      a.download = "enhanced_output.png";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(blobUrl);
    } catch (error) {
      console.error("Download failed:", error);
      window.open(result.output_url, "_blank");
    }
  };

  return (
    <>
      <Navbar />
      <main id="results" className="mx-auto max-w-6xl px-6 pb-20 pt-4" role="main">
        {/* Page header */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <div className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.3em] text-[var(--accent)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
            Step 3 — Review
          </div>
          <h1 className="mt-4 font-display text-[clamp(2.4rem,5vw,4rem)] leading-[0.95] tracking-[-0.03em] text-[var(--text-main)]">
            Your frame has been recast with{" "}
            <span className="accent-text">cleaner structure and finish.</span>
          </h1>
          <p className="mt-5 max-w-2xl text-[15px] leading-[1.8] text-[#9a9590]">
            Slide across the preview, inspect the restored output, and export the final image.
          </p>
        </motion.div>

        {/* Divider */}
        <div className="mb-8 h-px w-full bg-gradient-to-r from-[rgba(185,28,28,0.2)] via-white/6 to-transparent" />

        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}>
          <Card className="rounded-[24px]">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/6 px-6 py-5">
              <div>
                <div className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#6b6560]">Before / after</div>
                <div className="mt-3 font-display text-[1.6rem] leading-none tracking-[-0.03em] text-[var(--text-main)]">
                  Inspect the finished enhancement
                </div>
              </div>
              <div className="rounded-full border border-[rgba(185,28,28,0.15)] bg-[rgba(185,28,28,0.06)] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--accent)]">
                Ready to export
              </div>
            </div>

            <div className="p-6">
              <BeforeAfterSlider beforeUrl={beforeUrl} afterUrl={result.output_url} />
            </div>

            <StatsRow result={result} />

            <div className="flex flex-wrap items-center gap-4 border-t border-white/6 px-6 py-5">
              <div className="min-w-[200px] flex-1">
                <div className="text-[15px] font-semibold text-[var(--text-main)]">enhanced_output.png</div>
                <div className="mt-1 text-[13px] text-[#9a9590]">
                  PNG — {result.enhanced_size[0]} × {result.enhanced_size[1]} px
                </div>
              </div>

              <button
                onClick={handleDownload}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#b91c1c] via-[#991b1b] to-[#7f1d1d] px-5 py-2.5 text-[13px] font-bold text-[#050505] shadow-[0_12px_36px_rgba(185,28,28,0.18)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_18px_48px_rgba(185,28,28,0.26)]"
              >
                <Download size={16} aria-hidden="true" />
                Download enhanced
              </button>

              <Button variant="ghost" onClick={() => router.push("/studio")}>
                <Plus size={16} aria-hidden="true" />
                New image
              </Button>
            </div>
          </Card>
        </motion.div>
      </main>
    </>
  );
}
