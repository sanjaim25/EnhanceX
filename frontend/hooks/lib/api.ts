// Axios/fetch API client
import axios from "axios";
import type { EnhancementKey, ScaleOption } from "./constants";

const BASE = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

export interface EnhanceOptions {
  file: File;
  scale: ScaleOption;
  upscale: boolean;
  face_restore: boolean;
  denoise: boolean;
  sharpen: boolean;
  color_enhance: boolean;
  anime_mode: boolean;
}

export interface EnhanceResult {
  output_url: string;
  original_size: [number, number];
  enhanced_size: [number, number];
  scale: string;
  processing_time_ms: number;
  psnr_gain: number;
}

export interface DetectResult {
  has_face: boolean;
  is_anime: boolean;
  blur_score: number;
}

export async function enhanceImage(opts: EnhanceOptions): Promise<EnhanceResult> {
  const form = new FormData();
  form.append("file", opts.file);
  form.append("scale", opts.scale);
  form.append("upscale", String(opts.upscale));
  form.append("face_restore", String(opts.face_restore));
  form.append("denoise", String(opts.denoise));
  form.append("sharpen", String(opts.sharpen));
  form.append("color_enhance", String(opts.color_enhance));
  form.append("anime_mode", String(opts.anime_mode));

  const { data } = await axios.post<EnhanceResult>(`${BASE}/enhance`, form);
  return data;
}

export async function detectImage(file: File): Promise<DetectResult> {
  const form = new FormData();
  form.append("file", file);
  const { data } = await axios.post<DetectResult>(`${BASE}/detect`, form);
  return data;
}

export function getOutputUrl(path: string): string {
  return `${BASE}${path}`;
}