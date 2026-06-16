"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { enhanceImage, getOutputUrl, type EnhanceResult } from "@/lib/api";
import {
  ALLOWED_TYPES,
  DEFAULT_ENHANCEMENT_OPTIONS,
  MAX_FILE_MB,
  PRESETS,
  PROCESSING_STEPS,
  type EnhancementKey,
  type ScaleOption,
} from "@/lib/constants";
import type { StudioOptions, UploadedImage } from "@/lib/studio-types";

type ProcessingState = "idle" | "processing" | "done" | "error";

interface StudioFlowContextValue {
  image: UploadedImage | null;
  options: StudioOptions;
  scale: ScaleOption;
  activePreset: string;
  uploadError: string | null;
  processingState: ProcessingState;
  processingError: string | null;
  stepIndex: number;
  result: EnhanceResult | null;
  setFile: (file: File) => void;
  toggleOption: (key: EnhancementKey) => void;
  selectPreset: (key: string) => void;
  setScale: (value: ScaleOption) => void;
  prepareEnhancement: () => void;
  startEnhancement: () => Promise<EnhanceResult | null>;
  resetWorkspace: () => void;
}

const StudioFlowContext = createContext<StudioFlowContextValue | null>(null);

function revokeUploadedImage(image: UploadedImage | null) {
  if (image?.previewUrl?.startsWith("blob:")) {
    URL.revokeObjectURL(image.previewUrl);
  }
}

function clearStoredSession() {
  if (typeof window === "undefined") {
    return;
  }

  sessionStorage.removeItem("lumin_result");
  sessionStorage.removeItem("lumin_before");
}

export function StudioFlowProvider({ children }: { children: ReactNode }) {
  const [image, setImage] = useState<UploadedImage | null>(null);
  const [options, setOptions] = useState<StudioOptions>(DEFAULT_ENHANCEMENT_OPTIONS);
  const [scale, setScaleState] = useState<ScaleOption>("2x");
  const [activePreset, setActivePreset] = useState<string>("photo");
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [processingState, setProcessingState] = useState<ProcessingState>("idle");
  const [processingError, setProcessingError] = useState<string | null>(null);
  const [stepIndex, setStepIndex] = useState(0);
  const [result, setResult] = useState<EnhanceResult | null>(null);

  const currentImageRef = useRef<UploadedImage | null>(null);
  const runLockRef = useRef(false);

  useEffect(() => {
    currentImageRef.current = image;
  }, [image]);

  useEffect(() => {
    return () => {
      revokeUploadedImage(currentImageRef.current);
    };
  }, []);

  const prepareEnhancement = useCallback(() => {
    clearStoredSession();
    setProcessingState("idle");
    setProcessingError(null);
    setStepIndex(0);
    setResult(null);
    runLockRef.current = false;
  }, []);

  const setFile = useCallback(
    (file: File) => {
      setUploadError(null);

      if (!ALLOWED_TYPES.includes(file.type)) {
        setUploadError("Only PNG, JPG, and WEBP files are supported.");
        return;
      }

      if (file.size > MAX_FILE_MB * 1024 * 1024) {
        setUploadError(`File too large. Max ${MAX_FILE_MB}MB.`);
        return;
      }

      const previewUrl = URL.createObjectURL(file);
      const probe = new window.Image();

      probe.onload = () => {
        prepareEnhancement();
        setImage((previous) => {
          revokeUploadedImage(previous);
          return {
            file,
            previewUrl,
            width: probe.naturalWidth,
            height: probe.naturalHeight,
          };
        });
      };

      probe.onerror = () => {
        URL.revokeObjectURL(previewUrl);
        setUploadError("The selected file could not be read.");
      };

      probe.src = previewUrl;
    },
    [prepareEnhancement]
  );

  const toggleOption = useCallback(
    (key: EnhancementKey) => {
      prepareEnhancement();
      setOptions((previous) => ({ ...previous, [key]: !previous[key] }));
      setActivePreset("custom");
    },
    [prepareEnhancement]
  );

  const selectPreset = useCallback(
    (key: string) => {
      const preset = PRESETS.find((entry) => entry.key === key);
      if (!preset) {
        return;
      }

      prepareEnhancement();
      setActivePreset(key);
      setScaleState(preset.scale as ScaleOption);

      const next = { ...DEFAULT_ENHANCEMENT_OPTIONS, upscale: false, face_restore: false };
      preset.options.forEach((option) => {
        next[option as EnhancementKey] = true;
      });
      setOptions(next);
    },
    [prepareEnhancement]
  );

  const setScale = useCallback(
    (value: ScaleOption) => {
      prepareEnhancement();
      setScaleState(value);
    },
    [prepareEnhancement]
  );

  const startEnhancement = useCallback(async () => {
    if (!image || runLockRef.current) {
      return null;
    }

    runLockRef.current = true;
    setProcessingState("processing");
    setProcessingError(null);
    setStepIndex(0);

    if (typeof window !== "undefined") {
      sessionStorage.setItem("lumin_before", image.previewUrl);
    }

    const stepTimer = window.setInterval(() => {
      setStepIndex((previous) => Math.min(previous + 1, PROCESSING_STEPS.length - 1));
    }, 800);

    try {
      const data = await enhanceImage({ file: image.file, scale, ...options });
      const normalized = { ...data, output_url: getOutputUrl(data.output_url) };

      window.clearInterval(stepTimer);
      setStepIndex(PROCESSING_STEPS.length);
      setResult(normalized);
      setProcessingState("done");

      if (typeof window !== "undefined") {
        sessionStorage.setItem("lumin_result", JSON.stringify(normalized));
      }

      return normalized;
    } catch (error: unknown) {
      window.clearInterval(stepTimer);
      const message = error instanceof Error ? error.message : "Enhancement failed. Try again.";
      setProcessingError(message);
      setProcessingState("error");
      return null;
    } finally {
      runLockRef.current = false;
    }
  }, [image, options, scale]);

  const resetWorkspace = useCallback(() => {
    prepareEnhancement();
    setUploadError(null);
    setActivePreset("photo");
    setScaleState("2x");
    setOptions(DEFAULT_ENHANCEMENT_OPTIONS);
    setImage((previous) => {
      revokeUploadedImage(previous);
      return null;
    });
  }, [prepareEnhancement]);

  const value = useMemo<StudioFlowContextValue>(
    () => ({
      image,
      options,
      scale,
      activePreset,
      uploadError,
      processingState,
      processingError,
      stepIndex,
      result,
      setFile,
      toggleOption,
      selectPreset,
      setScale,
      prepareEnhancement,
      startEnhancement,
      resetWorkspace,
    }),
    [
      activePreset,
      image,
      options,
      prepareEnhancement,
      processingError,
      processingState,
      result,
      scale,
      setFile,
      setScale,
      selectPreset,
      stepIndex,
      toggleOption,
      uploadError,
      resetWorkspace,
      startEnhancement,
    ]
  );

  return <StudioFlowContext.Provider value={value}>{children}</StudioFlowContext.Provider>;
}

export function useStudioFlow() {
  const context = useContext(StudioFlowContext);

  if (!context) {
    throw new Error("useStudioFlow must be used within StudioFlowProvider.");
  }

  return context;
}
