# MASTER AUDIT — AR Sports Premium (World-Sports)

**Project:** `~/workspace/ar-sports-premium/` · **Branch:** `redesign/master-audit`
**Base commit:** `2d867ec` (just-deployed light theme) · **Audit date:** 2026-11-30
**Method:** Code-level audit only. Every file in `src/` and `public/` was read; greps, `md5sum`,
PIL image dimensions, and `npx oxlint` were run. **No file was changed, no build was run,
no branch was switched, no push/deploy.**
**Scope limit (stated plainly):** there is no headless browser in this environment, so
**nothing was rendered visually**. All responsive findings are code-level inferences from
Tailwind classes and grid definitions, and are labelled as such. Nothing below is claimed
as browser-tested.

**Identity under audit (do not revert):** light theme, user's `:root` variables in
`src/index.css` (primary #1675D1, primary-dark #0B4F91, secondary #E52E26, success #22A653,
accent #F5B51B, bg-main #FFFFFF, bg-section #F4F8FC, bg-card #FFFFFF, text-primary #102A43,
text-secondary #64748B, text-muted #94A3B8, border #E2E8F0, shadow
`0 5px 20px rgba(15,50,85,0.08)`, shadow-hover `0 12px 30px rgba(15,50,85,0.14)`,
radius 14px, transition `all 0.3s ease`). Logo `public/images/ar-sports-logo.jpg` sits
directly on white surfaces, no chip. WhatsApp `923185052449`. Socials: only Instagram,
TikTok, Threads, X. All products Price on Request; no invented prices/reviews/ratings/
testimonials/specs.

## Severity counts

| Severity | Count |
|---|---|
| Critical | 1 |
| Major | 12 |
| Minor | 24 |
| **Total findings** | **37** |

Severity guide: **Critical** = the site's core purpose (selling/quoting products) is
visibly broken. **Major** = a brief requirement is unmet, a whole section/feature is
missing or misleading, or the identity system is contradicted. **Minor** = inconsistency,
polish, dead code, or a small UX/SEO gap that does not block the brief.

---

## CRITICAL

### C1 — All 22 products have no photo; the entire catalogue renders as a grey Shirt icon
- **Evidence:** every product object in `src/data/products.js` has `image: null`
  (22 occurrences, first at L37, last at L~250). `ProductCard.jsx` L33–50 renders a
  `Shirt` lucide icon (size 64) on a `bg-brand-mist` block with the badge
  "Product photo coming soon" instead of any image. `ProductDetails.jsx` L97–145 does
  the same for the gallery. There is no `<img>` for any product anywhere in `src/`.
- **Impact:** Shop, Featured Products, Wishlist, QuoteCart, search results and product
  pages all show identical grey icons. The shop cannot sell on sight; this is the
  single biggest gap in the build and the documented blocker in `ASSETS-NEEDED.md`.
- **Fix:** supply real product photos per `ASSETS-NEEDED.md`, wire `product.image`
  through `ProductCard` and `ProductDetails` (gallery + thumbnails + zoom), keep the
  honest "coming soon" badge only for products still without a photo.

---

## MAJOR

### M1 — No "Best Sellers" section exists anywhere; no `isBestSeller` flag exists in data
- **Evidence:** `grep -ri "isBestSeller|best.?seller"` across `src/` returns zero
  matches (only an unrelated "best-effort" comment in `ShopContext.jsx` L31).
  `src/sections/FeaturedProducts.jsx` L8 is the only homepage product rail and it
  filters on `featured` only. `Home.jsx` L10–24 has no best-sellers section.
- **Impact:** a homepage section the brief expects is entirely absent.
- **Fix:** decide with the owner what "best seller" means (real sales data only —
  never invent it). If no sales ranking exists, either drop the section from the
  brief or add an `isBestSeller` flag to `products.js` from real data and a matching
  section. Do not relabel `featured` as "best sellers".

### M2 — Homepage has no final WhatsApp CTA section
- **Evidence:** `Home.jsx` L10–24 ends with `BrandStory` (a text block + "Our Story"
  button to `/about`). The only homepage conversion elements are the hero CTAs and
  the global floating WhatsApp button (`WhatsAppButton.jsx`). By contrast,
  `CustomKits.jsx` L150–173 and `Manufacturing.jsx` L116–139 both end with a
  `.cta-banner`. There is no final CTA banner on `/`.
- **Fix:** add a closing CTA section to the homepage (WhatsApp CTA reusing
  `.cta-banner` / `btn-primary-inverse`, consistent with the other pages).

### M3 — Product-detail gallery and zoom are facsimile controls over identical placeholders
- **Evidence:** `ProductDetails.jsx` L97–145: the "gallery" is one button showing a
  `Shirt` icon (size 96) plus three thumbnails (L115–139) that are all the same icon
  with the label "Photo N — coming soon". `activePhoto` state (L19) changes only the
  label text ("Photo 1 of 3"). The zoom modal (L307–340) enlarges the same icon
  (size 140) behind a button labelled "Click to enlarge". Nothing photographic exists
  to enlarge.
- **Impact:** the page's main interactive element promises a gallery/zoom that does
  not exist. The labels are honest ("coming soon"), so this is not deception, but it
  is dead-feeling functionality on the core commerce page.
- **Fix:** with real photos (C1), make thumbnails switch real images and zoom show the
  real image. Until photos exist, consider removing the zoom button and the three
  fake thumbnails and showing a single honest placeholder instead.

### M4 — The customizer's colour system ignores the brand tokens
- **Evidence:** `src/pages/Customizer.jsx` L23–29 `DEFAULT_COLORS`:
  `primary '#111111'`, `secondary '#FFFFFF'`, `accent '#B51224'`, `sleeve '#111111'`,
  `collar '#B51224'`. `src/customizer/ColorPicker.jsx` L3–11 presets: Black `#111111`,
  White `#FFFFFF`, Deep Red `#B51224`, Navy `#102B50`, Royal Blue `#2563EB`,
  Forest Green `#166534`, Gold `#C9A227`, Grey `#6B7280`. **None** of these equals the
  brand tokens (`#1675D1`, `#E52E26`, `#F5B51B`). Template thumbnails in
  `Customizer.jsx` L287–310 also hardcode `#111111`/`#FFFFFF`/`#B51224`.
  `JerseyPreview.jsx` L16, L146 hardcodes `#111111`/`#FFFFFF` for text/outline.
