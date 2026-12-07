import QRCode from "qrcode";
import { LOGO_HEIGHT, LOGO_WIDTH, LOGO_VIEWBOX, logoPathMarkup } from "@/components/logo";

export const BRAND = {
  forest: "#0B3D2E",
  gold: "#F2B705",
  cream: "#FFF8EC",
  red: "#C8102E",
};

export type BrandedQrOptions = {
  size?: number;
  showLogo?: boolean;
};

/**
 * High-resolution, standalone SVG with error-correction level H.
 * The centre logo occupies roughly 22% of the code, within H-level tolerance.
 */
export function createBrandedQrSvg(url: string, { size = 1024, showLogo = true }: BrandedQrOptions = {}) {
  const qr = QRCode.create(url, { errorCorrectionLevel: "H" });
  const moduleCount = qr.modules.size;
  const quietZone = 4;
  const totalModules = moduleCount + quietZone * 2;
  const unit = Math.max(1, Math.floor(size / totalModules));
  const drawnSize = totalModules * unit;
  const offset = Math.floor((size - drawnSize) / 2);

  let modulePath = "";
  for (let row = 0; row < moduleCount; row += 1) {
    let column = 0;
    while (column < moduleCount) {
      if (!qr.modules.get(row, column)) {
        column += 1;
        continue;
      }
      const start = column;
      while (column < moduleCount && qr.modules.get(row, column)) column += 1;
      const run = column - start;
      const x = offset + start * unit;
      const y = offset + row * unit;
      modulePath += `M${x} ${y}h${run * unit}v${unit}h${-run * unit}Z`;
    }
  }

  const logoBox = showLogo ? Math.round(size * 0.22) : 0;
  const logoX = (size - logoBox) / 2;
  const logoY = (size - logoBox) / 2;
  const logoWidth = logoBox * 0.84;
  const logoHeight = (logoWidth * LOGO_HEIGHT) / LOGO_WIDTH;
  const logoContentX = (size - logoWidth) / 2;
  const logoContentY = (size - logoHeight) / 2;

  const logoSvg = showLogo
    ? `<rect x="${logoX}" y="${logoY}" width="${logoBox}" height="${logoBox}" rx="${logoBox * 0.18}" fill="${BRAND.cream}" stroke="${BRAND.forest}" stroke-width="${Math.max(3, size * 0.006)}"/><svg x="${logoContentX}" y="${logoContentY}" width="${logoWidth}" height="${logoHeight}" viewBox="${LOGO_VIEWBOX}" fill="none">${logoPathMarkup(BRAND.gold)}</svg>`
    : "";

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" role="img" aria-label="Jo's menu QR code"><rect width="${size}" height="${size}" fill="${BRAND.cream}"/><path d="${modulePath}" fill="${BRAND.forest}" shape-rendering="crispEdges"/>${logoSvg}</svg>`;
}

export function svgDataUrl(svg: string) {
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

export function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export async function downloadSvgPng(svg: string, filename: string, dimension = 2048) {
  const blob = new Blob([svg], { type: "image/svg+xml;charset=utf-8" });
  const url = URL.createObjectURL(blob);

  try {
    const image = new Image();
    await new Promise<void>((resolve, reject) => {
      image.onload = () => resolve();
      image.onerror = () => reject(new Error("Could not render QR image"));
      image.src = url;
    });

    const canvas = document.createElement("canvas");
    canvas.width = dimension;
    canvas.height = dimension;
    const context = canvas.getContext("2d");
    if (!context) throw new Error("Canvas is unavailable");
    context.fillStyle = BRAND.cream;
    context.fillRect(0, 0, dimension, dimension);
    context.drawImage(image, 0, 0, dimension, dimension);

    const png = await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob((result) => {
        if (result) resolve(result);
        else reject(new Error("Could not export PNG"));
      }, "image/png");
    });
    downloadBlob(png, filename);
  } finally {
    URL.revokeObjectURL(url);
  }
}
