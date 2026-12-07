"use client";

import { useEffect } from "react";
import type Lenis from "lenis";

export function SmoothScroll() {
  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches || !window.matchMedia("(pointer: fine)").matches) return;

    let lenis: Lenis | undefined;
    let frame = 0;
    let idleTimer = 0;
    let disposed = false;

    const tick = (time: number) => {
      lenis?.raf(time);
      frame = requestAnimationFrame(tick);
    };
    const schedule = () => {
      if (!lenis || disposed) return;
      if (!frame) frame = requestAnimationFrame(tick);
      window.clearTimeout(idleTimer);
      idleTimer = window.setTimeout(() => {
        cancelAnimationFrame(frame);
        frame = 0;
      }, 1200);
    };

    const start = async () => {
      const { default: LenisConstructor } = await import("lenis");
      if (disposed) return;
      lenis = new LenisConstructor({ autoRaf: false, duration: 1.05, smoothWheel: true, wheelMultiplier: 0.9 });
      lenis.on("scroll", schedule);
      window.addEventListener("wheel", schedule, { passive: true });
      window.addEventListener("touchmove", schedule, { passive: true });
    };

    const idle = window.setTimeout(() => void start(), 800);
    return () => {
      disposed = true;
      window.clearTimeout(idle);
      window.clearTimeout(idleTimer);
      cancelAnimationFrame(frame);
      window.removeEventListener("wheel", schedule);
      window.removeEventListener("touchmove", schedule);
      lenis?.destroy();
    };
  }, []);

  return null;
}
