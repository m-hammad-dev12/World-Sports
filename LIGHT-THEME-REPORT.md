# AR Sports Premium — Light Theme Report

**Branch:** `redesign/light-theme` · **Date:** 2026-11-30 · **Status: QA gate passed, committed on branch `redesign/light-theme`. Awaiting user review. Nothing pushed, merged, or deployed.**

This phase took the deployed brand-variables build (`main` at `2fe01fa`) and applied the user's light-theme brief with his own new `:root` variables: a full light theme (white pages, light-grey sections, blue primary buttons, subtle red/green/yellow accents). Everything below was verified by build, served HTTP checks, grep audits, and code review (see §6). Nothing in this report is invented: no photos, descriptions, materials, specs, prices, ratings, reviews, testimonials, or statistics were added anywhere.

---

## 1. The user's variables — applied verbatim

Pasted exactly as the user sent them into `:root` in `src/index.css` (not one hex value altered):

```css
:root {
  --primary: #1675D1;
  --primary-dark: #0B4F91;
  --secondary: #E52E26;
  --success: #22A653;
  --accent: #F5B51B;
  --bg-main: #FFFFFF;
  --bg-section: #F4F8FC;
  --bg-card: #FFFFFF;
  --text-primary: #102A43;
  --text-secondary: #64748B;
  --text-muted: #94A3B8;
  --border: #E2E8F0;
  --shadow: 0 5px 20px rgba(15, 50, 85, 0.08);
  --shadow-hover: 0 12px 30px rgba(15, 50, 85, 0.14);
  --radius: 14px;
  --transition: all 0.3s ease;
}
```

RGB-triplet mirrors with the new names sit directly below (exact conversions, verified with Python): `--color-primary: 22 117 209`, `--color-primary-dark: 11 79 145`, `--color-secondary: 229 46 38`, `--color-success: 34 166 83`, `--color-accent: 245 181 27`, `--color-bg-main: 255 255 255`, `--color-bg-section: 244 248 252`, `--color-bg-card: 255 255 255`, `--color-text-primary: 16 42 67`, `--color-text-secondary: 100 116 139`, `--color-text-muted: 148 163 184`, `--color-border: 226 232 240`.

### Migration mapping (old name → new name)

| Old (brand-variables phase) | New (this phase) | Value change |
|---|---|---|
| `--primary-color` | `--primary` | same #1675D1 |
| `--hover-color` | `--primary-dark` | **#0D5EAD → #0B4F91** |
| `--secondary-color` | `--secondary` | same #E52E26 |
| `--accent-green` | `--success` | same #22A653 |
| `--accent-yellow` | `--accent` | same #F5B51B |
| `--bg-color` | `--bg-main` | same #FFFFFF |
| `--bg-light` | `--bg-section` | same #F4F8FC |
| `--card-bg` | `--bg-card` | same #FFFFFF |
| `--heading-color` | `--text-primary` | same #102A43 |
| `--text-color` | `--text-secondary` | **#475569 → #64748B** |
| (new) | `--text-muted` | #94A3B8 |
| `--border-color` | `--border` | **#DCE5EF → #E2E8F0** |
| `--shadow-sm` / `--shadow-lg` | `--shadow` / `--shadow-hover` | **0 2px 8px → 0 5px 20px; 0 10px 30px → 0 12px 30px (rgba 8,43,85 → 15,50,85)** |
| `--radius-sm/md/lg` | `--radius` | single 14px (= md) |

