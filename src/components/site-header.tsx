"use client";

import { ArrowUpRight, Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { JoLogo } from "@/components/logo";
import { PatternDivider } from "@/components/pattern";
import { siteConfig } from "@/data/site";

const navLinks = [
  { label: "Our story", href: "/#story" },
  { label: "Signatures", href: "/#signatures" },
  { label: "Gallery", href: "/#gallery" },
  { label: "Visit us", href: "/#visit" },
];

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const closeButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButton.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        open
          ? "bg-[#0B3D2E] text-[#FFF8EC]"
          : scrolled
            ? "border-b border-[#0B3D2E]/10 bg-[#FFF8EC]/90 text-[#0B3D2E] shadow-[0_8px_30px_rgba(11,61,46,0.06)] backdrop-blur-xl"
            : "bg-transparent text-[#0B3D2E]"
      }`}
    >
      <div className={`mx-auto flex max-w-[1440px] items-center justify-between px-5 transition-all duration-500 sm:px-8 lg:px-12 ${scrolled ? "h-16" : "h-20 sm:h-24"}`}>
        <Link href="/" aria-label="Jo's home" className="relative z-10 block w-28 sm:w-32" onClick={() => setOpen(false)}>
          <JoLogo className="h-auto w-full" color={open ? "#F2B705" : "#0B3D2E"} />
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="nav-link text-sm font-medium">
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a href={`tel:${siteConfig.phone.tel}`} className="rounded-full px-4 py-3 text-sm font-semibold transition-colors hover:bg-[#0B3D2E]/5">
            Call us
          </a>
          <Link href="/menu" className="group inline-flex items-center gap-2 rounded-full bg-[#0B3D2E] px-5 py-3 text-sm font-semibold text-[#FFF8EC] transition-colors hover:bg-[#C8102E]">
            View menu
            <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>

        <button
          ref={closeButton}
          type="button"
          className="relative z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-current/20 lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>

      {open && (
        <div
          id="mobile-menu"
          className="mobile-menu-panel fixed inset-0 z-0 flex min-h-[100svh] flex-col justify-center bg-[#0B3D2E] px-7 pb-10 pt-28 text-[#FFF8EC] lg:hidden"
        >
          <PatternDivider color="#F2B705" className="absolute inset-x-0 top-24 opacity-40" />
          <nav aria-label="Mobile navigation" className="flex flex-col">
            {navLinks.map((link, index) => (
              <div key={link.href} className="mobile-link-in" style={{ animationDelay: `${0.16 + index * 0.07}s` }}>
                <Link href={link.href} onClick={() => setOpen(false)} className="flex items-center justify-between border-b border-[#FFF8EC]/15 py-5 font-display text-4xl">
                  {link.label}
                  <ArrowUpRight className="text-[#F2B705]" size={24} />
                </Link>
              </div>
            ))}
          </nav>
          <div className="mobile-link-in mt-9 flex flex-col gap-3" style={{ animationDelay: "0.5s" }}>
            <Link href="/menu" onClick={() => setOpen(false)} className="rounded-full bg-[#F2B705] px-6 py-4 text-center font-semibold text-[#0B3D2E]">
              Explore the menu
            </Link>
            <a href={`tel:${siteConfig.phone.tel}`} className="rounded-full border border-[#FFF8EC]/25 px-6 py-4 text-center font-semibold">
              Call {siteConfig.phone.display}
            </a>
          </div>
          <p className="absolute bottom-6 left-7 text-xs uppercase tracking-[0.24em] text-[#FFF8EC]/55">{siteConfig.tagline}</p>
        </div>
      )}
    </header>
  );
}
