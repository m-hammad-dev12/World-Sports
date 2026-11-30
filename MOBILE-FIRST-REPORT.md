# AR Sports Premium — Mobile-First Report

**Branch:** `redesign/mobile-first` · **Date:** 2026-11-30 · **Status: QA gate passed, committed on branch `redesign/mobile-first`. Awaiting user review. Nothing pushed, merged, or deployed.**

This phase took the Phase 1 build + the official-logo redesign (`redesign/official-logo` at `e5bb313`) and made it mobile-first: a code-level audit at 375px first, then 390/430/768/1024/1440/1920, followed by fixes across every page. Everything below was verified by build, served HTTP checks, grep audits, and code review (see §7). Nothing in this report is invented: no prices, ratings, reviews, testimonials, or statistics were added anywhere.

---

## 1. Audit — what was found

Full audit: [`MOBILE-AUDIT.md`](MOBILE-AUDIT.md) (299 lines, read-only, no source files touched). **30 findings: 2 Critical, 10 Major, 18 Minor.**

| Page | Verdict |
|---|---|
| Customizer | Critical |
| Home, Shop, Teamwear, Contact, Header/Drawer/Footer | Major |
| Manufacturing, About, Wishlist, QuoteCart, ProductDetails | Minor |
| CustomKits | Pass / Minor |
| NotFound | Pass |

Good news the audit confirmed in code: viewport meta correct; `overflow-x: clip` present; no fixed width exceeds 375px; no `whitespace-nowrap`; mega menu correctly gated to desktop; all `.btn-*` defaults are 48px; body copy ≥14px everywhere.

---

## 2. What changed, per area

### 2.1 Hero video on mobile — C-02 (Critical) — FIXED with a second file

The 16:9 desktop hero video with `object-cover` in an 85vh portrait hero showed only the centre ~⅓ of the frame on a phone, and 5.1 MB autoplaying on mobile data.

**Decision: a dedicated light vertical mobile rendition.** Encode trials (all from the original vertical source, first 25s, no audio, H.264, `faststart`):

| Candidate | Size | Verdict |
|---|---|---|
| 720×1280 CRF 28 | 4.11 MB | Too heavy |
| 720×1280 CRF 32 | 2.66 MB | Just over target |
| 540×960 CRF 28 | 2.56 MB | Just over target |
| **540×960 CRF 30 — chosen** | **2.06 MB** | **In target** |

Exact numbers (ffprobe, verified by me):
- Desktop (unchanged): `public/videos/hero-sports.mp4` — 1280×720, 25.000s, 5,134,282 B, H.264, no audio.
- Mobile (new): `public/videos/hero-sports-mobile.mp4` — **540×960 (9:16), 24.958s, 2,156,931 B, 691 kbps, H.264, no audio. 58% lighter than the desktop file, 88% lighter than the 18.2 MB source.**
- Frames from the final mobile file were viewed (5s: heat-press workshop, red/black jersey fully in frame; 24s: Islamabad stadium at dusk, no end-card text — the 25s trim is intact). The vertical footage now fills a portrait hero natively; the centre-crop problem is gone by construction.

Wiring (`src/sections/Hero.jsx`, verified by me): `<source src="/videos/hero-sports-mobile.mp4" type="video/mp4" media="(max-width: 639px)">` first, desktop source second; `preload="metadata"` added; hero height `min-h-[85vh]` → `min-h-[85svh] lg:min-h-svh` so mobile browser chrome doesn't break it. The HEAD availability check now picks the URL by `window.matchMedia('(max-width: 639px)')`. Poster fallback, dark overlays, muted/loop/autoplay/playsinline, and the `onError` fallback are untouched — the video never blocks the hero text.

### 2.2 Customizer — C-01 (Critical) — FIXED

The live jersey preview sat below all 7 steps — ~2,500px of scrolling to see any change, then back up to edit.

