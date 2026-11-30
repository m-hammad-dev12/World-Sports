# AR Sports Premium — Redesign Report

**Branch:** `redesign/official-logo` · **Date:** 2026-11-30 · **Status: QA gate passed, committed on branch `redesign/official-logo` as `e5bb313`. Awaiting user review. Nothing pushed, merged, or deployed.**

This phase took the Phase 1 build and applied the official logo, a palette/radius polish, shared component classes, footer data wiring, a domain switch, and the user's own hero video. Everything below was verified by build, served HTTP checks, grep audits, and code review (see §7). Nothing in this report is invented: no prices, ratings, reviews, testimonials, or statistics were added anywhere.

---

## 1. What changed, per section

### 1.1 Official logo — RECEIVED and wired in

- **File:** `public/images/ar-sports-logo.jpg` — 1024×1024 JPEG, 74,874 bytes, white background, **no transparency**. Stylised "AR" mark (blue A, red slash, yellow/green P) + globe, with "SPORTS" in blue and "ISLAMABAD" in red underneath.
- **Treatment — white rounded chip on black surfaces.** Because the logo is a white-background JPEG, it is never placed raw on black. On the black header, mobile drawer, and footer it sits inside a white chip; on the light About page it sits directly on white. No transparency is claimed and no blend modes are used.
  - Header (`src/components/Header.jsx`) and MobileDrawer (`src/components/MobileDrawer.jsx`) — identical treatment:
    - Chip: `inline-flex items-center rounded-md bg-white px-2 py-1 shadow-md shadow-black/40`
    - Image: `h-10 w-auto`, alt `AR Sports Islamabad`
  - Footer (`src/components/Footer.jsx`) — larger chip:
    - Chip: `inline-flex items-center rounded-md bg-white p-2 shadow-md shadow-black/40`
    - Image: `h-20 w-auto`, alt `AR Sports Islamabad`
  - About (`src/pages/About.jsx`) — no chip (light surface):
    - `mb-6 h-28 w-auto border border-neutral-200 bg-white p-3`, alt `AR Sports Islamabad — official logo`
- **Favicon / touch icon derived from the logo** (the logo file itself is not referenced in `index.html`; the derived icons are):
  - `public/favicon.ico` — 4,875 bytes, 16/32/48 icons; `public/apple-touch-icon.png` — 180×180, 24,170 bytes.
  - Both use a tight crop of the AR + globe mark only: source crop box (140, 175)–(875, 552) in 1024×1024 coordinates, white-padded to square, LANCZOS downscale. (A bottom of 560 left faint blue slivers of the "SPORTS" tops; 552 removes them while clipping only ~10 px of the globe tip.)
  - `index.html` now links `<link rel="icon" type="image/x-icon" href="/favicon.ico" />` and `<link rel="apple-touch-icon" href="/apple-touch-icon.png" />`.
  - `public/favicon.svg` and `public/icons.svg` deleted; zero references to them remain anywhere in code/config.
- **Still open:** a transparent PNG/SVG version of the logo would remove the need for the chip — supply one if it ever exists (ASSETS-NEEDED.md §4).

### 1.2 Palette and radius tokens

- **Palette kept: black / white / deep red.** `brand` #111111 (inherited), `brand-red` #B51224, new `brand-red-dark` **#93101f** (single dark-red hover value, `tailwind.config.js`), new `brand-mist` #F5F5F5. No new colours introduced.
- **Radius scale settled:** structural cards sharp (no radius); buttons, inputs, and panels `rounded-sm`; the white logo chip alone `rounded-md`; circular icon buttons and badges `rounded-full`. The polish replaced the remaining `rounded-lg` instances (e.g. `src/customizer/LogoUploader.jsx`) with `rounded-sm`; grep confirms **zero `rounded-lg` in `src/`** and **zero `#1a1a1a` / `#f5f5f5` hex literals in `src/`** (all now tokens).
- **Colour decision:** the site stays black/white/deep-red. The logo itself carries the colour (blue, red, yellow/green) — the palette was not changed to match the logo.

### 1.3 Shared classes (`src/index.css`, `@layer components`)

`.btn-red` (red → `brand-red-dark` on hover), `.btn-black` (black → red), `.btn-outline-light`, `.btn-outline-dark`, `.btn-red-inverse` (red → white on hover, for dark banners), `.red-rule`, `.card-service` (lift −translate-y-1 + shadow on hover), `.icon-tile`, `.cta-banner`. All pages/sections/components that had inline copies of these styles now use the shared classes. H1 scale aligned: every page H1 is now `text-3xl font-semibold … sm:text-4xl` (the hero display H1 is intentionally larger).

### 1.4 Footer data and links

