"use client";

import dynamic from "next/dynamic";
import { BaseImage as Image } from "@/components/base-image";
import { useState } from "react";
import { Reveal } from "@/components/reveal";
import { SplitText } from "@/components/split-text";
import { galleryImages } from "@/data/content";

const GalleryLightbox = dynamic(() => import("@/components/gallery-lightbox"), { ssr: false });

export function Gallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <section id="gallery" className="bg-[#FFF8EC] py-20 sm:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Reveal><p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#C8102E]">A look inside</p></Reveal>
            <SplitText text="Come for the food. Stay for the feeling." className="mt-4 max-w-4xl font-display text-[clamp(2.6rem,5.8vw,5.4rem)] leading-[0.97] tracking-[-0.045em] text-[#0B3D2E]" />
          </div>
          <Reveal delay={0.12}><p className="max-w-xs text-sm leading-relaxed text-[#161616]/60">Colour, craft, and a table full of good things. Tap any photo to take a closer look.</p></Reveal>
        </div>

        <div className="mt-10 columns-2 gap-3 sm:gap-4 lg:columns-4">
          {galleryImages.map((image, index) => (
            <Reveal key={image.src} delay={(index % 4) * 0.05} className="mb-3 break-inside-avoid sm:mb-4">
              <button
                type="button"
                onClick={() => setActiveIndex(index)}
                className={`group relative block w-full overflow-hidden rounded-2xl bg-[#0B3D2E]/10 ${image.className}`}
                aria-label={`Open photo: ${image.alt}`}
              >
                <Image src={image.src} alt={image.alt} fill sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                <span className="absolute inset-0 bg-[#0B3D2E]/0 transition-colors duration-300 group-hover:bg-[#0B3D2E]/20" />
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {activeIndex !== null && (
        <GalleryLightbox images={galleryImages} index={activeIndex} onChange={setActiveIndex} onClose={() => setActiveIndex(null)} />
      )}
    </section>
  );
}
