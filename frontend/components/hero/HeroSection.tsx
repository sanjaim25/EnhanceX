"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

const heroLines = ["RECAST", "EVERY", "PIXEL."];

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.3 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

export function HeroSection() {
  return (
    <section className="relative overflow-hidden" role="banner">
      {/* Background ambient glows */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute right-[-10%] top-[-5%] h-[50rem] w-[50rem] rounded-full bg-[radial-gradient(circle,rgba(185,28,28,0.08),transparent_60%)] blur-3xl" />
        <div className="absolute bottom-[-10%] left-[-5%] h-[40rem] w-[40rem] rounded-full bg-[radial-gradient(circle,rgba(153,27,27,0.06),transparent_60%)] blur-3xl" />
        <div className="absolute left-[40%] top-[30%] h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.02),transparent_60%)] blur-2xl" />
      </div>

      <div className="relative z-10 mx-auto flex max-w-7xl flex-col px-6 pb-16 pt-10 md:px-10 lg:flex-row lg:items-center lg:gap-12 xl:px-12">
        {/* Left — Text */}
        <motion.div
          className="flex-1 lg:max-w-[55%]"
          variants={stagger}
          initial="hidden"
          animate="show"
        >


          {/* Giant headline */}
          <motion.div variants={fadeUp}>
            <div className="space-y-[-0.06em]">
              {heroLines.map((line, i) => (
                <div
                  key={line}
                  className="font-display text-[clamp(4.5rem,12vw,9.5rem)] font-black leading-[0.88] tracking-[-0.04em]"
                  style={{
                    color: i === 2 ? "var(--accent)" : "var(--text-main)",
                  }}
                >
                  {line}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Divider */}
          <motion.div variants={fadeUp}>
            <div className="mt-8 h-px w-full max-w-md bg-gradient-to-r from-[rgba(185,28,28,0.3)] via-[rgba(185,28,28,0.12)] to-transparent" />
          </motion.div>

          {/* Description */}
          <motion.p
            variants={fadeUp}
            className="mt-7 max-w-lg text-[1rem] leading-[1.8] text-[#9a9590] md:text-[1.05rem]"
          >
            Upload a reference frame, configure the reconstruction stack, and run AI
            enhancement — all in one editorial workflow. Upscale, restore faces, denoise,
            and polish in separate focused pages.
          </motion.p>

          {/* CTA buttons */}
          <motion.div variants={fadeUp} className="mt-9 flex flex-wrap items-center gap-4">
            <Link
              href="/studio"
              className="group inline-flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#b91c1c] via-[#991b1b] to-[#7f1d1d] px-7 py-4 text-[15px] font-bold text-[#050505] shadow-[0_14px_44px_rgba(185,28,28,0.2)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_20px_56px_rgba(185,28,28,0.28)]"
            >
              Open studio
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
            <Link
              href="/studio"
              className="inline-flex items-center gap-2 rounded-full border border-white/8 bg-white/[0.03] px-6 py-4 text-[15px] font-medium text-[#c4bdb4] transition-all duration-200 hover:border-white/14 hover:text-white"
            >
              <Sparkles size={16} aria-hidden="true" />
              See how it works
            </Link>
          </motion.div>
        </motion.div>

        {/* Right — Hero image */}
        <motion.div
          className="relative mt-12 flex-1 lg:mt-0"
          initial={{ opacity: 0, scale: 0.94, x: 30 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Circular image container — Vermillion-inspired */}
          <div className="relative mx-auto w-full max-w-[520px]">
            {/* Outer glow ring */}
            <div className="absolute -inset-4 rounded-[32px] bg-gradient-to-br from-[rgba(185,28,28,0.08)] to-transparent blur-xl" />

            {/* Image container */}
            <div className="relative overflow-hidden rounded-[28px] border border-white/8 bg-[#0f0f12] shadow-[0_32px_80px_rgba(0,0,0,0.5)]">
              <img
                src="/hero-showcase.png"
                alt="AI enhancement before and after comparison"
                className="aspect-[4/3] w-full object-cover"
                loading="eager"
              />
              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent opacity-40" />

              {/* Floating labels */}
              <div className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full border border-white/10 bg-[rgba(10,10,11,0.8)] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#9a9590] backdrop-blur-xl">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                Enhanced output
              </div>
            </div>

            {/* Floating stat card */}
            <motion.div
              className="absolute bottom-16 -right-4 rounded-2xl border border-white/8 bg-[rgba(18,18,20,0.92)] px-5 py-4 shadow-[0_20px_48px_rgba(0,0,0,0.4)] backdrop-blur-xl md:-right-8"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.0, duration: 0.6 }}
            >
              <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#6b6560]">
                Detail gain
              </div>
              <div className="mt-1 font-display text-2xl font-bold text-[var(--accent)]">
                +4.2 dB
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