- **Impact:** the default jersey a visitor sees is black/red, not brand blue/red;
  a user picking "brand" colours cannot find them. The customizer — the site's
  flagship interactive feature — contradicts the identity system.
- **Fix:** change defaults to brand tokens (e.g. primary `#1675D1`, accent `#E52E26`),
  rebuild the preset list around the `:root` variables (primary, primary-dark,
  secondary, success, accent, plus black/white), and replace hardcoded SVG fills
  with the token values.

### M5 — Customizer has no Tennis or Padel, although the catalogue sells both
- **Evidence:** `Customizer.jsx` L10–17 `SPORTS` lists Football, Cricket, Basketball,
  Volleyball, Baseball, Martial Arts — no Tennis, no Padel — while `products.js`
  has `TEN-RACKET-PRO`, `TEN-BALL-SET`, `PAD-RACKET-CARBON`, `PAD-BALL-SET`.
  `sportFromParam()` (`Customizer.jsx` L36–44) returns `null` for `?sport=tennis` /
  `?sport=padel`, so such a URL silently falls back to Football (`initialDesign`,
  L52–55). No in-site link currently sends those params, so this is latent, not live.
- **Fix:** add Tennis and Padel to `SPORTS` (with a jersey silhouette that fits, or
  an explicit note if rackets are not customisable), or deliberately exclude them
  with a comment stating why.

### M6 — Identity contradiction: rainbow gradient strip + navy hexes outside `:root`
- **Evidence:** `App.jsx` L31 renders a 4px top strip with
  `style={{ background: 'var(--brand-gradient)' }}`; `index.css` L50 defines
  `--brand-gradient: linear-gradient(135deg, #1675D1, #22A653, #F5B51B, #E52E26)` —
  a four-colour rainbow (blue→green→yellow→red) that is not part of the light-theme
  identity. `index.css` L49 `--primary-gradient: linear-gradient(135deg, #1675D1, #082B55)`
  uses navy `#082B55`, which appears nowhere in the user's `:root` variables; it
  drives `.cta-banner` (`index.css` L105). `tailwind.config.js` hardcodes
  `brand: "rgb(7 29 56 …)"` (`#071D38`) and `navy: "rgb(8 43 85 …)"` (`#082B55`),
  also outside `:root`. The hero gradient overlay (`Hero.jsx` L109) is the one
  legitimate use (image scrim, documented as such in the config comment).
- **Fix:** remove the rainbow strip (or replace with a single primary-blue rule);
  either add the navy to `:root` as a documented scrim-only token or replace
  `--primary-gradient` with a primary→primary-dark gradient built from the variables.

### M7 — Product content is too thin to sell or rank: 5–9-word descriptions, no specs, sizes on 5/22
- **Evidence:** all 22 descriptions in `products.js` are a single short sentence
  (e.g. L28 "English willow hard-ball cricket bat.", L62 "Cricket helmet with
  titanium grill."). Only 5 products carry `sizes` (CRIC-SHIRT-CUSTOM,
  CRIC-TROUSER-PRO, CRIC-KIT-COMPLETE, FOOT-JERSEY-CUSTOM, BAD-SHOES-COURT).
  No product has material, weight, or any specification field.
  `ProductDetails.jsx` L164–178 honestly states "Material and specifications …
  have not been provided by the store yet" — correct, but it means every product
  page shows an empty specs box.
- **Fix:** get real descriptions/specs/sizes from the owner (see `ASSETS-NEEDED.md`);
  do not invent any. Until then this is a known content gap, not a code bug.

### M8 — Homepage shows only 8 of 13 featured products
- **Evidence:** `products.js` has 13 `featured: true` products; `FeaturedProducts.jsx`
  L8 does `.filter(p => p.featured).slice(0, 8)`. The 5 never shown on the homepage
  are BAD-RACKET-CARBON, BAD-SHOES-COURT, TEN-RACKET-PRO, PAD-RACKET-CARBON and
  ACC-BAG-TOUR (all badminton/tennis/padel/accessories — so the homepage rail is
  cricket/football only).
- **Fix:** show all featured products (e.g. 8 + a second row, or a carousel), or
  deliberately curate 8 and document the choice. At minimum, do not let the cut
  silently hide whole sports.

### M9 — SEO: per-page meta never updates; no structured data; no canonical; OG image is 3:2
- **Evidence:** `useDocumentTitle` (`src/hooks/useDocumentTitle.js`) sets only
  `document.title`. No page updates `<meta name="description">`, so every route
  shares the homepage description in `index.html` L6–9. No JSON-LD
  (`LocalBusiness`/`Product`) exists anywhere; no `<link rel="canonical">` in
  `index.html`. OG/Twitter image is `/videos/hero-poster.jpg` (1920×1280, 3:2 —
  `index.html` L15, L22); social platforms crop to ~1200×630 (1.91:1).
- **Fix:** add a small hook that sets title + meta description per route; add
  `LocalBusiness` JSON-LD in `index.html`; add canonical; provide a 1200×630 OG
  image (or accept the crop).

### M10 — Images: no modern formats, no `srcset`, heavy payload, inconsistent source aspect ratios
- **Evidence:** all 15 photos are JPEG, 348–716 KB each (largest:
  `collection-cricket-teamwear.jpg` 716 KB, `category-cricket.jpg` 512 KB).
  Homepage photo payload is ~6.1 MB (8 category + 6 collection images), mitigated
  only by `loading="lazy"` on 3 of 9 `<img>` tags (see §9). Hero video is 4.9 MB
  desktop (`hero-sports.mp4`) + 2.1 MB mobile + 391 KB poster. No `.webp`/`.avif`,
  no `srcset`/`sizes` anywhere. Source aspect ratios are inconsistent:
  1920×1280 (3:2) for most, 2352×1008 (7:3) for category-football,
  category-custom-teamwear, collection-basketball-uniform, collection-training-wear,
  and 2736×912 (3:1) for category-baseball and collection-cricket-teamwear — yet
  `CategoryCard.jsx` L15 crops to `aspect-[4/3]` (mobile) / `sm:aspect-[3/4]`
  (portrait) and `FeaturedCollections.jsx` L71 crops the featured card to
  `aspect-[16/9] sm:aspect-[16/8]`. A 3:1 source in a 3:4 portrait crop loses most
  of the frame (code-level inference — not visually verified).
