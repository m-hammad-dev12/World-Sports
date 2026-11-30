# Mobile-First Responsiveness Audit — AR Sports Premium (World-Sports)

- **Branch audited:** `redesign/mobile-first` (branched from `redesign/official-logo` at `e5bb313`)
- **Stack:** React 19 + Vite 8 + Tailwind 3 (default breakpoints only) + React Router 7 + framer-motion
- **Method:** code-level audit only — every page, section and component file read; tap-target heights computed from Tailwind spacing + line-height (`text-xs` = 16 px line, `text-sm` = 20 px, `text-base` = 24 px); widths reasoned at 375 / 390 / 430 / 768 / 1024 / 1440 / 1920 px. **No browser, no screenshots, no real phone — nothing here is visually verified.**
- **Viewport meta:** correct — `width=device-width, initial-scale=1.0` (`index.html:7`). No `maximum-scale` / `user-scalable=no`, so pinch-zoom is preserved. Good.
- **Overflow safety:** `overflow-x: clip` is present on `html, body` (`src/index.css:49-52`). No fixed width in the codebase exceeds 375 px (see §6). One consequence: `clip` silently hides overflow instead of fixing it — see m-17.
- **Scope respected:** no company info, prices, reviews or testimonials invented; no colour repaint or logo change proposed (official logo white-chip treatment untouched).

## Verdict table (per page / area)

| Page / area | Verdict | Worst issue |
|---|---|---|
| Home (Hero + 7 sections) | **Major** | Hero 16:9 video/poster cover-cropped in tall portrait + 5.1 MB autoplay (C-02) |
| Shop + ProductCard | **Major** | 32 px chips, 16 px clear-X, `text-sm` inputs trigger iOS zoom (M-01, M-06) |
| Customizer | **Critical** | Live preview sits below all 7 steps on mobile — user designs blind (C-01); 36 px swatches (M-08) |
| Teamwear (bulk form) | **Major** | `text-sm` inputs → iOS zoom; 27 px file-remove (M-01, m-11) |
| Manufacturing (page) | **Minor** | Timeline icons clipped 4 px at left edge, all widths (m-01) |
| About | **Minor** | Only sub-14 px label text; layout stacks cleanly |
| Contact (form + map) | **Major** | `text-sm` inputs → iOS zoom (M-01); map/buttons otherwise fine |
| Wishlist | **Minor** | Inherits ProductCard targets (M-07) |
| Quote-cart | **Minor** | 35–36 px qty/trash buttons (m-10) |
| ProductDetails | **Minor** | 40 px stepper/size chips, 34 px zoom close (m-09) |
| CustomKits | **Pass / Minor** | Cards stack cleanly; only long single-column scroll (m-05) |
| NotFound | **Pass** | Stacked 44 px buttons, clean |
| Header / Drawer / Footer | **Major** | 36 px icon cluster 4 px apart; drawer doesn't lock body scroll; footer links ~20 px (M-02, M-05, M-09) |

## Finding counts

- **Critical: 2** · **Major: 10** · **Minor: 18** · **Total: 30**

---

## Critical

### C-01 — Customizer: the live jersey preview is invisible while you design on a phone
- **Page:** Customizer · **Widths:** 375–767 px (all below `lg`)
- **Refs:** `src/pages/Customizer.jsx:279` (`grid gap-10 lg:grid-cols-[1fr_420px]`), `:580-624` (preview block is the second grid child), `:580` (`lg:sticky lg:top-24` — sticky only at `lg+`)
- **Experience:** On mobile the layout is a single column with the controls first and the preview second. The user must scroll through all 7 steps — sport, template, 5 colour rows, 3 text/number fields, 2 logo uploaders, sizes, quantity, summary — before ever seeing the jersey. Every colour tap, name typed or template chosen gives **no visual feedback** until they scroll ~2,500 px down, then scroll back up to change anything. The customizer's core value (live preview) is effectively absent on the device most likely to use it.
- **Fix:** On `<lg`, move the preview above the controls (CSS `order` — e.g. `order-first lg:order-none` on the preview, controls `order-2`), or make it `sticky top-[header]` with a collapsed height, or add a floating "View preview" button that smooth-scrolls to `#preview`. Keep the desktop two-column layout unchanged. Do not shrink the SVG below legibility — it already scales (`JerseyPreview.jsx:104`, `w-full max-w-[420px]`).