- Preview column is now `order-first lg:order-none lg:sticky lg:top-24` below `lg`; controls are `order-2` with `id="customizer-steps"` and `scroll-mt-24`. Desktop two-column layout (preview right, sticky) is untouched.
- A mobile-only (`lg:hidden`) "Jump to the design steps ↓" link sits at the bottom of the preview card, so the steps stay one tap away.
- **Approach chosen: `order-first`, not a sticky preview.** A sticky preview on mobile would sit over the controls while scrolling (the preview card is ~600px tall) and would need fragile height/collapse management; `order-first` is a pure CSS reorder with zero desktop impact and no overlap risk. The SVG was not shrunk — it already scales to container width and shrinking it would hurt legibility.
- Colour swatches `h-9 w-9` → `h-11 w-11` (44px) and "Custom" pill → `h-11` (`src/customizer/ColorPicker.jsx`); LogoUploader "Remove" → `py-2.5` (36px, matching the audit's target — see §5 for the deviation from the literal brief) and the file-picker button `file:py-2` → `file:py-3` (`src/customizer/LogoUploader.jsx`).
- Secondary controls to 44px: 4 inputs (`py-2` → `py-2.5`), "Reset Colors" / "Start Over" (`py-2` → `py-3`), Front/Back toggle (`py-2` → `py-2.5`).
- Summary `dl` rows stack below `sm` (`flex flex-col gap-0.5 sm:flex-row sm:gap-2`); `inputMode="numeric"` on player number and quantity.

### 2.3 Forms — no more iOS auto-zoom — M-01 (Major) — FIXED

iOS Safari zooms the page when a focused field is below 16px. Every `text-sm` (14px) form control is now `text-base` (16px, 48px tall):
- Shop: search input + 3 selects (`src/pages/Shop.jsx`).
- Teamwear: shared `inputClass` — covers all 10 fields + textarea (`src/pages/Teamwear.jsx`).
- Contact: shared `inputClass` — covers name, contact, subject select, message textarea (`src/pages/Contact.jsx`).
- Verified by me: zero `text-sm` form controls remain in Shop / Teamwear / Contact / Customizer (Customizer was already 16px).

Contact validation messages are now clearer and more specific ("Please enter your WhatsApp number or email address so we can reply to you." etc.), `font-medium` with `role="alert"`, wired via `aria-describedby` + `aria-invalid` to each field. Validation rules and the WhatsApp submit flow are unchanged. `autoComplete="name"` added to the name field. The combined "Contact (WhatsApp or Email)" field was deliberately NOT split (would change form behaviour; `tel` inputMode would be wrong for email input and vice versa).

`autocomplete` / `inputmode` added in Teamwear (`name`, `organization`, `email`, `tel`, `country-name`; numeric quantity) and Customizer (numeric player number and quantity).

### 2.4 Header, drawer, footer — M-02 / M-05 / M-10 / M-09 — FIXED

**Header** (`src/components/Header.jsx`): search, wishlist and quote-cart buttons `p-2` → `p-3` (44px), hamburger `p-2` → `p-3` (46px), row gap `gap-1 sm:gap-2` → `gap-2`. Arithmetic at 375px: content 343px; logo chip 56px + gap 16px + 4×44px buttons + 3×8px gaps = **272px of 343px — ~71px spare, fits.** ("Get a Quote" is hidden below `sm`.) Search-overlay close `p-1` → `p-3` (44px; the audit's `p-2.5` would only give 40px).

**Mobile drawer** (`src/components/MobileDrawer.jsx`): body scroll-lock while open (restores the previous value on close/unmount); full simple focus trap — focus moves to the close button on open, Tab/Shift+Tab cycles within the panel, focus returns to the header hamburger on close; Escape still closes. Sub-links, Wishlist/Quote rows and social pills all brought to 44px; drawer close `p-2` → `p-3` (46px).

**Footer** (`src/components/Footer.jsx`): social pills `py-1.5` → `py-3` (40px), nav links `py-2` (36px), "Get Directions" `inline-block py-2` (36px). Container now `pb-24 … sm:pb-8` — 96px bottom padding on mobile so the floating WhatsApp button can't cover the bottom bar. The WhatsApp button itself needed no edit (already 56px with an aria-label).

### 2.5 Shop, ProductCard, ProductDetails, QuoteCart — tap targets — FIXED

- **Shop**: sport chips and type buttons `py-2` → `py-3.5` (44px — the audit's `py-3` would only give 40px with `text-xs`); search clear-X was a bare 16px icon, now `p-2.5` (36px target inside the field, audit-accepted) with input right padding `pr-9` → `pr-12`; "Clear Filters" now `px-2 py-3` (44px; was ~20px).
- **ProductCard**: "View Details" / "Add to Quote" `py-2.5` → `py-3.5` (44px), wishlist `p-2.5` → `p-3.5` (45px), "Customize this product" + `py-2.5` (36px inline link); all three `text-[11px]` labels → `text-xs`.
- **ProductDetails**: qty −/+ `p-3` → `p-3.5` (44px), size chips `py-2.5` → `py-3` (44px), zoom close `p-2` → `p-3.5` (46px), thumb labels `text-[11px]` → `text-xs`.
- **QuoteCart**: qty −/+ `p-2.5` → `p-3.5` (43px for 15px icons, 44px for the 16px trash icon); "Clear Quote" was already 44px.
- **CategoryCard**: mobile aspect `4/5` → `4/3` (card ~257px tall at 375px instead of ~429px; `sm:aspect-[3/4]` unchanged).
- **Manufacturing timeline** (`src/pages/Manufacturing.jsx`): `ol` gained `ml-5` — the 40px circle now spans 16–56px from the viewport edge, fully on-screen at all widths (was clipped 4px at the left edge).
- **Featured Collections overlay** (`src/sections/FeaturedCollections.jsx`): `p-6` → `p-4 sm:p-6`, title `text-2xl sm:text-3xl` → `text-xl sm:text-2xl`, "View Collection" `py-2` → `py-3` (40px). At 375px the overlay totals ~140px vs a 193px image. **Known caveat (see §5):** at 320px with a worst-case 3-line title the arithmetic is ~168px vs a 162px image (~6px spill); 2-line titles fit with ~22px spare.
- `whileInView` margin `−80px` → `−40px` in 7 section/page files (less aggressive reveal triggering on short screens).
- MegaMenu links gained `inline-block py-1` (desktop mouse targets); CustomKits "Start your order" link `py-2`.

### 2.6 Reduced motion + focus — M-03 — FIXED

- `src/App.jsx`: whole app wrapped in `<MotionConfig reducedMotion="user">` (framer-motion was already a dependency — no new dependency). All 71 `whileInView` animations now render instantly when the OS Reduce Motion setting is on; unchanged for everyone else. Verified by me in the diff (pure wrap + re-indent, no logic change).
- `src/index.css`: `@media (prefers-reduced-motion: reduce)` sets `scroll-behavior: auto` and collapses CSS animation/transition durations — covering CSS-owned motion (hover lifts etc.).
- Global `:focus-visible { outline: 2px solid #b51224; outline-offset: 2px; }` in `src/index.css` — deep-red brand outline, placed unlayered so it wins over Tailwind's `outline-none` on inputs/buttons.

### 2.7 What was NOT changed (deliberate)

- **No colour repainting.** Site stays black/white/deep red #B51224; official logo white-chip treatment unchanged; Oswald/Inter unchanged.
- **No content invented.** No prices, reviews, ratings, testimonials, statistics, certifications, or awards anywhere. No testimonials section created.
- **No behaviour/logic changes.** Filter logic, customizer state, forms, validation rules, WhatsApp flows, wishlist/quote-cart — layout, sizing, and attributes only.
- **No new dependencies.** Framer Motion's `MotionConfig` was already installed.

---

## 3. Deliberate skips and deviations

- **m-15 (Shop filter stack ~300px before the first product):** left as-is. Collapsing filters behind a disclosure is a behaviour-adjacent change; the audit marked it optional/low-priority.
- **m-05 (long single-column Shop grid):** left as-is. The audit calls it a design trade-off, not a bug; forcing 2-column cards at 375px is explicitly warned against.
- **m-18 (smaller About logo rendition):** left for a later asset pass — it needs a new image asset, not a class fix.
- **LogoUploader "Remove":** implemented as `py-2.5` (36px) rather than the brief's literal `py-2 px-3` (32px) — matches the audit's 36px target for that control.
- **Shop search clear-X:** 36px rather than 44px — it lives inside the input field; the audit accepts this.
- **Footer social pills (40px) and nav links (36px):** below the 44px ideal, per the audit's "ideally" targets; footer links are not primary thumb targets.

---

## 4. Performance

- Build stays lean: largest chunk 443.04 kB (gzip 142.07 kB), no chunk-size warning (was 441.93 kB — the MotionConfig wrap and class changes added ~1 kB).
- Hero video on mobile data: **2.06 MB** (mobile file) instead of 5.13 MB, with `preload="metadata"` so only metadata loads until playback starts. Poster (400 KB) still renders first.
- No new dependencies added.

---

## 5. Known limitations (honest)

- **Featured Collections overlay at exactly 320px with a 3-line title:** arithmetic says ~6px spill (~168px overlay vs 162px image). 2-line titles fit. Needs a real 320px phone to confirm.
- **Header row fit at 375px:** arithmetic says 272px of 343px, but the logo image's true rendered width and badge overflow on the wishlist/quote icons are unmeasured in code.
- **All tap-target sizes are computed from Tailwind spacing, not measured.** Nothing was visually verified.

---

## 6. QA gate — passed (verified independently by me, the coordinator, not just the workers)

- `npm run build`: **exit 0 in 2.29s**, largest chunk 443.04 kB, no chunk-size warning.
- Served checks (vite preview, my own): **all 11 routes + `/product/football-1` → 200**; **both hero videos → 200 `video/mp4`** (`hero-sports.mp4` 5,134,282 B, `hero-sports-mobile.mp4` 2,156,931 B); logo → 200 `image/jpeg`; favicon → 200 `image/x-icon`.
- Grep audits (mine): **zero** prices/ratings/reviews/testimonials in `src/` (only "preview" false positives — `JerseyPreview`, `downloadPreview`); WhatsApp `923185052449` correct (all `wa.me` links derive from the constant); **zero old-domain hits**; logo referenced in Header/Footer/Drawer/About; **zero `text-sm` form controls** in Shop/Teamwear/Contact/Customizer.
- Spot-checks (mine): Hero `<source media="(max-width: 639px)">` + desktop source + `85svh`; Customizer `order-first` + jump link; `MotionConfig` wrap in App.jsx; drawer scroll-lock + focus-trap refs; mobile video ffprobe (540×960, 24.958s).
- One QA note, not a bug: worker 3's handoff carried a failed `exec` (exit 1) in its recorded results — the build I ran afterwards passed clean, so no action was needed.
- Docs: [`MOBILE-AUDIT.md`](MOBILE-AUDIT.md) (audit, committed with this phase) and this report. Drive-by fix applied in this phase: `REDESIGN-REPORT.md` header corrected `8f4c681` → `e5bb313` (the real redesign commit).

---

## 7. NOT yet tested (stated plainly)

Visual rendering at 375/768/1024/1440/1920, click-through of menu/drawer/search/customizer/forms, browser console, Maps embed, Google Fonts loading, real WhatsApp behaviour on a phone, hero video autoplay/selection on real Safari/Chrome, iOS auto-zoom actually gone, drawer scroll-lock and focus trap on a real device, tap-target feel, the 320px Featured Collections worst case. **No screenshots exist** (no headless browser in this VM; cloud browser cannot reach VM localhost — none faked). First real visual pass should happen on the Vercel preview URL after deploy, on a real phone.

---

## 8. First real phone check (for the user, after deploy)

1. **Hero:** does the video play on mobile data, portrait framing full and readable with the heading over it? (Check 375px and a small Android/iPhone.)
2. **Customizer:** preview shows first, "Jump to the design steps" lands cleanly below the sticky header, every control tappable.
3. **Drawer:** opens, page behind doesn't scroll, focus stays inside, closes and returns focus.
4. **Forms:** tap any field on iOS Safari — page must NOT zoom.
5. **Header/footer:** all icons tappable without mis-taps; footer bottom bar not covered by the WhatsApp button.
6. **Shop:** filters usable by thumb; "Clear Filters" reachable; no horizontal scroll anywhere.
7. **320px:** Featured Collections card — check the overlay doesn't spill.

## 9. Next steps for the user

Review and approve before any push/merge/deploy. After deploy, run the 7-point phone check above on the Vercel preview URL and report any check number that fails. Still missing (unchanged): 22 product photos, owner portraits, Facebook/LinkedIn URLs, email confirmation, shipping/returns policy.