- **Fix:** compress/resize to the largest displayed size, ship WebP with JPEG
  fallback, add `srcset`; re-crop or re-shoot the 7:3 and 3:1 images to 3:2, or
  give cards a per-image `object-position`.

### M11 — Radius/shadow tokens exist but are not applied; cards are mostly square
- **Evidence:** `:root` defines `--radius: 14px`, `--shadow`, `--shadow-hover`,
  `--transition` (`index.css` L14–17), but `grep` finds **zero** uses of
  `var(--radius)`, `var(--transition)` or `var(--shadow…)` anywhere in `src/`.
  The comment in `index.css` L72 says "cards use rounded-md (14px)", yet only
  `.card-service` (L98) uses `rounded-md`; `ProductCard.jsx` L33,
  `CategoryCard.jsx` L7, `FeaturedCollections.jsx` L61, quote-cart items
  (`QuoteCart.jsx` L71), manufacturing cards (`Manufacturing.jsx` L~90) and
  `Teamwear.jsx` audience tiles have **no rounding at all**. Shadows are likewise
  mixed: token shadows (`shadow-sm`/`shadow-lg` = the `:root` values) vs
  `hover:shadow-xl hover:shadow-black/10` (`ProductCard.jsx` L33),
  `hover:shadow-xl hover:shadow-black/20` (`FeaturedCollections.jsx` L61),
  `shadow-black/30` (`WhatsAppButton.jsx` L15). `rounded-lg` (22px) is defined in
  `tailwind.config.js` and never used; `rounded-md` is used only 2×; `rounded-full`
  is used 23× (pills, badges, icon buttons).
- **Fix:** decide the radius rule (14px on all cards, or square cards as a deliberate
  style) and apply it consistently; use the token shadows (`shadow-sm`/`shadow-lg`)
  instead of ad-hoc `shadow-xl shadow-black/*`.

### M12 — Colour leakage: ~40 hardcoded slate/neutral utilities instead of the tokens
- **Evidence:** `grep` finds 113 matches for slate/black/white/neutral/grey
  utilities in `src/`, including ~30× `text-slate-500` (e.g. `Header.jsx` L269/297/314,
  `Shop.jsx` L207/213/220, `ProductCard.jsx` L53, `Footer.jsx` L160) used as the
  de-facto muted text instead of the `text-muted` token (`#94A3B8`), `text-slate-400`
  for placeholder icons (`ProductCard.jsx` L41, `ProductDetails.jsx` L107/127/330),
  `hover:border-slate-300` (`ProductCard.jsx` L33) instead of a token border, and
  `border-neutral-300/400` + `text-neutral-500/600` in `ColorPicker.jsx` L20/39/46/50.
  (White/black for text-on-dark overlays and the hero are legitimate and excluded.)
- **Fix:** replace muted-text uses with `text-muted`/`text-bodytext` and borders with
  `border-borderline`; keep slate/neutral only where a token has no equivalent, and
  document the exception.

---

## MINOR

### m1 — Featured Collections grid leaves an empty last row
- `FeaturedCollections.jsx` L55–62, L71: 6 items in a 3-column grid, the featured
  card spans 2 columns → 7 cells → the last row holds 1 card and 2 empty cells.
  Fix: use 5 or 8 collections, or make the last card span remaining columns.

### m2 — Manufacturing steps grid is very tight at `lg` (1024px)
- `sections/Manufacturing.jsx` L56: `lg:grid-cols-6` → ~143px columns at 1024px
  (after `max-w-7xl` padding and gaps); titles like "Packaging and Delivery" wrap
  to 3–4 lines. Code-level inference only. Fix: switch to 3 columns at `lg` and
  6 at `xl`, or shorten titles.

### m3 — Shop sort is not in the URL
- `Shop.jsx` L30: `sort` is local state while `q`/`subcategory`/`customizable`
  live in search params. Refreshing or sharing a link loses the sort. Fix: move
  `sort` into search params like the other filters.

### m4 — All shop/category pages share one `<title>`
- `Shop.jsx` L22: `useDocumentTitle('Shop Sportswear | AR Sports Islamabad')`
  regardless of sport. `/shop/cricket` and `/shop/badminton` are indistinguishable
  in tabs/search results. Fix: include the sport label in the title.

### m5 — Sitemap has no product URLs and no `lastmod`
- `public/sitemap.xml` L4–18 lists 13 routes (all real) but no `/product/:id`
  URLs and no `<lastmod>`/`<changefreq>`. Fix: generate product URLs (or accept
  the omission deliberately); add `lastmod`.

### m6 — Footer copyright has no year
- `Footer.jsx` L159: "© AR Sports Islamabad. All Rights Reserved." Fix: add the
  year (e.g. `© 2026`).

### m7 — Success panels use red (error colour) for a success state
- `Contact.jsx` L165 and `Teamwear.jsx` L273: success panel is
  `border border-brand-red` with a red `CheckCircle2` icon. Red is the error/
  accent colour; the success token is `#22A653`. Fix: use `border-success` /
  `text-success` (add a `success` token alias if needed).

### m8 — Contact form "Contact" field has no format validation
- `Contact.jsx` L25–31 `validate()` only checks non-empty for `contact`; any
  string passes. `Teamwear.jsx` L~200 validates email format and phone pattern.
  Fix: validate as email OR phone, matching Teamwear.

### m9 — Quote cart uses native `window.confirm`
- `QuoteCart.jsx` L145: `if (window.confirm('Remove all items from your quote?'))`.
  Works, but is unstyled and blocks. Fix: replace with an inline confirm state.

### m10 — Product zoom modal has no focus trap or focus return
- `ProductDetails.jsx` L307–340: Escape closes it (L35–43), but focus is not
  trapped inside and not returned to the trigger on close (contrast
  `MobileDrawer.jsx` L40–77, which does both). Fix: reuse the drawer pattern.

