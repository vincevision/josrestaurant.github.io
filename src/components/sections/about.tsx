import { Quote } from "lucide-react";
import { ParallaxImage } from "@/components/parallax-image";
import { PatternDivider, SpiceIllustration } from "@/components/pattern";
import { Reveal } from "@/components/reveal";
import { SplitText } from "@/components/split-text";
import { storyContent } from "@/data/content";

export function About() {
  return (
    <section id="story" className="relative overflow-hidden bg-brand-section py-20 text-on-brand-section sm:py-28">
      <PatternDivider color="#F2B705" className="absolute inset-x-0 top-0 -translate-y-1/2 opacity-50" />
      <SpiceIllustration className="pointer-events-none absolute -right-8 top-16 h-56 w-48 text-gold/20" />

      <div className="relative mx-auto grid max-w-[1440px] items-center gap-14 px-5 sm:px-8 lg:grid-cols-[.92fr_1.08fr] lg:gap-20 lg:px-12">
        <Reveal className="relative mx-auto w-full max-w-[520px] lg:mx-0">
          <ParallaxImage
            src={storyContent.image}
            alt={storyContent.imageAlt}
            className="aspect-[4/5] rounded-[160px_160px_24px_24px] sm:rounded-[210px_210px_32px_32px]"
            sizes="(max-width: 1024px) 90vw, 42vw"
          />
          <ParallaxImage
            src={storyContent.secondaryImage}
            alt={storyContent.secondaryAlt}
            className="absolute -bottom-10 -right-3 hidden aspect-square w-48 rounded-2xl border-[6px] border-line sm:block lg:-right-10 lg:w-56"
            sizes="224px"
            strength={30}
          />
          <div className="absolute -left-3 top-8 rounded-full bg-gold px-5 py-3 text-[10px] font-bold uppercase tracking-[0.2em] text-brand-ink sm:-left-6">
            Our kitchen, our heart
          </div>
        </Reveal>

        <div>
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-gold">{storyContent.eyebrow}</p>
          </Reveal>
          <SplitText text={storyContent.title} className="mt-5 max-w-2xl font-display text-[clamp(2.6rem,5.5vw,5.2rem)] leading-[0.98] tracking-[-0.04em]" />

          <div className="mt-7 max-w-xl space-y-5 text-sm leading-relaxed text-on-brand-section/70 sm:text-base">
            {storyContent.paragraphs.map((paragraph, index) => (
              <Reveal key={paragraph} delay={index * 0.08}>
                <p>{paragraph}</p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.15} className="mt-8 flex items-start gap-4 border-l-2 border-gold pl-5">
            <Quote size={20} className="mt-1 shrink-0 text-gold" />
            <p className="font-display text-2xl italic text-on-brand-section sm:text-3xl">{storyContent.quote}</p>
          </Reveal>

          <div className="mt-10 grid grid-cols-3 gap-4 border-t border-on-brand-section/15 pt-7">
            {storyContent.stats.map((stat, index) => (
              <Reveal key={stat.label} delay={index * 0.08}>
                <p className="font-display text-2xl text-gold sm:text-3xl">{stat.value}</p>
                <p className="mt-1 text-[10px] uppercase leading-relaxed tracking-[0.14em] text-on-brand-section/55 sm:text-xs">{stat.label}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
