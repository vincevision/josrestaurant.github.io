"use client";

import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { BaseImage as Image } from "@/components/base-image";
import Link from "next/link";
import { useRef } from "react";
import { Reveal } from "@/components/reveal";
import { SplitText } from "@/components/split-text";
import { formatKes, getMenuItem, signatureDishIds } from "@/data/menu";

export function Signatures() {
  const track = useRef<HTMLDivElement>(null);
  const dishes = signatureDishIds.map(getMenuItem).filter((item) => item !== undefined);

  const scroll = (direction: number) => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.current?.scrollBy({ left: direction * 350, behavior: reduced ? "auto" : "smooth" });
  };

  return (
    <section id="signatures" className="overflow-hidden bg-[#FFF8EC] py-20 sm:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-7 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Reveal><p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#C8102E]">House favourites</p></Reveal>
            <SplitText text="Meet the signatures." className="mt-4 max-w-3xl font-display text-[clamp(2.7rem,6vw,5.6rem)] leading-[0.95] tracking-[-0.045em] text-[#0B3D2E]" />
            <Reveal delay={0.1}><p className="mt-5 max-w-xl text-sm leading-relaxed text-[#161616]/65 sm:text-base">The dishes that tell our story — rich, vibrant, and made for sharing.</p></Reveal>
          </div>
          <Reveal delay={0.15} className="flex gap-2">
            <button type="button" onClick={() => scroll(-1)} aria-label="Previous signature dishes" className="carousel-button"><ArrowLeft size={19} /></button>
            <button type="button" onClick={() => scroll(1)} aria-label="Next signature dishes" className="carousel-button"><ArrowRight size={19} /></button>
          </Reveal>
        </div>
      </div>

      <div ref={track} className="mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-6 [scrollbar-width:none] sm:px-8 lg:px-12 [&::-webkit-scrollbar]:hidden">
        {dishes.map((dish, index) => (
          <Reveal key={dish.id} delay={Math.min(index * 0.05, 0.25)} className="w-[78vw] max-w-[330px] shrink-0 snap-start">
            <article className={`group transition-transform duration-500 hover:-translate-y-2 ${index % 2 === 0 ? "hover:-rotate-[0.8deg]" : "hover:rotate-[0.8deg]"}`}>
              <Link href={`/menu?q=${encodeURIComponent(dish.name)}`} className="block">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[24px] bg-[#0B3D2E]/10">
                  {dish.image && (
                    <Image src={dish.image} alt={dish.name} fill sizes="(max-width: 640px) 78vw, 330px" className="object-cover transition-transform duration-700 ease-out group-hover:scale-110" />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B3D2E]/70 via-transparent to-transparent" />
                  <span className="absolute left-4 top-4 rounded-full bg-[#FFF8EC]/95 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.14em] text-[#0B3D2E]">
                    {dish.tags.includes("Chef's Pick") ? "Chef's pick" : dish.tags[0]}
                  </span>
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5 text-[#FFF8EC]">
                    <div>
                      <h3 className="font-display text-2xl leading-tight">{dish.name}</h3>
                      <p className="mt-2 text-xs font-semibold text-[#F2B705]">{formatKes(dish.price)}</p>
                    </div>
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#FFF8EC]/40 transition-colors group-hover:bg-[#F2B705] group-hover:text-[#0B3D2E]"><ArrowUpRight size={18} /></span>
                  </div>
                </div>
                <p className="mt-4 line-clamp-2 text-sm leading-relaxed text-[#161616]/60">{dish.description}</p>
              </Link>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