### m11 — Mega menu does not close when keyboard focus leaves it
- `Header.jsx` L56–75: closes on Escape, outside mousedown, route change and
  header `mouseleave` — but tabbing out of the menu leaves it open. Fix: close
  on `focusout` leaving the nav region.

### m12 — Several touch targets are below 44px
- Footer links `py-2` (~36px, `Footer.jsx` L~70/85/100), mega-menu links `py-1`
  (`MegaMenu.jsx` L~30/63), Shop clear-search button `p-2.5` (~36px,
  `Shop.jsx` L220). Primary controls are fine (header icon buttons `p-3` = 44px,
  `SocialLinks` `min-h-11`, customizer size buttons `h-12 w-12`, colour swatches
  `h-11 w-11`). Fix: raise the small ones to `py-3` / `p-3`.

### m13 — Service data is duplicated in two files with inconsistent icons
- The same 9 services are listed in `sections/CustomSportswear.jsx` L15–60 and
  `pages/CustomKits.jsx` L14–62 with different descriptions and different icons:
  Volleyball = `Volleyball` icon vs `Layers`; Team Tracksuits = `Layers` vs
  `Package`; Bulk Team Orders = `Package` vs `Users`. The 6 manufacturing steps
  are likewise duplicated in `sections/Manufacturing.jsx` L5–38 and
  `pages/Manufacturing.jsx` L10–45 with slightly different wording. Fix: extract
  one shared data module and import it in both places.

### m14 — Teamwear audience tiles reuse icons
- `Teamwear.jsx` L10–20: `GraduationCap` is used for both Colleges and
  Universities; `Users` for both Sports Academies and Sports Organizations.
  Fix: give each audience a distinct icon.

### m15 — Dead exports / unused variants
- `ShopContext.jsx` L54–60 defines `addToWishlist`/`removeFromWishlist` and
  exports them (L106–107); nothing consumes them — only `toggleWishlist` is used.
  `JerseyPreview.jsx` L15 exports `textOn`, used only inside the same file
  (L93). `SocialLinks.jsx` L36–44: the `dark` variant is never used — all three
  call sites (`Footer.jsx`, `Contact.jsx`, `MobileDrawer.jsx`) pass
  `variant="light"`. Fix: remove the unused exports/variant (the dark variant is
  commented as intentionally kept — confirm before deleting).

### m16 — `oxlint`: 9 warnings, 0 errors
- `npx oxlint` (2026-11-30): 0 errors. Warnings: `set-state-in-effect` ×5
  (`Header.jsx` L56, `MobileDrawer.jsx` L40, `LogoUploader.jsx` L17,
  `Shop.jsx` L49, `Customizer.jsx` L103); `only-export-components` ×2
  (`ShopContext.jsx` L118, `JerseyPreview.jsx` L15); `no-unused-vars` ×1
  (`JerseyPreview.jsx` L25, see m17); `preserve-manual-memoization` ×1
  (`ProductDetails.jsx` L42). Fix: address the unused var now; the rest are
  React-Compiler advisories — safe to schedule, not blockers.

### m17 — Unused variable in `JerseyPreview`
- `JerseyPreview.jsx` L25: `const { primary, secondary, accent } = colors` —
  `primary` is never used inside `TemplatePanels`. Fix: remove it from the
  destructure.

### m18 — Unused Tailwind tokens
- Defined but never used in `src/`: `accent-green`, `accent-yellow`,
  `brand-blue` (all 0 uses), `bg-navy`/`text-navy` (0 uses), `shadow-sm`
  (0 uses), `rounded-lg` = 22px (0 uses). `shadow-hover` is used once.
  Fix: delete unused tokens or use them; do not let the config drift from the UI.

### m19 — Hero: video check runs once; "coming soon" badge can collide with the scroll chevron
- `Hero.jsx` L20–43: the HEAD check picks the mobile/desktop file once on mount
  from `matchMedia('(max-width: 639px)')`; resizing across 640px afterwards
  checks/serves the wrong file. The fallback badge (`Hero.jsx` L171–177) and the
  scroll chevron (`Hero.jsx` L180–187) are both `bottom-5`; on a 320px screen the
  ~200px badge and the centred chevron may overlap (code-level inference only).
  Fix: re-run the check on resize (debounced); move the badge to `top-5` or give
  the chevron a different anchor when the badge is shown.

### m20 — Customizer preview is labelled "Step 8" though the steps are 1–7
- `Customizer.jsx` L578: `<StepHeading number="8" title="Preview" />` while the
  controls are steps 1–7 and the preview is a parallel panel, not an eighth step.
  Fix: label it "Preview" without a step number (or renumber the flow).

### m21 — About-page logo treatment differs from header/footer
- `About.jsx` L64–68: logo has `border border-borderline bg-white p-3`; header
  (`Header.jsx` L133), footer (`Footer.jsx` L39) and drawer (`MobileDrawer.jsx`
  L114) show it bare. Fix: pick one treatment.

### m22 — `dist/` exists locally but is gitignored and stale-prone
- `dist/` (built 2026-11-30 11:40) is listed in `.gitignore` and not tracked
  (`git ls-files dist` returns nothing). It is build output, not source. No action
  needed — but do not audit or deploy from it.

### m23 — Logo images lack `width`/`height` attributes
- `Header.jsx` L133, `Footer.jsx` L39, `MobileDrawer.jsx` L114, `About.jsx` L64:
  logo `<img>` tags have CSS sizing (`h-10`/`h-20`/`h-28 w-auto`) but no
  `width`/`height` attributes, a small CLS risk. Fix: add `width="1024"
  height="1024"` (the file is 1024×1024).

### m24 — Hero eyebrow is 11px low-contrast text over video
- `Hero.jsx` L163: `text-[11px] … text-white/60` for "Custom Sportswear | Teamwear |
  Performance". Small and faint over moving footage. Fix: raise to `text-xs` and
  `text-white/80`.

### m25 — `index.html`: no `theme-color`, no canonical
- `index.html` has description + OG/Twitter tags but no
  `<meta name="theme-color">` and no canonical link. Fix: add both (canonical to
  the live domain).

---

## 1. Routes — all 13 render (code review)

