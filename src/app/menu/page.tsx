import { MenuExperience } from "@/components/menu-experience";

type MenuPageProps = {
  searchParams: Promise<{ table?: string | string[]; q?: string | string[] }>;
};

function first(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

export default async function MenuPage({ searchParams }: MenuPageProps) {
  const params = await searchParams;
  const rawTable = Number(first(params.table));
  const tableNumber = Number.isInteger(rawTable) && rawTable >= 1 && rawTable <= 30 ? rawTable : null;
  const initialQuery = first(params.q) || "";

  return <MenuExperience tableNumber={tableNumber} initialQuery={initialQuery} />;
}