### C-02 — Hero: 16:9 video/poster is cover-cropped to a thin vertical slice on portrait phones, and it costs 5.1 MB on mobile data
- **Page:** Home / Hero · **Widths:** 375–430 px portrait (worst); all portrait phones
- **Refs:** `src/sections/Hero.jsx:39` (`min-h-[85vh]`, `overflow-hidden`), `:66` and `:74` (poster + video `absolute inset-0 h-full w-full object-cover`), `:73-86` (video element, no `preload` attribute)
- **Verified file facts:** `public/videos/hero-sports.mp4` is 1280×720 (16:9), 25.000 s, H.264, 24 fps, **5,134,282 bytes**; poster `hero-poster.jpg` is 1920×1280 (3:2), ~400 KB.
- **Experience:** At 375 px wide × ~567–667 px tall hero, `object-cover` scales the 16:9 frame until it fills the height — roughly a **3× zoom showing only the centre ~⅓ of the frame width**. Anything important at the left/right edge of the footage is invisible on phones (and the framing cannot be verified from code — see "Could not verify"). Separately, the video autoplays with no mobile rendition, no `preload="metadata"`/`none`, and no `prefers-reduced-data` / small-screen exemption, so a phone on cellular downloads the full 5.1 MB before the user has done anything.
- **Fix:** (a) Serve a portrait-cropped mobile rendition (or at minimum a `media`-gated poster-only hero below `sm`/`md` with `preload="none"` and no autoplay); (b) add `preload="metadata"`; (c) confirm the centre-crop framing of the actual footage on a real phone and, if the action is off-centre, add `object-position` for mobile. Do not change the desktop hero.

---

## Major

### M-01 — `text-sm` (14 px) form fields trigger iOS Safari auto-zoom on focus
- **Pages:** Shop, Teamwear, Contact · **Widths:** 375–430 px (iOS Safari)
- **Refs:** Shop search `src/pages/Shop.jsx:213` + 3 selects `:237, :251, :265` (`text-sm`); Teamwear `src/pages/Teamwear.jsx:195` (`inputClass`, `text-sm`, used by all 10 fields); Contact `src/pages/Contact.jsx:56` (`inputClass`, `text-sm`, all fields).
- **Experience:** iOS Safari zooms the page when focusing any input/select below 16 px. The user types zoomed-in, the sticky header and layout shift sideways, and they must pinch back out after every field. This hits every form on the site except the Customizer (whose inputs have no size class, so they inherit the 16 px body default — correct) and the header search (`text-base`, `Header.jsx:266` — correct).
- **Fix:** Change all form controls to `text-base` (16 px) on mobile. Keep `text-sm` only for non-editable labels/hints.

### M-02 — Header icon cluster: three 36 px buttons + 38 px hamburger, 4 px apart
- **Area:** Header · **Widths:** 375–1023 px (mobile/tablet header)
- **Refs:** `src/components/Header.jsx:187-192` (search, `p-2` + 20 px icon = **36 px**), `:196-208` (wishlist, 36 px), `:212-224` (quote cart, 36 px), `:235-243` (hamburger, `p-2` + 22 px = **38 px**); container `gap-1` (`:186`, 4 px gaps).
- **Experience:** Four targets in a row, all below the 44 px minimum, separated by 4 px — a thumb will regularly hit Search when aiming for Wishlist, or open the drawer instead of the quote cart. The header itself does **not** overflow: logo chip is 56 px wide (square logo, `h-10` + `px-2`, `Header.jsx:150-162`), total row ≈ 262 px of 375 px — the fix is spacing, not width.
- **Fix:** `p-2.5` or `p-3` on all four buttons (44–48 px) and `gap-2` on the action row. At 375 px the row then totals ≈ 310 px — still fits.

### M-03 — `prefers-reduced-motion` is honoured only in the Hero; ~70 framer-motion animations ignore it
- **Area:** Global · **Widths:** all
- **Refs:** Only handling in the codebase is `src/sections/Hero.jsx:48-51` (Ken Burns + chevron). `html { scroll-behavior: smooth }` (`src/index.css:55-57`) has no reduced-motion override. 71 `motion.*` usages across 17 files, all with `initial={{ opacity: 0, y: 16/24 }}` + `whileInView` (e.g. `src/sections/Categories.jsx:61-66`, `src/pages/Shop.jsx:136-141`).
- **Experience:** Users who set Reduce Motion still get every section sliding/fading in on scroll, plus smooth-scrolling anchor jumps. This is a vestibular/accessibility defect, not a cosmetic one.
- **Fix:** Wrap the app in framer-motion's `<MotionConfig reducedMotion="user">` (or gate each `initial`/`whileInView` with `useReducedMotion()`), and add `@media (prefers-reduced-motion: reduce) { html { scroll-behavior: auto } }`.