- Footer address and hours now read from `BUSINESS` (`src/data/business.js`) instead of hardcoded strings: address `Jmal Plaza, Shop #3, High Court Road, Near Car Chowk (Near Allied Bank), Rawalpindi`; hours `Mon–Sat 10:00 AM–10:00 PM, Sun 2:00 PM–9:00 PM`. Note: Sunday hours (2:00 PM–9:00 PM) now appear — previously only Mon–Sat was hardcoded. The values come from the pre-existing verified business data file, not from this phase.
- Footer "Tracksuits" now links to `/teamwear` (was `/custom-kits`); "Training Wear" duplicate removed from `src/data/navigation.js`. `/teamwear` is a real route (see §7).

### 1.5 Domain

- All live-domain references updated from `https://ar-sports-islamabad.vercel.app/` to **`https://world-sports-islamabad.vercel.app/`**: `index.html` (og:url, og:image, twitter:image), `public/sitemap.xml` (all 15 URLs), `public/robots.txt` (sitemap line). Grep confirms zero old-domain hits in code/config; the single remaining mention is a historical note in `PHASE1-NOTES.md:5` describing the old live site at scaffold time.

### 1.6 Hero video — RECEIVED (user's own video)

- **Final file:** `public/videos/hero-sports.mp4` — **1280×720, 16:9 blurred-fill, exactly 25.000000 s, 24 fps, H.264, no audio track, 5,134,282 bytes (~4.9 MB).** Verified with `ffprobe` (single video stream, no audio stream).
- **Source:** the user's vertical 720×1280 original, 30.04 s, 18,187,940 bytes. The original stays in the user's media library only and is **not** in this repo. The hero file is a 16:9 blurred-fill transcode (sharp vertical picture centred, blurred fill at the sides).
- **End card — trimmed by the user's decision.** The last 5 seconds of the source (the closing card with the big centred "AR SPORTS" logo and "YOUR GAME. YOUR PASSION." text) were cut at the user's direction, because that text sat behind the site's centred hero heading and CTAs. The last frame (~24 s) was extracted and verified by sight: stadium at dusk with floodlights and Pakistan flags — **no logo, no tagline text**. No video text ever sits behind the hero heading now. This resolves the overlap flag raised during QA; no option is outstanding.
- **Loop point:** the loop now cuts from the ~25 s stadium-dusk shot back to the 0 s sewing close-up (verified by sight: first frame is the JUKI sewing-machine close-up). A visible but clean cut.
- **Poster:** `public/videos/hero-poster.jpg` (399,868 bytes) is in place and doubles as the video's `poster` fallback.
- **Wiring (verified in `src/sections/Hero.jsx`, see §7):** the video renders only after a `HEAD` fetch confirms the response is really `video/*` (status alone is not trusted under SPA fallback); `autoPlay`, `muted`, `loop`, `playsInline`; `onError` falls back to the poster; dark overlays (`bg-black/60` + gradient) keep the heading readable. The "Video footage coming soon" badge now correctly hides when the mp4 exists (state `available`) and shows only when it does not.
- ASSETS-NEEDED.md §1 is updated to RECEIVED with these facts; §10 (domain) is marked done.

---

## 2. Bugs found and fixed during QA

1. **Teamwear submit button — inconsistent hover (fixed).** `src/pages/Teamwear.jsx:458` was the only red button still using a hand-written `hover:bg-brand` (red → black) instead of the shared `.btn-red` (red → dark red). Fixed to `className="btn-red w-full sm:w-auto"`; rebuilt — build passes (see §7). This was the single inconsistency the polish missed.
2. **Non-issue, left alone:** `src/sections/FeaturedCollections.jsx:82` carries a redundant `group-hover:bg-brand-red-dark` alongside `.btn-red` (same value). Harmless; not changed.
3. **Not a bug:** black buttons use `hover:bg-brand-red` and the ProductDetails add-to-quote button toggles black/red by state — both intentional inverse treatments, consistent across the site.
4. **README staleness (fixed):** the tree comment still said hero video footage was "still needed". Updated to point at the received file (ASSETS-NEEDED.md §1).

No other regressions were found in the diff review: no broken classes, no wrong routes, no changed copy beyond the polish scope.

---

## 3. What was verified and how

### 3.1 Build

- `npm run build` — **exit 0, no chunk-size warning.** Final run (after the Teamwear fix): **2.30 s**, 2,654 modules transformed.
- Largest chunk `dist/assets/index-*.js` 441.93 kB (gzip 141.79 kB) — under Vite's 500 kB warning threshold. CSS 32.73 kB (gzip 6.15 kB); `dist/index.html` 2.18 kB. (Pre-fix build: 1.70 s, same sizes except the Teamwear chunk, which shrank 13.21 → 13.08 kB after the fix.)

### 3.2 Served checks (`npx vite preview --strictPort`, curl)

