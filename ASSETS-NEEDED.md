# ASSETS NEEDED — AR Sports Premium

Everything below is still missing and is shown on the site as a clearly
labelled placeholder (or omitted entirely), except §1 (hero video) and
§4 (official logo), which have been received. Nothing here has been invented
or faked. Supply the real asset and it can be dropped in with no code
changes except where noted.

## 1. Hero video footage — ✅ RECEIVED (no longer needed)

- **File:** `public/videos/hero-sports.mp4` — the user's own brand video,
  wired into the hero. The site looks for this exact path; the
  "Video footage coming soon" badge now hides automatically because the
  file exists and serves as real video (see `src/sections/Hero.jsx`).
- **Final file (verified 2026-11-30):** 1280×720, 16:9, H.264, 24 fps,
  **exactly 25.000000 s**, **no audio track**, 5,134,282 bytes (~4.9 MB).
- **Source:** the user's vertical 720×1280 original, 30.04 s,
  18,187,940 bytes — it stays in the user's media library only and is
  not in this repo. The hero file is a 16:9 blurred-fill transcode of it
  (sharp vertical picture in the centre, blurred fill at the sides).
- **End card trimmed by the user's decision:** the last 5 seconds of the
  source (the closing card with the big centred "AR SPORTS" logo and
  "YOUR GAME. YOUR PASSION." text, which sat behind the hero heading
  and CTAs) were cut. The last frame (~24 s, verified by sight) is the
  stadium-at-dusk shot with floodlights and Pakistan flags — no logo,
  no tagline text. No video text ever sits behind the hero heading now.
- **Loop point:** the loop now cuts from the ~25 s stadium-dusk shot
  back to the 0 s sewing close-up — a visible but clean cut.
- **Poster (already done):** `public/videos/hero-poster.jpg` is in place
  and is also the video's `poster` fallback.
- **Background:** video generation is region-blocked for this account
  (HTTP 403 `video_not_available`), which is why no footage could be
  generated here — this video is the user's own footage, not generated.

## 2. Genuine product photos (22 products)

Every product currently shows a labelled "Product photo coming soon"
placeholder. Real photos needed for each product in `src/data/products.js`
(one main photo minimum; up to 3 gallery angles where the product page
supports them):

| ID | Product |
|---|---|
| CRIC-BAT-PRO | AR Reserve Pro English Willow Hard-Ball Bat |
| CRIC-BALL-LEATHER | AR Gold Crest 4-Piece Alum Leather Cricket Ball (Box of 6) |
| CRIC-PADS-ELITE | AR ProShield High-Density Leg Guard Batting Pads |
| CRIC-GLOVE-IMPACT | AR Carbon-Fibre Multi-Flex Batting Gloves |
| CRIC-HELMET-TITAN | AR Armor Titanium Grill Cricket Helmet |
| CRIC-SHIRT-CUSTOM | Custom Sublimation Match Cricket Shirt |
| CRIC-TROUSER-PRO | AR Pro Tour Cricket Stretch Match Trousers |
| CRIC-KIT-COMPLETE | AR Championship Full Cricket Club Kit |
| NET-CRIC-CAGE | AR Heavy Duty UV-Treated Cricket Batting Net |
| NET-MULTI-TRAIN | AR Portable Pop-Up Multi-Sport Practice Net |
| FOOT-JERSEY-CUSTOM | Custom Sublimation Match Football Jersey & Shorts Set |
| FOOT-BALL-PRO | AR Apex FIFA-Standard Thermally Bonded Match Football |
| FOOT-STUDS-SPEED | AR SpeedStrike Firm-Ground Football Cleats & Studs |
| BAD-RACKET-CARBON | Titan Carbon Nanotube High-Tension Badminton Racket |
| BAD-SHUTTLE-GOOSE | Championship Goose Feather Shuttlecocks (Tube of 12) |
| BAD-SHOES-COURT | AR GripPro Non-Marking Indoor Court Badminton Shoes |
| TEN-RACKET-PRO | AR Pro Series Graphite Tennis Racket |
| TEN-BALL-SET | Championship Tennis Balls (Tube of 4) |
| PAD-RACKET-CARBON | AR Carbon Pro Padel Racket — Round Shape |
| PAD-BALL-SET | Padel Balls (Tube of 3) |
| ACC-BAG-TOUR | AR Tour Pro 3-Compartment Wheeled Sports Gear Bag |
| ACC-GUARD-COMBO | AR Pro Athlete Guard Set |

