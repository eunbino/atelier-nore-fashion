# Atelier Nore — The Quiet Line (SS27)

A concept **fashion & clothing brand** website built as a live showcase of a
luxury editorial storefront: hero campaign, filterable Women / Men / Essentials
catalogue, quick-view with size & fabric notes, bag → enquiry flow, brand story,
validated contact form and WhatsApp / Instagram integration.

> **Concept demo.** Atelier Nore is a fictional house created to demonstrate
> design and front-end development. Products, prices, people and contact
> details are illustrative; no payments are taken and no enquiries are sent
> or stored.

Live demo: <https://eunbino.github.io/atelier-nore-fashion/>

| Desktop hero | Quick view |
| --- | --- |
| ![Desktop hero](docs/preview-desktop-hero.jpg) | ![Quick view modal](docs/preview-quick-view.jpg) |

| Collection (filtered) | Mobile |
| --- | --- |
| ![Collection](docs/preview-collection.jpg) | <img src="docs/preview-mobile.jpg" alt="Mobile hero" width="260"> |

[Full-page preview](docs/preview-full.jpg)

## What is on the page

| Area | Content |
| --- | --- |
| Hero | Full-bleed SS27 campaign image, serif display headline, dual CTA, look caption, scroll cue |
| Ticker | Slow editorial marquee (pauses / stops for reduced-motion visitors) |
| Collection | 12 pieces; filter tabs All / Women / Men / Essentials with counts, keyboard ←/→/Home/End, grid re-entrance animation |
| Product card | 3:4 image, hover zoom + "Quick view" reveal, badge, colour swatch, price, sold-out state |
| Quick view | Dialog with focus trap; image, story, price, colour, size selector (sold-out sizes disabled), **Fabric & Care**, Fit & Sizing, Delivery & Returns, WhatsApp enquiry for that piece |
| Bag | Slide-over drawer: quantity stepper, remove, subtotal, empty state; **"Send bag as an enquiry"** prefills the contact form — no checkout, no payment |
| Lookbook | Dark editorial section with campaign image and Instagram / WhatsApp links |
| Atelier | Brand story, founder note, three pillars, numbers band |
| Contact | Client-side validated enquiry form (name, email, topic, message) with inline errors, success state and toast; contact details, hours, WhatsApp button, socials |
| WhatsApp | Floating button (icon-only on mobile) + inline buttons + per-product links — every one opens `wa.me` with a prefilled message |
| Footer | Navigation, newsletter (demo), social links, `Concept Demo · Built for Showcase` notice |
| Motion | IntersectionObserver scroll reveals, hover transitions, smooth anchor scroll, `prefers-reduced-motion` respected |
| SEO | Semantic HTML5, title/description, canonical, Open Graph + Twitter card, `ClothingStore` / `WebSite` JSON-LD, descriptive alt text, `robots.txt`, `sitemap.xml`, SVG favicon, self-hosted fonts, preloaded hero |

## Stack

- **React 19** + **Vite 8** (static build in `dist/`)
- **Tailwind CSS 4** via `@tailwindcss/vite`, design tokens in `src/index.css` (`@theme`)
- **Self-hosted fonts** — Cormorant Garamond (display) and Inter Variable (body) through `@fontsource` — zero external requests at runtime
- Content & catalogue in plain data modules: `src/data/site.js`, `src/data/products.js`
- No backend; the enquiry form and newsletter simulate a request

## Run

```bash
npm install
npm run dev        # http://localhost:5173/atelier-nore-fashion/
npm run build      # static output in dist/
npm run preview    # serve the production build at http://localhost:4173/atelier-nore-fashion/
```

## Changing the catalogue

Everything the collection, quick-view, bag and WhatsApp links need lives in
`src/data/products.js` — one object per product:

| Field | Purpose |
| --- | --- |
| `id` | unique slug (also used for bag lines) |
| `name`, `category` (`women` / `men` / `essentials`) | card title and filter tab |
| `price` | number, USD |
| `color`, `colorHex` | colour name + swatch |
| `badge` | optional label (`New`, `Signature`, `Last pieces`); `null` for none |
| `sizes`, `soldOut` | size buttons; sold-out sizes are struck through and disabled |
| `description`, `fabric`, `care`, `fit` | quick-view copy |
| `image`, `alt` | file under `public/images/` plus descriptive alt text |

