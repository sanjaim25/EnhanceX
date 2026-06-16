import { cn } from "@/lib/utils";

interface Props {
  children: React.ReactNode;
  className?: string;
  glass?: boolean;
}

export function Card({ children, className, glass = true }: Props) {
  return (
    <div
      className={cn(
        "rounded-[24px] border overflow-hidden",
        glass ? "crystal-panel" : "bg-[var(--bg-elevated)] border-white/6",
        className
      )}
    >
      {children}
    </div>
  );
}
