import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/site";
import { withBasePath } from "@/lib/path";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [withBasePath("/qr"), withBasePath("/api/")],
    },
    sitemap: `${siteConfig.url}/sitemap.xml`,
    host: new URL(siteConfig.url).host,
  };
}
