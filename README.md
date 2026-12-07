# Jo's — Taste of Cameroon, in Nairobi

A production-ready Next.js website and QR digital menu for **Jo's**, a Cameroonian restaurant in Lavington, Nairobi.

The build includes a bespoke SVG logo intro, editorial homepage, animated signature-dish carousel, gallery lightbox, WhatsApp reservation requests, a fast mobile menu with table mode and ordering, offline PWA support, a printable QR-code studio, and persistent light/dark themes that follow the device preference until a visitor chooses otherwise.

---

## Tech stack

- **Next.js 16** (App Router) + **React 19** + **TypeScript**
- **Tailwind CSS 4**
- **Framer Motion** for reveals, parallax, carousels, and transitions
- **Lenis** for smooth desktop scrolling
- **qrcode** for high-resolution QR generation with error correction **H**
- Self-hosted **Fraunces** and **DM Sans** variable fonts
- No database, CMS, or API keys required

---

## Quick start

Requirements: **Node.js 20.9+** and npm.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Production static build

```bash
npm run build
npm run start
```

`npm run build` exports the site to `out/`. `npm run start` serves that folder locally on port 3000.

For GitHub Pages, set both environment variables before building:

```bash
NEXT_PUBLIC_SITE_URL=https://vincevision.github.io/josrestaurant.github.io \
NEXT_PUBLIC_BASE_PATH=/josrestaurant.github.io \
npm run build
```

To preview that project-path export locally, run `NEXT_PUBLIC_BASE_PATH=/josrestaurant.github.io npm run start` and open `http://localhost:3000/josrestaurant.github.io/`.

### Checks

```bash
npm run lint
npm run typecheck
npm run build
```

---

## Environment variables

Create `.env.local` from `.env.example`:

```env
NEXT_PUBLIC_SITE_URL=https://vincevision.github.io/josrestaurant.github.io
NEXT_PUBLIC_BASE_PATH=/josrestaurant.github.io
```

`NEXT_PUBLIC_SITE_URL` is the full public origin, including any project path, with no trailing slash. It is used for:

- Canonical metadata and Open Graph URLs
- Restaurant JSON-LD
- Sitemap and robots.txt
- Every QR code generated at `/qr`

`NEXT_PUBLIC_BASE_PATH` is the GitHub Pages project path. Leave it empty for Vercel or a custom root domain. Change both values and redeploy after connecting a custom domain.

---

## Main routes

| Route | Purpose |
| --- | --- |
| `/` | Full restaurant homepage |
| `/menu` | Lightweight, QR-ready digital menu |
| `/menu?table=5` | Table mode with a prefilled WhatsApp order |
| `/menu?q=ndole` | Menu with an initial search |
| `/qr` | QR studio — hidden from navigation and search engines |
| `/qr?table=5&card=a5` | A5 table tent for Table 5 |
| `/qr?sheet=tables` | Printable A4 sheet for Tables 1–30 |
| `/robots.txt` | Search crawler rules |
| `/sitemap.xml` | Search sitemap |

---

## Project structure

```text
.
├── public/
│   ├── icons/                 # PWA icons
│   ├── images/                # Optimized local food/interior photography
│   ├── manifest.webmanifest
│   └── sw.js                  # Offline menu cache
├── src/
│   ├── app/
│   │   ├── (site)/            # Homepage route group + shared site chrome
│   │   ├── menu/              # Digital menu
│   │   ├── qr/                # QR studio
│   │   ├── globals.css
│   │   ├── layout.tsx         # Metadata, fonts, JSON-LD
│   │   ├── icon.svg
│   │   ├── robots.ts
│   │   └── sitemap.ts
│   ├── components/
│   │   ├── sections/          # Homepage sections
│   │   ├── intro-loader.tsx   # Session-aware SVG intro
│   │   ├── menu-experience.tsx
│   │   ├── qr-studio.tsx
│   │   └── ...
│   ├── data/
│   │   ├── menu.ts            # ALL menu items, categories, and prices
│   │   ├── site.ts            # ALL business/contact details
│   │   └── content.ts         # Story and gallery content
│   └── lib/qr.ts              # Branded QR SVG/PNG generation
├── .github/workflows/
│   └── deploy-pages.yml       # Static build + GitHub Pages deployment
├── scripts/serve.mjs          # Local preview for the exported out/ folder
├── .env.example
├── IMAGE_CREDITS.md
├── next.config.ts
├── package.json
├── README.md
└── vercel.json
```

---

## What to replace before launch

### 1. Business details — `src/data/site.ts`

Confirm or replace:

- Restaurant name and legal name
- Phone number and WhatsApp number
- Email address
- Street address and city
- Opening hours
- Instagram, TikTok, and Facebook URLs
- Google Maps embed and directions link
- Price range used in JSON-LD

