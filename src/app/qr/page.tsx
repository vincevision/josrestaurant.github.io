import type { Metadata } from "next";
import { Suspense } from "react";
import { QrRoute } from "@/components/qr-route";

export const metadata: Metadata = {
  title: "QR Studio",
  description: "Printable Jo's menu QR codes and table tents.",
  robots: { index: false, follow: false },
};

export default function QrPage() {
  return (
    <Suspense fallback={<main id="main-content" className="min-h-[100svh] bg-surface p-6 text-brand-ink">Loading QR studio…</main>}>
      <QrRoute />
    </Suspense>
  );
}
