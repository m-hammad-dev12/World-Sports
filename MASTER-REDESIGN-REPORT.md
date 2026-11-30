# MASTER REDESIGN REPORT — AR Sports Premium (World-Sports)

**Project:** `~/workspace/ar-sports-premium/` · **Branch:** `redesign/master-audit`
**Base commit:** `2d867ec` (just-deployed light theme) · **Report date:** 2026-11-30
**QA phase:** Phase 12 (final QA). All implementation workers done (audit + Workers A, B, C, D).
**Method:** build + served checks + greps + Node execution + code review. **No browser
testing was done** — there is no headless browser in this environment, so nothing was
rendered visually and no screenshots exist. Anything visual is labelled as such.
**Scope:** redesign branch only. No branch switch, push, merge or deploy. Changes are
left uncommitted in the working tree for the coordinator to commit.

---

## 1. Audit findings

Source: `MASTER-AUDIT.md` (37 findings, code-level audit of 2026-11-30). Severity counts:

| Severity | Count | Resolved in this redesign | Still open |
|---|---|---|---|
| Critical | 1 | 0 | 1 |
| Major | 12 | 11 | 1 |
| Minor | 24 | 23 (+1 partial) | 0 (+1 partial) |
| **Total** | **37** | **34** | **2 (+1 partial)** |

**Headline items and their disposition (all re-verified from the tree, not from summaries):**

- **C1 (Critical) — all 22 products have no photo.** Still open. Every product in
  `src/data/products.js` still has `image: null` (22 occurrences). Product cards and
  detail pages render the labelled "Product photo coming soon" placeholder. Blocked on
  owner-supplied photos — see §7.
- **M1 — no Best Sellers section.** Fixed. `src/sections/BestSellers.jsx` added;
  4 products carry `isBestSeller: true` (CRIC-BAT-PRO, CRIC-SHIRT-CUSTOM,
  FOOT-JERSEY-CUSTOM, BAD-RACKET-CARBON), matched by exact name against the October
  catalogue's flags. Provenance is documented in a code comment; it still needs owner
  confirmation — see §7.
- **M2 — no final WhatsApp CTA on the homepage.** Fixed. `Home.jsx` ends with a
  `.cta-banner` / `.btn-primary-inverse` WhatsApp CTA, same pattern as CustomKits and
  Manufacturing.
- **M3 — fake product gallery/zoom over placeholders.** Fixed by simplification:
  the 3 fake thumbnails and the zoom modal were removed; the detail page now shows a
  single honest placeholder. The code comment records that a real gallery + zoom
  return when `product.image` exists.
- **M4 — customizer colours off-brand.** Fixed. Defaults are now brand tokens
  (primary `#1675D1`, accent `#E52E26`); presets are Brand Blue / Deep Blue / Brand
  Red / Green / Gold plus Black (`#111111`, labelled neutral — the one allowed
  exception) and White; template thumbnails use `DEFAULT_COLORS`.
- **M5 — no Tennis/Padel in the customizer.** Fixed. Both added to `SPORTS`; rackets
  are explicitly noted as shop products, not customised kits (`RACKET_SPORTS`), and an
  unknown `?sport=` now shows a visible notice instead of silently falling back.
- **M6 — rainbow gradient strip + navy hexes outside `:root`.** Fixed. The strip is
  gone from `App.jsx`; `--brand-gradient` no longer exists; `--primary-gradient` is
  built from `var(--primary)` → `var(--primary-dark)`; the single navy value is the
  documented scrim token `#071D38` (`--color-scrim`).
- **M7 — thin product content (5–9-word descriptions, no specs, sizes on 5/22).**
  Still open. Descriptions unchanged; the detail page still honestly states that
  material/specifications have not been provided. Owner data needed — see §7.
- **M8 — homepage showed only 8 of 13 featured products.** Fixed. The `.slice(0, 8)`
  is gone; `FeaturedProducts.jsx` renders all 13 featured products.
- **M9 — no per-page meta, no structured data, no canonical, 3:2 OG image.** Fixed.
  `useDocumentTitle` now sets title + meta description at all 12 call sites;
  `LocalBusiness`/`SportingGoodsStore` JSON-LD, canonical and `theme-color #1675D1`
  are in `index.html`; OG image is a verified 1200×630 JPEG (`public/images/og-image.jpg`).
