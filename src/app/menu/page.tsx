import type { Metadata } from "next";
import { Suspense } from "react";
import { MenuRoute } from "@/components/menu-route";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Menu",
  description: "Explore Jo's Cameroonian menu in Nairobi. Browse starters, mains, soups, grills, sides, desserts, and drinks.",
  alternates: { canonical: `${siteConfig.url}/menu/` },
};

export default function MenuPage() {
  return (
    <Suspense fallback={<main id="main-content" className="min-h-[100svh] bg-[#FFF8EC] p-6 text-[#0B3D2E]">Loading the menu…</main>}>
      <MenuRoute />
    </Suspense>
  );
}
