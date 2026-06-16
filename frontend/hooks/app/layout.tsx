import type { Metadata } from "next";
import "@/styles/globals.css";
import { StudioFlowProvider } from "@/providers/StudioFlowProvider";

export const metadata: Metadata = {
  title: "LuminAI — AI Image Reconstruction Lab",
  description:
    "Editorial AI image reconstruction with upscale, face restoration, denoise, sharpen, and color polish workflows. Powered by Real-ESRGAN and GFPGAN.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="min-h-screen text-[var(--text-main)]">
        <StudioFlowProvider>{children}</StudioFlowProvider>
      </body>
    </html>
  );
}