- **M10 — no modern formats, no srcset, heavy payload, inconsistent crops.** Fixed
  as far as code can: 30 WebP files (14 full + 14 `-800` in `images/`, 2 hero-poster
  in `videos/`), `<picture>` + `srcset`/`sizes` on category and collection cards,
  per-image `object-position` crop anchors, `width`/`height` CLS guards. JPEGs remain
  as fallback; the 4.9 MB desktop hero video is unchanged.
- **M11 — radius/shadow tokens defined but unused; square cards.** Fixed. Cards use
  `rounded-md` (21 uses = the 14px `--radius` token) and token shadows
  (`shadow-sm`/`shadow-lg`); no `shadow-xl` / `shadow-black/*` remains in `src/`
  (one mention is a comment in `index.css` explaining the rule).
- **M12 — ~40 hardcoded slate/neutral utilities.** Fixed. Zero `text-slate-*`,
  `border-slate-*`, `text-neutral-*`, `bg-neutral-*` or grey utilities remain in
  `src/`; muted text uses the `text-muted` token, borders use `border-borderline`.
- **Minors m1–m25:** all fixed except m16 (partial) and m22 (n/a — `dist/` is
  gitignored build output). In brief: collections grid last card spans the full row
  (m1); Manufacturing steps are `lg:grid-cols-3 xl:grid-cols-6` (m2); sort lives in
  the URL (m3); per-sport shop titles (m4) — QA also made the shop meta description
  per-sport; sitemap has 22 product URLs + `lastmod` (m5) — QA removed the two
  user-state pages, see below; footer copyright `© 2026` (m6); success panels are
  green `border-success`/`text-success` (m7); Contact validates the contact field as
  email OR phone (m8); QuoteCart uses an inline two-step clear confirm, no
  `window.confirm` anywhere (m9); zoom modal removed so no focus trap is needed
  (m10); mega menu closes on focus-out (m11); footer/mega-menu links are `py-3`
  (m12); services and manufacturing data are single-sourced in
  `src/data/services.js` / `src/data/manufacturing.js` (m13); 9 distinct Teamwear
  audience icons (m14); dead exports (`addToWishlist`/`removeFromWishlist`,
  exported `textOn`) removed (m15) — the `SocialLinks` dark variant is intentionally
  retained (documented in code as kept for future dark contexts; it is the default
  but all 3 call sites pass `light`, so it is still unused at runtime); **m16 is
  partial: oxlint went from 9 warnings to 7 warnings, 0 errors** (see §6); unused
  `primary` destructure fixed (m17); unused Tailwind tokens deleted
  (`accent-green`, `accent-yellow`, `brand-blue`, navy bg/text, `rounded-lg`) and
  `shadow-sm` is now used (m18); hero video choice re-runs on a debounced resize
  listener and the "coming soon" badge moved to `top-5` (m19); customizer preview
  is labelled "Preview" with no step number (m20); About logo is bare like
  header/footer/drawer (m21); logo `<img>` tags carry `width="1024" height="1024"`
  (m23); hero eyebrow is `text-xs text-white/80` (m24); `theme-color` + canonical
  added (m25).

**QA's own fixes during this pass (3, all in the working tree, uncommitted):**

1. **Sitemap ruling (applied as instructed):** removed `/wishlist` and
   `/quote-cart` from `public/sitemap.xml` — they are user-state pages, not content
   pages. Sitemap is now 35 URLs (13 content routes + 22 product URLs), all with
   `lastmod 2026-11-30`. XML re-validated by parse; re-served 200 after rebuild.
2. **Scrim token contradiction:** `.btn-outline-light` used `hover:text-scrim`,
   making the "scrim is image-scrim only, never a text colour" rule false. Changed to
   `hover:text-primary-dark`. Scrim now appears only as the hero image overlay and
   as dark-navy numbered-badge / owner-monogram accents (pre-existing, audit-blessed
   as intentional in `MASTER-AUDIT.md` §7) — no longer as a button, card, or text
   colour.
3. **Shop meta description was generic for all sports:** `Shop.jsx` now builds the
   description per sport (custom-only sports get their own wording too), matching
   the per-sport titles from m4.

---

## 2. Pages redesigned

All 13 routes on the `redesign/master-audit` branch, against base `2d867ec`:

