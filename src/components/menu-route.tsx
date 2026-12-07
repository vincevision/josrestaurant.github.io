"use client";

import { useSearchParams } from "next/navigation";
import { MenuExperience } from "@/components/menu-experience";

function first(value: string | string[] | null) {
  return Array.isArray(value) ? value[0] : value;
}

export function MenuRoute() {
  const params = useSearchParams();
  const rawTable = Number(first(params.get("table")));
  const tableNumber = Number.isInteger(rawTable) && rawTable >= 1 && rawTable <= 30 ? rawTable : null;

  return <MenuExperience tableNumber={tableNumber} initialQuery={first(params.get("q")) || ""} />;
}
