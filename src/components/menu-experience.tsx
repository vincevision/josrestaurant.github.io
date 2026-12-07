"use client";

import { Check, ChevronLeft, Flame, Leaf, Minus, Phone, Plus, Search, ShoppingBag, Star, UtensilsCrossed, WifiOff, X } from "lucide-react";
import { BaseImage as Image } from "@/components/base-image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { JoLogo } from "@/components/logo";
import { useOnlineStatus } from "@/components/pwa-register";
import { formatKes, menuCategories, menuItems, type MenuCategoryId, type MenuItem, type MenuTag } from "@/data/menu";
import { getWhatsAppUrl, siteConfig } from "@/data/site";

type Filter = "all" | "vegetarian" | "spicy" | "chef";
type Order = Record<string, number>;

const filterOptions: { id: Filter; label: string; icon?: typeof Leaf }[] = [
  { id: "all", label: "All" },
  { id: "vegetarian", label: "Vegetarian", icon: Leaf },
  { id: "spicy", label: "Spicy", icon: Flame },
  { id: "chef", label: "Chef's picks", icon: Star },
];

function TagPill({ tag }: { tag: MenuTag }) {
  const style =
    tag === "Spicy"
      ? "bg-[#C8102E]/10 text-[#A20D25]"
      : tag === "Vegetarian" || tag === "Vegan"
        ? "bg-[#0B3D2E]/10 text-[#0B3D2E]"
        : tag === "Chef's Pick"
          ? "bg-[#F2B705]/20 text-[#6B4E00]"
          : "bg-[#161616]/5 text-[#161616]/70";

  return <span className={`rounded-full px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.08em] ${style}`}>{tag}</span>;
}

