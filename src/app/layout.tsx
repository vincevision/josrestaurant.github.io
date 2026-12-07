import type { Metadata, Viewport } from "next";
import "@fontsource-variable/dm-sans";
import "@fontsource-variable/fraunces";
import "@fontsource-variable/fraunces/wght-italic.css";
import "./globals.css";
import { siteConfig } from "@/data/site";
import { withBasePath } from "@/lib/path";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Jo's — Taste of Cameroon, in Nairobi",
    template: "%s | Jo's Nairobi",
  },
  description: siteConfig.description,
  applicationName: "Jo's Nairobi",
  keywords: ["Jo's Nairobi", "Cameroonian restaurant Nairobi", "Ndolé Nairobi", "Poulet DG", "Eru", "Achu", "Lavington restaurant"],
  authors: [{ name: siteConfig.legalName }],
  creator: siteConfig.legalName,
  alternates: {
    canonical: siteConfig.url,
  },
  manifest: withBasePath("/manifest.webmanifest"),
  openGraph: {
    type: "website",
    locale: "en_KE",
    url: siteConfig.url,
    siteName: "Jo's Nairobi",
    title: "Jo's — Taste of Cameroon, in Nairobi",
    description: siteConfig.description,
    images: [
      {
        url: `${siteConfig.url}/images/og-image.png`,
        width: 1200,
        height: 630,
        alt: "Jo's Cameroonian restaurant in Nairobi",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Jo's — Taste of Cameroon, in Nairobi",
    description: siteConfig.description,
    images: [`${siteConfig.url}/images/og-image.png`],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0B3D2E",
  colorScheme: "light",
};

const restaurantSchema = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  "@id": `${siteConfig.url}/#restaurant`,
  name: siteConfig.name,
  legalName: siteConfig.legalName,
  url: siteConfig.url,
  description: siteConfig.description,
  telephone: siteConfig.phone.tel,
  email: siteConfig.email,
  image: [`${siteConfig.url}/images/hero-feast.webp`],
  logo: `${siteConfig.url}/icon.svg`,
  servesCuisine: ["Cameroonian", "African", "West African"],
  priceRange: siteConfig.priceRange,
  acceptsReservations: true,
  hasMenu: `${siteConfig.url}/menu`,
  menu: `${siteConfig.url}/menu`,
  address: {
    "@type": "PostalAddress",
    streetAddress: `${siteConfig.address.line1}, ${siteConfig.address.line2}`,
    addressLocality: siteConfig.address.city,
    addressCountry: siteConfig.address.country,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "12:30",
      closes: "21:30",
    },
  ],
  sameAs: Object.values(siteConfig.social),
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-KE">
      <body>
        <a href="#main-content" className="skip-link">Skip to content</a>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(restaurantSchema) }}
        />
      </body>
    </html>
  );
}
