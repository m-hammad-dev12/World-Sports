# ASSETS NEEDED — AR Sports Premium

Everything below is still missing and is shown on the site as a clearly
labelled placeholder (or omitted entirely). Nothing here has been invented
or faked. Supply the real asset and it can be dropped in with no code
changes except where noted.

## 1. Hero video footage (highest impact)

- **File:** `public/videos/hero-sports.mp4` (the site already looks for this
  exact path — drop the file in and the hero video activates automatically;
  the "Video footage coming soon" badge disappears on its own)
- **Poster (already done):** `public/videos/hero-poster.jpg` is in place
- **Spec:** 16:9 landscape, 1920×1080 or higher, H.264 MP4, ideally under
  ~8–10 MB for fast loading; 15–30 seconds, loopable
- **Content:** football players in jerseys, cricket players in action,
  athletes training, team formations, close-ups of sportswear fabric and
  sublimation jersey details, players walking into a stadium
- **Source:** legally licensed footage, or original AR Sports footage.
  Do NOT use competitor promotional videos.
- **Why it doesn't exist yet:** video generation is region-blocked for this
  account (HTTP 403 `video_not_available`), so no footage could be generated
  here. It was not retried and must not be faked with a slideshow.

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

## 3. Owner portraits

- **Riaz Hussain Khan** and **Adnan Wahab** — real portrait photos.
- The About page currently shows monogram tiles labelled
  "Owner portrait coming soon". The portrait files previously on record
  turned out to be byte-identical copies of the logo, not portraits.
- Square crop, good light, plain background preferred.

## 4. Official logo (optional — text wordmark is used now)

- The header/footer currently use a styled text wordmark ("AR SPORTS").
  If an official logo file exists (SVG preferred, transparent background),
  it can replace the wordmark.

## 5. Facebook & LinkedIn profile URLs (only if genuine)

- Facebook and LinkedIn are **omitted** from the site: no verified profile
  URL could be found (the live site's footer text fetch showed no Facebook
  or LinkedIn profile link). Supply the exact profile URLs and they will be
  added. Do not guess them.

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

## 8. Shipping & returns policy (if a page is ever wanted)

- No shipping/returns page exists: no policy was supplied and none was
  invented. If the store wants one, supply the real policy text.

## 9. Real customer reviews (only if ever wanted)

- There are no reviews, ratings, or testimonials anywhere on the site, by
  design. Only add genuine ones supplied by real customers, with their
  permission.

## 10. Domain update on deploy

- `public/sitemap.xml`, `public/robots.txt`, and the `og:url` in
  `index.html` currently reference the existing live domain
  `https://ar-sports-islamabad.vercel.app/` as a placeholder. Replace with
  the new Vercel URL after the first deploy of this project.
