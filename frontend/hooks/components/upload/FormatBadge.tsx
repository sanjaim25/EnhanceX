// PNG / JPG / WEBP badges
import { Badge } from "@/components/ui/Badge";

export function FormatBadges() {
  return (
    <div className="flex items-center justify-center gap-2 flex-wrap" aria-label="Supported formats">
      {["PNG", "JPG", "WEBP"].map(f => (
        <Badge key={f} variant="format">{f}</Badge>
      ))}
      <Badge variant="default">Up to 25MB</Badge>
    </div>
  );
}