### M-04 — No visible keyboard focus indicator on any input; no `focus-visible` styles anywhere
- **Area:** Global (forms worst) · **Widths:** all
- **Refs:** Every input uses `outline-none` + `focus:border-brand-red` only — Shop `:213, :237, :251, :265`; Customizer `:361, :374, :395, :468`; Teamwear `:195`; Contact `:56`; header search `:266`. A repo-wide grep finds **zero** `focus-visible:` / `focus:ring` classes.
- **Experience:** Keyboard and switch-control users get at best a 1 px border-colour change on fields, and only the browser default outline on buttons/links. Focus is effectively invisible on the forms.
- **Fix:** Add a global `:focus-visible` rule (e.g. 2 px `brand-red` outline + 2 px offset) in `index.css`, and give inputs a visible focus ring in addition to the border change. Do not remove `outline-none` without a replacement.

### M-05 — Mobile drawer does not lock body scroll and has no focus trap
- **Area:** MobileDrawer · **Widths:** 375–1023 px
- **Refs:** `src/components/MobileDrawer.jsx:62-71` (fixed overlay + `w-[85vw] max-w-sm` panel), `:54-60` (only an Escape listener; no `overflow: hidden` on `body`, no focus trap, no focus return on close).
- **Experience:** With the drawer open, the page behind it still scrolls (thumb drags on the scrim edge / background), so the user can lose their place; keyboard users can tab out of the drawer into the page behind it.
- **Fix:** While open, set `document.body.style.overflow = 'hidden'` (restore on close/unmount), move focus into the drawer on open, trap Tab within it, and return focus to the hamburger on close.

### M-06 — Shop filter controls are all below 44 px; the search clear-X is a 16 px target
- **Page:** Shop · **Widths:** 375–767 px
- **Refs:** Sport chips `src/pages/Shop.jsx:180, :192` (`px-4 py-2` + `text-xs` = **32 px** tall); type-filter buttons `:280, :292` (32 px); "Clear Filters" text link `:300-306` (~20 px tall, `ml-1` from the buttons); selects `:237, :251, :265` (`py-2.5` + `text-sm` = **40 px**); search clear button `:218-226` (bare 16 px `X` icon, no padding — **16 px** target).
- **Experience:** The most-tapped controls on the shop page are the smallest: chips are hard to hit accurately, and the clear-X is nearly unhittable — users will tap the search field itself instead, or give up clearing.
- **Fix:** Chips/type buttons to `py-3` (44 px); selects to `py-3` + `text-base` (also fixes M-01); clear-X to `p-2` with the icon centred (36 px, acceptable inside the field) or `p-2.5` (44 px). Give "Clear Filters" `py-2 px-1` so it is a real target.

### M-07 — ProductCard action cluster: 36–37 px buttons, ~16 px text link, 8 px gaps
- **Pages:** Shop, FeaturedProducts, Wishlist, ProductDetails (related) · **Widths:** all, worst 375 px
- **Refs:** `src/components/ProductCard.jsx:65-71` ("View Details", `py-2.5` + `text-xs` = **36 px**), `:78-92` (wishlist, `p-2.5` + 17 px icon = **37 px**), `:96-108` ("Add to Quote", 36 px), `:111-117` ("Customize this product" text link, ~16–18 px tall). Row gap is `gap-2` (8 px).
- **Experience:** Three stacked/adjacent actions per card, all under 44 px; the wishlist heart sits 8 px from "View Details", so mis-taps toggle the wrong action. The card itself is fine (single column on mobile, image `aspect-[4/3]`).
- **Fix:** `py-3` on both buttons (40 px) or `py-3.5` (44 px); wishlist to `p-3` (40 px); give the customize link `py-2` (36 px, inline-flex). Keep the 8 px gaps or widen to `gap-2.5`.

### M-08 — Customizer colour swatches are 36 px, five rows of them
- **Page:** Customizer · **Widths:** 375–767 px
- **Refs:** `src/customizer/ColorPicker.jsx:46` (swatch `h-9 w-9` = **36 px**, `gap-2` = 8 px), `:44-66` ("Custom" pill, `h-9` = 36 px). Rendered 5× in `src/pages/Customizer.jsx:355-362`.
- **Experience:** 40 swatch targets (8 per row × 5 colour groups) at 36 px with 8 px gaps — the densest small-target area on the site. Picking "Deep Red" vs "Navy" next to each other is error-prone, and a wrong tap silently changes the jersey.
- **Fix:** Swatches to `h-11 w-11` (44 px); "Custom" pill to `h-11`. The rows will wrap to 2 lines on 375 px — acceptable.

