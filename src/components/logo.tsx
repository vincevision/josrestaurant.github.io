import type { CSSProperties, SVGProps } from "react";

export const LOGO_VIEWBOX = "0 0 260 110";

/**
 * PLACEHOLDER JO'S WORDMARK — replace the path data in this one file.
 * The same paths are reused by the intro animation and branded QR codes.
 */
export const LOGO_PATHS = [
  { d: "M35 18V61C35 84 48 97 69 97C90 97 103 84 103 61V18", motif: false },
  { d: "M148 19C123 19 107 37 107 59C107 82 123 99 148 99C174 99 190 82 190 59C190 37 174 19 148 19Z", motif: false },
  { d: "M211 17C214 24 218 31 225 36", motif: false },
  { d: "M251 39C242 31 231 29 220 33C205 38 198 49 202 60C206 73 222 73 236 80C247 85 248 96 237 102C227 107 214 104 206 97", motif: false },
  { d: "M124 86C132 65 151 51 177 51C173 72 154 88 127 90", motif: true },
  { d: "M126 88C141 75 157 63 176 53", motif: true },
] as const;

export function logoPathMarkup(color: string, stroke = "none") {
  return LOGO_PATHS.map(
    (path) =>
      `<path d="${path.d}" fill="${color}" stroke="${stroke}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>`,
  ).join("");
}

type JoLogoProps = SVGProps<SVGSVGElement> & {
  title?: string;
  decorative?: boolean;
  filled?: boolean;
  drawing?: boolean;
  color?: string;
  fillColor?: string;
};

export function JoLogo({
  title = "Jo's",
  decorative = false,
  filled = true,
  drawing = false,
  color = "currentColor",
  fillColor,
  className = "",
  ...props
}: JoLogoProps) {
  return (
    <svg
      viewBox={LOGO_VIEWBOX}
      className={`jo-logo ${drawing ? "is-drawing" : ""} ${filled ? "is-filled" : ""} ${className}`}
      role={decorative ? undefined : "img"}
      aria-hidden={decorative || undefined}
      aria-label={decorative ? undefined : title}
      fill="none"
      style={{ "--logo-fill": fillColor || color } as CSSProperties}
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      {!decorative && <title>{title}</title>}
      <g style={{ color }}>
        {LOGO_PATHS.map((path, index) => (
          <path
            key={path.d}
            d={path.d}
            pathLength={1}
            className={`jo-logo-path ${path.motif ? "jo-logo-motif" : ""}`}
            style={{ animationDelay: `${index * 90}ms` }}
          />
        ))}
      </g>
    </svg>
  );
}
