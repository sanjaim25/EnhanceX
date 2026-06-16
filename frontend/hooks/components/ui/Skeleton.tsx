// Loading skeleton shimmer
import { cn } from "@/lib/utils";

interface Props { className?: string }

export function Skeleton({ className }: Props) {
  return (
    <div
      className={cn(
        "rounded-lg animate-shimmer",
        className
      )}
      style={{
        background: "linear-gradient(90deg, #141418 25%, #1b1b1d 50%, #141418 75%)",
        backgroundSize: "200% 100%",
      }}
    />
  );
}