### M-09 — Footer links and social pills are 20–28 px targets
- **Area:** Footer · **Widths:** 375–767 px
- **Refs:** Nav links `src/components/Footer.jsx:85-94, :105-114` (`inline-block text-sm`, ~**20 px** tall, `space-y-2.5` = 10 px gaps); social pills `:59-70` (`px-3 py-1.5` + `text-xs` = **28 px**, `gap-2`); "Get Directions" `:127-133` (inline text link, ~20 px); bottom bar `:158` (`text-xs`, non-interactive — fine).
- **Experience:** The footer's dozen links are all thumb-unfriendly; the two-column `sm:grid-cols-2` stack is otherwise clean and the brand column (logo chip 96 px wide) is fine.
- **Fix:** Nav links to `py-1.5` (32 px) minimum, ideally `py-2` (36 px) with the existing `space-y-2.5` retained; social pills to `py-2.5` (40 px).

### M-10 — Drawer sub-links and social pills are 24–36 px
- **Area:** MobileDrawer · **Widths:** 375–1023 px
- **Refs:** Sportswear sub-links `src/components/MobileDrawer.jsx:157-164` (`py-2` + `text-sm` = **36 px**, stacked with no gap); Wishlist/Quote rows `:170-184, :185-198` (`py-2` = 36 px); social pills `:225-238` (`px-3 py-1` + `text-xs` = **24 px**, `gap-2`).
- **Experience:** The drawer's secondary links are all under 44 px; the 24 px social pills ("Instagram", "TikTok", "Threads", "X") are the smallest navigation targets on the site. (Top-level drawer links are fine: `py-2.5` + `text-lg` ≈ 48 px, `:118-124`.)
- **Fix:** Sub-links/rows to `py-3` (44 px); social pills to `py-2.5` (40 px).

---

## Minor

### m-01 — Manufacturing timeline icons are clipped 4 px at the left viewport edge (all widths)
- **Page:** Manufacturing · **Widths:** 375–1920 px
- **Refs:** `src/pages/Manufacturing.jsx:84` (`ol` with `pl-8 sm:pl-12` inside a `px-4` section), `:94` (icon `absolute -left-8 … -translate-x-1/2`, `h-10 w-10`). Arithmetic: icon centre lands on the `ol` border at 16 px from the viewport edge, so the 40 px circle spans −4 px to 36 px — 4 px is cut off (and `overflow-x: clip` hides the evidence).
- **Fix:** Give the `ol` `ml-5` (or move the section to `px-6` / use `pl-10 sm:pl-14` with matching `-left-10/-left-14`).

### m-02 — Featured Collections overlay text can spill below the card on very narrow screens
- **Section:** FeaturedCollections · **Widths:** ≤360 px (not at 375 px, tight at 360 px)
- **Refs:** `src/sections/FeaturedCollections.jsx:61-90` (card `aspect-[16/9]` image, absolute overlay `p-6` with `text-2xl` title + 36 px "View Collection" span).
- **Experience:** At 375 px the overlay (~160 px) fits the 193 px image with ~33 px spare. At 320 px the 24 px title wraps to 3 lines and the overlay (~192 px) exceeds the 162 px image, spilling over the card bottom onto the next card (grid `gap-5`). At 375 px the featured card's `sm:aspect-[16/8]` does not apply (below `sm`), so it is the same height as the others.
- **Fix:** Reduce overlay padding to `p-4` below `sm` and title to `text-xl` below `sm`, or switch the overlay to a static (non-absolute) caption block on mobile.

### m-03 — Hero "Video footage coming soon" badge overlaps the scroll chevron (only when video is unavailable)
- **Section:** Hero · **Widths:** 375–430 px
- **Refs:** `src/sections/Hero.jsx:154-161` (badge `absolute bottom-5 left-4`, ~245 px wide at 11 px uppercase) vs `:164-171` (chevron `absolute bottom-5 left-1/2`, 28 px icon spanning ~173–201 px). Both sit at `bottom-5`.
- **Experience:** When the video check fails, the badge and the chevron occupy the same band and overlap. The video file exists and was verified present (5.1 MB, playable container), so this state should be rare — but it is the state a user on a failing connection sees.
- **Fix:** Move the badge to `top-5` on mobile, or hide the chevron when the badge renders.

### m-04 — Hero uses `vh`, not `dvh`/`svh` — mobile browser chrome makes 85 vh jump
- **Section:** Hero · **Widths:** 375–430 px
- **Ref:** `src/sections/Hero.jsx:39` (`min-h-[85vh] lg:min-h-screen`).
- **Experience:** On iOS/Android the visible viewport changes as the URL bar shows/hides, so an 85 vh hero resizes mid-scroll and content below it jumps.
- **Fix:** `min-h-[85svh] lg:min-h-svh` (Tailwind v3.4 supports `svh`/`dvh`).

