import type { Metadata } from "next";
import { PwaRegister } from "@/components/pwa-register";

export const metadata: Metadata = {
  title: "Menu",
  description: "Explore Jo's Cameroonian menu in Nairobi. Browse starters, mains, soups, grills, sides, desserts, and drinks.",
  alternates: { canonical: "/menu" },
};

export default function MenuLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <PwaRegister />
      {children}
    </>
  );
}
