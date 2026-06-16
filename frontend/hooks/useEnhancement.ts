// Enhancement API call logic
"use client";
import { useState, useCallback } from "react";
import { enhanceImage, getOutputUrl, type EnhanceResult } from "@/lib/api";
import type { EnhanceOptions } from "@/lib/api";

export type ProcessingState = "idle" | "processing" | "done" | "error";

export function useEnhancement() {
  const [state, setState] = useState<ProcessingState>("idle");
  const [result, setResult] = useState<EnhanceResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [stepIndex, setStepIndex] = useState(0);

  const enhance = useCallback(async (opts: EnhanceOptions): Promise<EnhanceResult | null> => {
    setState("processing");
    setError(null);
    setStepIndex(0);

    // Simulate step progression during real API call
    const stepTimer = setInterval(() => {
      setStepIndex(prev => Math.min(prev + 1, 4));
    }, 800);

    try {
      const data = await enhanceImage(opts);
      clearInterval(stepTimer);
      setStepIndex(5);
      const normalized = { ...data, output_url: getOutputUrl(data.output_url) };
      sessionStorage.setItem("lumin_result", JSON.stringify(normalized));
      setResult(normalized);
      setState("done");
      return normalized;
    } catch (e: unknown) {
      clearInterval(stepTimer);
      const msg = e instanceof Error ? e.message : "Enhancement failed. Try again.";
      setError(msg);
      setState("error");
      return null;
    }
  }, []);

  const reset = useCallback(() => {
    sessionStorage.removeItem("lumin_result");
    setState("idle");
    setResult(null);
    setError(null);
    setStepIndex(0);
  }, []);

  return { state, result, error, stepIndex, enhance, reset };
}
