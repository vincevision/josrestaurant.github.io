export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://vincevision.github.io/josrestaurant.github.io"
).replace(/\/$/, "");

/**
 * SINGLE SOURCE OF TRUTH FOR BUSINESS DETAILS.
 * Values marked "verify" were taken from the supplied Instagram reference.
 * Replace them with the restaurant's confirmed details before launch.
 */
export const siteConfig = {
  name: "Jo's",
  legalName: "Jo's Cameroonian Kitchen",
  tagline: "Taste of Cameroon, in Nairobi",
  shortDescription:
    "Authentic Cameroonian cooking, bold spices, and generous Nairobi hospitality.",
  description:
    "Jo's is a Cameroonian restaurant in Lavington, Nairobi. Discover Ndolé, Poulet DG, Eru, Achu, Suya, and the warm flavours of Cameroon.",
  url: siteUrl,
  email: "hello@jos.nairobi", // verify / replace
  phone: {
    display: "+254 184 650 074", // verify against the supplied Instagram reference
    international: "254184650074", // digits only; used by WhatsApp
    tel: "+254184650074",
  },
  address: {
    line1: "M Square Mall", // verify / replace
    line2: "Lavington",
    city: "Nairobi",
    country: "Kenya",
    full: "M Square Mall, Lavington, Nairobi, Kenya",
  },
  hours: [
    { days: "Tuesday – Saturday", time: "12:30 – 21:30" },
    { days: "Sunday – Monday", time: "Closed" },
  ],
  hoursNote: "Kitchen closes 30 minutes before the restaurant.",
  social: {
    instagram: "https://www.instagram.com/jos.nairobi/",
    tiktok: "https://www.tiktok.com/@jos.nairobi", // verify / replace
    facebook: "https://www.facebook.com/jos.nairobi", // verify / replace
  },
  mapEmbed:
    "https://www.google.com/maps?q=M%20Square%20Mall%20Lavington%20Nairobi&output=embed",
  directions:
    "https://www.google.com/maps/search/?api=1&query=M+Square+Mall+Lavington+Nairobi",
  priceRange: "KES 350–2,500",
  reservationNote:
    "For groups of 8 or more, please call us directly so we can look after you properly.",
} as const;

export function getWhatsAppUrl(message: string) {
  return `https://wa.me/${siteConfig.phone.international}?text=${encodeURIComponent(message)}`;
}

export function getReservationUrl(input: {
  name: string;
  phone: string;
  date: string;
  time: string;
  guests: string;
}) {
  const message = [
    "Hello Jo's! I'd like to request a table.",
    "",
    `Name: ${input.name}`,
    `Phone: ${input.phone}`,
    `Date: ${input.date}`,
    `Time: ${input.time}`,
    `Guests: ${input.guests}`,
    "",
    "Please confirm availability. Asante!",
  ].join("\n");

  return getWhatsAppUrl(message);
}