Add or remove products and the tab counts, "Showing x of y" label and grid
update automatically. Images: 3:4 portrait, 864 × 1152 recommended (WebP).
The current set is a cohesive, locally generated studio campaign — swap in
the client's real photography by replacing files in `public/images/`.

| What | Where |
| --- | --- |
| Brand name, season, copy | `src/data/site.js` + section components |
| Contact email, WhatsApp number & prefilled message | `src/data/site.js` (`whatsappNumber`, `whatsappMessage`) |
| Instagram / Pinterest links | `src/data/site.js` |
| Colours, fonts, easing | `@theme` block in `src/index.css` |
| Meta tags, Open Graph, JSON-LD | `index.html` |
| Open Graph image | `public/og-image.jpg` (1200 × 630) |
| Favicon | `public/favicon.svg` |

> The WhatsApp number (`+1 555 014-0287`) and e-mail are placeholders.
> Replace them in `src/data/site.js` before a real launch.

## Deploy (GitHub Pages)

The site is served from the `gh-pages` branch at
<https://eunbino.github.io/atelier-nore-fashion/>; `base` in `vite.config.js`
is set to `/atelier-nore-fashion/` (change it to `/` for a custom domain).

```bash
npm run deploy -- "update copy"   # build + force-push dist/ to gh-pages
```

One-time setup: **Settings → Pages → Deploy from a branch → `gh-pages` / (root)**.
`public/.nojekyll` keeps Jekyll out of the way.

## Checked

- Headless Chromium render at 1440 × 900, 768 × 1024 and 390 × 844 — no console
  errors, no failed requests, no horizontal overflow
- Filter tabs: All 12 / Women 4 / Men 4 / Essentials 4 (mouse + keyboard)
- Quick view: opens from any card, size required before Add to bag (inline
  error), sold-out sizes disabled, one-size pieces pre-selected, Esc / backdrop
  close, focus trapped and restored
- Bag: add, quantity stepper, remove, subtotal, empty state, "Send bag as an
  enquiry" prefills topic + message and scrolls to the contact form
- Contact form: empty submit shows four field errors; valid submit shows the
  success banner and toast; no network request is made
- WhatsApp links carry URL-encoded prefilled messages; Instagram / Pinterest
  open in a new tab
- Fonts self-hosted and loaded; hero preloaded; images lazy-loaded below the fold
- `prefers-reduced-motion` disables reveals, marquee and dialog animations

Reproduce with `npm run build && python qa_desktop.py` (needs `pip install playwright && playwright install chromium`); screenshots are written to `shots/` and the report is printed as JSON.

The deployed site can be re-checked end-to-end (HTTP status of every asset, interactions, mobile) with `python qa_live.py`.

## Project layout

```
fashion-showcase-demo/
├── index.html                 # document head: SEO, Open Graph, JSON-LD
├── public/
│   ├── images/                # hero, lookbook, atelier + 12 product shots (WebP)
│   ├── og-image.jpg · favicon.svg · robots.txt · sitemap.xml · .nojekyll
├── src/
│   ├── main.jsx               # fonts + styles + mount
│   ├── App.jsx                # bag / quick-view / toast state
│   ├── index.css              # Tailwind 4 theme, base, motion
│   ├── data/                  # site.js · products.js  ← edit content here
│   ├── hooks/useUi.js         # scroll lock, scroll state, active section, escape
│   └── components/            # Header, Hero, Marquee, Collection, QuickView,
│                              # BagDrawer, Lookbook, Atelier, Contact, Footer,
│                              # WhatsAppFloat, Toast, Reveal, Icons
├── scripts/deploy.sh          # build + publish dist/ to gh-pages
├── qa_desktop.py · qa_live.py # headless Chromium checks (local build / live site)
├── docs/                      # preview images used in this README
└── LICENSE
```

MIT License · [Issues](https://github.com/eunbino/atelier-nore-fashion/issues) · Contact: bidscope.kr@gmail.com
