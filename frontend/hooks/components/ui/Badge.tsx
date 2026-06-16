import { cn } from "@/lib/utils";

interface Props {
  children: React.ReactNode;
  variant?: "default" | "accent" | "format";
  className?: string;
}

export function Badge({ children, variant = "default", className }: Props) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em]",
        variant === "default" && "border-white/8 bg-white/[0.03] text-[#9a9590]",
        variant === "accent" && "border-[rgba(185,28,28,0.2)] bg-[rgba(185,28,28,0.08)] text-[#b91c1c]",
        variant === "format" && "border-white/8 bg-[rgba(18,18,20,0.9)] text-[#c4bdb4]",
        className
      )}
    >
      {children}
    </span>
  );
}
