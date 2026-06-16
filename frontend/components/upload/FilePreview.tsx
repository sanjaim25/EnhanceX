"use client";

import { useRef } from "react";
import { RefreshCw } from "lucide-react";
import { formatDims, formatSize } from "@/lib/utils";
import type { UploadedImage } from "@/lib/studio-types";

interface Props {
  image: UploadedImage;
  onFile: (file: File) => void;
}

export function FilePreview({ image, onFile }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <div className="animate-fade-up">
      <div className="mx-6 mt-6 rounded-[20px] border border-white/6 bg-[rgba(14,14,16,0.85)] p-4">
        <div className="mb-4 flex items-center justify-between gap-3">
          <div>
            <div className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#6b6560]">Loaded source</div>
            <div className="mt-2 font-display text-[1.6rem] leading-none tracking-[-0.03em] text-[var(--text-main)]">
              {image.file.name}
            </div>
          </div>
          <button
            onClick={() => inputRef.current?.click()}
            className="inline-flex items-center gap-2 rounded-full border border-white/8 bg-white/[0.03] px-4 py-2 text-[13px] font-medium text-[#9a9590] transition-colors hover:border-[rgba(185,28,28,0.2)] hover:text-[var(--accent)]"
            aria-label="Change image"
          >
            <RefreshCw size={14} aria-hidden="true" />
            Replace
          </button>
        </div>

        <div className="group relative aspect-[16/10] overflow-hidden rounded-[16px] border border-white/6 bg-[#0f0f12]">
          <img
            src={image.previewUrl}
            alt="Uploaded image preview"
            className="h-full w-full object-contain"
            loading="lazy"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[rgba(10,10,11,0.3)] to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        </div>
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/png,image/jpeg,image/webp"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) {
            onFile(file);
          }
        }}
      />

      <div className="grid gap-3 px-6 py-4 sm:grid-cols-3">
        {[
          { label: "File size", value: formatSize(image.file.size) },
          { label: "Resolution", value: formatDims(image.width, image.height) },
          { label: "Status", value: "Ready" },
        ].map((item) => (
          <div key={item.label} className="rounded-[14px] border border-white/6 bg-white/[0.02] px-4 py-3">
            <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#6b6560]">{item.label}</div>
            <div className="mt-1.5 text-sm font-semibold text-[var(--text-main)]">{item.value}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