Clean migration: all old variable names removed (grep confirms zero definitions or `var()` references to any removed name in `src/` or `index.html`). Tailwind token NAMES are unchanged (`primary`, `primary-hover`, `brand-red`, `heading`, `bodytext`, `borderline`, `brand-mist`, `accent-green`, `accent-yellow`, `brand-blue`), so no component needed a rename. One additive token: `primary-dark` (same value as `primary-hover`), required because the shared classes use `bg-primary-dark` / `border-primary-dark` / `text-primary-dark`. `brand` and `navy` remain only as literals (`rgb(7 29 56)` / `rgb(8 43 85)`) documented as "hero overlay / image scrim ONLY" and "gradient contexts only" — not theme surfaces. `--primary-gradient` (blue→navy #082B55) and `--brand-gradient` are kept from the previous phase (used by `.cta-banner` and the App shell top bar).

## 2. Light-theme mapping per surface

| Surface | Before | After |
|---|---|---|
| Page background | White (already) | White `#FFFFFF` (`--bg-main`) |
| Light sections | `#F5F5F5` | `#F4F8FC` (`--bg-section`) |
| Header (sticky) | Navy `#071D38`, white text | White, `text-heading`, `border-b border-borderline` |
| MegaMenu dropdown | Navy, white text | White, `text-bodytext`, `border-borderline`, `shadow-lg` |
| Mobile drawer panel | Navy, white text | White, `text-heading` (backdrop scrim kept — see §5) |
| Footer | Navy, white text | White, `border-t border-borderline`, headings `text-primary`, links `text-bodytext` |
| BrandStory section | Navy, white text | `#F4F8FC`, `text-heading` / `text-bodytext` |
| Product placeholder tiles | Navy tile, white/25 icon | `#F4F8FC` tile, `text-slate-400` icon, light `bg-white/90` label chip |
| ProductDetails gallery + zoom modal | Navy tiles/panel | `#F4F8FC` tiles, white modal panel, `text-heading` / `text-bodytext` |
| Category/collection card fallbacks | Navy | `#F4F8FC` |
| Primary buttons/CTAs | Blue #1675D1, hover #0D5EAD | Blue #1675D1, hover **#0B4F91** |
| `.btn-dark` | Navy | Dark blue `#0B4F91` (`bg-primary-dark`) |
| `.btn-outline-dark` | Navy border/text | `#0B4F91` border/text |
| `.icon-tile` | Navy bg | Blue `#1675D1` bg, hover `#0B4F91` |
| Selected/hover interactive states | Navy `brand` fills/borders | **#0B4F91 `primary-dark`** (see §4) |
| Body text / headings | #475569 / #102A43 | **#64748B** / #102A43 |
| Borders | #DCE5EF | **#E2E8F0** |
| Shadows | 0 2px 8px / 0 10px 30px | **0 5px 20px / 0 12px 30px rgba(15,50,85,…)** |
| Radii | sm 8 / md 14 / lg 22 | unchanged (user's single `--radius` 14px = md) |

The hero keeps its video background with the dark navy overlay for heading readability — that is a video treatment, not a theme surface (see §5). The CTA banners keep the blue→navy `--primary-gradient` with white text; the `--brand-gradient` is used only as the slim 4px top bar in `App.jsx`.

## 3. Logo treatment change

The logo is a white-background JPG (`public/images/ar-sports-logo.jpg`, 1024×1024). In the previous phase it sat inside a white rounded chip on the dark header/footer/drawer because a raw placement would have shown a white box. **The header, footer and drawer are now white, so the chip has been removed everywhere** — the logo sits directly on white (`h-10 w-auto` header/drawer, `h-20 w-auto` footer, `h-28` About) and reads cleanly. No transparency is claimed and no blend modes are used. A transparent PNG/SVG version would still be a nice-to-have (crisper edges, usable on any future coloured surface) but is no longer needed to avoid the white box. The favicon / apple-touch-icon derived from the same logo are unchanged.

## 4. Image audit — full card→image map (verified 2026-11-30)

Method: `find public -type f` + `grep -rn "images/\|videos/" src/` + SHA-256 of every image file. Result: **zero duplicates** — no byte-identical files, and no image file is referenced by more than one card/section.

### Real photo files in the project (14)

| File | Size | Used by (exactly once) |
|---|---|---|
| `public/images/category-football.jpg` | 2352×1008 | Categories → Football |
| `public/images/category-cricket.jpg` | 1920×1280 | Categories → Cricket |
| `public/images/category-basketball.jpg` | 1920×1280 | Categories → Basketball |
| `public/images/category-volleyball.jpg` | 1920×1280 | Categories → Volleyball |
| `public/images/category-badminton.jpg` | 1920×1280 | Categories → Badminton |
| `public/images/category-baseball.jpg` | 2736×912 | Categories → Baseball |
| `public/images/category-tracksuits.jpg` | 1920×1280 | Categories → Tracksuits |
| `public/images/category-custom-teamwear.jpg` | 2352×1008 | Categories → Custom Teamwear |
| `public/images/collection-football-performance.jpg` | 1920×1280 | Featured Collections → Football Performance |
| `public/images/collection-cricket-teamwear.jpg` | 2736×912 | Featured Collections → Cricket Teamwear |
| `public/images/collection-basketball-uniform.jpg` | 2352×1008 | Featured Collections → Basketball Uniform |
| `public/images/collection-custom-sublimation.jpg` | 1920×1280 | Featured Collections → Custom Sublimation |
| `public/images/collection-training-wear.jpg` | 2352×1008 | Featured Collections → Training Wear |
| `public/images/collection-tracksuits.jpg` | 1920×1280 | Featured Collections → Tracksuits |
| `public/images/ar-sports-logo.jpg` | 1024×1024 | Header, Footer, MobileDrawer, About |
| `public/videos/hero-poster.jpg` | 1920×1280 | Hero poster / og:image / twitter:image |
| `public/videos/hero-sports.mp4` | 1280×720, 25.0 s | Hero video (desktop) |
| `public/videos/hero-sports-mobile.mp4` | 540×960, 25.0 s | Hero video (mobile <639px) |
| `public/favicon.ico` / `public/apple-touch-icon.png` | 48 / 180 px | Favicon / touch icon (derived from logo) |

Note: `category-tracksuits.jpg` and `collection-tracksuits.jpg` are different files (different SHA-256) — same subject, different images, each used once. All category/collection images use `object-cover` with `group-hover:scale-105` zoom and 500 ms transitions; card fallbacks (no image) are now light `#F4F8FC`.

### Cards with NO photo (honest limit — see §8)

- **22 product cards + 22 product detail galleries:** `image: null` in `src/data/products.js` for all 22. Labelled "Product photo coming soon" placeholders, unchanged. No photo was generated, downloaded, or faked.
- **9 service cards** (`CustomSportswear.jsx`): lucide icon tiles, no photos.
- **6 manufacturing steps** (`sections/Manufacturing.jsx`) and **3 How It Works steps** (`HowItWorks.jsx`): icon tiles / numbered circles, no photos.
- **About page:** logo only (owner portraits still missing — monogram tiles labelled "Owner portrait coming soon").
- **CustomKits / Teamwear audience cards:** icon tiles, no photos.

There are NO spare distinct images in the project to assign to these cards — reassigning any of the 14 photos would create exactly the duplication the brief forbids. Every card that lacks a photo is recorded in `ASSETS-NEEDED.md` §11.

## 5. Intentional dark exceptions kept (not theme surfaces)

- **Hero:** `bg-brand` base + `bg-brand/60` overlay + gradient scrims + white text — heading readability over poster/video.
- **Image scrims:** CategoryCard + FeaturedCollections `bg-black/45 → hover:bg-black/55` overlays with white title/description text over photos — legibility over imagery.
- **Scrims/backdrops:** MobileDrawer `bg-black/70` backdrop; ProductDetails zoom modal `bg-black/85` backdrop; "Video footage coming soon" badge chip.
- **Small dark-blue accents:** About owner monogram tile, Manufacturing timeline nodes (page + section), Teamwear audience icon tiles, Customizer step-number circles — same treatment as shared `.icon-tile` / `.btn-dark`.
- **CTA banners:** `.cta-banner` blue→navy gradient with white text (CustomKits, Manufacturing pages).

## 6. Verification (mine, not just the workers')

- `npm run build`: **exit 0** (final run 1.58 s), largest chunk 444.59 kB, no chunk-size warning. `npx oxlint`: **0 errors, 9 warnings** (same 9 pre-existing advisories as Phase 1).
- Served checks (mine): **31 URLs → HTTP 200 with correct content-types** — `/`, `/shop`, `/shop/cricket`, 2 product pages, `/customizer`, `/custom-kits`, `/teamwear`, `/manufacturing`, `/about`, `/contact`, `/wishlist`, `/quote-cart`, both hero videos (`video/mp4`), logo (`image/jpeg`), all 14 category/collection photos (`image/jpeg`), hero poster (`image/jpeg`), favicon (`image/x-icon`), apple-touch-icon (`image/png`).
- Built-CSS audit: all 10 user hex values present (`#1675D1` ×3, `#0B4F91` ×1, `#E52E26` ×2, `#22A653` ×2, `#F5B51B` ×2, `#102A43` ×1, `#64748B` ×1, `#94A3B8` ×1, `#F4F8FC` ×1, `#E2E8F0` ×1); `--primary:#1675d1` and `--radius:14px` present in `:root`; **zero** old colours (`#B51224`, `#93101f`, `#0D5EAD`, `#475569`, `#DCE5EF`) in built CSS; **zero** old variable names in `src/`; **zero** old-domain hits; **zero** prices/ratings/reviews/testimonials in `src/`; WhatsApp `923185052449` correct; logo chip removed from Header/Footer/Drawer (grep confirms); `object-cover` + hover zoom confirmed on category/collection images.
- Image audit: SHA-256 of all 14 photo files — no byte-identical duplicates; grep of all `images/` references — every file referenced exactly once (see §4).

## 7. QA bug found and fixed by me

The component worker documented the interactive navy states as "consistent with `.btn-outline-dark`" — but the CSS worker had redefined `.btn-outline-dark` to primary-dark `#0B4F91`, leaving 15 spots still on navy `brand`: Shop selected filter chips (4), ProductDetails selected size pill (1) + thumbnail hover border (1) + WhatsApp Inquiry outline button (1), QuoteCart outline button (1), ProductCard "Add to Quote" outline button (1), Customizer option hover borders (4), ColorPicker swatch hover borders (2). All were class-only swaps to `primary-dark` (`border-primary-dark` / `bg-primary-dark` / `hover:border-primary-dark` / `hover:bg-primary-dark`). Rebuilt clean afterwards (exit 0). The remaining `bg-brand` uses are only the §5 keeps.

## 8. NOT yet tested (stated plainly)

Visual rendering at any width, click-through in a real browser, browser console, Maps/Fonts, real WhatsApp on a phone, hero playback on real Safari/Chrome, tap-target feel, and the new light theme on a real phone (header/footer/drawer white surfaces, placeholder tiles, logo directly on white). No screenshots exist (none possible here — none faked). First real visual pass should happen on the Vercel preview URL after deploy, using the 7-point phone check plus: every View Details button, the Categories dropdown, the drawer "More" section, the footer Categories column, and a look at the new light theme.

## 9. What still needs the user — the honest photo blocker

The brief's image requirements cannot be fully met from here, and this must be said plainly: **the store has not supplied any real product photos.** The 22 product cards, 9 service cards, manufacturing/HowItWorks steps and audience cards have no photo to show. Nothing was generated, downloaded, or faked to fill them — AI product photos and stock photos presented as AR Sports products are both forbidden by the brief and by the project's standing rules. What the user (or the store owners) must supply, in priority order:

1. **22 product photos** (one main photo minimum per product; up to 3 gallery angles) — see `ASSETS-NEEDED.md` §2 for the per-product list and save paths.
2. **Service / manufacturing / HowItWorks photos** (9 + 6 + 3) if every card must carry an image — see `ASSETS-NEEDED.md` §11.
3. **Owner portraits** (Riaz Hussain Khan, Adnan Wahab) — §3.
4. **Facebook URL** (and LinkedIn, if wanted) — §5.
5. Unchanged still-missing items: email confirmation, shipping/returns policy, material & specifications, richer descriptions, sizes for 17 products, tennis/padel availability confirmation.
