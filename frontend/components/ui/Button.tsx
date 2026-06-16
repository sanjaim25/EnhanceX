import { cn } from "@/lib/utils";
import { type ButtonHTMLAttributes } from "react";

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "ghost" | "outline";
  size?: "sm" | "md" | "lg";
}

export function Button({ variant = "primary", size = "md", className, children, ...props }: Props) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] disabled:cursor-not-allowed disabled:opacity-50",
        variant === "primary" &&
          "border border-[rgba(185,28,28,0.3)] bg-gradient-to-r from-[#b91c1c] via-[#991b1b] to-[#7f1d1d] text-[#050505] shadow-[0_12px_40px_rgba(185,28,28,0.2)] hover:-translate-y-0.5 hover:shadow-[0_18px_52px_rgba(185,28,28,0.28)] active:translate-y-0",
        variant === "ghost" &&
          "border border-white/8 bg-white/[0.03] text-[#c4bdb4] hover:border-white/14 hover:bg-white/[0.05] hover:text-white",
        variant === "outline" &&
          "border border-[rgba(185,28,28,0.18)] bg-[rgba(185,28,28,0.06)] text-[#b91c1c] hover:border-[rgba(185,28,28,0.32)] hover:bg-[rgba(185,28,28,0.1)] hover:text-[#ef4444]",
        size === "sm" && "px-4 py-2 text-sm",
        size === "md" && "px-5 py-2.5 text-sm",
        size === "lg" && "w-full px-6 py-4 text-base",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
