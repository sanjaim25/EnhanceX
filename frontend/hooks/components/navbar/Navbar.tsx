"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "./Logo";
import { cn } from "@/lib/utils";

const links = [
  { href: "/", label: "Home" },
  { href: "/studio", label: "Studio" },
  { href: "/processing", label: "Generate" },
  { href: "/result", label: "Results" },
];

const flowSteps = [
  { path: "/", step: 0, label: "Home" },
  { path: "/studio", step: 1, label: "Configure" },
  { path: "/processing", step: 2, label: "Generate" },
  { path: "/result", step: 3, label: "Review" },
];

export function Navbar() {
  const pathname = usePathname();
  const currentStep = flowSteps.find((s) => s.path === pathname)?.step ?? 0;

  return (
    <nav className="relative z-50 border-b border-white/5 bg-[rgba(14,14,16,0.78)] px-4 py-3 backdrop-blur-2xl md:px-6" role="navigation" aria-label="Main navigation">
      <div className="mx-auto flex max-w-7xl items-center gap-6">
        <Logo />

        {/* Main nav links */}
        <div className="ml-auto hidden items-center gap-1 md:flex">
          {links.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative rounded-full px-4 py-2 font-display text-[15px] font-medium tracking-wide transition-colors duration-200",
                  isActive
                    ? "text-[var(--accent)]"
                    : "text-[#f0ece4]/80 hover:text-[#f0ece4]"
                )}
              >
                {link.label}
                {isActive && (
                  <span className="absolute bottom-0.5 left-1/2 h-[2px] w-5 -translate-x-1/2 rounded-full bg-[var(--accent)]" />
                )}
              </Link>
            );
          })}
        </div>

        {/* Flow step indicator */}
        <div className="hidden items-center gap-1 lg:flex" aria-label="Current workflow step">
          {flowSteps.map((step, i) => (
            <div key={step.path} className="flex items-center gap-1">
              <div
                className={cn(
                  "flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-bold transition-all duration-300",
                  i < currentStep && "bg-[rgba(185,28,28,0.15)] text-[var(--accent)]",
                  i === currentStep && "bg-[var(--accent)] text-[#050505] shadow-[0_0_12px_rgba(185,28,28,0.3)]",
                  i > currentStep && "bg-white/[0.04] text-[#f0ece4]/50"
                )}
              >
                {i + 1}
              </div>
              {i < flowSteps.length - 1 && (
                <div
                  className={cn(
                    "h-px w-4 transition-colors duration-300",
                    i < currentStep ? "bg-[rgba(185,28,28,0.3)]" : "bg-white/[0.06]"
                  )}
                />
              )}
            </div>
          ))}
        </div>

        {/* CTA */}
        <Link
          href="/studio"
          className="ml-auto rounded-full border border-[rgba(185,28,28,0.24)] bg-[rgba(185,28,28,0.1)] px-5 py-2 font-display text-[15px] font-semibold tracking-wide text-[var(--accent)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[rgba(185,28,28,0.4)] hover:bg-[rgba(185,28,28,0.15)] md:ml-0"
        >
          Start
        </Link>
      </div>
    </nav>
  );
}
