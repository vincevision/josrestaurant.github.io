"use client";

import { BaseImage as Image } from "@/components/base-image";
import { useEffect, useRef } from "react";

type ParallaxImageProps = {
  src: string;
  alt: string;
  className?: string;
  imageClassName?: string;
  sizes?: string;
  priority?: boolean;
  strength?: number;
};

export function ParallaxImage({
  src,
  alt,
  className = "",
  imageClassName = "",
  sizes = "(max-width: 1024px) 100vw, 50vw",
  priority = false,
  strength = 60,
}: ParallaxImageProps) {
  const container = useRef<HTMLDivElement>(null);
  const image = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      if (!container.current || !image.current) return;
      const rect = container.current.getBoundingClientRect();
      const progress = Math.max(-1, Math.min(1, (window.innerHeight / 2 - (rect.top + rect.height / 2)) / window.innerHeight));
      image.current.style.transform = `translate3d(0, ${progress * strength}px, 0)`;
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [strength]);

  return (
    <div ref={container} className={`relative overflow-hidden ${className}`}>
      <div ref={image} className="absolute -inset-y-[8%] inset-x-0 will-change-transform">
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className={`object-cover ${imageClassName}`} />
      </div>
    </div>
  );
}
