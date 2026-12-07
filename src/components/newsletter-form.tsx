"use client";

import { ArrowRight, Check } from "lucide-react";
import { FormEvent, useState } from "react";
import { getWhatsAppUrl } from "@/data/site";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [readyLink, setReadyLink] = useState<string | null>(null);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const url = getWhatsAppUrl(
      `Hello Jo's! Please add ${email} to your newsletter list. I'd love to hear about new dishes and special evenings.`,
    );
    setReadyLink(url);
    window.open(url, "_blank", "noopener,noreferrer");
  }

  if (readyLink) {
    return (
      <div className="rounded-2xl border border-[#F2B705]/40 bg-[#FFF8EC]/5 p-4" role="status">
        <p className="flex items-center gap-2 text-sm font-semibold text-[#FFF8EC]">
          <Check size={17} className="text-[#F2B705]" /> Continue in WhatsApp to confirm.
        </p>
        <a href={readyLink} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-xs text-[#FFF8EC]/65 underline underline-offset-4">
          WhatsApp didn&apos;t open? Tap here.
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="mt-5">
      <label htmlFor="newsletter-email" className="sr-only">Email address</label>
      <div className="flex items-center gap-2 rounded-full border border-[#FFF8EC]/25 p-1.5 focus-within:border-[#F2B705]">
        <input
          id="newsletter-email"
          type="email"
          required
          autoComplete="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="Your email address"
          className="min-w-0 flex-1 bg-transparent px-4 py-2.5 text-sm text-[#FFF8EC] outline-none placeholder:text-[#FFF8EC]/65"
        />
        <button type="submit" aria-label="Join the newsletter" className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F2B705] text-[#0B3D2E] transition-transform hover:scale-105">
          <ArrowRight size={18} />
        </button>
      </div>
      <p className="mt-3 text-[11px] leading-relaxed text-[#FFF8EC]/60">
        Good food, new dishes, and occasional specials. No spam.
      </p>
    </form>
  );
}
