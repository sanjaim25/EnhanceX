// File validation + preview
"use client";
import { useState, useCallback } from "react";
import { ALLOWED_TYPES, MAX_FILE_MB } from "@/lib/constants";

export interface UploadedImage {
  file: File;
  previewUrl: string;
  width: number;
  height: number;
}

export function useImageUpload() {
  const [image, setImage] = useState<UploadedImage | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFile = useCallback((file: File) => {
    setError(null);
    if (!ALLOWED_TYPES.includes(file.type)) {
      setError("Only PNG, JPG, and WEBP files are supported.");
      return;
    }
    if (file.size > MAX_FILE_MB * 1024 * 1024) {
      setError(`File too large. Max ${MAX_FILE_MB}MB.`);
      return;
    }
    const url = URL.createObjectURL(file);
    const img = new window.Image();
    img.onload = () => {
      setImage({ file, previewUrl: url, width: img.naturalWidth, height: img.naturalHeight });
    };
    img.src = url;
  }, []);

  const reset = useCallback(() => {
    if (image?.previewUrl) URL.revokeObjectURL(image.previewUrl);
    setImage(null);
    setError(null);
  }, [image]);

  return { image, error, handleFile, reset };
}