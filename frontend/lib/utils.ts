// formatSize, formatDims, etc.
export function formatSize(bytes: number): string {
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
  return (bytes / 1024 / 1024).toFixed(2) + " MB";
}

export function formatDims(w: number, h: number): string {
  return `${w} × ${h}px`;
}

export function cn(...classes: (string | undefined | false | null)[]): string {
  return classes.filter(Boolean).join(" ");
}

export function getFileExt(name: string): string {
  return name.split(".").pop()?.toUpperCase() ?? "IMG";
}