- **Format:** JPG/WebP, square-ish or 4:3, clean background, good light.
  Save as `public/images/products/<id>-1.jpg` etc. and set the `image`
  field in `src/data/products.js` (currently `null`).
- **Do NOT use:** AI-generated images as product photos, stock photos
  presented as AR Sports products, or photos of other brands' products.
- **Cards (2026-11-30):** the product cards now show key-info chips
  only where the data has them (Customizable / Sizes available) and the
  detail pages have an honest "Material & specifications" block stating
  nothing has been provided yet. Photos are still the only missing
  visual; nothing else on the cards was faked to compensate.

## 3. Owner portraits

- **Riaz Hussain Khan** and **Adnan Wahab** — real portrait photos.
- The About page currently shows monogram tiles labelled
  "Owner portrait coming soon". The portrait files previously on record
  turned out to be byte-identical copies of the logo, not portraits.
- Square crop, good light, plain background preferred.

## 4. Official logo — ✅ RECEIVED (no longer needed)

- **File:** `public/images/ar-sports-logo.jpg` — the official logo, wired
  into the header, footer and About page, and used for the favicon /
  apple-touch-icon (see below).
- **What it is:** 1024×1024 JPEG, white background, **no transparency**.
  Stylised "AR" mark (blue A, red slash, yellow/green P) + globe, with
  "SPORTS" in blue and "ISLAMABAD" in red underneath.
- **Limitation:** because it is a white-background JPEG, on the black
  header/footer it used to be displayed inside a clean white rounded
  chip. **Update (2026-11-30, light theme): the header, footer and
  drawer are now white, so the chip has been removed everywhere and the
  logo sits directly on white** (`h-10` header/drawer, `h-20` footer,
  `h-28` About). No transparency is claimed and no blend modes are
  used. A transparent PNG/SVG version would still be a nice-to-have
  (crisper edges, usable on any future coloured surface) but is no
  longer needed to avoid the white box.
- **Favicon (derived from the same logo — not a replacement):**
  `public/favicon.ico` (16/32/48) and `public/apple-touch-icon.png`
  (180×180) were generated from the logo file with Python PIL. At icon
  sizes the full square logo is unreadable, so both use a tight crop of
  the AR + globe mark only: source crop box (140, 175)–(875, 552) in
  1024×1024 coordinates, white-padded to square, LANCZOS downscale.
  (A bottom of 560 left faint blue slivers of the "SPORTS" tops; 552
  removes them while clipping only ~10 px of the globe tip.)

## 5. Facebook & LinkedIn profile URLs (only if genuine)

- Facebook and LinkedIn are **omitted** from the site: no verified profile
  URL could be found (the live site's footer text fetch showed no Facebook
  or LinkedIn profile link, and `src/data/business.js` notes them as
  unverified). Supply the exact profile URLs and they will be added.
  Do not guess them.
- **Wiring (2026-11-30):** socials now render through a shared
  `src/components/SocialLinks.jsx` driven only by `BUSINESS.socials`.
  Adding a verified Facebook URL there makes it appear automatically in
  the footer, the Contact page, and the mobile drawer — no other file
  changes needed.

## 6. Email address (confirm before adding)

- No email is shown on the site: none was included in the verified brief
  facts. Note: `orders@arsports.com` appears on the current live site's
  footer and an owner Gmail exists in older records — confirm which address
  (if any) should be public before adding it.

## 7. Product information to confirm with the store

