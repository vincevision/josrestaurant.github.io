import { ArrowUp, Facebook, Instagram, Music2 } from "lucide-react";
import Link from "next/link";
import { JoLogo } from "@/components/logo";
import { NewsletterForm } from "@/components/newsletter-form";
import { PatternDivider } from "@/components/pattern";
import { siteConfig } from "@/data/site";

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-brand-section text-on-brand-section">
      <PatternDivider color="#F2B705" className="absolute inset-x-0 top-0 -translate-y-1/2 opacity-50" />
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_.7fr_.7fr_1.1fr]">
          <div>
            <Link href="/" aria-label="Jo's home" className="block w-40">
              <JoLogo color="#F2B705" className="h-auto w-full" />
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-on-brand-section/65">
              Cameroonian soul, Nairobi heart. Come hungry, leave happy.
            </p>
            <div className="mt-6 flex gap-3">
              <a href={siteConfig.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Jo's on Instagram" className="social-button"><Instagram size={18} /></a>
              <a href={siteConfig.social.tiktok} target="_blank" rel="noopener noreferrer" aria-label="Jo's on TikTok" className="social-button"><Music2 size={18} /></a>
              <a href={siteConfig.social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Jo's on Facebook" className="social-button"><Facebook size={18} /></a>
            </div>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">Explore</h2>
            <ul className="mt-5 space-y-3 text-sm text-on-brand-section/70">
              <li><Link className="transition-colors hover:text-on-brand-section" href="/#story">Our story</Link></li>
              <li><Link className="transition-colors hover:text-on-brand-section" href="/#signatures">Signature dishes</Link></li>
              <li><Link className="transition-colors hover:text-on-brand-section" href="/menu">Digital menu</Link></li>
              <li><Link className="transition-colors hover:text-on-brand-section" href="/#gallery">Gallery</Link></li>
              <li><Link className="transition-colors hover:text-on-brand-section" href="/#visit">Visit us</Link></li>
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">Find us</h2>
            <address className="mt-5 space-y-3 text-sm not-italic leading-relaxed text-on-brand-section/70">
              <p>{siteConfig.address.line1}<br />{siteConfig.address.line2}, {siteConfig.address.city}</p>
              <p><a href={`tel:${siteConfig.phone.tel}`} className="transition-colors hover:text-on-brand-section">{siteConfig.phone.display}</a></p>
              <p><a href={`mailto:${siteConfig.email}`} className="transition-colors hover:text-on-brand-section">{siteConfig.email}</a></p>
            </address>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">Join our table</h2>
            <p className="mt-5 text-sm leading-relaxed text-on-brand-section/70">Be first to hear about new dishes, tasting nights, and little celebrations.</p>
            <NewsletterForm />
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-5 border-t border-on-brand-section/15 pt-6 text-xs text-on-brand-section/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {siteConfig.legalName}. All rights reserved.</p>
          <p className="flex items-center gap-2">Made with love in Nairobi <span className="text-red">♥</span></p>
          <a href="#top" className="inline-flex items-center gap-2 font-semibold text-on-brand-section/75 transition-colors hover:text-gold">
            Back to top <ArrowUp size={14} />
          </a>
        </div>
      </div>
    </footer>
  );
}
