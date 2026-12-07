import { ArrowUpRight, Clock3, Instagram, MapPin, MessageCircle, Phone } from "lucide-react";
import { ReservationForm } from "@/components/reservation-form";
import { Reveal } from "@/components/reveal";
import { SplitText } from "@/components/split-text";
import { getWhatsAppUrl, siteConfig } from "@/data/site";

export function Visit() {
  return (
    <section id="visit" className="bg-surface py-20 sm:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="max-w-3xl">
          <Reveal><p className="text-xs font-semibold uppercase tracking-[0.26em] text-red">Come say habari</p></Reveal>
          <SplitText text="There's a seat for you." className="mt-4 font-display text-[clamp(2.8rem,6vw,5.6rem)] leading-[0.95] tracking-[-0.045em] text-brand-ink" />
          <Reveal delay={0.1}><p className="mt-5 max-w-xl text-sm leading-relaxed text-ink/65 sm:text-base">Find us in Lavington for lunch, dinner, and every good reason to gather in between.</p></Reveal>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-[1.05fr_.95fr] lg:gap-12">
          <div>
            <div className="grid gap-4 sm:grid-cols-2">
              <Reveal className="rounded-3xl border border-line/10 bg-surface-raised/60 p-6">
                <MapPin size={22} className="text-red" />
                <h3 className="mt-5 font-display text-2xl text-brand-ink">Find us</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/60">{siteConfig.address.line1}<br />{siteConfig.address.line2}, {siteConfig.address.city}</p>
                <a href={siteConfig.directions} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 text-xs font-bold text-brand-ink underline decoration-gold decoration-2 underline-offset-4">Get directions <ArrowUpRight size={14} /></a>
              </Reveal>

              <Reveal delay={0.07} className="rounded-3xl border border-line/10 bg-surface-raised/60 p-6">
                <Clock3 size={22} className="text-red" />
                <h3 className="mt-5 font-display text-2xl text-brand-ink">Opening hours</h3>
                <div className="mt-2 space-y-2 text-sm text-ink/60">
                  {siteConfig.hours.map((entry) => (
                    <div key={entry.days} className="flex flex-col gap-0.5">
                      <span>{entry.days}</span>
                      <span className="font-semibold text-brand-ink">{entry.time}</span>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.12} className="relative mt-4 overflow-hidden rounded-3xl border border-line/10 bg-surface-muted">
              <iframe
                src={siteConfig.mapEmbed}
                title="Map showing Jo's at M Square Mall, Lavington, Nairobi"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-[330px] w-full border-0 grayscale-[20%]"
              />
              <div className="pointer-events-none absolute bottom-4 left-4 rounded-full bg-surface/95 px-4 py-2 text-[11px] font-bold text-brand-ink shadow-lg backdrop-blur">
                {siteConfig.address.line1} · {siteConfig.address.line2}
              </div>
            </Reveal>

            <Reveal delay={0.16} className="mt-4 flex flex-wrap gap-3">
              <a href={getWhatsAppUrl("Hello Jo's! I'd like to know more about your restaurant.")} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-brand-section px-5 py-3 text-xs font-bold text-on-brand-section transition-colors hover:bg-red"><MessageCircle size={16} /> Chat on WhatsApp</a>
              <a href={`tel:${siteConfig.phone.tel}`} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line/20 px-5 py-3 text-xs font-bold text-brand-ink transition-colors hover:bg-surface-raised"><Phone size={15} /> {siteConfig.phone.display}</a>
              <a href={siteConfig.social.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line/20 px-5 py-3 text-xs font-bold text-brand-ink transition-colors hover:bg-surface-raised"><Instagram size={15} /> @jos.nairobi</a>
            </Reveal>
          </div>

          <Reveal delay={0.1} id="reserve" className="scroll-mt-28">
            <ReservationForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
