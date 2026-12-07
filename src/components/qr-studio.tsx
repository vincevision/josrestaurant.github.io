"use client";

import { Check, Copy, Download, FileImage, Printer, QrCode as QrIcon } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { JoLogo } from "@/components/logo";
import { PatternDivider } from "@/components/pattern";
import { createBrandedQrSvg, downloadBlob, downloadSvgPng, svgDataUrl } from "@/lib/qr";
import { siteConfig } from "@/data/site";
import { withBasePath } from "@/lib/path";
import { ThemeToggle } from "@/components/theme-toggle";

type CardSize = "a6" | "a5";

export function QrStudio({
  siteUrl,
  initialTable,
  initialSheet,
  initialCard,
}: {
  siteUrl: string;
  initialTable: number;
  initialSheet: boolean;
  initialCard: CardSize;
}) {
  const [table, setTable] = useState(initialTable);
  const [sheet, setSheet] = useState(initialSheet);
  const [cardSize, setCardSize] = useState<CardSize>(initialCard);
  const [copied, setCopied] = useState(false);
  const [exporting, setExporting] = useState(false);

  const menuUrl = `${siteUrl}/menu${table ? `?table=${table}` : ""}`;
  const svg = useMemo(() => createBrandedQrSvg(menuUrl, { size: 1200 }), [menuUrl]);
  const tableCodes = useMemo(
    () => (sheet ? Array.from({ length: 30 }, (_, index) => ({ table: index + 1, svg: createBrandedQrSvg(`${siteUrl}/menu?table=${index + 1}`, { size: 640 }) })) : []),
    [sheet, siteUrl],
  );

  useEffect(() => {
    const params = new URLSearchParams();
    if (table) params.set("table", String(table));
    if (sheet) params.set("sheet", "tables");
    if (cardSize === "a5") params.set("card", "a5");
    const query = params.toString();
    window.history.replaceState(null, "", `${withBasePath("/qr/")}${query ? `?${query}` : ""}`);
    document.body.classList.toggle("print-mode-single", !sheet);
    document.body.classList.toggle("print-mode-sheet", sheet);
    return () => document.body.classList.remove("print-mode-single", "print-mode-sheet");
  }, [table, sheet, cardSize]);

  const downloadSvg = () => downloadBlob(new Blob([svg], { type: "image/svg+xml;charset=utf-8" }), `jos-menu${table ? `-table-${table}` : ""}.svg`);

  const downloadPng = async () => {
    setExporting(true);
    try {
      await downloadSvgPng(svg, `jos-menu${table ? `-table-${table}` : ""}-2048px.png`);
    } finally {
      setExporting(false);
    }
  };

  const copyLink = async () => {
    await navigator.clipboard.writeText(menuUrl);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <>
      <style>{`@media print { @page { size: ${sheet ? "A4 portrait" : cardSize === "a6" ? "A6 landscape" : "A5 landscape"}; margin: ${sheet ? "8mm" : "0"}; } }`}</style>
      <main id="main-content" className="min-h-[100svh] bg-surface px-4 py-10 text-ink sm:px-6 sm:py-14">
      <div className="no-print mx-auto max-w-6xl">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex items-start gap-4">
            <div>
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-red-strong">Jo&apos;s · QR studio</p>
            <h1 className="mt-3 font-display text-5xl leading-none tracking-[-0.04em] text-brand-ink">Scan. Browse. Order.</h1>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ink/60">Print a branded table tent or download a high-resolution QR code. Every code points to your live digital menu.</p>
            </div>
            <ThemeToggle className="border-line/20 text-brand-ink" />
          </div>
          <div className="rounded-2xl border border-line/10 bg-surface-raised px-4 py-3 text-xs text-ink/60">
            <p className="font-bold text-brand-ink">Live menu URL</p>
            <p className="mt-1 max-w-[280px] break-all">{siteUrl}/menu</p>
          </div>
        </div>

        <div className="mt-8 grid gap-4 rounded-[28px] border border-line/10 bg-surface-raised p-5 shadow-sm sm:grid-cols-2 lg:grid-cols-[1fr_auto_auto] lg:items-end">
          <label className="form-field">
            <span>Table number · leave 0 for general menu</span>
            <input type="number" min={0} max={30} value={table} onChange={(event) => setTable(Math.max(0, Math.min(30, Number(event.target.value) || 0)))} className="max-w-xs" />
          </label>
          <div className="form-field">
            <span>Card size</span>
            <div className="flex rounded-xl border border-line/15 p-1">
              {(["a6", "a5"] as CardSize[]).map((size) => <button key={size} type="button" onClick={() => setCardSize(size)} aria-pressed={cardSize === size} className={`rounded-lg px-4 py-2 text-xs font-bold uppercase ${cardSize === size ? "bg-brand-section text-on-brand-section" : "text-brand-ink"}`}>{size}</button>)}
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={() => setSheet(false)} aria-pressed={!sheet} className={`inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-xs font-bold ${!sheet ? "bg-gold text-on-gold" : "border border-line/15 text-brand-ink"}`}><QrIcon size={15} /> Single code</button>
            <button type="button" onClick={() => setSheet(true)} aria-pressed={sheet} className={`inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-xs font-bold ${sheet ? "bg-gold text-on-gold" : "border border-line/15 text-brand-ink"}`}><Printer size={15} /> Tables 1–30</button>
          </div>
        </div>

        {!sheet && (
          <div className="no-print mt-4 flex flex-wrap items-center gap-2">
            <button type="button" onClick={downloadSvg} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-brand-section px-5 py-3 text-xs font-bold text-on-brand-section"><Download size={15} /> Download SVG</button>
            <button type="button" onClick={downloadPng} disabled={exporting} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line/20 px-5 py-3 text-xs font-bold text-brand-ink"><FileImage size={15} /> {exporting ? "Rendering…" : "Download PNG · 2048px"}</button>
            <button type="button" onClick={copyLink} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line/20 px-5 py-3 text-xs font-bold text-brand-ink">{copied ? <Check size={15} /> : <Copy size={15} />} {copied ? "Copied" : "Copy link"}</button>
            <button type="button" onClick={() => window.print()} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#C8102E] px-5 py-3 text-xs font-bold text-on-brand-section"><Printer size={15} /> Print card</button>
          </div>
        )}

        {sheet && (
          <div className="no-print mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-brand-section px-5 py-4 text-on-brand-section">
            <p className="text-xs leading-relaxed text-on-brand-section/70">30 table codes · A4 portrait · 5 columns × 6 rows</p>
            <button type="button" onClick={() => window.print()} className="inline-flex min-h-10 items-center gap-2 rounded-full bg-gold px-5 py-2.5 text-xs font-bold text-brand-ink"><Printer size={15} /> Print table sheet</button>
          </div>
        )}
      </div>

      {!sheet ? (
        <div className="mx-auto mt-10 max-w-6xl overflow-x-auto pb-4">
          <div className={`print-single qr-card ${cardSize}`}>
            <div className="qr-card-art" aria-hidden="true" />
            <div className="relative z-10 grid h-full grid-cols-[.92fr_1.08fr]">
              <div className="flex items-center justify-center bg-[#FFF8EC] p-[6%]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={svgDataUrl(svg)} alt={`Jo's menu QR code${table ? ` for Table ${table}` : ""}`} className="h-auto w-full" />
              </div>
              <div className="flex flex-col justify-between bg-[#0B3D2E] p-[8%] text-[#FFF8EC]">
                <div>
                  <JoLogo color="#F2B705" className="w-[42%]" />
                  <p className="mt-[8%] text-[clamp(0.45rem,1.1vw,0.7rem)] font-bold uppercase tracking-[0.2em] text-[#F2B705]">Scan for our menu</p>
                  <p className="mt-[3%] font-display text-[clamp(1rem,2.6vw,2rem)] leading-[1.05] tracking-[-0.03em]">Good food is just a scan away.</p>
                </div>
                <div>
                  <PatternDivider color="#F2B705" className="mb-[6%] opacity-60" />
                  <p className="text-[clamp(0.42rem,0.9vw,0.62rem)] uppercase tracking-[0.13em] text-[#FFF8EC]/65">{table ? `Table ${table}` : siteConfig.tagline}</p>
                  <p className="mt-[2%] break-all text-[clamp(0.35rem,0.75vw,0.52rem)] text-[#FFF8EC]/65">{menuUrl}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="print-sheet mx-auto mt-10 grid max-w-6xl grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {tableCodes.map(({ table: tableNumber, svg: tableSvg }) => (
            <div key={tableNumber} className="qr-table-label">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={svgDataUrl(tableSvg)} alt={`Jo's menu QR code for Table ${tableNumber}`} />
              <p>Table {tableNumber}</p>
              <span>Scan for our menu</span>
            </div>
          ))}
        </div>
      )}

      <p className="no-print mx-auto mt-6 max-w-6xl text-center text-[11px] leading-relaxed text-[#161616]/60">QR codes use error-correction level H. Test a printed code with more than one phone before placing table tents.</p>
      </main>
    </>
  );
}
