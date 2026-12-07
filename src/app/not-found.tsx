import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { JoLogo } from "@/components/logo";

export default function NotFound() {
  return (
    <main id="main-content" className="flex min-h-[100svh] items-center justify-center bg-surface px-6 py-20">
      <div className="max-w-lg text-center">
        <JoLogo color="currentColor" className="mx-auto w-44 text-brand-ink" />
        <p className="mt-10 text-xs font-bold uppercase tracking-[0.25em] text-red">404 · Empty plate</p>
        <h1 className="mt-4 font-display text-5xl leading-tight text-brand-ink">This page has left the table.</h1>
        <p className="mt-4 text-sm leading-relaxed text-ink/60">Let&apos;s take you back to something delicious.</p>
        <Link href="/" className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-full bg-brand-section px-6 py-3 text-sm font-bold text-on-brand-section"><ArrowLeft size={17} /> Back to Jo&apos;s</Link>
      </div>
    </main>
  );
}
