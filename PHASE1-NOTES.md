# AR Sports Premium — Phase 1 Notes

New React + Vite frontend-only project for AR Sports Islamabad.
Local only: `~/workspace/ar-sports-premium/`. No GitHub remote, no deploy, no
changes to the live site at https://ar-sports-islamabad.vercel.app/.

## What was scaffolded

- Vite React scaffold (`npm create vite@latest -- --template react`), run in
  place — the folder already existed with `public/videos/hero-poster.jpg`,
  which was preserved untouched (1920x1280, ~390 KB).
- Tailwind CSS 3 + PostCSS + Autoprefixer, configured in
  `tailwind.config.js` (content: `./index.html`, `./src/**/*.{js,jsx}`).
  Brand palette: black `#111111`, white `#FFFFFF`, red `#B51224`
  (`brand` / `brand-red`); fonts: Oswald (display) + Inter (sans).
  No lime green, no orange anywhere.
- `index.html`: title "AR Sports Islamabad | Custom Sportswear, Sublimation
  Jerseys & Teamwear", meta description, Google Fonts (Oswald 500/600/700,
  Inter 400/500/600/700), favicon `public/favicon.svg` (black square, red
  "AR" monogram).
- `src/index.css`: Tailwind directives, white body background, `#111111`
  text, `overflow-x: clip`, red selection colour, smooth scroll.
- Folder structure: `public/images`, `public/videos`, `public/icons`,
  `src/assets`, `src/components`, `src/sections`, `src/pages`,
  `src/customizer`, `src/data`, `src/hooks`, `src/utils`, `src/styles`,
  `src/store`.
- Routing (`src/App.jsx`, `BrowserRouter` + `ShopProvider` in `main.jsx`):
  `/`, `/shop`, `/shop/:sport`, `/product/:id`, `/customizer`,
  `/custom-kits`, `/teamwear`, `/manufacturing`, `/about`, `/contact`,
  `/wishlist`, `/quote-cart`.
- `src/components/Header.jsx` (minimal: black bar, AR SPORTS wordmark, nav
  links, mobile menu toggle) and `src/components/Footer.jsx` (minimal: black,
  contact line, "© AR Sports Islamabad. All Rights Reserved.").
- `src/data/products.js`: 22-product catalogue (`PRODUCTS` + `CATEGORIES`),
  genuine names only, one neutral description line each, no prices, no
  ratings/reviews, no stock flags, no sizes, no colour names, `image: null`
  throughout. Header comment notes: prices intentionally absent (Price on
  Request); "newest" sort = reverse catalogue order; tennis & padel items
  were sample/TBC in source data — availability to confirm with the store.
- `src/data/business.js`: verified facts only — name, Since 2018, tagline
  "ENGINEERED FOR THE GAME.", WhatsApp +92 318 5052449, Jmal Plaza address,
  maps coords 33.5738546 / 73.1052338, hours, owners Riaz Hussain Khan and
  Adnan Wahab, socials (Instagram, TikTok, Threads, X). No email anywhere;
  no Facebook/LinkedIn (unverified — omitted).
- `src/utils/whatsapp.js`: `WHATSAPP_NUMBER='923185052449'`,
  `buildWhatsAppUrl`, `productQuoteMessage`, `customizerMessage`,
  `bulkQuoteMessage`, `contactMessage` — plain, honest messages, no prices.
- `src/store/ShopContext.jsx`: wishlist + quote cart context, persisted to
  localStorage (`ar-sports-wishlist`, `ar-sports-quote-cart`), with
  add/remove/toggle wishlist and add/remove/updateQty/clear quote cart.
- `vercel.json`: SPA rewrite to `/index.html`.
- `public/robots.txt` (allow all, sitemap reference) and
  `public/sitemap.xml` (main routes; comment notes the domain is the
  EXISTING live domain and must be updated when the new site gets its own
  Vercel URL — nothing deployed).

## Dependency versions (from package.json)

- react `^19.3.1`, react-dom `^19.3.1`
- react-router-dom `^7.18.7`
- lucide-react `^1.84.0`
- framer-motion `^14.14.0`
- vite `^8.4.0`, @vitejs/plugin-react `^6.3.0`
- tailwindcss `^3.4.19`, postcss `^8.5.34`, autoprefixer `^10.7.1`
- @types/react `^19.3.0`, @types/react-dom `^19.3.0`, oxlint `^1.94.0`
- Node v24.22.1, npm 10.9.4

## Build result — PASS

`npm run build` (2026-11-30): exit 0, built in 1.62s, no warnings/errors.

- `dist/index.html` — 1.01 kB (gzip 0.53 kB)
- `dist/assets/index-vqmxLdqd.css` — 5.88 kB (gzip 2.02 kB)
- `dist/assets/index-CP_-Vbgu.js` — 275.21 kB (gzip 87.15 kB)
- 2204 modules transformed.

`node --check` passed on `src/data/products.js`, `src/data/business.js`,
`src/utils/whatsapp.js`. No dev server started. No browser run (none
available). No video generation attempted (region-blocked).

## Still stub / minimal for later phases

- All 11 pages are minimal components (heading + one honest line only).
  Home, Shop, ProductDetails, Customizer, CustomKits, Teamwear,
  Manufacturing, About, Contact, Wishlist, QuoteCart to be expanded.
- Header/Footer are minimal working versions, to be replaced with full ones.
- `src/sections`, `src/customizer`, `src/hooks`, `src/styles` are empty
  placeholders; `src/assets` still holds Vite defaults (`react.svg`,
  `vite.svg`, `hero.png` — unused).
- All product images are `null` (placeholders); no real product photos yet.
- No lint run, no tests. `src/App.css` (Vite default) is unused but still
  present.
- Sitemap/robots reference the existing live domain — update on deploy.