| Route / asset | Result |
|---|---|
| `/`, `/shop`, `/customizer`, `/teamwear`, `/manufacturing`, `/about`, `/contact`, `/wishlist`, `/quote-cart`, `/custom-kits`, `/product/CRIC-BAT-PRO` | **200 `text/html`** each (SPA shell, 2,184 B) |
| `/bogus-route-xyz` | **200 `text/html`** SPA fallback, as expected — the 404 page renders client-side. Its content ("404 — Page not found", "This page doesn't exist") was confirmed present in the built `dist/assets/NotFound-*.js` chunk |
| `/videos/hero-sports.mp4` (final 25 s file) | **200 `video/mp4`, 5,134,282 B**; HEAD returns `Content-Type: video/mp4`, `Content-Length: 5134282` — NOT the SPA fallback |
| `/images/ar-sports-logo.jpg` | **200 `image/jpeg`, 74,874 B** |
| `/videos/hero-poster.jpg` | **200 `image/jpeg`, 399,868 B** |
| `/favicon.ico` | **200 `image/x-icon`, 4,875 B** |
| `/apple-touch-icon.png` | **200 `image/png`, 24,170 B** |
| All 17 referenced `/images/*` + `/videos/*` paths | **200 with correct content types** (15 category/collection images, logo, poster, mp4) |

Note: the first served run happened against the pre-trim 30 s mp4 (6,098,292 B, also 200 `video/mp4`); after the file was replaced, the mp4, home, logo, and poster were re-checked against the final 25 s file above.

### 3.3 Hero video frame verification

- Frames extracted with `ffmpeg` at ~0.5 s and ~24 s and viewed: first frame = sewing close-up (JUKI machine, hands stitching a black/red kit); last frame = stadium at dusk, floodlights, Pakistan flags, **no logo or tagline text**. Blurred-fill side bars visible in both frames, as expected from the transcode.

### 3.4 Grep audits (all in `src/` + `index.html` unless noted)

- **Forbidden content: zero.** No prices or amounts (`$`, `Rs`, `PKR`, numbers with currency), no ratings, reviews, testimonials, stock claims, or discounts. Every "price" mention is "Price on Request" / "confirmed on WhatsApp". "Review"/"preview" hits were false positives (image preview, "review the products"). One comment in `src/data/products.js:6` mentions "in stock" only as an instruction to confirm with the store before listing items as such.
- **WhatsApp number: correct everywhere.** `923185052449` in `src/data/business.js` and `src/utils/whatsapp.js`; display `+92 318 5052449`. No other phone number appears.
- **Logo references:** `ar-sports-logo.jpg` referenced in Header, Footer, MobileDrawer, and About. `index.html` references the derived `favicon.ico` / `apple-touch-icon.png` (correct — not the jpg).
- **Deleted files:** zero references to `favicon.svg` / `icons.svg`.
- **Old domain:** zero in code/config; one historical mention in `PHASE1-NOTES.md:5`.
- **Tokens:** zero `#1a1a1a` / `#f5f5f5` literals and zero `rounded-lg` in `src/`; single dark-red hover value `#93101f` (`brand-red-dark` token + one comment); zero raw-hex hover literals (`hover:bg-[#…]`) remain.
- **Asset inventory:** all 17 `/images/*` and `/videos/*` paths referenced in `src/` + `index.html` exist in `public/` and returned 200 from the served build.

### 3.5 Code review of the diff

- Full `git diff` read (36 files, +230/−174 plus the Teamwear fix). The Hero.jsx polish diff was confirmed to be **button classes only** — the video existence check, `onError` fallback, overlays, and badge logic are untouched.
- No new dependencies added. No screenshots were possible in this environment — none are included, and none are claimed.

---

## 4. What is NOT yet tested

- Visual rendering at 375 / 768 / 1024 / 1440 / 1920 px (no browser viewport control here) — including the logo chip at mobile widths, the hero video framing, and the Teamwear button fix as rendered.
- Click-through (nav, drawer, search, customizer, forms, WhatsApp links) in a real browser.
- Browser console errors.
- Google Maps embed, Google Fonts loading.
- Real WhatsApp on a phone (links are `wa.me/923185052449` with pre-filled text; not tapped).
- Hero video playback in a real browser (file, headers, and frames verified; autoplay/loop behaviour in-browser not observed).

---

## 5. Deviations from the original brief

- The hero video arrived mid-phase (the user's own video; confirmed wanted, not generated). Its end card overlapped the hero heading; the user decided to trim the last 5 seconds, which was done and verified — no decision outstanding.
- ASSETS-NEEDED.md §10 (domain) is marked done because the domain switch was completed in this phase, not on deploy.
- One small QA fix was made on the branch (Teamwear button hover, §2.1); no other code was changed by QA.

---

## 6. Exact next steps

1. **User reviews this report and the branch, then approves.** No push, merge, or deploy until then.
2. **First visual pass after deploy** on the Vercel preview URL: check the widths listed in §4, click through the main flows, watch the hero video play and loop, and confirm the logo chip reads well on the black header at mobile widths.
3. **Still missing (unchanged, see ASSETS-NEEDED.md):** genuine product photos for the 22 products, real owner portraits for Riaz Hussain Khan and Adnan Wahab, Facebook/LinkedIn profile URLs, email confirmation, shipping & returns policy, and (only if ever wanted) genuine customer reviews.
