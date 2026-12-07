import Image, { type ImageProps } from "next/image";
import { withBasePath } from "@/lib/path";

/**
 * Next's unoptimized image path is returned verbatim. Add the deployment base
 * path explicitly so local photography works on GitHub Pages project sites.
 */
export function BaseImage({ src, alt, ...props }: ImageProps) {
  const resolvedSrc = typeof src === "string" ? withBasePath(src) : src;
  return <Image {...props} src={resolvedSrc} alt={alt} />;
}