| Route | Page | What changed in this redesign |
|---|---|---|
| `/` | Home | Best Sellers section added; final WhatsApp CTA banner added; all 13 featured products shown |
| `/shop`, `/shop/:sport` | Shop | Sort persisted in URL; per-sport title + per-sport meta description; custom-only sports keep their dedicated empty state |
| `/product/:id` | ProductDetails | Placeholder gallery simplified (single honest placeholder, zoom + fake thumbnails removed); per-product title + description |
| `/customizer` | Customizer | Brand-token defaults/presets/thumbnails; Tennis + Padel added with racket-sport note; unknown-sport notice; "Preview" label without a step number |
| `/custom-kits` | CustomKits | Service cards now read from shared `src/data/services.js` |
| `/teamwear` | Teamwear | Green success panel; 9 distinct audience icons; bulk-quote form unchanged in behaviour |
| `/manufacturing` | Manufacturing | Steps from shared `src/data/manufacturing.js`; `lg:3 / xl:6` grid |
| `/about` | About | Logo shown bare (same as header/footer); `width`/`height` added; own title + description |
| `/contact` | Contact | Contact-field format validation (email OR phone); green success panel; own title + description |
| `/wishlist` | Wishlist | Own title + description; no functional change |
| `/quote-cart` | QuoteCart | Inline two-step clear confirm (no `window.confirm`); own title + description |
| `*` | NotFound | Own title + description; 3 exit links unchanged |

SEO shell (`index.html`): JSON-LD `SportingGoodsStore` (verified facts only — address,
geo 33.5738546/73.1052338, hours, phone, the 4 socials), canonical to
`https://world-sports-islamabad.vercel.app/`, `theme-color #1675D1`, 1200×630 OG image
with `og:image:width/height`, Twitter `summary_large_image`.

---

## 3. Components improved

- **Header / MegaMenu / MobileDrawer** — mega menu closes on Escape, outside click,
  route change, header `mouseleave` **and** focus-out (`onFocusOut`); drawer keeps
  scroll-lock + focus trap + Escape + focus return; logo `width`/`height` 1024;
  header icon buttons `p-3` (44px); search overlay with live results (max 8).
- **Footer** — copyright `© 2026`; links `py-3` (44px targets); socials via shared
  `SocialLinks`; `pb-24` clears the floating WhatsApp button.
- **ProductCard** — `rounded-md` + token shadows, `border-borderline`, hover lift +
  red accent sweep; wishlist toggle + Add to Quote with 1.8s confirmation; "Price
  on Request" badge; "Customize this product" link for customisable products.
- **CategoryCard / FeaturedCollections** — WebP-first `<picture>` with
  `srcset`/`sizes`, per-image `object-position` crop anchors, `width`/`height`;
  collections grid last card spans the full row (no empty cells).
- **Hero** — video choice re-checked on debounced viewport resize; "coming soon"
  badge at `top-5` (chevron stays `bottom-5`); eyebrow `text-xs text-white/80`;
  HEAD check with content-type guard so an SPA-fallback HTML page is never mistaken
  for video.
- **Customizer (JerseyPreview / ColorPicker / LogoUploader)** — live 2D SVG preview
  on brand tokens; presets Brand Blue / Deep Blue / Brand Red / Green / Gold +
  neutral Black/White; native colour input; 44px swatches (`h-11 w-11`); logo upload
  image-only, 2 MB cap; PNG download with SVG fallback; WhatsApp send with full
  design summary. No fake 3D anywhere.
- **Design system (`index.css` + `tailwind.config.js`)** — `:root` tokens are the
  single source of truth; radius 14px + token shadows wired through shared classes
  (`.btn-*`, `.card-service`, `.icon-tile`, `.cta-banner`); unused tokens deleted;
  `brand` renamed to `scrim` with an image-only rule; zero slate/neutral utilities.
- **ShopContext** — dead `addToWishlist`/`removeFromWishlist` exports removed;
  wishlist/quote-cart persist in `localStorage` with unknown-id filtering and
  quota-failure fallback to in-memory state.
- **WhatsAppButton / SocialLinks** — single WhatsApp number everywhere
  (`923185052449`); exactly the 4 verified socials; no Facebook/LinkedIn link
  anywhere (only comments stating they are unverified and omitted).

---

## 4. Functionality tested

**How testing was done — and what it was not:** code review + served HTTP checks +
Node execution. **No browser testing was done** (no headless browser in this
environment). Nothing below claims a click, render, or visual result.

### Build and lint

