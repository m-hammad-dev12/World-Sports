# AR Sports Premium — Brand Variables Re-theme Report

**Branch:** `redesign/brand-variables` · **Date:** 2026-11-30 · **Status: QA gate passed, committed on branch `redesign/brand-variables`. Awaiting user review. Nothing pushed, merged, or deployed.**

This phase took the deployed product-cards build (`main` at `2f8778d`) and applied the user's own `:root` CSS variables verbatim — a deliberate rebrand from the black/deep-red identity to the Sports Blue / Brand Red / navy system. Nothing in this report is invented: no prices, ratings, reviews, testimonials, statistics, descriptions, materials, or specs were added anywhere.

---

## 1. The variables applied — verbatim

Pasted exactly as the user sent them into `:root` in `src/index.css` (not one hex value altered):

```css
:root {
  --primary-color: #1675D1;      /* Sports Blue */
  --secondary-color: #E52E26;    /* Brand Red */
  --accent-green: #22A653;       /* Brand Green */
  --accent-yellow: #F5B51B;      /* Brand Yellow */
  --dark-color: #082B55;
  --heading-color: #102A43;
  --text-color: #475569;
  --bg-color: #FFFFFF;
  --bg-light: #F4F8FC;
  --bg-dark: #071D38;
  --border-color: #DCE5EF;
  --card-bg: #FFFFFF;
  --hover-color: #0D5EAD;
  --primary-gradient: linear-gradient(135deg, #1675D1, #082B55);
  --brand-gradient: linear-gradient(135deg, #1675D1, #22A653, #F5B51B, #E52E26);
  --shadow-sm: 0 2px 8px rgba(8, 43, 85, 0.08);
  --shadow-lg: 0 10px 30px rgba(8, 43, 85, 0.15);
  --radius-sm: 8px;
  --radius-md: 14px;
  --radius-lg: 22px;
}
```

