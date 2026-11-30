# AR Sports Premium Website

Premium, international-standard custom sportswear & teamwear website for
**AR Sports Islamabad** — custom sublimation jerseys, team uniforms, sports
equipment and WhatsApp-based quotations. Frontend-only: React + Vite.

> **Status:** complete and building cleanly. This project is **not** a git
> repository yet and is **not** deployed anywhere. Follow
> [Connect the GitHub repository](#connect-the-github-repository) below to
> create the new repo `World-Sports` and deploy it. Nothing in the old
> AR Sports repositories or the existing live site was touched.

## Business facts (verified — the only facts used)

- **Business:** AR Sports Islamabad, established Since 2018
- **Tagline:** ENGINEERED FOR THE GAME.
- **Owners:** Riaz Hussain Khan, Adnan Wahab
- **WhatsApp:** +92 318 5052449 (`wa.me/923185052449`) — all orders, quotes,
  custom-kit and bulk enquiries go through prefilled WhatsApp messages
- **Location:** Jmal Plaza, Shop #3, High Court Road, Near Car Chowk
  (Near Allied Bank), Rawalpindi — Maps 33.5738546, 73.1052338
- **Hours:** Mon–Sat 10:00 AM–10:00 PM, Sun 2:00 PM–9:00 PM
- **Brand:** black `#111111`, white `#FFFFFF`, deep red `#B51224`;
  Oswald headings, Inter body
- **Socials:** Instagram, TikTok, Threads, X (see `src/data/business.js`)
- **Pricing:** everything is **Price on Request / Request a Quote** — no
  prices, discounts, ratings, reviews, or stock claims anywhere on the site

## Tech stack

React 19 + Vite 8, JavaScript (ES6+), Tailwind CSS 3, React Router DOM 7,
Lucide React, Framer Motion, SVG (jersey customizer), LocalStorage
(wishlist + quote cart). No backend, no database, no auth, no payments.

## Setup

```bash
npm install
npm run dev      # local development server
npm run build    # production build -> dist/
npm run preview  # serve the production build locally
npm run lint     # oxlint (0 errors expected; a few set-state-in-effect advisories are known)
```

## Project structure

```
World-Sports/
├── public/
│   ├── images/            # 14 generated category/collection images (illustrative, not product photos)
│   ├── videos/
│   │   └── hero-poster.jpg # cinematic hero still (hero video hero-sports.mp4 now in place — see ASSETS-NEEDED.md §1)
│   ├── favicon.ico  apple-touch-icon.png  robots.txt  sitemap.xml
├── src/
│   ├── components/  Header, Footer, MegaMenu, MobileDrawer, ProductCard,
│   │                CategoryCard, SectionHeading, WhatsAppButton
│   ├── sections/    Hero, HowItWorks, Categories, FeaturedCollections,
│   │                FeaturedProducts, CustomSportswear, Manufacturing, BrandStory
│   ├── pages/       Home, Shop, ProductDetails, Customizer, CustomKits,
│   │                Teamwear, Manufacturing, About, Contact, Wishlist,
│   │                QuoteCart, NotFound
│   ├── customizer/  JerseyPreview (SVG), ColorPicker, LogoUploader
│   ├── data/        products.js (22 products, Price on Request),
│   │                business.js (verified facts), navigation.js
│   ├── store/       ShopContext.jsx (wishlist + quote cart, LocalStorage)
│   ├── utils/       whatsapp.js (all prefilled WhatsApp messages)
│   ├── hooks/       useDocumentTitle.js
│   ├── App.jsx      (route table + route-level code splitting)
│   └── main.jsx
├── vercel.json       # SPA rewrites for Vercel
├── README.md  ASSETS-NEEDED.md  BUILD-REPORT.md  PHASE1-NOTES.md
└── package.json
```

## Features

- **Cinematic hero** — full-screen poster still with slow Ken Burns motion;
  a `<video>` element is wired in and activates automatically the moment
  `public/videos/hero-sports.mp4` exists (it checks the file is really a
  video, not the SPA fallback page). Until then it shows an honest
  "Video footage coming soon" badge.
- **Mega menu + mobile drawer** — sport-first navigation, live search.
- **Shop** — 22 genuine products, filters (sport/category/subcategory/type),
  sorting (Featured/Newest/Alphabetical), search; sports without catalogue
  products (basketball, volleyball, baseball, martial arts) route honestly
  to the customizer.
- **Interactive 2D jersey customizer** — 6 sports, 5 original SVG templates,
  5 colour controls, player name/number/team, team + sponsor logo upload
  with live preview, front/back views, PNG download (SVG fallback),
  sizes + quantity, WhatsApp design request.
- **Teamwear / bulk quotation form** — full validation, file-upload preview,
  formatted WhatsApp message. **Contact form** — same pattern.
- **Wishlist + quote cart** — LocalStorage-persisted; quote cart sends one
  WhatsApp message listing all items. No checkout, no payments.
- **SEO** — per-page titles, meta description, Open Graph/Twitter tags,
  semantic HTML, sitemap.xml, robots.txt, lazy-loaded route chunks.

## Connect the GitHub repository

Create the new repository (do **not** reuse `m-hammad-dev12/AR-Sports` —
that is the old project):

1. On GitHub (signed in as **m-hammad-dev12**), go to
   https://github.com/new
2. **Repository name:** `World-Sports`
3. **Description:** `AR Sports Islamabad — premium custom sportswear & teamwear website (React + Vite, frontend-only)`
4. Visibility: Public (or Private — your choice). **Do not** tick
   "Add a README file", ".gitignore", or a licence — the project already
   has its files.
5. Click **Create repository**.
6. Then connect this project and push (from the machine that has the files):

```bash
cd ar-sports-premium
git init
git add .
git commit -m "feat: AR Sports Premium website — React + Vite, frontend-only"
git branch -M main
git remote add origin https://github.com/m-hammad-dev12/World-Sports.git
git push -u origin main
```

(If pushing from this VM instead, an SSH deploy key with write access to
the new repo is needed first — same pattern as the earlier AR-Sports and
Cleanig-Agency keys. HTTPS push above needs your GitHub login instead.)

## Deploy on Vercel (new project — do not reuse the old one)

1. In Vercel, **Add New → Project → Import** `m-hammad-dev12/World-Sports`.
2. Framework preset: **Vite**. Build command: `npm run build`.
   Output directory: `dist`. Root Directory: `./` (repo root).
3. Deploy. You will get a new `*.vercel.app` URL.
4. **After deploy, update the domain in three places** (they currently
   point at the old live domain as a placeholder — see the comments in the
   files): `public/sitemap.xml`, `public/robots.txt`, and the `og:url` in
   `index.html`.
5. **Do NOT point the existing `ar-sports-client` Vercel project (which
   serves the current live site) at this repo** — that would replace the
   live site. This is a separate new project until you decide to switch.

## Honest limits

- Product photos are **labelled placeholders** ("Product photo coming soon") —
  see `ASSETS-NEEDED.md` for the exact list of genuine photos still needed.
  Category/collection images are generated illustrative photography, not AR
  Sports' own product photos.
- The hero video file does not exist (video generation is region-blocked for
  this account); the hero is a still until real footage is supplied.
- Owner portraits do not exist (the files on record are the logo, not
  portraits) — the About page shows monogram tiles labelled accordingly.
- No email address is shown (none was in the verified brief facts).
  Facebook/LinkedIn are omitted (no verified profile URLs on file).
- Tennis & padel products are flagged "Availability to confirm with the store"
  (they were marked sample/TBC in the source data).
- No live-browser testing was possible in this environment (no headless
  browser; see `BUILD-REPORT.md` §9 for exactly what was and wasn't tested).
