# AR Sports Premium — Product Cards, Navbar & Branding Report

**Branch:** `redesign/product-cards-branding` · **Date:** 2026-11-30 · **Status: QA gate passed, committed on branch `redesign/product-cards-branding`. Awaiting user review. Nothing pushed, merged, or deployed.**

This phase took the deployed mobile-first build (`main` at `a0aa071`) and applied the product-cards, navbar & branding brief: a premium product-card redesign, the six-item top nav, a centralized `:root` colour system sampled from the actual logo, a shared social-links component, and a five-column footer. Everything below was verified by build, served HTTP checks, grep audits, and code review (see §7). Nothing in this report is invented: no descriptions, materials, specs, prices, ratings, reviews, testimonials, or statistics were added anywhere.

---

## 1. What changed, per section

### 1.1 Premium product cards (`src/components/ProductCard.jsx`)

- Fixed 4/3 visual area kept (`aspect-[4/3]`), now `overflow-hidden` so the hover zoom cannot distort or spill; the placeholder icon zooms subtly on hover (500 ms ease-out) plus a red accent line sweeps in along the bottom edge; stronger hover shadow (`hover:shadow-xl`); focus-visible rings on the visual link and the View Details button.
- Consistent card heights: the article is `h-full min-w-0 flex flex-col` and the bottom action area is wrapped in `mt-auto pt-4`, so View Details / wishlist / Add to Quote / Customize pin to the card bottom and line up across each row regardless of description length. The Shop grid wrapper also got `items-stretch` + `h-full min-w-0` on each card wrapper (without it the card's `h-full` had nothing to stretch against and rows were uneven); Featured Products grid got `items-stretch` and `gap-5` → `gap-6` to match the Shop grid.
- New key-info chip row, rendered **only when the underlying data exists** (no chip row at all when neither applies): a red "Customizable" chip (Palette icon) and a neutral "Sizes available" chip (Ruler icon, full size list in a `title` tooltip, e.g. "Available sizes: S, M, L, XL, XXL").
- Kept exactly: wishlist toggle, Add to Quote with the 1.8 s confirmation, Customize link for customizable products, View Details as the clearly visible full-width bottom button linking to `/product/:id`, "Product photo coming soon" and "Price on Request" badges, category/subcategory line, 2-line-clamped description, availability note, 44 px targets (`py-3.5` buttons). No title truncation — product names are real data and must not be clipped to force alignment; bottom-pinning handles alignment instead. No sport chip — sport/category are already shown via the category line.

**Which products show chips (verified against `src/data/products.js`):**

| Chips | Products |
|---|---|
| Both (Customizable + Sizes available) | CRIC-SHIRT-CUSTOM, CRIC-KIT-COMPLETE, FOOT-JERSEY-CUSTOM |
| Sizes available only | CRIC-TROUSER-PRO (30–38), BAD-SHOES-COURT (40–45) |
| No chips (17 products) | All remaining products — nothing shown rather than filler copy |

The 4 "Availability to confirm with the store" products keep their existing note line, unchanged.

### 1.2 Product detail pages (`src/pages/ProductDetails.jsx`)

- Added a **"Material & specifications"** block after the description/customizable note: states plainly that material and specifications have not been provided by the store yet, and to ask on WhatsApp (linking to the existing WhatsApp inquiry URL). No spec invented.
- Added a short **"Ordering"** block after the action buttons: Price on Request (no fixed price listed), quotations via WhatsApp, sizes selected are requested sizes for the quotation — not a stock claim.
- Everything else untouched: gallery with 3 placeholder thumbnails + zoom modal, description, sizes selector, quantity, Add to Quote, both WhatsApp buttons ("Request a Quote", "WhatsApp Inquiry"), Customize link, related products. Layout stays responsive.

### 1.3 Navbar (`src/components/Header.jsx`, `src/components/MegaMenu.jsx`, `src/data/navigation.js`)

Top nav is now exactly the brief's six items:

| Top nav item | Route |
|---|---|
| Home | `/` |
| Shop | `/shop` |
| Categories (dropdown / mega menu) | Opens the mega menu; links to `/shop/:sport`, `/customizer?sport=…` |
| Custom Kits | `/custom-kits` |
| About Us | `/about` |
| Contact | `/contact` |

- The "Sportswear" button was relabelled **Categories** (active state still highlights on `/shop*` and `/product*`). Logo chip, search overlay, wishlist, quote-cart, and the WhatsApp "Get a Quote" CTA are unchanged; the logo chip got only a subtle hover-shadow polish. Sticky behaviour, scroll shrink, Escape/outside-click close, and the hamburger + drawer are untouched.
- Teamwear and Manufacturing left the top nav but stay reachable three ways: a new **"More" strip** in the mega menu (Teamwear → `/teamwear`, Manufacturing → `/manufacturing`, "Shop All Products" → `/shop`, driven by a shared `MORE_LINKS` export in `src/data/navigation.js`), a labelled "More" section in the mobile drawer, and the footer (Teamwear in the Shop column, Manufacturing in the Company column). All existing mega-menu group links are unchanged.
- No route or page was deleted.

### 1.4 Centralized CSS variables (`src/index.css`, `tailwind.config.js`)

- Full `:root` system in `src/index.css` (see §2 for the measured palette). All colours are space-separated RGB triplets so Tailwind's `<alpha-value>` opacity modifiers keep working. `--color-primary` is the single source for the primary red — `--color-brand-red` aliases it, so one edit re-themes the site.
- `tailwind.config.js` now resolves every existing token name from the variables (`brand` DEFAULT/black/white/red, `brand-red`, `brand-red-dark`, `brand-mist` — names unchanged, fonts untouched). One new token added: `brand-blue` (logo blue), wired but not used by any component yet (see §2).
- Hardcoded brand hex in `src/index.css` replaced with variables (`:focus-visible` outline, `body` background/colour, `::selection`, comment references). No hex remains in `src/index.css`.
- Remaining hardcoded hex in other files (JS/canvas values in `Customizer.jsx`, `JerseyPreview.jsx`, `ColorPicker.jsx`) was deliberately left alone — those are jersey-preview drawing values and kit-colour swatches (product data), not CSS brand usage; migrating them is a small follow-up code task, not a token task. Docs prose mentions of hex are text only.

### 1.5 Social media (`src/components/SocialLinks.jsx` — new)

- One shared component, driven **only** by `BUSINESS.socials`, rendered as compact styled text labels (lucide-react has no brand icons — same approach as before). Every link has `target="_blank"`, `rel="noreferrer"`, an `aria-label` ("AR Sports on …"), a subtle hover lift (`-translate-y-0.5` + red border), and a 44 px minimum touch target (`min-h-11`). Two variants: `dark` (black surfaces) and `light` (white surfaces). It filters out any missing URL defensively.
- Replaces all three duplicated SOCIALS arrays: Footer (`dark`), Contact "Follow us" section (`light`), MobileDrawer footer (`dark`).
- Desktop header: socials were **not** added to the navbar — it already carries the logo, six nav items, search, wishlist, quote-cart, Get a Quote CTA, and the hamburger; four more pills would clutter it. Socials remain one tap away in the drawer and footer.
- **Facebook finding — no verified Facebook URL exists anywhere in the project.** `BUSINESS.socials` contains only Instagram, TikTok, Threads, and X, and `business.js` explicitly notes "Facebook / LinkedIn omitted (unverified)". No Facebook icon or link was added anywhere, no placeholder was used. `SocialLinks.jsx` carries a comment documenting this so a future editor doesn't "fill the gap" with a guess. If the owner supplies a verified Facebook URL, adding it to `BUSINESS.socials` makes it appear automatically in the footer, Contact page, and mobile drawer — no other file changes needed.

### 1.6 Footer (`src/components/Footer.jsx`)

Five columns on desktop (`lg:grid-cols-5`): Brand (logo in the unchanged white chip + tagline + verified description + SocialLinks) · **Categories** (new — generated from real `CATEGORIES` in `src/data/products.js`: Cricket, Football, Badminton, Tennis, Padel → `/shop/:sport`, nothing invented) · **Shop** (Shop All Products, Custom Kits, Teamwear, Customizer) · **Company** (About Us, Manufacturing, Contact) · **Contact** (WhatsApp +92 318 5052449, Jmal Plaza address with Get Directions, hours). Bottom bar unchanged: "© AR Sports Islamabad. All Rights Reserved." + "Price on Request — quotations via WhatsApp". No email anywhere (none on file).

---

## 2. Logo-derived palette (measured, not guessed)

Sampled with Python PIL on `public/images/ar-sports-logo.jpg` (1024×1024): whole-image dominant-colour pass (near-white background excluded), then targeted region medians of saturated pixels (saturation > 0.35) per logo element, several thousand pixels each, with the logo read visually to place the boxes.

| Element | Sampled hex | Notes |
|---|---|---|
| Blue — "SPORTS" text | **#4085EF** (64, 133, 239) | A-mark median #3F84EE — same blue, consistent |
| Blue — globe ocean | #367EE7 | Slightly darker (3D shading); not used |
| Red — "ISLAMABAD" text | **#E73C32** (231, 60, 50) | Red slash median #E73E32 — same red |
| Yellow — P top | **#FDB906** (253, 185, 6) | Logo mark only |
| Green — P leg / globe land | **#2C9F52** (44, 159, 82) | Logo mark only |

**Key decision — primary stays #B51224.** The logo's red is a bright scarlet (#E73C32), clearly lighter/brighter than the site's established deep red #B51224 — not the same colour family in the sense the brief meant — so #B51224 stays primary and the sampled logo red is recorded as a reference-only token (`--color-logo-red`). No component changed colour.

**How each colour is used:**

- **Primary = deep red #B51224** (`--color-primary`, aliased by `--color-brand-red`, `--color-accent`, `--color-button`): all buttons, `.red-rule`, icon-tile hovers, CTA banner border, focus outline, `::selection`, all `bg/text/border/ring-brand-red` utilities.
- **Secondary = logo blue #4085EF** (`--color-secondary`, token `brand-blue`): wired as a token only — **no component was repainted blue**. Intended sparing use is link hovers / badges, for a later decision.
- **Yellow #FDB906 and green #2C9F52**: defined in `:root` for documentation only, deliberately NOT added to `tailwind.config.js`, so they cannot leak into UI. They stay inside the logo mark.
- **Base:** black #111111 (`--color-brand` / `--color-text`), white #FFFFFF (`--color-brand-white` / `--color-background`), mist #F5F5F5 (`--color-brand-mist` / `--color-surface`), muted #525252 (from the codebase's dominant secondary text, `text-neutral-600`), border #E5E5E5 (`neutral-200`, card borders), button hover deep red #93101f (`--color-brand-red-dark` / `--color-button-hover`).
- **Radii / transitions:** `--radius-card: 0px` (cards are sharp), `--radius-button: 0.125rem` (rounded-sm), `--transition-fast: 150ms ease-in-out`.

**Verification that changing the primary updates the site:** a temporary `--color-primary: 0 128 0` rebuild confirmed the test green appeared only in `:root` while all 23 `brand-red` utilities stayed var-based with zero baked green values anywhere; then reverted and rebuilt. (One self-inflicted incident during that test — a `git checkout -- src/index.css` revert wiped the `:root` rewrite — was caught immediately from `git diff --stat`, restored byte-identical, and the build + full dist-CSS verification re-run.)

---

## 3. Missing descriptions / specs (still needed from the store)

Nothing below was invented to fill these gaps. The site states the absence honestly where it matters (detail-page "Material & specifications" block) and otherwise shows nothing.

- **Product photos** — all 22 products (`image: null`); every card and gallery is still a labelled placeholder. See ASSETS-NEEDED.md §2.
- **Material & specifications** — all 22 products; the new detail-page block says so openly and routes the question to WhatsApp. See ASSETS-NEEDED.md §7.
- **Descriptions** — the one-sentence descriptions on file are thin (e.g. "Graphite tennis racket."); richer real descriptions would improve the cards, but none were invented. See ASSETS-NEEDED.md §7.
- **Sizes** — only 5 products have sizes; the other 17 have no size data at all. See ASSETS-NEEDED.md §7.
- **Prices / stock** — none exist; everything remains Price on Request, and the 4 tennis/padel items still carry "Availability to confirm with the store".
- **Facebook URL** — still needed if the owner wants Facebook shown; see §1.5 and ASSETS-NEEDED.md §5.

---

## 4. Nav mapping (summary)

Home → `/` · Shop → `/shop` · Categories → mega menu (`/shop/:sport`, `/customizer?sport=…`) · Custom Kits → `/custom-kits` · About Us → `/about` · Contact → `/contact`. Teamwear → `/teamwear` and Manufacturing → `/manufacturing` reachable via the mega-menu "More" strip, the mobile drawer "More" section, and the footer. No route deleted.

---

## 5. Verification (independent, by the coordinator — not just the workers)

- `npm run build`: **exit 0 in 1.66 s**, largest chunk 444.81 kB, no chunk-size warning.
- `npx oxlint`: **0 errors, 9 warnings** — the same 9 pre-existing set-state-in-effect advisories as the Phase 1 build; no new warnings.
- Served checks (vite preview, my own): **all 20 URLs → HTTP 200 with correct content-types** — `/`, `/shop`, `/shop/cricket`, `/shop/football`, `/product/CRIC-BAT-PRO`, `/product/FOOT-JERSEY-CUSTOM`, `/product/BAD-SHOES-COURT`, `/product/TEN-RACKET-PRO`, `/customizer`, `/custom-kits`, `/teamwear`, `/manufacturing`, `/about`, `/contact`, `/wishlist`, `/quote-cart`, both hero videos (`video/mp4`), logo (`image/jpeg`), favicon (`image/x-icon`). Every View Details button routes to a real product page (`/product/:id`); all four sampled product pages return 200.
- Logo: referenced in Header, Footer, MobileDrawer, About (and an index.css comment); logo file serves 200.
- Socials: exactly the four verified URLs exist in `src/` (one each, from `business.js`); Facebook/LinkedIn appear only in comments documenting their absence. WhatsApp number `923185052449` correct.
- CSS variables: `:root` block present in the built CSS with every variable; `var(--color-primary)` / `var(--color-brand-red)` referenced by utilities; **0 baked `#B51224` / `#93101f`** in the built CSS. All four opacity utilities compiled correctly (`rgb(var(--color-brand-red) / .05 | .25 | .3 | .4)`).
- Grep audits: **zero** prices/ratings/reviews/testimonials in `src/` (only the pre-existing "in stock" comment in `products.js`); **zero** old-domain hits.
- Git: 12 files modified + 1 new (`src/components/SocialLinks.jsx`), exactly the three workers' scopes, no conflicts; `fix/featured-collections-320px` still at `3f8d166`, `main` still at `a0aa071`.

## 6. NOT yet tested (stated plainly)

Visual rendering at any width, click-through of the new nav/Categories dropdown/cards in a real browser, browser console, Maps/Fonts, real WhatsApp on a phone, hero playback on a real device, tap-target feel. No screenshots exist (none possible here — none faked). The first real visual pass should happen on the Vercel preview URL after deploy, using the same 7-point phone check plus: every View Details button, the Categories dropdown on desktop, the drawer "More" section, and the footer Categories column.

## 7. Next steps for the user

Review and approve before any push/merge/deploy; first visual pass after deploy on the Vercel preview URL. Still missing (unchanged): 22 product photos, owner portraits, Facebook/LinkedIn URLs, email confirmation, shipping/returns policy — plus now, richer product descriptions and material/specifications for all 22 products (ASSETS-NEEDED.md §7), and a decision on whether the dormant logo-blue token (`brand-blue`) should be used anywhere (link hovers / badges) or stay unused.
