"use client";

import { motion } from "framer-motion";
import { Download, Layers, ScanFace, Sparkles, type LucideIcon } from "lucide-react";

const features: { icon: LucideIcon; number: string; title: string; detail: string }[] = [
  {
    icon: Layers,
    number: "01",
    title: "Structure lift",
    detail: "Recover edges, texture, and core shape using Real-ESRGAN super-resolution.",
  },
  {
    icon: ScanFace,
    number: "02",
    title: "Face rescue",
    detail: "Repair portraits without flattening expression or natural skin detail.",
  },
  {
    icon: Sparkles,
    number: "03",
    title: "Mode control",
    detail: "Switch between photo, portrait, sharp, and anime enhancement profiles.",
  },
  {
    icon: Download,
    number: "04",
    title: "Ready output",
    detail: "Review before/after, compare detail gains, and export the final frame.",
  },
];

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
};

export function FeatureStrip() {
  return (
    <section className="relative mx-auto max-w-7xl px-6 pb-20 md:px-10" aria-label="Key features">
      {/* Section header */}
      <div className="mb-12 flex items-end justify-between gap-6 border-b border-white/6 pb-8">
        <div>
          <div className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[var(--accent)]">
            Capabilities
          </div>
          <h2 className="mt-3 font-display text-[clamp(2rem,4vw,3.2rem)] leading-[0.95] tracking-[-0.03em] text-[var(--text-main)]">
            Built for every frame
          </h2>
        </div>
        <p className="hidden max-w-sm text-sm leading-7 text-[#9a9590] lg:block">
          Four focused stages that give you editorial-grade control over the reconstruction.
        </p>
      </div>

      {/* Feature grid */}
      <motion.div
        className="grid gap-4 md:grid-cols-2 xl:grid-cols-4"
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-60px" }}
      >
        {features.map(({ icon: Icon, number, title, detail }) => (
          <motion.div
            key={title}
            variants={fadeUp}
            className="group relative overflow-hidden rounded-[20px] border border-white/6 bg-[rgba(18,18,20,0.6)] px-6 py-7 transition-all duration-300 hover:border-[rgba(185,28,28,0.15)] hover:bg-[rgba(22,22,24,0.8)]"
          >
            {/* Hover glow */}
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(185,28,28,0.06),transparent_60%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

            <div className="relative">
              {/* Number + Icon row */}
              <div className="flex items-center justify-between">
                <span className="font-display text-[2rem] font-bold text-[rgba(185,28,28,0.15)]">
                  {number}
                </span>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/8 bg-[rgba(185,28,28,0.06)] text-[var(--accent)] transition-colors duration-200 group-hover:border-[rgba(185,28,28,0.2)]">
                  <Icon size={18} aria-hidden="true" />
                </div>
              </div>

              <div className="mt-5 text-[13px] font-bold uppercase tracking-[0.16em] text-[var(--text-main)]">
                {title}
              </div>
              <div className="mt-3 text-sm leading-[1.7] text-[#9a9590]">{detail}</div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
