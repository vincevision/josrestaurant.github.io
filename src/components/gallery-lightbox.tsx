"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { BaseImage as Image } from "@/components/base-image";
import { useCallback, useEffect, useRef } from "react";

type GalleryImage = { src: string; alt: string; className: string };

export default function GalleryLightbox({
  images,
  index,
  onChange,
  onClose,
}: {
  images: GalleryImage[];
  index: number;
  onChange: (index: number) => void;
  onClose: () => void;
}) {
  const closeButton = useRef<HTMLButtonElement>(null);
  const reducedMotion = useReducedMotion();
  const previous = useCallback(() => onChange((index - 1 + images.length) % images.length), [index, images.length, onChange]);
  const next = useCallback(() => onChange((index + 1) % images.length), [index, images.length, onChange]);

  useEffect(() => {
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButton.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowLeft") previous();
      if (event.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose, previous, next]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/95 p-4 sm:p-10"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      role="dialog"
      aria-modal="true"
      aria-label="Photo gallery"
      onClick={onClose}
    >
      <button ref={closeButton} type="button" onClick={onClose} aria-label="Close gallery" className="absolute right-4 top-4 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:bg-surface-raised hover:text-ink sm:right-8 sm:top-8">
        <X size={22} />
      </button>
      <button type="button" onClick={(event) => { event.stopPropagation(); previous(); }} aria-label="Previous photo" className="absolute left-3 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:bg-surface-raised hover:text-ink sm:left-8">
        <ChevronLeft size={24} />
      </button>
      <button type="button" onClick={(event) => { event.stopPropagation(); next(); }} aria-label="Next photo" className="absolute right-3 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:bg-surface-raised hover:text-ink sm:right-8">
        <ChevronRight size={24} />
      </button>

      <motion.div
        key={index}
        className="relative h-[75svh] w-full max-w-5xl"
        initial={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
        onClick={(event) => event.stopPropagation()}
      >
        <Image src={images[index].src} alt={images[index].alt} fill sizes="100vw" className="object-contain" priority />
      </motion.div>
      <p className="absolute bottom-5 text-xs tracking-[0.18em] text-white/60">{index + 1} / {images.length}</p>
    </motion.div>
  );
}
