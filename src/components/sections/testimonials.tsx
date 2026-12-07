"use client";

import { ArrowLeft, ArrowRight, Quote, Star } from "lucide-react";
import { useEffect, useState } from "react";
import { Reveal } from "@/components/reveal";
import { SplitText } from "@/components/split-text";
import { testimonials } from "@/data/content";

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setIndex((value) => (value + 1) % testimonials.length), 6000);
    return () => window.clearInterval(timer);
  }, [paused]);

  const move = (direction: number) => setIndex((value) => (value + direction + testimonials.length) % testimonials.length);

  return (
    <section className="overflow-hidden bg-[#F2B705] py-20 text-[#0B3D2E] sm:py-24" aria-roledescription="carousel" aria-label="Guest stories">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-10 lg:grid-cols-[.7fr_1.3fr] lg:items-center lg:gap-16">
          <div>
            <Reveal><p className="text-xs font-bold uppercase tracking-[0.26em] text-[#0B3D2E]/70">Guest notes</p></Reveal>
            <SplitText text="A little love from our table." className="mt-4 font-display text-[clamp(2.5rem,4.8vw,4.5rem)] leading-[0.98] tracking-[-0.04em]" />
            <Reveal delay={0.12}>
              <div className="mt-6 flex items-center gap-3">
                <button type="button" onClick={() => move(-1)} aria-label="Previous testimonial" className="carousel-button border-[#0B3D2E]/25"><ArrowLeft size={18} /></button>
                <button type="button" onClick={() => move(1)} aria-label="Next testimonial" className="carousel-button border-[#0B3D2E]/25"><ArrowRight size={18} /></button>
              </div>
            </Reveal>
          </div>

          <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
            <div className="relative min-h-[290px] overflow-hidden sm:min-h-[250px]">
              <div className="flex transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]" style={{ transform: `translate3d(-${index * 100}%, 0, 0)` }}>
                {testimonials.map((testimonial, slide) => (
                  <figure key={testimonial.name} aria-hidden={index !== slide} className="w-full shrink-0 rounded-[28px] bg-[#FFF8EC] p-7 shadow-[0_20px_60px_rgba(11,61,46,0.12)] sm:p-10">
                    <Quote size={30} className="text-[#C8102E]" />
                    <blockquote className="mt-5 font-display text-2xl leading-snug tracking-[-0.02em] text-[#0B3D2E] sm:text-3xl">
                      “{testimonial.quote}”
                    </blockquote>
                    <figcaption className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[#0B3D2E]/10 pt-5">
                      <div>
                        <p className="text-sm font-bold">{testimonial.name}</p>
                        <p className="mt-1 text-xs text-[#161616]/60">{testimonial.detail}</p>
                      </div>
                      <div className="flex items-center gap-1" role="img" aria-label="5 out of 5 stars">
                        {Array.from({ length: 5 }).map((_, star) => <Star key={star} size={14} fill="currentColor" />)}
                      </div>
                    </figcaption>
                    <p className="mt-3 text-[9px] uppercase tracking-[0.16em] text-[#161616]/60">Sample guest story · replace with a verified review</p>
                  </figure>
                ))}
              </div>
            </div>
            <div className="mt-5 flex gap-2" role="tablist" aria-label="Choose testimonial">
              {testimonials.map((testimonial, dot) => (
                <button key={testimonial.name} type="button" role="tab" aria-selected={index === dot} aria-label={`Show testimonial ${dot + 1}`} onClick={() => setIndex(dot)} className={`h-1.5 rounded-full transition-all ${index === dot ? "w-8 bg-[#0B3D2E]" : "w-4 bg-[#0B3D2E]/25"}`} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
