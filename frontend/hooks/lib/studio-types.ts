import type { EnhancementKey } from "./constants";

export interface UploadedImage {
  file: File;
  previewUrl: string;
  width: number;
  height: number;
}

export type StudioOptions = Record<EnhancementKey, boolean>;