function MenuItemRow({
  item,
  quantity,
  onAdd,
  onRemove,
}: {
  item: MenuItem;
  quantity: number;
  onAdd: () => void;
  onRemove: () => void;
}) {
  return (
    <article className="flex gap-3 border-b border-[#0B3D2E]/10 py-5 last:border-b-0 sm:gap-5 sm:py-6">
      {item.image && (
        <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl bg-[#0B3D2E]/10 sm:h-28 sm:w-28">
          <Image src={item.image} alt={item.name} fill sizes="112px" className="object-cover" />
        </div>
      )}
      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-xl leading-tight text-[#0B3D2E] sm:text-2xl">{item.name}</h3>
          <p className="shrink-0 pt-0.5 text-sm font-bold text-[#0B3D2E]">{formatKes(item.price)}</p>
        </div>
        <p className="mt-1.5 text-xs leading-relaxed text-[#161616]/60 sm:text-sm">{item.description}</p>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {item.tags.map((tag) => <TagPill key={tag} tag={tag} />)}
          </div>
          {quantity > 0 ? (
            <div className="flex items-center gap-2 rounded-full bg-[#0B3D2E] p-1 text-[#FFF8EC]">
              <button type="button" onClick={onRemove} aria-label={`Remove one ${item.name}`} className="inline-flex h-7 w-7 items-center justify-center rounded-full transition-colors hover:bg-white/15"><Minus size={14} /></button>
              <span className="min-w-4 text-center text-xs font-bold" aria-live="polite">{quantity}</span>
              <button type="button" onClick={onAdd} aria-label={`Add one ${item.name}`} className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#F2B705] text-[#0B3D2E]"><Plus size={14} /></button>
            </div>
          ) : (
            <button type="button" onClick={onAdd} aria-label={`Add ${item.name} to order`} className="inline-flex h-8 items-center gap-1.5 rounded-full border border-[#0B3D2E]/20 px-3 text-[11px] font-bold text-[#0B3D2E] transition-colors hover:bg-[#0B3D2E] hover:text-[#FFF8EC]">
              <Plus size={13} /> Add
            </button>
          )}
        </div>
      </div>
    </article>
  );
}

export function MenuExperience({ tableNumber, initialQuery }: { tableNumber: number | null; initialQuery: string }) {
  const [query, setQuery] = useState(initialQuery);
  const [filter, setFilter] = useState<Filter>("all");
  const [activeCategory, setActiveCategory] = useState<MenuCategoryId>("starters");
  const [order, setOrder] = useState<Order>({});
  const [hydrated, setHydrated] = useState(false);
  const sectionRefs = useRef<Partial<Record<MenuCategoryId, HTMLElement | null>>>({});
  const online = useOnlineStatus();

  useEffect(() => {
    let cancelled = false;
    queueMicrotask(() => {
      if (cancelled) return;
      try {
        const saved = sessionStorage.getItem("jos-menu-order");
        if (saved) {
          const parsed = JSON.parse(saved) as Order;
          const valid = Object.fromEntries(Object.entries(parsed).filter(([id, quantity]) => menuItems.some((item) => item.id === id) && Number.isInteger(quantity) && quantity > 0));
          setOrder(valid);
        }
      } catch {
        // Ignore malformed or unavailable session storage.
      }
      setHydrated(true);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      sessionStorage.setItem("jos-menu-order", JSON.stringify(order));
    } catch {
      // Ordering still works for the current page.
    }
  }, [order, hydrated]);

  const filteredItems = useMemo(() => {
    const normalize = (value: string) => value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
    const normalized = normalize(query.trim());
    return menuItems.filter((item) => {
      const matchesQuery = !normalized || normalize(`${item.name} ${item.description} ${item.tags.join(" ")}`).includes(normalized);
      const matchesFilter =
        filter === "all" ||
        (filter === "vegetarian" && (item.tags.includes("Vegetarian") || item.tags.includes("Vegan"))) ||
        (filter === "spicy" && item.tags.includes("Spicy")) ||
        (filter === "chef" && item.tags.includes("Chef's Pick"));
      return matchesQuery && matchesFilter;
    });
  }, [query, filter]);

  const visibleCategories = menuCategories
    .map((category) => ({ ...category, items: filteredItems.filter((item) => item.category === category.id) }))
    .filter((category) => category.items.length > 0);

  useEffect(() => {
    const elements = visibleCategories.map((category) => sectionRefs.current[category.id]).filter((element): element is HTMLElement => Boolean(element));
    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) setActiveCategory(visible[0].target.id.replace("category-", "") as MenuCategoryId);
      },
      { rootMargin: "-185px 0px -58% 0px", threshold: 0 },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [visibleCategories]);

  const orderCount = Object.values(order).reduce((sum, quantity) => sum + quantity, 0);
  const orderTotal = Object.entries(order).reduce((sum, [id, quantity]) => {
    const item = menuItems.find((entry) => entry.id === id);
    return sum + (item?.price || 0) * quantity;
  }, 0);

  const addItem = (id: string) => setOrder((current) => ({ ...current, [id]: (current[id] || 0) + 1 }));
  const removeItem = (id: string) => setOrder((current) => {
    const next = { ...current };
    if ((next[id] || 0) <= 1) delete next[id];
    else next[id] -= 1;
    return next;
  });

  const orderUrl = getWhatsAppUrl(
    [
      `Hello Jo's! I'd like to place an order${tableNumber ? ` for Table ${tableNumber}` : ""}.`,
      "",
      ...Object.entries(order).map(([id, quantity]) => {
        const item = menuItems.find((entry) => entry.id === id);
        return `${quantity}× ${item?.name || id} — ${formatKes((item?.price || 0) * quantity)}`;
      }),
      "",
      `Estimated total: ${formatKes(orderTotal)}`,
      tableNumber ? `Table: ${tableNumber}` : "Please confirm dine-in or takeaway.",
      "",
      "Name: ",
      "Please confirm availability and the final total. Asante!",
    ].join("\n"),
  );

  const jumpToCategory = (id: MenuCategoryId) => {
    setActiveCategory(id);
    sectionRefs.current[id]?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="min-h-[100svh] bg-[#FFF8EC] pb-28 text-[#161616]">
      <header className="sticky top-0 z-40 border-b border-[#0B3D2E]/10 bg-[#FFF8EC]/95 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6">
          <Link href="/" prefetch={false} aria-label="Jo's home" className="block w-24"><JoLogo color="#0B3D2E" className="h-auto w-full" /></Link>
          <div className="flex items-center gap-2">
            {tableNumber && <span className="rounded-full bg-[#F2B705] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-[#0B3D2E]">Table {tableNumber}</span>}
            {!online && <span className="inline-flex items-center gap-1 rounded-full bg-[#C8102E]/10 px-2.5 py-1.5 text-[10px] font-bold text-[#A20D25]"><WifiOff size={12} /> Offline</span>}
            <a href={`tel:${siteConfig.phone.tel}`} aria-label={`Call Jo's on ${siteConfig.phone.display}`} className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#0B3D2E]/15 text-[#0B3D2E]"><Phone size={17} /></a>
          </div>
        </div>
      </header>

      <section className="relative overflow-hidden bg-[#0B3D2E] px-5 py-10 text-[#FFF8EC] sm:px-6 sm:py-12">
        <div className="pointer-events-none absolute inset-0 opacity-[0.06] [background-image:linear-gradient(45deg,transparent_48%,#F2B705_49%,#F2B705_51%,transparent_52%),linear-gradient(-45deg,transparent_48%,#F2B705_49%,#F2B705_51%,transparent_52%)] [background-size:48px_48px]" />
        <div className="relative mx-auto max-w-5xl">
          <p className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.24em] text-[#F2B705]"><UtensilsCrossed size={13} /> {siteConfig.tagline}</p>
          <h1 className="mt-3 font-display text-5xl leading-none tracking-[-0.04em] sm:text-6xl">The menu.</h1>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#FFF8EC]/70">
            {tableNumber ? `Ordering for Table ${tableNumber}. Add your favourites, then send your order to our team on WhatsApp.` : "Cameroonian classics, charcoal grills, and something sweet for later. Add dishes to build your WhatsApp order."}
          </p>
        </div>
      </section>

      <div className="sticky top-16 z-30 border-b border-[#0B3D2E]/10 bg-[#FFF8EC]/95 shadow-[0_8px_24px_rgba(11,61,46,0.04)] backdrop-blur-xl">
        <div className="mx-auto max-w-5xl px-4 pb-3 pt-4 sm:px-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <label htmlFor="menu-search" className="sr-only">Search the menu</label>
              <Search size={17} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#0B3D2E]/70" />
              <input id="menu-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search dishes, ingredients…" className="h-11 w-full rounded-full border border-[#0B3D2E]/15 bg-white/70 pl-11 pr-10 text-sm outline-none transition-colors focus:border-[#0B3D2E]" />
              {query && <button type="button" onClick={() => setQuery("")} aria-label="Clear search" className="absolute right-2 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-[#0B3D2E]/70 hover:bg-[#0B3D2E]/5"><X size={15} /></button>}
            </div>
            <div className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" aria-label="Menu filters">
              {filterOptions.map((option) => {
                const Icon = option.icon;
                const selected = filter === option.id;
                return (
                  <button key={option.id} type="button" aria-pressed={selected} onClick={() => setFilter(option.id)} className={`inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full border px-3.5 text-[11px] font-bold transition-colors ${selected ? "border-[#0B3D2E] bg-[#0B3D2E] text-[#FFF8EC]" : "border-[#0B3D2E]/15 bg-white/50 text-[#0B3D2E]"}`}>
                    {Icon && <Icon size={13} />} {option.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
        <nav aria-label="Menu categories" className="mx-auto max-w-5xl overflow-x-auto px-4 [scrollbar-width:none] sm:px-6 [&::-webkit-scrollbar]:hidden">
          <div className="flex min-w-max gap-1 pb-2">
            {menuCategories.map((category) => (
              <button key={category.id} type="button" onClick={() => jumpToCategory(category.id)} aria-current={activeCategory === category.id ? "true" : undefined} className={`relative rounded-full px-4 py-2 text-xs font-semibold transition-colors ${activeCategory === category.id ? "bg-[#F2B705] text-[#0B3D2E]" : "text-[#0B3D2E]/70 hover:text-[#0B3D2E]"}`}>
                {category.label}
              </button>
            ))}
          </div>
        </nav>
      </div>

      <main id="main-content" className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="flex items-center justify-between gap-4 py-5 text-xs text-[#161616]/60">
          <p aria-live="polite">{filteredItems.length} {filteredItems.length === 1 ? "dish" : "dishes"} {query || filter !== "all" ? "found" : "to explore"}</p>
          {(query || filter !== "all") && <button type="button" onClick={() => { setQuery(""); setFilter("all"); }} className="font-bold text-[#0B3D2E] underline underline-offset-4">Reset filters</button>}
        </div>

        {visibleCategories.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-[#0B3D2E]/20 px-6 py-16 text-center">
            <Search size={28} className="mx-auto text-[#0B3D2E]/70" />
            <h2 className="mt-4 font-display text-3xl text-[#0B3D2E]">No dishes found.</h2>
            <p className="mt-2 text-sm text-[#161616]/60">Try another search or clear your filters.</p>
            <button type="button" onClick={() => { setQuery(""); setFilter("all"); }} className="mt-6 rounded-full bg-[#0B3D2E] px-6 py-3 text-sm font-bold text-[#FFF8EC]">Show the full menu</button>
          </div>
        ) : (
          visibleCategories.map((category) => (
            <section key={category.id} id={`category-${category.id}`} ref={(element) => { sectionRefs.current[category.id] = element; }} className="scroll-mt-[210px] border-b border-[#0B3D2E]/15 py-7 last:border-b-0 sm:scroll-mt-[220px]">
              <div className="mb-1 flex items-end justify-between gap-4">
                <div>
                  <h2 className="font-display text-3xl tracking-[-0.025em] text-[#0B3D2E] sm:text-4xl">{category.label}</h2>
                  <p className="mt-1 text-xs text-[#161616]/60">{category.note}</p>
                </div>
                <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#0B3D2E]/70">{category.items.length} items</span>
              </div>
              {category.items.map((item) => (
                <MenuItemRow key={item.id} item={item} quantity={order[item.id] || 0} onAdd={() => addItem(item.id)} onRemove={() => removeItem(item.id)} />
              ))}
            </section>
          ))
        )}

        <aside className="my-8 rounded-2xl bg-[#F6EEDC] p-5 text-xs leading-relaxed text-[#161616]/60">
          <p className="font-bold text-[#0B3D2E]">Good to know</p>
          <p className="mt-2">Prices are in Kenyan Shillings and are subject to change. Please tell us about allergies before ordering — our kitchen handles nuts, seafood, and other allergens.</p>
        </aside>
      </main>

      <footer className="border-t border-[#0B3D2E]/10 px-5 py-8 text-center text-xs text-[#161616]/60">
        <p>{siteConfig.address.full}</p>
        <p className="mt-2">{siteConfig.hours.map((entry) => `${entry.days}: ${entry.time}`).join(" · ")}</p>
        <Link href="/" className="mt-4 inline-flex items-center gap-1 font-bold text-[#0B3D2E]"><ChevronLeft size={14} /> Back to Jo&apos;s</Link>
      </footer>

      {orderCount > 0 && (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#0B3D2E]/10 bg-[#FFF8EC]/95 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 shadow-[0_-12px_40px_rgba(11,61,46,0.12)] backdrop-blur-xl">
          <div className="mx-auto flex max-w-5xl items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#0B3D2E] text-[#F2B705]"><ShoppingBag size={19} /><span className="sr-only">{orderCount} items</span></div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-bold text-[#0B3D2E]">{orderCount} {orderCount === 1 ? "item" : "items"}{tableNumber ? ` · Table ${tableNumber}` : ""}</p>
              <p className="text-sm font-bold text-[#0B3D2E]">{formatKes(orderTotal)} <span className="text-[10px] font-normal text-[#161616]/60">estimated</span></p>
            </div>
            <a href={orderUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full bg-[#0B3D2E] px-4 py-3 text-xs font-bold text-[#FFF8EC] transition-colors hover:bg-[#C8102E] sm:px-5">
              <Check size={15} /> <span className="hidden sm:inline">Send order to WhatsApp</span><span className="sm:hidden">Send order</span>
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