- **Tennis & padel availability:** the four tennis/padel products were
  marked "sample — confirm pricing and availability with store" in the
  source data. They are flagged on-site as "Availability to confirm with
  the store". Confirm whether they are real stock.
- **Product names that assert specifications:** "AR Apex FIFA-Standard
  Thermally Bonded Match Football", "AR Armor Titanium Grill Cricket
  Helmet", "Titan Carbon Nanotube High-Tension Badminton Racket" — the
  names come from the source catalogue; confirm the claims are accurate
  before relying on them.
- **Sizes offered:** sizes are shown only for 5 apparel/footwear products
  (see `src/data/products.js` `sizes` field). Confirm the size ranges.
  The other 17 products have no size data at all.
- **Material & specifications (2026-11-30):** none exist for any of the
  22 products. The product detail pages now carry an honest
  "Material & specifications" block stating this and routing the question
  to WhatsApp — supply real material/spec text per product to fill it.
- **Descriptions (2026-11-30):** the one-sentence descriptions on file
  are thin (e.g. "Graphite tennis racket."). Richer real descriptions
  would improve the product cards; none were invented. Supply a 1–2
  sentence real description per product to replace the thin ones.

## 8. Shipping & returns policy (if a page is ever wanted)

- No shipping/returns page exists: no policy was supplied and none was
  invented. If the store wants one, supply the real policy text.

## 9. Real customer reviews (only if ever wanted)

- There are no reviews, ratings, or testimonials anywhere on the site, by
  design. Only add genuine ones supplied by real customers, with their
  permission.

## 10. Domain update on deploy — ✅ DONE

- `public/sitemap.xml`, `public/robots.txt`, and the `og:url` in
  `index.html` now reference the live domain
  `https://world-sports-islamabad.vercel.app/`. No further change needed
  unless the live domain itself changes.
- **OG image (2026-11-30, master redesign):** `public/images/og-image.jpg`
  is a 1200×630 JPEG (verified by PIL), wired to `og:image` /
  `twitter:image` with `og:image:width/height` — no longer the 3:2
  hero poster.
- **Sitemap (2026-11-30, final QA):** 35 URLs — 13 content routes +
  22 product URLs, all with `lastmod 2026-11-30`. `/wishlist` and
  `/quote-cart` were deliberately removed: they are user-state pages,
  not content pages. Do not re-add them.

## 11. Image audit (2026-11-30, light theme) — photos still needed for cards without images

Audit method: SHA-256 of every image file + grep of all `images/` /
`videos/` references in `src/`. Result: **zero duplicates** — the 14
real photo files are each used exactly once (8 category images in
`src/sections/Categories.jsx`, 6 collection images in
`src/sections/FeaturedCollections.jsx`; see LIGHT-THEME-REPORT.md §4
for the full card→image map). There are no spare images to reassign —
reassigning one would create the duplication the brief forbids — and no
photo was generated, downloaded, or faked.

Cards that currently carry NO photo (icon tiles / numbered circles /
labelled placeholders instead). Supply real photos if every card must
carry an image:

- **9 service cards** (`src/sections/CustomSportswear.jsx`): Custom
  Sublimation Printing, Custom Football Kits, Custom Cricket Kits,
  Basketball Uniforms, Volleyball Uniforms, Team Tracksuits, Custom
  Logos, Sportswear Branding, Bulk Team Orders — one relevant
  lifestyle or product photo each.
- **6 manufacturing steps** (`src/sections/Manufacturing.jsx` — Share
  Your Requirements, Design and Quotation, Sample Approval, Production,
  Quality Inspection, Packaging and Delivery) and **3 How It Works
  steps** (`src/sections/HowItWorks.jsx` — Choose your sport, Design it
  your way, Request your quote): one process photo each.
- **CustomKits / Teamwear audience cards:** one photo per audience
  (cricket, football, badminton, gym/fitness, schools, corporate).
- **About page:** beyond the logo — a workshop / team / storefront
  photo if wanted (owner portraits are §3).
- **22 product photos:** still §2 — the highest priority; nothing else
  on the product cards can substitute for them.