| Route | File | Status |
|---|---|---|
| `/` | `pages/Home.jsx` + 8 sections | OK — Hero, HowItWorks, Categories, FeaturedCollections, FeaturedProducts, CustomSportswear, Manufacturing, BrandStory |
| `/shop` | `pages/Shop.jsx` | OK — filters, search, sort, empty states |
| `/shop/:sport` | `pages/Shop.jsx` | OK — known sports filter; unknown sport falls back to all products (L38–40); basketball/volleyball/baseball/martial-arts get a dedicated custom-only empty state (L41–46, L168–197) |
| `/product/:id` | `pages/ProductDetails.jsx` | OK — unknown id renders an inline "Product not found" (L52–70), not a crash |
| `/customizer` | `pages/Customizer.jsx` | OK — see §4 |
| `/custom-kits` | `pages/CustomKits.jsx` | OK |
| `/teamwear` | `pages/Teamwear.jsx` | OK |
| `/manufacturing` | `pages/Manufacturing.jsx` | OK |
| `/about` | `pages/About.jsx` | OK |
| `/contact` | `pages/Contact.jsx` | OK |
| `/wishlist` | `pages/Wishlist.jsx` | OK |
| `/quote-cart` | `pages/QuoteCart.jsx` | OK |
| `*` (404) | `pages/NotFound.jsx` | OK — 3 exit links, own title |

All routes are declared in `App.jsx` L38–52 with route-level `lazy()` splitting and a
loading fallback. Every `to=` in `src/` resolves to a real route or a verified
`?sport=`/`?product=`/`?q=`/`?subcategory=` param (checked exhaustively; the full
list is in §10). No route is missing its data: every page's imports exist, every
`PRODUCTS.find` is guarded, and `useShop()` is always inside `ShopProvider`
(`main.jsx` L11–13).

## 2. Homepage — section-by-section

- **Navbar** (`Header.jsx`): sticky (`sticky top-0 z-50`), solid white + shadow after
  8px scroll, logo `h-10`, 6 items (Home, Shop, Categories mega-menu, Custom Kits,
  About Us, Contact), search overlay with live results (max 8), wishlist/quote-cart
  badges, "Get a Quote" WhatsApp CTA (hidden below `sm`), hamburger + drawer below
  `lg`. Mega menu closes on Escape/outside-click/route change (m11: not on focus-out).
- **Hero** (`Hero.jsx`): headline "Built for your team. Designed for your game.",
  copy, Shop + Custom Kit CTAs, Ken Burns poster, video with mobile/desktop sources
  (`preload="metadata"`, HEAD check with content-type guard), navy overlay for
  legibility, reduced-motion support. Tagline "ENGINEERED FOR THE GAME." does **not**
  appear in the hero — it appears in the footer and About only (minor copy point).
- **Categories** (`Categories.jsx`): 8 cards, all with real photos, all links valid
  (3 to `/shop/:sport`, 3 to `/customizer?sport=…`, 1 to `/custom-kits`, 1 to
  `/customizer`). "Tracksuits" → `/custom-kits` is a deliberate mapping, not a bug.
- **Featured Products** (`FeaturedProducts.jsx`): see M8 (8 of 13 featured shown).
- **Best Sellers:** missing entirely — M1.
- **Custom kits section** (`CustomSportswear.jsx`): 9 service cards, all link to
  `/customizer` except Bulk Team Orders → `/teamwear`. No images — icon tiles only
  (consistent with the icon-led design, but see §8).
- **Brand intro** (`BrandStory.jsx`): genuine history, "Since 2018", owners named,
  no invented claims. Correct.
- **Social proof:** correctly **absent** — no reviews/ratings/testimonials section
  exists anywhere (verified by grep). Do not add one without real customer quotes.
- **Final WhatsApp CTA:** missing — M2.

## 3. Product cards & detail pages

- `ProductCard.jsx`: consistent `aspect-[4/3]` visual area, category + name +
  2-line clamped description, "Customizable" / "Sizes available" chips only when
  the data exists, View Details routing, wishlist toggle, Add to Quote with 1.8s
  confirmation, "Customize this product" link for the 3 customisable products.
  Bottom action area is pinned (`mt-auto`) so rows align. Hover lift + red accent
  sweep. **No image** — C1. Card has no radius (M11) and `hover:border-slate-300`
  (M12).
- `ProductDetails.jsx`: gallery/thumbnails/zoom (M3), description, sizes only where
  data has them (5 products), honest "Material & specifications" gap box, quantity
  stepper, Add to Quote / Request a Quote / WhatsApp Inquiry, customise link,
  ordering notes, related products (same sport, else featured). Two `<h1>` elements
  exist in source (not-found branch L~55 and main L~105) but are mutually exclusive
  at runtime — acceptable, note for the record.
- `Shop.jsx`: sport chips, search, category/subcategory selects, sort, Customizable
  filter, result count, empty states. Stale-subcategory guard (L62–76) is correct.
  Minor: sort not in URL (m3), single title for all sports (m4).

## 4. Customizer

- Live 2D SVG preview (`customizer/JerseyPreview.jsx`): front/back views, 5 templates
  (Classic/Modern/Performance/Striped/Geometric) with genuinely different panels,
  team/player name + number, 5 colour slots, logo upload (team chest + sponsor),
  sizes S–XXL, quantity, reset ("Reset Colors", "Start Over"), PNG download with
  SVG fallback, WhatsApp send with full design summary. **No fake 3D anywhere** —
  verified. Preview is first on mobile (`order-first lg:sticky lg:top-24`) with a
  "Jump to the design steps" link — correct mobile-first layout.
- Issues: colour system off-brand (M4); Tennis/Padel missing (M5); step numbering
  (m20); template thumbnails hardcode the same off-brand hexes (M4).
- `LogoUploader.jsx`: image-only, 2 MB cap, object-URL preview, Remove, keeps good
  state on bad file. Correct.
- `ColorPicker.jsx`: 8 presets + native colour input, 44px swatches. Correct
  except the preset values (M4) and neutral utility classes (M12).

## 5. Remaining pages

- **About** (`About.jsx`): story, "What we do" (4 cards), owners as monogram tiles
  with honest "Owner portrait coming soon" (no generated faces — correct), commitment
  list, visit-the-store panel with directions. Logo treatment differs (m21).
