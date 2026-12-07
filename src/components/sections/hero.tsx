"use client";

import { ArrowDownRight, ArrowUpRight, MapPin, Phone } from "lucide-react";
import { BaseImage as Image } from "@/components/base-image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { Magnetic } from "@/components/magnetic";
import { PlantainIllustration, SpiceIllustration } from "@/components/pattern";
import { siteConfig } from "@/data/site";

const headlineLines = [
  { text: "Cameroonian", accent: false },
  { text: "soul.", accent: true },
  { text: "Nairobi heart.", accent: false },
];

export function Hero() {
  const section = useRef<HTMLElement>(null);
  const image = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      if (!section.current || !image.current) return;
      const progress = Math.max(0, Math.min(1, -section.current.getBoundingClientRect().top / window.innerHeight));
      image.current.style.transform = `translate3d(0, ${progress * 90}px, 0) scale(${1 + progress * 0.06})`;
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
    };
  }, []);

  return (
    <section ref={section} id="top" className="relative overflow-hidden bg-[#FFF8EC] pb-10 pt-28 sm:pt-32 lg:min-h-[100svh] lg:pb-14 lg:pt-36">
      <div className="pointer-events-none absolute -right-24 top-20 h-[420px] w-[420px] rounded-full bg-[#F2B705]/10 blur-3xl" />
      <div className="pointer-events-none absolute -left-32 bottom-0 h-[360px] w-[360px] rounded-full bg-[#C8102E]/5 blur-3xl" />

      <div className="relative mx-auto grid max-w-[1440px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.02fr_.98fr] lg:gap-10 lg:px-12">
        <div className="relative z-10">
          <div className="hero-fade mb-6 inline-flex items-center gap-2 rounded-full border border-[#0B3D2E]/15 bg-white/50 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#0B3D2E] sm:text-[11px]" style={{ animationDelay: "0.15s" }}>
            <span className="h-1.5 w-1.5 rounded-full bg-[#C8102E]" />
            Cameroonian kitchen · Lavington
          </div>

          <h1 className="font-display text-[clamp(3.5rem,8.2vw,7.4rem)] font-medium leading-[0.88] tracking-[-0.055em] text-[#0B3D2E]" aria-label="Cameroonian soul. Nairobi heart.">
            {headlineLines.map((line, index) => (
              <span key={line.text} className="block overflow-hidden pb-[0.08em]">
                <span
                  className={`hero-rise block ${line.accent ? "italic text-[#C8102E]" : ""}`}
                  style={{ animationDelay: `${0.22 + index * 0.1}s` }}
                  aria-hidden="true"
                >
                  {line.text}
                </span>
              </span>
            ))}
          </h1>

          <p className="hero-fade mt-6 max-w-lg text-base leading-relaxed text-[#161616]/70 sm:text-lg" style={{ animationDelay: "0.62s" }}>
            Bold spices, generous plates, and the kind of hospitality that feels like family. Welcome to {siteConfig.tagline.toLowerCase()}.
          </p>

          <div className="hero-fade mt-8 flex flex-col gap-3 sm:flex-row" style={{ animationDelay: "0.76s" }}>
            <Magnetic>
              <Link href="/menu" className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-[#0B3D2E] px-7 py-4 text-sm font-semibold text-[#FFF8EC] transition-colors hover:bg-[#C8102E]">
                View menu
                <ArrowUpRight size={18} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </Magnetic>
            <Magnetic>
              <Link href="#reserve" className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full border border-[#0B3D2E]/25 px-7 py-4 text-sm font-semibold text-[#0B3D2E] transition-colors hover:border-[#0B3D2E] hover:bg-white">
                <Phone size={16} /> Reserve / Call
              </Link>
            </Magnetic>
          </div>

          <div className="hero-fade mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs text-[#161616]/60" style={{ animationDelay: "0.95s" }}>
            <span className="inline-flex items-center gap-2"><MapPin size={14} className="text-[#C8102E]" /> {siteConfig.address.line1}, {siteConfig.address.line2}</span>
            <span className="inline-flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-[#0B3D2E]" /> Tue–Sat · 12:30–21:30</span>
          </div>
        </div>

        <div className="hero-fade relative mx-auto w-full max-w-[590px] lg:mx-0 lg:ml-auto" style={{ animationDelay: "0.3s" }}>
          <div className="relative aspect-[4/5] overflow-hidden rounded-[190px_190px_28px_28px] bg-[#0B3D2E] sm:rounded-[240px_240px_36px_36px]">
            <div ref={image} className="absolute -inset-y-[8%] inset-x-0 will-change-transform">
              <Image
                src="/images/hero-feast.webp"
                alt="A generous spread of grilled fish, jollof rice, plantain, and fresh vegetables"
                fill
                priority
                sizes="(max-width: 1024px) 92vw, 46vw"
                className="object-cover"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B3D2E]/55 via-transparent to-transparent" />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 text-[#FFF8EC] sm:p-8">
              <div>
                <p className="text-[10px] uppercase tracking-[0.25em] text-[#F2B705]">From our table</p>
                <p className="mt-2 font-display text-2xl">Come hungry. Leave family.</p>
              </div>
              <a href="#signatures" aria-label="Discover signature dishes" className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#FFF8EC]/40 transition-colors hover:bg-[#F2B705] hover:text-[#0B3D2E]">
                <ArrowDownRight size={20} />
              </a>
            </div>
          </div>

          <div className="float-spice absolute -left-5 top-[16%] hidden text-[#0B3D2E] sm:block lg:-left-12">
            <SpiceIllustration className="h-28 w-24" />
          </div>

          <div className="float-plantain absolute -bottom-7 -right-2 hidden w-40 text-[#C8102E] sm:block lg:-right-8">
            <PlantainIllustration className="h-auto w-full" />
          </div>

          <div className="absolute -right-3 top-6 flex h-24 w-24 rotate-6 items-center justify-center rounded-full bg-[#F2B705] text-center text-[#0B3D2E] shadow-xl sm:-right-5 sm:h-28 sm:w-28">
            <div>
              <p className="font-display text-lg font-semibold leading-none">Authentic</p>
              <p className="mt-1 text-[9px] font-bold uppercase tracking-[0.18em]">Cameroonian</p>
              <p className="mt-1 text-[9px] uppercase tracking-[0.18em]">cuisine</p>
            </div>
          </div>
        </div>
      </div>

      <div className="relative mx-auto mt-14 max-w-[1440px] px-5 sm:px-8 lg:mt-16 lg:px-12">
        <div className="flex items-center justify-between border-t border-[#0B3D2E]/15 pt-5 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#0B3D2E]/70">
          <span>Slow cooked</span><span className="hidden sm:inline">Boldly spiced</span><span>Generously served</span><span className="hidden md:inline">Always welcoming</span>
        </div>
      </div>
    </section>
  );
}
