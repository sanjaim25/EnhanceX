"use client";

import { useRef, useState } from "react";
import { ImageUp } from "lucide-react";
import { FormatBadges } from "./FormatBadge";
import { ALLOWED_TYPES } from "@/lib/constants";

interface Props {
  onFile: (file: File) => void;
}

export function DropZone({ onFile }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files[0];
    if (file && ALLOWED_TYPES.includes(file.type)) {
      onFile(file);
    }
  };

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label="Upload image - click or drag and drop"
      onClick={() => inputRef.current?.click()}
      onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && inputRef.current?.click()}
      onDragOver={(e) => {
        e.preventDefault();
        setDragging(true);
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={handleDrop}
      className={`group relative cursor-pointer overflow-hidden rounded-[20px] border-2 border-dashed p-10 text-center transition-all duration-300 md:p-14 ${
        dragging
          ? "scale-[1.01] border-[var(--accent)] bg-[rgba(185,28,28,0.04)]"
          : "border-white/8 bg-[rgba(18,18,20,0.4)] hover:border-[rgba(185,28,28,0.2)] hover:bg-[rgba(22,22,24,0.5)]"
      }`}
    >
      {/* Hover glow */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(185,28,28,0.06),transparent_60%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      {/* Bottom line accent */}
      <div className="absolute inset-x-8 bottom-0 h-px bg-gradient-to-r from-transparent via-[rgba(185,28,28,0.3)] to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

      <div className="relative flex flex-col items-center">
        <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-[rgba(185,28,28,0.15)] bg-[rgba(185,28,28,0.06)] text-[var(--accent)] shadow-[0_16px_36px_rgba(0,0,0,0.2)] animate-float">
          <ImageUp size={34} />
        </div>

        <div className="mt-7 font-display text-[2rem] leading-none tracking-[-0.03em] text-[var(--text-main)] md:text-[2.4rem]">
          {dragging ? "Release to load" : "Upload your frame"}
        </div>
        <div className="mt-4 max-w-md text-sm leading-[1.8] text-[#9a9590]">
          Drop in a portrait, archive scan, or any image you want the lab to reconstruct.
          Click to browse or drag the file into place.
        </div>

        <div className="mt-6">
          <FormatBadges />
        </div>

        <div className="mt-7 flex flex-wrap justify-center gap-2 text-[10px] uppercase tracking-[0.18em] text-[#6b6560]">
          <span className="rounded-full border border-white/6 bg-white/[0.02] px-3 py-1">Portrait repair</span>
          <span className="rounded-full border border-white/6 bg-white/[0.02] px-3 py-1">Texture recovery</span>
          <span className="rounded-full border border-white/6 bg-white/[0.02] px-3 py-1">AI upscaling</span>
        </div>
      </div>

      <input
        id="__file_input__"
        ref={inputRef}
        type="file"
        accept="image/png,image/jpeg,image/webp"
        className="hidden"
        aria-label="Choose image file"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) {
            onFile(file);
          }
        }}
      />
    </div>
  );
}