Directly below, RGB-triplet mirrors (exact conversions, verified) so Tailwind `<alpha-value>` opacity modifiers keep working, with a comment stating the hex block above is the source of truth: `--color-primary: 22 117 209; --color-secondary: 229 46 38; --color-hover: 13 94 173; --color-accent-green: 34 166 83; --color-accent-yellow: 245 181 27; --color-dark: 8 43 85; --color-heading: 16 42 67; --color-text: 71 85 105; --color-navy: 7 29 56; --color-border: 220 229 239; --color-bg-light: 244 248 252`. Legacy aliases kept working (`--color-brand` → navy, `--color-brand-red` → secondary red, `--color-button` → primary, etc.). The earlier PIL-measured logo values (blue #4085EF, red #E73C32, green #2C9F52, yellow #FDB906) are kept in a comment labelled "superseded as UI colours" — the user's variables are the live system. The old `--color-brand-red-dark` token was removed entirely (no replacement hex exists; its usages were replaced with opacity / primary-hover).

## 2. Colour mapping — old → new, per surface

| Surface / element | Before | After |
|---|---|---|
| Primary buttons / CTAs (Add to Quote, Request a Quote, View Details, submit, Get a Quote) | Deep red #B51224 | Sports Blue #1675D1, hover #0D5EAD (`.btn-primary`, `bg-primary`) |
| Secondary / accent (Price on Request badge, red rules, kickers, count badges, contact icons) | Deep red #B51224 | Brand Red #E52E26 (`brand-red` token) |
| Dark surfaces (header, footer, drawer, dark sections, gallery placeholder, zoom modal) | Black #111111 | Navy #071D38 (`brand` token — no class change needed) |
| Dark navy variant | — | #082B55 (`navy` token) |
| Page background | White | White #FFFFFF |
| Light sections / panels | Light grey #F5F5F5 | #F4F8FC (`brand-mist`) |
| Headings | Black #111111 | #102A43 (`text-heading`) |
| Body text | Black #111111 / neutral-600 #525252 | #475569 (`text-bodytext`) |
| Muted text | neutral-500/400 | slate-500 (same blue-grey family) or `text-bodytext/70` |
| Borders | neutral-200 #E5E5E5 | #DCE5EF (`border-borderline`) |
| Selected states (sizes, chips, thumbnails, filters) | Red or navy | Blue `primary` (selection = primary action); filter/size chips that were navy stay navy |
| Focus rings | Red | Blue `ring-primary` |
| Hero overlay | Black/60 | Navy `bg-brand/60` |
| Floating WhatsApp button | Navy + red border/hover | Primary blue (re-themed as a primary CTA) |
| Radii | rounded-sm 2px / md 6px / lg 8px | sm 8px / md 14px / lg 22px (Tailwind scale overridden) |
| Shadows | Tailwind defaults | User's `--shadow-sm` / `--shadow-lg` |
| Logo | White chip on black | White chip on navy — unchanged, verified readable |

## 3. Gradients — where each is used

- `--primary-gradient` (blue → navy): **only** the `.cta-banner` class background (the CTA band at the bottom of pages). Top border removed from that class.
- `--brand-gradient` (blue → green → yellow → red): **only** a single slim 4px bar at the very top of the app shell in `src/App.jsx` (above the header, `aria-hidden`). Nowhere else. Never behind text, never as a large background.

## 4. What changed, per area

- **Foundation (Worker A):** `:root` replaced verbatim + triplet mirrors; `tailwind.config.js` tokens rewired (`brand` navy, `brand-red` red secondary, `primary` blue, `primary-hover`, `brand-blue` alias, `navy`, `heading`, `bodytext`, `borderline`, `accent-green`, `accent-yellow`, `brand-mist`); radii + shadows overridden; shared classes renamed (`.btn-red` → `.btn-primary`, `.btn-red-inverse` → `.btn-primary-inverse`, `.btn-black` → `.btn-dark`); `:focus-visible` and `::selection` now blue; brand strip added.
- **Chrome + home (Worker B):** Header, MegaMenu, MobileDrawer, Footer, SocialLinks, WhatsAppButton, SectionHeading, Hero, BrandStory, FeaturedCollections, FeaturedProducts, CustomSportswear, HowItWorks, Manufacturing (sections), Home. Nav/link hovers blue; red kept only as deliberate accents (count badges, Price on Request badge, footer rules, contact icons, hero separators).
- **Commerce (Worker C):** ProductCard, CategoryCard (no changes needed), Shop, ProductDetails, Customizer (UI chrome only), CustomKits, Teamwear, About, Contact, QuoteCart, Wishlist, NotFound, LogoUploader. All primary CTAs blue; selection states blue; red kept for badges/kickers/icons and for form-validation error text (intentionally kept red — error colour, not theme).
- **Intentionally unchanged:** customizer kit-colour data — default colours (`#111111`, `#B51224`) and template-preview SVG fills in `Customizer.jsx`, all swatches in `ColorPicker.jsx`, luminance helper in `JerseyPreview.jsx`. These are the customer's jersey design colours (product data), not the site theme.

## 5. QA bug found and fixed by the coordinator

`src/pages/Manufacturing.jsx` was in neither worker's file list and still referenced the deleted `.btn-red-inverse` class (a live unstyled-button bug) plus old `text-brand` / `text-neutral-600` / `border-neutral-200` classes. Fixed: headings → `text-heading`, body → `text-bodytext`, borders → `border-borderline`, button → `btn-primary-inverse`. Its two red kickers stay red (deliberate accent, consistent with other pages). Also fixed: `src/App.jsx` shell `text-brand` → `text-bodytext`, `text-neutral-500` → `text-slate-500`; `src/customizer/ColorPicker.jsx` label `text-brand` → `text-heading`.

## 6. Verification (by the coordinator, independently)

- `npm run build`: **exit 0** (final run 1.94s), largest chunk 444.88 kB, no chunk-size warning.
- Served checks (own): **18 URLs → HTTP 200 with correct content-types** — `/`, `/shop`, `/shop/cricket`, `/product/CRIC-BAT-PRO`, `/product/FOOT-JERSEY-CUSTOM`, `/customizer`, `/custom-kits`, `/teamwear`, `/manufacturing`, `/about`, `/contact`, `/wishlist`, `/quote-cart`, both hero videos (`video/mp4`), logo (`image/jpeg`), favicon (`image/x-icon`).
- Built-CSS audit: **all 11 user hex values present** (#1675D1, #E52E26, #22A653, #F5B51B, #082B55, #102A43, #475569, #F4F8FC, #071D38, #DCE5EF, #0D5EAD); **zero** old colours (#B51224, #93101f, #111111) in built CSS; gradients present (`135deg` in built CSS; `var(--primary-gradient)` in CSS, `var(--brand-gradient)` in the JS bundle).
- Grep audits (own, `src/`): **zero** `btn-red` / `btn-black` / `brand-red-dark` / `ring-brand-red`; **zero** `text-brand` used as a text colour (only the `.btn-outline-dark` class definition in `index.css`, which is intentional); `#B51224` remains only in the 6 intentional customizer kit-colour data spots (5 in `Customizer.jsx`, 1 swatch in `ColorPicker.jsx`); **zero** old-domain hits; **zero** prices/ratings/reviews/testimonials; WhatsApp `923185052449` correct.
- Remaining `bg-brand-red` / `text-brand-red` usages are all deliberate red accents (badges, kickers, rules, icons, error text) — listed per file in the workers' reports.

## 7. Contrast notes (computed, not guessed)

WCAG AA is 4.5:1 for normal text, 3:1 for large text / UI elements.
- White on primary blue #1675D1: **4.67:1** — passes AA.
- White on navy #071D38: **16.91:1** — passes.
- White on hover blue #0D5EAD: **6.52:1** — passes.
- Body #475569 on white: **7.58:1** — passes AAA.
- Heading #102A43 on white: **14.64:1** — passes.
- Blue #1675D1 text on white: **4.67:1** — passes AA.
- White on red #E52E26 / red #E52E26 text on white: **4.42:1** — marginally BELOW AA 4.5:1 for small text, passes 3:1 for large/bold UI. Red is used only for bold uppercase kickers, badges, and icons (large/bold elements), so this is a minor note, not a blocker. If the user wants full AA on the red kickers, they would need a slightly darker red for small text.

## 8. NOT yet tested (stated plainly)

Visual rendering at any width, click-through in a real browser, browser console, Maps/Fonts, real WhatsApp on a phone, hero playback on real Safari/Chrome, tap-target feel. No screenshots exist (none possible here — none faked). First real visual pass should happen on the Vercel preview URL after deploy, using the 7-point phone check plus: every View Details button, the Categories dropdown, the drawer "More" section, the footer Categories column, and a look at the new blue/navy theme on a real phone.

## 9. Deviations / notes

- Old nested `brand.white` / `brand.black` / `brand.red` sub-tokens removed (nothing used them — verified by grep). `--transition-fast` dropped with the old `:root` (defined only, never used).
- The floating WhatsApp button was re-themed to primary blue (primary CTA rule). Reverting it to a red accent is a one-line change if the user prefers.
- `ASSETS-NEEDED.md` unchanged by this phase (nothing new became needed; nothing was supplied).
- Files changed: 31 (29 by workers + `src/pages/Manufacturing.jsx` and `src/customizer/ColorPicker.jsx` label by the coordinator during QA).

## 10. Next steps for the user

Review and approve before any push/merge/deploy; first visual pass after deploy on the Vercel preview URL. Still missing (unchanged): 22 product photos, material & specifications, richer descriptions, sizes for 17 products, Facebook URL, owner portraits, email confirmation, shipping/returns policy.