The current address, phone, and hours were taken from the supplied Instagram reference and **must be confirmed by the restaurant**. The email and social handles outside Instagram are placeholders.

The WhatsApp number must use international format **without spaces or a `+`**, for example:

```ts
international: "254184650074"
```

### 2. Menu and prices — `src/data/menu.ts`

Edit the `menuItems` array. Each item supports:

```ts
{
  id: "ndole",
  name: "Ndolé",
  description: "Bitterleaf and groundnut stew...",
  price: 1250,
  category: "mains",
  tags: ["Chef's Pick", "Contains nuts"],
  image: "/images/cameroonian-stew.webp",
  featured: true,
}
```

Available categories:

- `starters`
- `mains`
- `soups-swallows`
- `grills`
- `sides`
- `desserts`
- `drinks`

Available tags:

- `Spicy`
- `Vegetarian`
- `Chef's Pick`
- `Vegan`
- `Contains nuts`

**All current prices are illustrative placeholders in KES.**

### 3. Logo — `src/components/logo.tsx`

This is the **single source of truth** for the approved Jo's wordmark, vectorized from the supplied PNG. It contains:

- `LOGO_WIDTH` and `LOGO_HEIGHT`
- `LOGO_VIEWBOX`
- `LOGO_PATHS`

The same paths power:

- The header, footer, menu, and 404 page
- The stroke-drawing intro animation
- The centre mark inside every QR code
- The favicon, PWA icons, Apple icon, and Open Graph image

To replace the logo, update `LOGO_PATHS`, `LOGO_WIDTH`, `LOGO_HEIGHT`, and `LOGO_VIEWBOX`. Keep the `pathLength={1}` behaviour in `JoLogo` so the intro can still draw the strokes. Regenerate the PWA/Apple icons and `public/images/og-image.png` after changing the mark.

### 4. Photography — `public/images`

Replace the local WebP files with Jo's own photography, keeping the same filenames for a drop-in swap:

- `hero-feast.webp`
- `feast-table.webp`
- `chef-kitchen.webp`
- `restaurant-interior.webp`
- `jollof-rice.webp`
- `rice-bowl.webp`
- `cameroonian-stew.webp`
- `heritage-bowl.webp`
- `suya-grill.webp`
- `skewers.webp`
- `fried-plantain.webp`

Then update references in:

- `src/data/menu.ts`
- `src/data/content.ts`
- `src/components/sections/hero.tsx`
- `src/components/sections/menu-preview.tsx`

Initial photo sources are listed in [IMAGE_CREDITS.md](IMAGE_CREDITS.md). These are illustrative placeholders, not photos of Jo's actual dishes or team.

### 5. Testimonials

Sample guest stories have been removed. Add a testimonials section only after Jo's has supplied verified reviews that can be published with permission.

### 6. Theme — `src/app/globals.css`

Light and dark palettes use semantic CSS variables (`--surface`, `--ink`, `--brand-section`, `--line`, and related tokens) declared under `:root` and `:root[data-theme="dark"]`. Keep new UI colors on these tokens so both themes stay consistent. The theme control is available in the site header, menu header, and QR studio; the selected theme is stored as `jos-theme` in local storage. Printable QR cards intentionally retain the original cream-and-forest brand colors in either screen theme.

### 7. Domain

Set `NEXT_PUBLIC_SITE_URL` to the final public URL in Vercel or in `.github/workflows/deploy-pages.yml`, then redeploy. Print new QR codes after the final domain is live.

### 8. PWA icons

If the logo changes, replace:

- `public/icons/icon-192.png`
- `public/icons/icon-512.png`
- `public/icons/icon-maskable-512.png`
- `src/app/apple-icon.png`
- `src/app/icon.svg`

---

## Forms and WhatsApp

### Reservation requests

`src/components/reservation-form.tsx` validates name, phone, date, time, and guests, then opens WhatsApp with a prefilled request. The guest sends the message and the restaurant confirms availability.

There is no backend or false “booking confirmed” state.

### Menu ordering

Customers can add items and quantities at `/menu`. The order is stored in `sessionStorage` and sent to WhatsApp as a formatted message including:

- Item names and quantities
- Line totals
- Estimated total
- Table number, when present

This is an order handoff, not payment processing.

### Newsletter

The footer newsletter form currently uses WhatsApp to confirm an opt-in, so it works without a third-party email service. To use Mailchimp, Brevo, Buttondown, or another provider, replace `src/components/newsletter-form.tsx` with the provider's form or API endpoint.

---

## Intro animation

`src/components/intro-loader.tsx` provides:

- A full-screen forest-green loader
- Inline SVG stroke drawing over roughly 2.3 seconds
- Gold fill reveal
- Real progress based on critical images and font loading
- A 1.2-second transform-based split-curtain reveal
- One play per browser session via `sessionStorage`
- A simple fade for `prefers-reduced-motion`

Critical assets are listed in `CRITICAL_ASSETS` inside that file. Update the list if the hero image changes.

