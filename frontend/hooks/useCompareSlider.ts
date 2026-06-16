// Mouse / touch drag logic
"use client";
import { useState, useCallback, useRef } from "react";

export function useCompareSlider(initial = 50) {
  const [position, setPosition] = useState(initial);
  const dragging = useRef(false);

  const onMouseDown = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    dragging.current = true;
    update(e.currentTarget, e.clientX);
  }, []);

  const onMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!dragging.current) return;
    update(e.currentTarget, e.clientX);
  }, []);

  const onMouseUp = useCallback(() => { dragging.current = false; }, []);

  const onTouchStart = useCallback((e: React.TouchEvent<HTMLDivElement>) => {
    dragging.current = true;
    update(e.currentTarget, e.touches[0].clientX);
  }, []);

  const onTouchMove = useCallback((e: React.TouchEvent<HTMLDivElement>) => {
    if (!dragging.current) return;
    e.preventDefault();
    update(e.currentTarget, e.touches[0].clientX);
  }, []);

  const onTouchEnd = useCallback(() => { dragging.current = false; }, []);

  function update(el: HTMLElement, clientX: number) {
    const rect = el.getBoundingClientRect();
    const pct = Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100));
    setPosition(pct);
  }

  return { position, onMouseDown, onMouseMove, onMouseUp, onTouchStart, onTouchMove, onTouchEnd };
}