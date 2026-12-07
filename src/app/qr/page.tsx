import type { Metadata } from "next";
import { QrStudio } from "@/components/qr-studio";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "QR Studio",
  description: "Printable Jo's menu QR codes and table tents.",
  robots: { index: false, follow: false },
};

type QrPageProps = {
  searchParams: Promise<{ table?: string | string[]; sheet?: string | string[]; card?: string | string[] }>;
};

function first(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

export default async function QrPage({ searchParams }: QrPageProps) {
  const params = await searchParams;
  const rawTable = Number(first(params.table));
  const table = Number.isInteger(rawTable) && rawTable >= 0 && rawTable <= 30 ? rawTable : 0;

  return (
    <QrStudio
      siteUrl={siteConfig.url}
      initialTable={table}
      initialSheet={first(params.sheet) === "tables"}
      initialCard={first(params.card) === "a5" ? "a5" : "a6"}
    />
  );
}