---

## QR studio and printing

Open `/qr` directly. It is intentionally absent from navigation and marked `noindex`.

### Single table tent

1. Enter a table number, or `0` for the general menu.
2. Choose **A6** or **A5**.
3. Download the SVG or 2048px PNG.
4. Click **Print card** or use `Ctrl+P` / `Cmd+P`.

Print CSS uses named A6/A5 page sizes and preserves brand colours.

### Tables 1–30 sheet

1. Click **Tables 1–30**.
2. Click **Print table sheet**.
3. Print the A4 portrait sheet with 30 individually coded table cards.

Every code uses QR error-correction level **H**. The centre logo is kept within the recommended safe area. Test a printed code with at least two phones before producing the full batch.

---

## Offline menu (PWA)

The service worker is registered in production only and caches:

- The `/menu` shell
- Next.js static chunks discovered in the menu HTML
- Menu images as they are viewed
- Manifest and icons

After the first successful production visit, the menu remains usable offline. WhatsApp ordering still requires an internet connection.

When deploying changes that affect cached assets, bump `CACHE_VERSION` in `public/sw.js` so old caches are cleared.

---

## SEO included

- Next.js metadata and canonical URLs
- Static Open Graph image at `/images/og-image.png`
- Twitter large-image card
- Restaurant JSON-LD with cuisine, address, hours, phone, and menu URL
- `sitemap.xml`
- `robots.txt`
- Semantic headings and descriptive image alt text
- Local fonts with `font-display: swap`
- Local optimized WebP photography through `next/image`

---

## Accessibility and performance notes

- Mobile-first layouts and touch-sized controls
- Visible keyboard focus states
- Skip-to-content link
- Reduced-motion support
- AA-oriented text contrast
- Keyboard-accessible gallery lightbox with Escape and arrow keys
- Lazy-loaded non-critical images and map
- No heavy animation library on the `/menu` route
- No client-side database or external image dependency

Run Lighthouse against the production build after adding the final domain and photography.

The `/menu` route is optimized for **90+ Performance** and scored 96–99 in local production checks, with 100 for Accessibility, Best Practices, and SEO. The homepage also scored 100 for Accessibility, Best Practices, and SEO.

The mandatory first-visit homepage intro intentionally delays the reveal for roughly 3.7 seconds, which reduces a fresh-session Lighthouse Performance/LCP score. Returning sessions skip it immediately, and reduced-motion users get a short fade. If a strict 90+ first-load homepage Performance score is more important than the signature intro, remove `<IntroLoader />` from `src/app/(site)/layout.tsx`.

---

## Deploy to GitHub Pages

The included workflow at `.github/workflows/deploy-pages.yml` exports the site and publishes it with GitHub's official Pages actions. It attempts to enable Pages automatically; if repository permissions block that one-time API call, use the manual setting below.

1. Push the workflow to `main` or the active deployment branch.
2. In the repository, open **Settings → Pages → Build and deployment**.
3. Set **Source** to **GitHub Actions**.
4. Run the **Deploy Jo's site to GitHub Pages** workflow, or push a new commit.
5. Follow the deployment link in the Actions run once it finishes.

The live URL for this repository is:

`https://vincevision.github.io/josrestaurant.github.io/`

The workflow sets `NEXT_PUBLIC_SITE_URL` and `NEXT_PUBLIC_BASE_PATH` for this project. Update those two values in the workflow if the repository is renamed or moved to a custom domain.

## Deploy to Vercel

1. Push this repository to GitHub.
2. In Vercel, choose **Add New → Project** and import the repository.
3. Select the **Next.js** framework preset.
4. Set `NEXT_PUBLIC_SITE_URL` in Project Settings → Environment Variables.
5. Leave `NEXT_PUBLIC_BASE_PATH` empty for the root domain.
6. Deploy.
7. Add the custom domain in Vercel.
8. Update `NEXT_PUBLIC_SITE_URL` to the final domain and redeploy.
9. Visit `/qr`, print a test card, and scan it from a phone.

`vercel.json` is included with the Next.js preset and Nairobi region (`nbo1`).

---

## Handoff checklist

- [ ] Confirm phone, WhatsApp, email, address, and hours
- [x] Integrate the supplied Jo's logo
- [x] Add persistent light and dark themes
- [ ] Replace food, team, and interior photography
- [ ] Confirm every menu item and price
- [ ] Add verified guest testimonials when available
- [ ] Confirm TikTok and Facebook handles
- [ ] Set the production `NEXT_PUBLIC_SITE_URL`
- [ ] Regenerate PWA icons if the logo changed
- [ ] Print and scan a test QR code
- [ ] Test the reservation and order WhatsApp messages
- [ ] Run `npm run lint`, `npm run typecheck`, and `npm run build`
- [ ] Run Lighthouse on the deployed production URL
