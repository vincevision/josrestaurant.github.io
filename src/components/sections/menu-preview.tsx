import { ArrowUpRight, Leaf, Flame } from "lucide-react";
import { BaseImage as Image } from "@/components/base-image";
import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { SplitText } from "@/components/split-text";
import { formatKes, menuItems } from "@/data/menu";

const previewIds = ["ndole", "poulet-dg", "jollof-rice", "suya-skewers"];

export function MenuPreview() {
  const items = previewIds.map((id) => menuItems.find((item) => item.id === id)).filter((item) => item !== undefined);

  return (
    <section className="bg-[#F6EEDC] py-20 sm:py-28">
      <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.08fr_.92fr] lg:gap-20 lg:px-12">
        <div>
          <Reveal><p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#C8102E]">A taste of what&apos;s cooking</p></Reveal>
          <SplitText text="Your next favourite meal is here." className="mt-4 font-display text-[clamp(2.7rem,5.7vw,5.3rem)] leading-[0.97] tracking-[-0.045em] text-[#0B3D2E]" />
          <Reveal delay={0.1}><p className="mt-5 max-w-lg text-sm leading-relaxed text-[#161616]/65 sm:text-base">From slow-simmered classics to charcoal-grilled favourites, there&apos;s a place for every appetite at our table.</p></Reveal>

          <div className="mt-8 divide-y divide-[#0B3D2E]/15 border-y border-[#0B3D2E]/15">
            {items.map((item, index) => (
              <Reveal key={item.id} delay={index * 0.06}>
                <Link href={`/menu?q=${encodeURIComponent(item.name)}`} className="group flex items-center gap-4 py-5">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-display text-xl text-[#0B3D2E] sm:text-2xl">{item.name}</h3>
                      {item.tags.includes("Spicy") && <Flame size={14} aria-label="Spicy" className="text-[#C8102E]" />}
                      {item.tags.includes("Vegetarian") && <Leaf size={14} aria-label="Vegetarian" className="text-[#0B3D2E]" />}
                    </div>
                    <p className="mt-1 line-clamp-1 text-xs text-[#161616]/60 sm:text-sm">{item.description}</p>
                  </div>
                  <span className="shrink-0 text-sm font-bold text-[#0B3D2E]">{formatKes(item.price)}</span>
                  <ArrowUpRight size={17} className="shrink-0 text-[#0B3D2E]/70 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#C8102E]" />
                </Link>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.15} className="mt-8 flex flex-wrap items-center gap-4">
            <Link href="/menu" className="group inline-flex min-h-12 items-center gap-3 rounded-full bg-[#0B3D2E] px-7 py-4 text-sm font-semibold text-[#FFF8EC] transition-colors hover:bg-[#C8102E]">
              Explore the full menu <ArrowUpRight size={18} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
            <span className="text-xs text-[#161616]/60">Scan, browse, and build your order.</span>
          </Reveal>
        </div>

        <Reveal delay={0.12} className="relative mx-auto w-full max-w-[520px]">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] bg-[#0B3D2E]">
            <Image src="/images/feast-table.webp" alt="A table filled with colourful Cameroonian and African dishes" fill sizes="(max-width: 1024px) 90vw, 42vw" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B3D2E]/65 via-transparent to-transparent" />
          </div>
          <div className="absolute -bottom-6 -left-3 max-w-[250px] rounded-2xl bg-[#F2B705] p-5 text-[#0B3D2E] shadow-xl sm:-left-8 sm:p-6">
            <p className="font-display text-2xl leading-tight">Made fresh. Served with love.</p>
            <p className="mt-2 text-xs leading-relaxed text-[#0B3D2E]/70">Ask us about allergens and daily specials.</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