- `npm run build` — **exit 0** (final rebuild after QA's 3 fixes, 2.09s). Route-level
  code splitting intact; largest chunk `index` 444.57 kB (gzip 142.36 kB).
- `npx oxlint` — **0 errors, 7 warnings** (down from 9 in the audit): 5×
  `set-state-in-effect` (`Header.jsx:56`, `MobileDrawer.jsx:40`,
  `LogoUploader.jsx:17`, `Shop.jsx:66`, `Customizer.jsx:134`), 1×
  `only-export-components` (`ShopContext.jsx:108` — context + hook in one file),
  1× `preserve-manual-memoization` (`ProductDetails.jsx:33`). All are React-Compiler
  advisories, not errors; none blocks the build.

### Served checks — `vite preview` on 127.0.0.1:4173, `curl` per URL

**68 checks, 68× HTTP 200, all with correct content-types.** (The `/nonexistent-route`
200 is the SPA fallback serving `index.html`; the React router renders `NotFound`
client-side — that rendering itself was not observed in a browser.)

| URL | Status | Content-Type |
|---|---|---|
| `/` | 200 | text/html |
| `/shop` | 200 | text/html |
| `/shop/cricket` | 200 | text/html |
| `/shop/badminton` | 200 | text/html |
| `/product/CRIC-BAT-PRO` | 200 | text/html |
| `/product/FOOT-JERSEY-CUSTOM` | 200 | text/html |
| `/customizer` | 200 | text/html |
| `/custom-kits` | 200 | text/html |
| `/teamwear` | 200 | text/html |
| `/manufacturing` | 200 | text/html |
| `/about` | 200 | text/html |
| `/contact` | 200 | text/html |
| `/wishlist` | 200 | text/html |
| `/quote-cart` | 200 | text/html |
| `/nonexistent-route` | 200 | text/html (SPA fallback → NotFound) |
| `/videos/hero-sports.mp4` | 200 | video/mp4 |
| `/videos/hero-sports-mobile.mp4` | 200 | video/mp4 |
| `/images/ar-sports-logo.jpg` | 200 | image/jpeg |
| `/favicon.ico` | 200 | image/x-icon |
| `/apple-touch-icon.png` | 200 | image/png |
| `/images/og-image.jpg` (1200×630, verified by PIL) | 200 | image/jpeg |
| `/videos/hero-poster.jpg` | 200 | image/jpeg |
| `/videos/hero-poster.webp` | 200 | image/webp |
| `/videos/hero-poster-800.webp` | 200 | image/webp |
| `/robots.txt` | 200 | text/plain |
| `/sitemap.xml` (35 URLs after QA ruling) | 200 | text/xml |
| 14 category/collection JPEGs | 200 | image/jpeg |
| 14 category/collection `.webp` | 200 | image/webp |
| 14 category/collection `-800.webp` | 200 | image/webp |

Every `.webp` / `.jpg` reference in `src/` + `index.html` was also checked against
`public/` on disk — zero missing files. `dist/index.html` contains the JSON-LD,
`theme-color`, canonical and OG tags.

### Link audit

- Every static `to=` in `src/` resolves to a real route (`/`, `/shop`, `/customizer`,
  `/contact`, `/wishlist`, `/quote-cart`, `/manufacturing`, `/about`).
- Every dynamic `to=` resolves: `/product/:id` (guarded by `PRODUCTS.find`, unknown
  id renders "Product not found"), `/customizer?sport=…` (all 8 sports incl. Tennis
  and Padel), `/customizer?product=…`, `/shop/:sport` (+ `?subcategory=` / `?q=` /
  `?customizable=` / `?sort=`), `/shop/:sport` links from `navigation.js`
  (Football/Cricket/Other Sports/Clothing groups + `MORE_LINKS`).
- All 3 in-page anchors resolve to ids on the same page: `#categories`
  (`Categories.jsx`), `#bulk-quote-form` (`Teamwear.jsx`), `#customizer-steps`
  (`Customizer.jsx`).
- Every external URL is one of: `wa.me/923185052449…` (via the single builder),
  `google.com/maps` with the exact coordinates 33.5738546, 73.1052338 (directions +
  embed), one of the 4 verified socials, Google Fonts, or the live-domain canonical.
  **No dead link found. No `href="#"`, no `javascript:`, no Facebook/LinkedIn link.**

### WhatsApp builders — executed in Node (never a real send)

All 5 builders + `buildWhatsAppUrl` run in Node against real and empty inputs —
**8/8 PASS**: every URL starts `https://wa.me/923185052449?text=` and is correctly
`encodeURIComponent`-encoded; decoded text contains no `undefined`/`null`; empty
inputs degrade gracefully (generic greeting + "Please share a quote."). Cases:
product quote (with sizes + qty), product quote (string name), customizer design
(Tennis, Modern, brand colours, team/player, sizes, qty, logo flags, notes), bulk
quote (full form + both uploads flagged), quote cart (2 lines, one with size),
contact form, empty customizer, empty cart.

### Content honesty — greps

- Zero invented prices, ratings, reviews, testimonials, specs or stock claims.
  All 22 products are "Price on Request" (13 occurrences of the phrase in `src/`,
  plus the per-product badge); no `$`, `Rs`, `PKR`, `★`, rating or testimonial text
  anywhere in `src/`.
- WhatsApp number is `923185052449` in both sources (`business.js`,
  `utils/whatsapp.js`) and in every built URL.
- No `#B51224` anywhere; `#111111` only as the labelled neutral Black preset in
  `ColorPicker.jsx`; `#071D38` only as the documented scrim token; no
  `var(--brand-gradient)`, no `shadow-black/`, no `text-slate-500` /
  `border-slate-300` in `src/`.
- No `window.confirm`, no `console.log`, no TODO/FIXME in `src/`.
- No dead buttons: every `<button>` in `src/` has an `onClick` (10 multi-line cases
  verified individually) or is a `type="submit"` form button; every form handler,
  drawer/mega-menu/search handler, wishlist toggle, quote-cart stepper and
  customizer control has a working handler in code. Handler *behaviour* was not
  executed in a browser — only the wiring was verified.
- Dead code: the claimed removals check out (dead exports, unused var, duplicated
  data modules now single-sourced). Nothing else was deleted — the only remaining
  provably-unused item is the intentionally retained `SocialLinks` dark variant
  (see §1, m15). `src/assets/` and `src/styles/` are empty directories with no
  files; every other file in `src/` is imported somewhere.

---

## 5. Mobile testing results

**Honest statement: visual rendering at 320 / 375 / 425 / 768 / 1024 / 1280 / 1440
was NOT verified in this QA pass.** There is no headless browser in this
environment, no screenshots were taken, and none are claimed. What was verified is
code-level only:

- **Manufacturing steps grid** — `grid-cols-1 sm:grid-cols-2 lg:grid-cols-3
  xl:grid-cols-6` (`sections/Manufacturing.jsx`): ~143px columns at 1024px are gone;
  6 columns only apply at `xl` (1280px+).
- **FeaturedCollections grid** — 3 columns at `lg`; the featured card spans 2
  columns and the last card spans the full row, so no empty cells remain.
- **Hero badge** — "coming soon" badge is `top-5`, scroll chevron is `bottom-5`;
  they no longer share an anchor. Eyebrow is `text-xs text-white/80`.
- **Category portrait crops** — `aspect-[4/3]` on mobile, `sm:aspect-[3/4]`
  portrait, with per-image `object-position` anchors chosen from the photo
  (e.g. football right-of-centre, baseball centred) so the 7:3 / 3:1 sources keep
  their subject in the portrait crop.
- **44px touch targets** — footer/mega-menu links `py-3`, header icon buttons
  `p-3`, social pills `min-h-11`, customizer swatches `h-11 w-11`, size buttons
  `h-12 w-12`, form inputs `py-3`.
- **Overflow guards** — `html, body { overflow-x: clip; }` plus `min-w-0` on flex/grid
  children in ProductCard, Shop, QuoteCart, Teamwear and LogoUploader; all grids
  collapse 1 → 2 → 3/4 columns by breakpoint; no fixed pixel widths outside the
  customizer preview column (`lg:grid-cols-[1fr_420px]`) and preview SVG
  (`max-w-[420px]`).
- **Customizer on mobile** — preview panel is `order-first` with a "Jump to the
  design steps" link; drawer is `w-[85vw] max-w-sm` with scroll-lock + focus trap.

**Still outstanding (must be checked on a real phone / the Vercel preview URL):**
visual rendering at every width above, especially the Manufacturing grid at 1024px,
category portrait crops from the 3:1/7:3 sources, the FeaturedCollections last row,
the hero at 320px, the drawer at 360px, and the customizer preview column at 1024px.
**Do not call the responsive work complete until those are seen.**

---

## 6. Build status

- **Build:** `npm run build` — **exit 0** (final run after QA's 3 fixes). No errors,
  no warnings from Vite. `dist/` rebuilt; `dist/index.html` verified to contain the
  JSON-LD, `theme-color`, canonical and OG tags.
- **Lint:** `npx oxlint` — **0 errors, 7 warnings** (React-Compiler advisories only;
  see §4).
- **Served:** 68/68 HTTP 200 with correct content-types (see §4 table).
- **Sitemap:** 35 URLs, valid XML, served 200.
- **Branch state:** `redesign/master-audit`, uncommitted working tree (37 tracked
  files modified + `MASTER-AUDIT.md` and 30 WebP files untracked). Nothing pushed,
  merged or deployed; old AR Sports repos and the live site untouched.
- **QA fixes applied in this pass:** sitemap ruling (2 URLs removed), scrim
  text-colour fix (`index.css`), per-sport Shop meta description (`Shop.jsx`).
  Each was followed by a clean rebuild and a re-check of the affected served URLs.

---

## 7. Remaining issues

1. **All 22 product photos still missing (C1, Critical, unchanged).** Every product
   still has `image: null`. The shop, featured rail, Best Sellers, wishlist,
   quote cart and product pages all show the labelled placeholder. This is the
   single biggest gap and the only Critical finding left. Needs real owner photos
   per `ASSETS-NEEDED.md` §2 (one main photo minimum per product; up to 3 gallery
   angles — the detail page is already coded to drive thumbnails + zoom from
   `product.image` once photos exist).
2. **Thin descriptions / no specs (M7, Major, unchanged).** One-sentence descriptions
   (e.g. "English willow hard-ball cricket bat."); no material, weight or any
   specification field on any product; sizes on only 5/22 products. The detail page
   honestly says specifications have not been provided. Needs real owner copy —
   never invent it.
3. **Best Sellers flag provenance needs owner confirmation (M1).** The 4
   `isBestSeller` flags come from exact-name matching against the October catalogue
   (`~/workspace/ar-sports-repo`, read-only), not from real sales data. If the owner
   supplies a real sales ranking, update the flags in `products.js`; if the October
   flags were themselves placeholders, the section should be re-thought. Do not
   present the section as sales-ranked until confirmed.
4. **Visual responsive checks still outstanding (Phase 8).** No width has been seen
   rendered. The 320/375/425/768/1024/1280/1440 visual check on a real phone or the
   Vercel preview URL is still the open QA gate — see §5.
5. **oxlint: 7 warnings remain (m16, partial).** 5× `set-state-in-effect`
   (Header, MobileDrawer, LogoUploader, Shop, Customizer), 1×
   `only-export-components` (ShopContext), 1× `preserve-manual-memoization`
   (ProductDetails). Non-blocking advisories; safe to schedule, not to ignore
   forever.
6. **Owner portraits still missing.** About page shows monogram tiles labelled
   "Owner portrait coming soon" for Riaz Hussain Khan and Adnan Wahab. Real
   portraits needed; do not generate faces. (The portrait files previously on
   record were byte-identical copies of the logo.)
7. **Facebook / LinkedIn still unverified and omitted.** No links exist on the site;
   supply verified profile URLs to add them via `src/data/business.js` (they will
   then appear in footer, Contact and drawer automatically).
8. **No email on the site.** None is on file as verified. Confirm which address (if
   any) should be public before adding one.
9. **Tennis & padel availability unconfirmed.** The four tennis/padel products are
   flagged on-site as "Availability to confirm with the store" (they were marked
   sample/TBC in source data). Product names that assert specifications ("FIFA-Standard",
   "Titanium Grill", "Carbon Nanotube") also come from the source catalogue and need
   the owner's confirmation.
10. **No shipping/returns policy page, no reviews section.** Both are correctly absent
    (nothing supplied, nothing invented). Add only with real policy text / genuine
    customer quotes.
11. **Minor nits, no action required unless the owner asks:** the `SocialLinks` dark
    variant is intentionally retained but unused at runtime; `src/assets/` and
    `src/styles/` are empty directories; the desktop hero video is still 4.9 MB and
    the largest single asset (JPEGs remain as WebP fallback, so the photo payload is
    still ~6 MB before the browser picks WebP); the `dist/` folder is gitignored
    build output and goes stale between builds — never deploy from it directly.

*End of report. QA-only changes in this pass: `public/sitemap.xml` (2 URLs removed),
`src/index.css` (scrim text-colour fix), `src/pages/Shop.jsx` (per-sport meta
description). Everything else verified as found.*