### m-05 — Very long single-column stacks on mobile
- **Pages:** Home, Shop · **Widths:** 375–639 px
- **Refs:** Category cards `src/components/CategoryCard.jsx:19` (`aspect-[4/5]` → ~429 px tall each at 375 px, ×8); FeaturedProducts `src/sections/FeaturedProducts.jsx:18` (`grid-cols-1`, 8 cards); Shop `src/pages/Shop.jsx:339` (`grid-cols-1`, up to 22 cards).
- **Experience:** Nothing breaks, but the home page is ~8 full-screen-tall category cards plus 8 product cards before the customizer CTA — a long, repetitive scroll. (This is a design trade-off, not a bug; 2-column cards at 375 px would be too cramped for ProductCard's three actions.)
- **Fix (optional):** Shorten mobile category cards (`aspect-[4/3]` below `sm`) and/or cap the initial Shop render with a "Show more" pattern. Do not force 2-column ProductCards at 375 px.

### m-06 — WhatsApp floating button overlaps bottom-right page content
- **Area:** Global · **Widths:** 375–767 px
- **Ref:** `src/components/WhatsAppButton.jsx:13` (`fixed bottom-5 right-5 z-40 h-14 w-14` = 56 px — itself a good target).
- **Experience:** The 56 px FAB floats over whatever is at the bottom-right while scrolling — footer social pills, the QuoteCart "Clear Quote" button, Customizer "Start Over". It is a standard pattern and always dismissible by scrolling, but it covers tappable content.
- **Fix (optional):** Add `pb-20`-style bottom padding to the footer, or hide the FAB on the quote-cart/customizer submit zones. Low priority.

### m-07 — Body copy is ≥14 px, but a lot of secondary text is 11–12 px
- **Area:** Global · **Widths:** 375 px
- **Refs (all non-interactive labels/badges, none is body copy):** `text-[11px]` — ProductCard badges/category `:35, :38, :44`; header count badges `Header.jsx:197, :210`; drawer badges `MobileDrawer.jsx:179, :193`; hero footer line `Hero.jsx:146`; ProductDetails thumb labels `ProductDetails.jsx:128`; hero badge `Hero.jsx:155`. `text-xs` (12 px) — all section eyebrows (`SectionHeading.jsx:7`), card hints (`LogoUploader.jsx:66`, `Customizer.jsx:376, :397`), footer bottom bar (`Footer.jsx:158`).
- **Experience:** Legible for short uppercase labels, but the 11 px badge text on product photos and the 12 px helper text ("Max 12 characters", "0–99", file-size notes) are at the edge of comfortable reading on a phone.
- **Fix:** Raise the two product-photo badges and the helper/hint lines to `text-xs` (12 px); leave eyebrows and count badges as-is.

### m-08 — Customizer secondary controls are 36–40 px
- **Page:** Customizer · **Widths:** 375–767 px
- **Refs:** Inputs `Customizer.jsx:361, :374, :395` and quantity `:468` (`py-2`, no size class → 16 px text, **40 px** tall); "Reset Colors" `:390-396` (`py-2` + `text-sm` = **36 px**); Front/Back toggle `:594-605` (`py-2` + `text-base` = **40 px**); "Start Over" `:567-574` (`py-2` + `text-sm` = **36 px**); LogoUploader "Remove" `LogoUploader.jsx:94-101` (`px-3 py-1` + `text-xs` = **24 px**).
- **Experience:** The primary actions are fine (sport buttons 48 px, size buttons 48 px `h-12 w-12`, send CTA ~56 px, download 48 px), but the secondary controls are all just under the bar.
- **Fix:** Inputs to `py-2.5` (44 px); Reset/Start Over to `py-2.5`; Front/Back to `py-2.5`; Remove to `py-2 px-3` (36 px).

### m-09 — ProductDetails stepper, size chips and zoom close are 34–40 px
- **Page:** ProductDetails · **Widths:** 375–767 px
- **Refs:** Qty −/+ `ProductDetails.jsx:210-217, :221-226` (`p-3` + 16 px icon = **40 px**); size labels `:175-193` (`px-4 py-2.5` + `text-sm` = **40 px**, `gap-2`); zoom close `:259-266` (`p-2` + 18 px = **34 px**). (Long size labels such as "Men Standard Kit" / "Youth Kit" wrap fine via `flex-wrap`.)
- **Fix:** Stepper to `p-3.5` (44 px); size labels to `py-3`; zoom close to `p-2.5`.

### m-10 — Quote-cart qty stepper (35 px) and trash (36 px)
- **Page:** QuoteCart · **Widths:** 375–767 px
- **Refs:** `src/pages/QuoteCart.jsx:95-112` (−/+ `p-2.5` + 15 px = **35 px**), `:113-121` (trash `p-2.5` + 16 px = **36 px**). Row layout itself is good (`flex-col` → `sm:flex-row`, `:69`).
- **Fix:** Both to `p-3` (40 px) or `p-3.5` (44 px).

### m-11 — Other small icon/text targets
- **Refs:** Search-overlay close `Header.jsx:277-285` (`p-1` + 20 px = **28 px**); drawer close `MobileDrawer.jsx:107-115` (`p-2` + 22 px = **38 px**); Teamwear file-remove `Teamwear.jsx:113-120` (`p-1.5` + 15 px = **27 px**); Contact "Chat on WhatsApp" `Contact.jsx:87-94` (`py-2.5` + `text-xs` = **36 px**); Contact "Get Directions" text link `:111` (~16 px); FeaturedCollections "View Collection" span `FeaturedCollections.jsx:82` (`py-2` + `text-xs` = 36 px — mitigated: the whole card is the link).
- **Fix:** Close buttons to `p-2.5` (44 px); file-remove to `p-2.5`; Contact chat button to `py-3.5` (48 px, matching `.btn-red`).

### m-12 — Customizer summary: 112 px label column squeezes the values at 375 px
- **Page:** Customizer · **Widths:** 375 px
- **Refs:** `src/pages/Customizer.jsx:490-544` (`dt` `w-28 shrink-0` = 112 px + `gap-2`, leaving ~223 px for `dd`).
- **Experience:** It works — colour chips wrap (`:498-511`) and long team names (max 16 chars) fit — but the "Colours" row wraps to 2–3 lines of pills and the summary feels cramped.
- **Fix:** Below `sm`, stack each row (`flex-col gap-0.5`) or reduce `dt` to `w-20`.

### m-13 — Missing `autocomplete` / `inputmode` hints on form fields
- **Pages:** Teamwear, Contact, Customizer · **Widths:** mobile
- **Refs:** Teamwear `Teamwear.jsx:320-410` (name/email/tel inputs have correct `type` but no `autoComplete`); Contact `Contact.jsx:206-223` (same; the combined "Contact (WhatsApp or Email)" field is `type="text"`); Customizer number fields `:384, :458` (`type="number"` without `inputMode="numeric"`).
- **Experience:** Mobile keyboards and autofill don't get the hints they need (e.g. no email keyboard on the Contact field, no autofill for name/email).
- **Fix:** Add `autoComplete="name|email|tel|organization|country"`, `inputMode="numeric"` on the number fields, and split or annotate the combined contact field.

### m-14 — Hero content is taller than 85 vh on short phones, pushing CTAs below the fold
- **Section:** Hero · **Widths:** 375 px × ≤667 px viewport height (worst on 568 px-tall screens)
- **Refs:** `src/sections/Hero.jsx:39` (`min-h-[85vh]`), `:102-105` (content wrapper `py-24` = 192 px vertical padding).
- **Experience:** Content height is roughly eyebrow 18 + h1 ~76 + sub ~78 + CTAs 108 + footer line ~14 + margins ~120 + padding 192 ≈ 606 px. On a 667 px-tall viewport the CTAs sit just above the fold; on a 568 px-tall viewport they are below it and the scroll chevron (absolute `bottom-5` of the grown section) is also off-screen initially.
- **Fix:** Reduce mobile hero padding to `py-16` below `sm` and/or lower the mobile min-height (with m-04's `svh` change). Verify on a real short phone.

### m-15 — Shop filter stack is ~300 px tall before the first product on mobile
- **Page:** Shop · **Widths:** 375–639 px
- **Refs:** `src/pages/Shop.jsx:177-310` (chips row wraps to 2–3 rows, then 4 stacked controls `:205-270`, then type row `:278-306`).
- **Experience:** Single-column filters are correct and usable, but the user scrolls through ~300 px of controls before seeing any product. The result count (`:319`) and grid are fine once reached.
- **Fix (optional):** Collapse filters behind a "Filters" disclosure on mobile, or move the type row inline with the chips. Low priority — do after M-06.

### m-16 — `overflow-x: clip` masks overflow rather than fixing it
- **Area:** Global · **Widths:** all
- **Ref:** `src/index.css:49-52`.
- **Experience:** `clip` is the right choice (it preserves the sticky header, unlike `hidden`), but it silently hides defects such as the clipped timeline icon (m-01) instead of surfacing them.
- **Fix:** Keep `clip` in production; during QA, temporarily remove it and check for horizontal scroll at 320/375 px.

### m-17 — `whileInView` sections can appear late/blank during fast scroll on short screens
- **Area:** Global · **Widths:** 375–430 px
- **Refs:** e.g. `src/sections/Categories.jsx:61-66`, `src/sections/FeaturedCollections.jsx:52-57` (`viewport={{ once: true, margin: '-80px' }}`).
- **Experience:** With a 667 px viewport, a `-80px` margin means a section only starts animating when it is well into view; fast scrolling can show a blank gap for a beat. Content is never lost (animation completes), but the page can feel empty mid-scroll.
- **Fix:** Reduce the margin to `-40px` on mobile or drop `margin` for below-fold sections; combine with M-03's reduced-motion handling.

### m-18 — No `loading="lazy"` issue, but the About logo and hero poster are large unscaled images
- **Area:** Home / About · **Widths:** mobile
- **Refs:** Hero poster `Hero.jsx:66` (1920×1280, ~400 KB, rendered at 375 px wide); About logo `src/pages/About.jsx:72-76` (`h-28`, source is a 1024×1024 JPEG).
- **Experience:** Extra bytes on mobile; no layout defect.
- **Fix (optional):** Ship a 768 px-wide poster rendition and a smaller logo rendition for mobile. Lowest priority.

---

## 6. Overflow-safety register (checked, no overflow found in code)

| Check | Result |
|---|---|
| `overflow-x: clip` on `html, body` | Present (`index.css:49-52`) |
| Fixed widths > 375 px | None. Largest: drawer `max-w-sm` (384 px) capped by `w-[85vw]` = 319 px at 375 px (`MobileDrawer.jsx:71`); JerseyPreview `max-w-[420px]` is a max, renders at container width (`JerseyPreview.jsx:104`); Customizer `lg:grid-cols-[1fr_420px]` is `lg`-only; zoom modal `max-w-2xl` with `w-full` (`ProductDetails.jsx:276`) |
| `whitespace-nowrap` | None in `src/` |
| `min-w` | Only badges (`min-w-5`, `Header.jsx:197, :210`) and `min-w-0 flex-1` truncation containers (correct) |
| Long unbreakable strings | None. Longest product name is 65 chars ("AR Heavy Duty UV-Treated Cricket Batting Net (10ft x 10ft x 70ft)") and wraps (`leading-snug`, `ProductCard.jsx:47`); address/hours strings contain spaces and wrap; hex codes sit in wrapping flex pills (`Customizer.jsx:498-511`) |
| Sticky header + `overflow-x: clip` | Compatible — `clip` (unlike `hidden`) does not break `position: sticky` |
| Mega menu on mobile | Correctly gated: `hidden lg:block` (`Header.jsx:246-252`); mobile uses the drawer accordions instead |

## 7. Tap-target register (all interactive elements < 44 px, computed)

| Element | Size | File:line |
|---|---|---|
| Header search / wishlist / quote-cart buttons | 36 px | `Header.jsx:187, :196, :212` |
| Header hamburger | 38 px | `Header.jsx:235` |
| Search-overlay close | 28 px | `Header.jsx:277` |
| Drawer close | 38 px | `MobileDrawer.jsx:107` |
| Drawer sub-links / wishlist / quote rows | 36 px | `MobileDrawer.jsx:157, :170, :185` |
| Drawer social pills | 24 px | `MobileDrawer.jsx:225` |
| Footer nav links | ~20 px | `Footer.jsx:85, :105` |
| Footer social pills | 28 px | `Footer.jsx:59` |
| Footer "Get Directions" | ~20 px | `Footer.jsx:127` |
| Shop sport chips / type buttons | 32 px | `Shop.jsx:180, :192, :280, :292` |
| Shop search clear-X | 16 px | `Shop.jsx:218` |
| Shop selects / search field | 40 px | `Shop.jsx:208, :229, :248, :262` |
| Shop "Clear Filters" | ~20 px | `Shop.jsx:300` |
| ProductCard "View Details" / "Add to Quote" | 36 px | `ProductCard.jsx:65, :96` |
| ProductCard wishlist | 37 px | `ProductCard.jsx:78` |
| ProductCard "Customize this product" | ~16 px | `ProductCard.jsx:111` |
| Colour swatches / "Custom" pill | 36 px | `ColorPicker.jsx:46, :44` |
| Customizer inputs / quantity | 40 px | `Customizer.jsx:361, :374, :395, :468` |
| Customizer Reset Colors / Start Over | 36 px | `Customizer.jsx:390, :567` |
| Customizer Front/Back toggle | 40 px | `Customizer.jsx:594` |
| LogoUploader "Remove" | 24 px | `LogoUploader.jsx:94` |
| Teamwear file-remove | 27 px | `Teamwear.jsx:113` |
| Teamwear / Contact inputs & selects | 40 px | `Teamwear.jsx:195`, `Contact.jsx:56` |
| Contact "Chat on WhatsApp" | 36 px | `Contact.jsx:87` |
| Contact "Get Directions" (Visit card) | ~16 px | `Contact.jsx:111` |
| Contact social pills | 40 px | `Contact.jsx:283` |
| ProductDetails qty −/+ | 40 px | `ProductDetails.jsx:210, :221` |
| ProductDetails size chips | 40 px | `ProductDetails.jsx:175` |
| ProductDetails zoom close | 34 px | `ProductDetails.jsx:259` |
| QuoteCart qty −/+ | 35 px | `QuoteCart.jsx:95, :105` |
| QuoteCart trash | 36 px | `QuoteCart.jsx:113` |
| Hero scroll chevron | ~28 px | `Hero.jsx:164` |

**Passing (≥44 px):** all `.btn-*` defaults (48 px, `index.css:13-29`); Customizer sport buttons (48 px), template buttons (~100 px), size buttons (48 px), send CTA (~56 px), download (48 px); Teamwear/Contact submit buttons (48 px); WhatsApp FAB (56 px); drawer top-level links (~48 px); NotFound buttons (44 px).

## 8. Prioritised fix list (for implementation workers, in order)

1. **C-01 — Customizer preview first on mobile** (`Customizer.jsx:279, :580`): `order-first` on the preview below `lg`, or a sticky/floating preview affordance.
2. **C-02 — Hero mobile treatment** (`Hero.jsx:39, :66, :74`): portrait/mobile rendition or poster-only below `sm`, `preload="metadata"`, `svh` heights; verify centre-crop framing on a real phone.
3. **M-01 — Inputs to `text-base`** (Shop `:213, :237, :251, :265`; Teamwear `:195`; Contact `:56`) — kills iOS auto-zoom everywhere.
4. **M-02 — Header buttons to 44 px + `gap-2`** (`Header.jsx:186-243`).
5. **M-03 — Reduced motion** (`MotionConfig reducedMotion="user"` + `scroll-behavior: auto` under `prefers-reduced-motion`).
6. **M-04 — `:focus-visible` ring** globally in `index.css`; visible ring on inputs.
7. **M-05 — Drawer scroll lock + focus trap** (`MobileDrawer.jsx:54-71`).
8. **M-06 — Shop filters to ≥44 px** (chips `py-3`, selects `py-3`, clear-X padded).
9. **M-07–M-10 batch — small targets:** ProductCard buttons, colour swatches to 44 px, footer + drawer links/pills.
10. **Minors batch:** timeline icon inset (m-01), collection overlay mobile padding (m-02), hero badge/chevron (m-03), `svh` (m-04, with #2), `autocomplete`/`inputmode` (m-13), Customizer secondary controls (m-08), ProductDetails/QuoteCart steppers (m-09, m-10).

## 9. What was checked

- All 12 pages (`Home, Shop, ProductDetails, Customizer, CustomKits, Teamwear, Manufacturing, About, Contact, Wishlist, QuoteCart, NotFound`), all 8 home sections, all components (`Header, MobileDrawer, MegaMenu, Footer, WhatsAppButton, ProductCard, CategoryCard, SectionHeading`), all 3 customizer components, `index.css`, `tailwind.config.js`, `index.html` (viewport), `App.jsx`, `main.jsx`, `data/business.js`, `data/navigation.js`, product-name lengths (max 65 chars), and the hero video file itself (1280×720, 25.000 s, H.264, 5,134,282 bytes; poster 1920×1280).
- Computed tap-target sizes, grid behaviour at 375/390/430/768/1024/1440/1920, overflow risks (`w-[…px]`, `min-w`, `whitespace-nowrap`, long strings), text sizes, focus states, reduced-motion handling, and sticky/drawer/modal positioning.

## 10. What could NOT be verified (no browser, no screenshots, no real phone)

- Actual rendered appearance at any width — all sizes are computed from classes, not measured.
- Whether the hero video's centre-crop actually keeps its subject in frame on a portrait phone (C-02 framing).
- Whether iOS auto-zoom, the 5.1 MB video download, drawer scroll behaviour, or sticky-header behaviour manifest as described on real devices.
- Real tap-target feel, thumb reach, and any overlap the code does not reveal (e.g. FAB vs. footer links while scrolling).
- Horizontal overflow in a live render (code shows none, but `overflow-x: clip` would hide it — see m-16).
- Console errors, font loading (Oswald/Inter via Google Fonts), map iframe rendering, and WhatsApp deep-link behaviour.
- Anything below 375 px except the noted 320 px collection-overlay case (m-02), which is arithmetic, not observed.
