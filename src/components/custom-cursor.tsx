"use client";

import { useEffect, useRef } from "react";

export function CustomCursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!finePointer.matches || reducedMotion.matches) return;

    document.documentElement.classList.add("has-custom-cursor");
    let visible = false;

    const move = (event: PointerEvent) => {
      if (!dot.current || !ring.current) return;
      if (!visible) {
        dot.current.style.opacity = "1";
        ring.current.style.opacity = "1";
        visible = true;
      }
      dot.current.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0) translate(-50%, -50%)`;
      ring.current.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0) translate(-50%, -50%)`;
      const target = event.target as HTMLElement | null;
      const active = Boolean(target?.closest("a, button, input, textarea, select, [data-cursor='active']"));
      ring.current.style.width = active ? "48px" : "30px";
      ring.current.style.height = active ? "48px" : "30px";
    };
    const leave = () => {
      visible = false;
      if (dot.current) dot.current.style.opacity = "0";
      if (ring.current) ring.current.style.opacity = "0";
    };

    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", leave);
    return () => {
      document.documentElement.classList.remove("has-custom-cursor");
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <>
      <div ref={dot} className="pointer-events-none fixed left-0 top-0 z-[120] h-2 w-2 rounded-full bg-[#F2B705] opacity-0 mix-blend-difference" aria-hidden="true" />
      <div ref={ring} className="pointer-events-none fixed left-0 top-0 z-[119] rounded-full border border-[#F2B705] opacity-0 mix-blend-difference transition-[width,height,opacity,transform] duration-150" style={{ width: 30, height: 30 }} aria-hidden="true" />
    </>
  );
}
