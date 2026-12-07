"use client";

import { useSearchParams } from "next/navigation";
import { QrStudio } from "@/components/qr-studio";
import { siteConfig } from "@/data/site";

function first(value: string | string[] | null) {
  return Array.isArray(value) ? value[0] : value;
}

export function QrRoute() {
  const params = useSearchParams();
  const rawTable = Number(first(params.get("table")));
  const table = Number.isInteger(rawTable) && rawTable >= 0 && rawTable <= 30 ? rawTable : 0;

  return (
    <QrStudio
      siteUrl={siteConfig.url}
      initialTable={table}
      initialSheet={first(params.get("sheet")) === "tables"}
      initialCard={first(params.get("card")) === "a5" ? "a5" : "a6"}
    />
  );
}
