export const SCALE_OPTIONS = [
  { value: "1x", label: "1x refine only" },
  { value: "2x", label: "2x cinematic" },
  { value: "4x", label: "4x extreme" },
  { value: "hd", label: "HD Max" },
] as const;

export type ScaleOption = typeof SCALE_OPTIONS[number]["value"];

export const ENHANCEMENT_OPTIONS = [
  { key: "upscale", label: "AI Upscaling", desc: "Real-ESRGAN structural recovery", icon: "Expand" },
  { key: "face_restore", label: "Face Enhance", desc: "GFPGAN portrait restoration", icon: "ScanFace" },
  { key: "denoise", label: "Denoise", desc: "Clean compression and grain", icon: "Wind" },
  { key: "sharpen", label: "Sharpen", desc: "Recover edges and surface detail", icon: "Focus" },
  { key: "color_enhance", label: "Color Tune", desc: "Add richer and balanced tone", icon: "Palette" },
  { key: "anime_mode", label: "Anime Mode", desc: "Use the dedicated anime model", icon: "Star" },
] as const;

export type EnhancementKey = typeof ENHANCEMENT_OPTIONS[number]["key"];

export const DEFAULT_ENHANCEMENT_OPTIONS: Record<EnhancementKey, boolean> = {
  upscale: true,
  face_restore: true,
  denoise: false,
  sharpen: false,
  color_enhance: false,
  anime_mode: false,
};

export const PRESETS = [
  { key: "photo", label: "Photo Restore", tag: "PR-1", options: ["upscale", "face_restore"], scale: "2x" },
  { key: "ultrahd", label: "Ultra HD", tag: "UH-4", options: ["upscale"], scale: "4x" },
  { key: "portrait", label: "Portrait", tag: "PT-2", options: ["upscale", "face_restore", "sharpen"], scale: "2x" },
  { key: "anime", label: "Anime", tag: "AN-4", options: ["upscale", "anime_mode"], scale: "4x" },
  { key: "sharp", label: "Sharp+", tag: "SP-2", options: ["upscale", "denoise", "sharpen"], scale: "2x" },
] as const;

export const ALLOWED_TYPES = ["image/png", "image/jpeg", "image/webp"];
export const MAX_FILE_MB = 25;

export const PROCESSING_STEPS = [
  "Uploading source frame...",
  "Running Real-ESRGAN upscale...",
  "Applying GFPGAN face repair...",
  "Cleaning texture and noise...",
  "Final color and export polish...",
];