- **Contact** (`Contact.jsx`): WhatsApp / visit / hours cards, Google Maps embed
  at the exact coordinates (33.5738546, 73.1052338) with `loading="lazy"`, enquiry
  form with validation + error focus + WhatsApp handoff, "nothing stored" copy,
  social links. Issues: contact-field validation (m8), success panel red (m7).
- **Custom order** (`CustomKits.jsx`): 9 service cards + 4-step strip + CTA banner.
  Duplicated service data (m13).
- **Category pages:** handled by `Shop.jsx` (`/shop/:sport`); see §1. No separate
  category template exists and none is needed.
- **Wishlist** (`Wishlist.jsx`): empty state + grid of `ProductCard`s; items are
  filtered to known catalogue ids. Correct.
- **Quote cart** (`QuoteCart.jsx`): per-size lines, qty steppers (clamped ≥1),
  remove, summary with total qty, WhatsApp send, clear with confirm (m9).
  Header badge counts lines while the summary counts items+qty — a minor
  inconsistency, acceptable.
- **404** (`NotFound.jsx`): clear copy, 3 exit links, own title. Correct.
- Headers/layouts/spacing/CTAs are consistent across pages (eyebrow + `h1` +
  `red-rule` + `max-w-7xl px-4 py-12 sm:py-16`); the two pages with a `.cta-banner`
  are CustomKits and Manufacturing, Home has none (M2).

## 6. Socials & footer

- **Socials:** exactly the 4 verified URLs, single-sourced from `BUSINESS.socials`
  (`data/business.js` L11–16): Instagram `instagram.com/arsportsislamabad1`,
  TikTok `tiktok.com/@arsportsislamabad`, Threads
  `threads.net/@arsportsislamabad1`, X `x.com/arsportsis`. Rendered by the shared
  `SocialLinks.jsx` (footer, Contact, drawer) with 44px targets, `target="_blank"
  rel="noreferrer"`, labelled. **No Facebook link exists anywhere in `src/`** —
  the only mentions of Facebook/LinkedIn are comments stating they are unverified
  and omitted (`SocialLinks.jsx` L5, `business.js` L2). Correct.
- **WhatsApp:** number `923185052449` is consistent in all three sources
  (`business.js` L9, `utils/whatsapp.js` L1, and every `buildWhatsAppUrl` call).
  No wrong number was found.
- **Footer** (`Footer.jsx`): 5 columns (brand + tagline + intro + socials;
  Categories from real `CATEGORIES`; Shop; Company; Contact with WhatsApp/address/
  hours + Get Directions), bottom bar with copyright + "Price on Request" note,
  `pb-24` to clear the floating WhatsApp button. Issues: no copyright year (m6),
  footer links below 44px (m12). No email anywhere on the site — correct, none is
  on file.

## 7. Design-system consistency

- Central tokens exist and are mostly used (`primary`, `primary-dark`,
  `brand-red`, `heading`, `bodytext`, `borderline`, `brand-mist`). Shared classes
  (`.btn-primary`, `.btn-dark`, `.btn-outline-*`, `.btn-primary-inverse`,
  `.red-rule`, `.card-service`, `.icon-tile`, `.cta-banner`) are used consistently.
- Deviations: M6 (rainbow strip, navy hexes), M11 (radius/shadow tokens unused,
  square cards), M12 (slate/neutral leakage), M4 (customizer colours), m7 (red
  success panels), m18 (unused tokens). No glass/`backdrop-blur` effects exist.
  The only gradients are the hero scrim (legitimate), the `.cta-banner`
  primary→navy gradient, and the rainbow strip (M6). No leftover dark-theme
  surfaces: all pages are white/`bg-brand-mist` (`#F4F8FC`); the only dark
  surfaces are the hero overlay, the owner monogram tiles (`bg-brand` navy),
  the drawer scrim, and the zoom modal — all intentional.
- Typography: Oswald display + Inter body, loaded with `display=swap`
  (`index.html` L26). Heading scale is consistent (`text-3xl sm:text-4xl` page
  titles, `text-xl` card titles).

## 8. Images & assets inventory

| File | Size | Dimensions | Used by |
|---|---|---|---|
| `public/images/ar-sports-logo.jpg` | 74 KB | 1024×1024 | Header, Footer, MobileDrawer, About |
| `public/images/category-football.jpg` | 421 KB | 2352×1008 (7:3) | Categories |
| `public/images/category-cricket.jpg` | 512 KB | 1920×1280 (3:2) | Categories |
| `public/images/category-basketball.jpg` | 378 KB | 1920×1280 | Categories |
| `public/images/category-volleyball.jpg` | 456 KB | 1920×1280 | Categories |
| `public/images/category-badminton.jpg` | 364 KB | 1920×1280 | Categories |
| `public/images/category-baseball.jpg` | 485 KB | 2736×912 (3:1) | Categories |
| `public/images/category-tracksuits.jpg` | 359 KB | 1920×1280 | Categories |
| `public/images/category-custom-teamwear.jpg` | 450 KB | 2352×1008 (7:3) | Categories |
| `public/images/collection-football-performance.jpg` | 402 KB | 1920×1280 | FeaturedCollections |
| `public/images/collection-cricket-teamwear.jpg` | 716 KB | 2736×912 (3:1) | FeaturedCollections |
| `public/images/collection-basketball-uniform.jpg` | 376 KB | 2352×1008 (7:3) | FeaturedCollections |
| `public/images/collection-custom-sublimation.jpg` | 473 KB | 1920×1280 | FeaturedCollections |
| `public/images/collection-training-wear.jpg` | 420 KB | 2352×1008 (7:3) | FeaturedCollections |
| `public/images/collection-tracksuits.jpg` | 348 KB | 1920×1280 | FeaturedCollections |
| `public/videos/hero-poster.jpg` | 391 KB | 1920×1280 | Hero (poster + video poster) |
| `public/videos/hero-sports.mp4` | 4.9 MB | — | Hero (desktop) |
| `public/videos/hero-sports-mobile.mp4` | 2.1 MB | — | Hero (mobile) |
| `public/favicon.ico` | 4.8 KB | 48×48 | `index.html` |
| `public/apple-touch-icon.png` | 24 KB | 180×180 | `index.html` |
| `public/sitemap.xml` | 1.3 KB | — | (crawlers; not referenced in code) |
| `public/robots.txt` | 87 B | — | (crawlers; not referenced in code) |

