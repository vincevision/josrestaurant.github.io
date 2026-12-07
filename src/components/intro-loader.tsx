"use client";

import { useEffect, useState } from "react";
import { JoLogo } from "@/components/logo";
import { withBasePath } from "@/lib/path";

const CRITICAL_ASSETS = [
  "/images/hero-feast.webp",
  "/images/chef-kitchen.webp",
  "/images/jollof-rice.webp",
].map(withBasePath);

type Phase = "checking" | "drawing" | "filled" | "revealing" | "done";

function preloadImage(src: string) {
  return new Promise<void>((resolve) => {
    const image = new Image();
    image.onload = () => resolve();
    image.onerror = () => resolve();
    image.src = src;
  });
}

function wait(milliseconds: number) {
  return new Promise<void>((resolve) => window.setTimeout(resolve, milliseconds));
}

export function IntroLoader() {
  const [phase, setPhase] = useState<Phase>("checking");
  const [progress, setProgress] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let previousOverflow = "";

    const run = async () => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      setReducedMotion(reduced);
      let seen = false;
      try {
        seen = sessionStorage.getItem("jos-intro-seen") === "true";
      } catch {
        // Storage can be unavailable in private browsing; the intro still works.
      }

      if (seen) {
        setPhase("done");
        return;
      }

      try {
        sessionStorage.setItem("jos-intro-seen", "true");
      } catch {
        // No-op.
      }

      previousOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      setPhase("drawing");
      const startedAt = performance.now();
      let loaded = 0;
      const tasks = [
        ...CRITICAL_ASSETS.map((src) =>
          preloadImage(src).then(() => {
            loaded += 1;
            if (!cancelled) setProgress(Math.round((loaded / 4) * 100));
          }),
        ),
        document.fonts.ready.then(() => {
          loaded += 1;
          if (!cancelled) setProgress(Math.round((loaded / 4) * 100));
        }),
      ];

      await Promise.allSettled(tasks);
      const remaining = reduced ? 0 : Math.max(0, 2300 - (performance.now() - startedAt));
      await wait(remaining);
      if (cancelled) return;

      setProgress(100);
      setPhase("filled");
      await wait(reduced ? 80 : 420);
      if (cancelled) return;

      setPhase("revealing");
      await wait(reduced ? 320 : 1250);
      if (!cancelled) setPhase("done");
      document.body.style.overflow = previousOverflow;
    };

    void run();

    return () => {
      cancelled = true;
      document.body.style.overflow = "";
    };
  }, []);

  if (phase === "checking" || phase === "done") return null;

  const isRevealing = phase === "revealing";

  return (
    <div
      className={`intro-loader ${isRevealing ? "is-revealing" : ""} ${reducedMotion ? "is-reduced" : ""}`}
      role="status"
      aria-label="Loading Jo's"
    >
      <div className="intro-panel intro-panel-top" />
      <div className="intro-panel intro-panel-bottom" />

      <div className="intro-brand">
        <div className="flex w-[min(68vw,340px)] flex-col items-center">
          <JoLogo
            decorative
            filled={reducedMotion || phase === "filled" || isRevealing}
            drawing={!reducedMotion}
            color="#FFF8EC"
            fillColor="#F2B705"
            className="h-auto w-full text-[#FFF8EC]"
          />
          <p className={`intro-tagline mt-5 text-center text-[11px] font-medium uppercase tracking-[0.32em] text-[#FFF8EC]/80 sm:text-xs ${phase === "filled" || isRevealing ? "is-visible" : ""}`}>
            Taste of Cameroon, in Nairobi
          </p>
        </div>
      </div>

      <div className={`intro-progress absolute bottom-10 left-1/2 w-[min(70vw,320px)] -translate-x-1/2 ${isRevealing ? "is-hidden" : ""}`}>
        <div className="mb-3 flex items-center justify-between text-[10px] uppercase tracking-[0.24em] text-[#FFF8EC]/65">
          <span>Setting the table</span>
          <span>{progress}%</span>
        </div>
        <div className="h-px w-full overflow-hidden bg-[#FFF8EC]/20">
          <div className="h-full bg-[#F2B705] transition-[width] duration-300 ease-out" style={{ width: `${progress}%` }} />
        </div>
      </div>
    </div>
  );
}