- **Duplicates:** none — all 18 media files have distinct MD5 hashes. No file is
  referenced by 2+ cards. (The old "3 products reuse their category banner" issue
  from the previous build does not exist here: products have no images at all.)
- **Missing files:** none — every `/images/…` and `/videos/…` reference in `src/`
  resolves to a file in `public/`.
- **Alt text:** 9/9 `<img>` tags carry `alt` (hero poster is correctly `alt=""`
  + `aria-hidden` as decorative). Category/collection images use the title as alt.
- **Cards with NO image (exact list):**
  - All **22 products** (`image: null` in `products.js`) — ProductCard + ProductDetails.
  - All **9 service cards** in `CustomSportswear.jsx` and all **9** in
    `CustomKits.jsx` — icon tiles only (by design, not a gap, but listed for
    completeness).
  - All **6 manufacturing steps** in `sections/Manufacturing.jsx` and all **6** in
    `pages/Manufacturing.jsx` — numbered/icon tiles only (by design).
  - All **3 HowItWorks steps** (`sections/HowItWorks.jsx`) — icon tiles only.
  - **2 owner cards** in `About.jsx` — monogram tiles, "Owner portrait coming soon"
    (real portraits do not exist; do not generate faces).
  - **9 audience tiles** in `Teamwear.jsx` — icon tiles only.
- **Oversized:** hero video 4.9 MB desktop is the largest single asset; the 716 KB
  cricket collection image is the largest photo. Total `public/` is ~14 MB.

## 9. Responsive — CODE-LEVEL ONLY (not visually verified)

- Global guard: `html, body { overflow-x: clip; }` (`index.css` L142). `min-w-0`
  is used on flex/grid children that could overflow (`ProductCard.jsx` L33/52,
  `Shop.jsx` L348, `QuoteCart.jsx` L71, `Teamwear.jsx` L96, `LogoUploader.jsx` L90).
- Grids collapse correctly by breakpoint in every section (1 col → 2 → 3/4/6).
  No fixed pixel widths outside the customizer preview column
  (`lg:grid-cols-[1fr_420px]`, `Customizer.jsx` L232 — at `lg` 1024px the controls
  column is ~540px, which fits the 5-across template grid) and the preview SVG
  (`max-w-[420px]`).
- Touch targets: primary controls meet 44px (header icon buttons `p-3`, social
  pills `min-h-11`, customizer sizes `h-12 w-12`, colour swatches `h-11 w-11`,
  form inputs `py-3`). Exceptions in m12.
- Drawer: `w-[85vw] max-w-sm`, slides from right, scroll-lock + focus trap +
  Escape + focus return (`MobileDrawer.jsx` L40–77). Correct.
- Code-level risks (not visually confirmed): Manufacturing 6-col grid at `lg`
  (m2); FeaturedCollections empty last row (m1); category images cropped to
  portrait `3:4` on `sm` from 3:1/7:3 sources (M10); hero badge/chevron collision
  at 320px (m19); hero `h1` at `lg:text-7xl` inside `max-w-4xl` (fits by math,
  not seen). **No width is claimed safe or broken without a visual check.**
- `320 / 375 / 425 / 768 / 1024 / 1280 / 1440`: no breakpoint shows a structural
  overflow in code (all grids are fluid, all containers `max-w-7xl px-4`), but
  this is a code inference, not a rendering verdict.

## 10. Performance & SEO

- **Performance:** route-level code splitting (`App.jsx` L11–22, `lazy()` +
  `Suspense`); `dist/` from the 11:40 build shows small per-route chunks
  (About 6.5 KB, Contact 9 KB — build output, not re-verified here). Fonts
  preconnected (`index.html` L23–24). Video `preload="metadata"`. Lazy loading on
  below-fold images (CategoryCard, FeaturedCollections, map iframe) — but only
  3 of 9 `<img>` tags carry `loading="lazy"` (the rest are above-fold logos/hero,
  correctly eager). Gaps: M10 (no WebP/srcset, heavy payload), no `width`/`height`
  on logo images (m23), no resource hints for `wa.me` / Google Maps.
- **SEO:** one `<title>` per page (12/12 pages set it via `useDocumentTitle`);
  homepage meta description + OG/Twitter tags present (`index.html` L6–22);
  `sitemap.xml` (13 routes, live domain) + `robots.txt` present. Gaps: M9
  (description never updates per route, no JSON-LD, no canonical, OG image 3:2),
  m4 (shared shop title), m5 (no product URLs/lastmod), m25 (no theme-color).
- **Links:** every `to=` in `src/` was enumerated — all resolve to a real route or
  a handled query param (`/shop/:sport`, `/customizer?sport=…`,
  `/customizer?product=…`, `/product/:id`, `/shop?q=…`,
  `/shop/:sport?subcategory=…`). All three `#` anchors resolve to ids on the
  same page (`#categories` → `Categories.jsx` L58; `#bulk-quote-form` →
  `Teamwear.jsx` L~318; `#customizer-steps` → `Customizer.jsx` L236). Every
  external URL is either `wa.me/923185052449…`, `google.com/maps` with the exact
  coordinates, or one of the 4 verified socials. No `href="#"`, no `javascript:`,
  no unrouted path was found.

## 11. Functionality (code review only)

- **Dead buttons:** none found. Every `<button>` has an `onClick` and every link
  a real destination.
- **Forms:** Contact (validation + error focus + WhatsApp handoff), Teamwear bulk
  quote (full validation incl. email/phone regex, file uploads 2 MB image-only,
  success state reminding the user to attach files manually — correct, since
  WhatsApp cannot receive them automatically), Customizer inputs (clamped numbers,
  max lengths). Gaps: m8 (Contact contact-format), m9 (`window.confirm`).
- **WhatsApp helpers:** `utils/whatsapp.js` — one number, `encodeURIComponent`
  everywhere; `productQuoteMessage`, `customizerMessage`, `bulkQuoteMessage`,
  `quoteCartMessage`, `contactMessage` all build correct messages. No wrong
  number found.
- **State:** wishlist/quote-cart persist in `localStorage` with unknown-id
  filtering on load (`ShopContext.jsx` L24–50); quota failure degrades to
  in-memory. Correct.
- **Lint:** `npx oxlint` → 0 errors, 9 warnings (m16).

## 12. Dead code

- Unused exports/variants: m15 (`addToWishlist`/`removeFromWishlist`,
  exported `textOn`, unused `dark` SocialLinks variant).
- Unused Tailwind tokens: m18 (`accent-green`, `accent-yellow`, `brand-blue`,
  `navy` bg/text, `shadow-sm`, `rounded-lg`).
- Unused variable: m17 (`primary` in `TemplatePanels`, `JerseyPreview.jsx` L25).
- Unused CSS tokens: `--radius`, `--shadow`, `--shadow-hover`, `--transition`
  are defined in `:root` but never referenced via `var()` (M11). (The Tailwind
  `shadow-sm`/`shadow-lg` scale duplicates their values instead.)
- No unused files: every component/section/page/hook/util in `src/` is imported
  somewhere. No unused images: every file in `public/images` and `public/videos`
  is referenced (except `robots.txt`/`sitemap.xml`, which are crawler files by
  nature). No TODO/FIXME/`console.log`/lorem in `src/` or `index.html`.
- `dist/` is gitignored build output, not dead code (m22).

---

## PRIORITIZED FIX LIST (grouped by phase)

### Phase 1 — Identity (do first; everything else builds on it)
1. **M6** — Remove the rainbow top strip (`App.jsx` L31); resolve the navy
   `#082B55`/`#071D38` question (add to `:root` as scrim-only, or drop).
2. **M4** — Rebuild customizer defaults + presets on the brand tokens.
3. **M11 + M12** — Apply the radius/shadow tokens consistently; replace
   slate/neutral utilities with token colours. Delete unused tokens (m18).

### Phase 2 — Homepage
4. **M1** — Best Sellers: get a real definition from the owner, or drop from brief.
5. **M2** — Add the final WhatsApp CTA section.
6. **M8** — Show all 13 featured products (or document the 8-product curation).
7. **m1, m2, m19, m24** — Collections grid gap, Manufacturing 6-col tightness,
   hero badge/chevron, hero eyebrow contrast.

### Phase 3 — Products (blocked on assets, not on code)
8. **C1** — Real product photos for all 22 products (owner-supplied).
9. **M3** — Real gallery/thumbnails/zoom once photos exist; until then, simplify
   the placeholder gallery.
10. **M7** — Real descriptions/specs/sizes from the owner; never invent.
11. **m3, m4** — Persist sort in URL; per-sport shop titles.

### Phase 4 — Customizer
12. **M5** — Add Tennis/Padel (or deliberately exclude with a comment).
13. **m20** — Fix "Step 8" labelling. **m10-adjacent** — none; customizer has no
    modal. (Zoom focus trap is m10, product pages.)

### Phase 5 — Remaining pages
14. **m7** — Success panels to the success token (Contact, Teamwear).
15. **m8** — Contact field format validation. **m9** — Replace `window.confirm`.
16. **m13, m14** — Deduplicate service/manufacturing data; distinct audience icons.
17. **m21** — One logo treatment on About.

### Phase 6 — Socials / footer
18. **m6** — Copyright year. **m12** — Footer/mega-menu touch targets to 44px.
    (Socials and WhatsApp need no change — verified correct.)

### Phase 7 — UI details
19. **m15, m17** — Remove dead exports and the unused variable.
20. **m16** — Clear the 9 oxlint warnings (non-blocking).
21. **m23, m25** — Logo `width`/`height` attributes; `theme-color` + canonical.

### Phase 8 — Responsive (needs a real browser — not verifiable in this audit)
22. Visually verify 320/375/425/768/1024/1280/1440, especially: Manufacturing
    6-col grid, category portrait crops, FeaturedCollections last row, hero at
    320px, drawer at 360px. Do not claim PASS until seen.

### Phase 9 — Performance / SEO
23. **M10** — Compress images, WebP + `srcset`, re-crop 7:3/3:1 sources, trim
    hero video weight.
24. **M9** — Per-route meta descriptions, `LocalBusiness` JSON-LD, canonical,
    1200×630 OG image.
25. **m5** — Sitemap product URLs + `lastmod`.

### Phase 10 — Functionality
26. **m10, m11** — Zoom modal focus trap + return; mega-menu close on focus-out.
27. Re-run `oxlint` (0 errors already) and confirm no new dead buttons after fixes.

---

## CORRECT — DO NOT TOUCH

- All 13 routes render; every link resolves; no dead buttons, no placeholder
  hrefs, no `javascript:` links.
- WhatsApp number `923185052449` identical in all sources; all WhatsApp message
  builders correct and encoded.
- Exactly the 4 verified socials; **no Facebook/LinkedIn link anywhere**; no
  email invented (none on file).
- No invented prices, reviews, ratings, testimonials, specs, or stock claims
  anywhere; "Price on Request" consistent; gaps are labelled honestly
  ("Product photo coming soon", "Material and specifications … not been provided").
- No fake 3D in the customizer; the 2D SVG preview is genuinely live.
- Forms validate (Contact, Teamwear, Customizer clamps); wishlist/quote-cart
  persist with unknown-id filtering; drawer has scroll-lock + focus trap +
  Escape; reduced-motion respected (CSS + `MotionConfig`); `:focus-visible`
  styling present.
- `overflow-x: clip` + `min-w-0` guards; lazy loading on below-fold images;
  44px targets on primary controls; alt text on 9/9 images; single `<h1>` per
  page (ProductDetails' second `<h1>` is a mutually exclusive branch); titles
  set on 12/12 pages; sitemap + robots + OG/Twitter present; `oxlint` 0 errors;
  no byte-duplicate images; no missing asset files; no TODO/console.log.
- Brand story is genuine ("Since 2018", owners named); manufacturing steps make
  no invented capability/certification/capacity claims; owner portraits are honest
  monograms, not generated faces.

*End of audit. Audit-only: no file was modified.*
