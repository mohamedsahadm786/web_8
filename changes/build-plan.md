# ALLUVI — Build Plan

> The blueprint for recreating `emiratespeptides.com` as **ALLUVI** — a
> futuristic, motion-rich research-peptide e-commerce site. Reference this
> file while building. Build log lives in `changes.md`.

---

## 1. Goal

Recreate the **structure, page flow and section order** of the reference
site (`emiratespeptides.com`) under the brand **ALLUVI**, using ALLUVI's own
content and the images in `src/images/`. Layer a **bold, immersive,
futuristic 3D-feel** aesthetic on top: scroll-driven motion, parallax,
glassmorphism, animated auroras, 3D tilt, custom cursor.

The skeleton is taken from `changes/project.md` (a prior architecture spec)
but the **palette and type are redesigned** — the spec's lavender-on-white
is replaced with a distinctive dark-biotech identity (see §4).

---

## 2. Tech stack

| Layer | Tool |
|-------|------|
| Build | Vite |
| Framework | React 18 + TypeScript |
| Styling | Tailwind CSS (tokens via CSS variables) |
| Routing | React Router (`react-router-dom`) |
| UI motion | Motion (`motion/react`) |
| Scroll motion | GSAP + ScrollTrigger |
| Smooth scroll | Lenis |
| Extra motion | CSS keyframes (marquee, float, aurora, shine, pulse, scan) |

No three.js — "3D" = CSS perspective tilt, parallax, layered glow/glass.

---

## 3. Pages & routes

| Route | Page | Notes |
|-------|------|-------|
| `/` | Home | stacked sections (see §6) |
| `/shop` | Shop | grid of all 8 products, category filter |
| `/product/:slug` | ProductPage | gallery, sticky add-to-cart, benefits, FAQ, reviews, related |

SPA — no backend. Cart checks out via WhatsApp deep-link.

---

## 4. Design system — "Bio-Luminescent Lab"

Dark, clinical, futuristic. Near-black canvas with bioluminescent accents,
molecular grid textures, glass panels and aurora glows.

### Colours (CSS variables in `index.css`)
| Token | Value | Use |
|-------|-------|-----|
| `--bg` | `#06080c` | page canvas (near-black, cool) |
| `--bg-soft` | `#0c1118` | raised panels |
| `--surface` | `#11171f` | cards |
| `--ink` | `#f3f7f4` | primary text |
| `--muted` | `#7f8b93` | secondary text |
| `--border` | `#1c2530` | hairlines |
| `--lume` | `#9bff5b` | bioluminescent lime — primary accent |
| `--lume-deep` | `#5fd33a` | deeper lime for gradients |
| `--cryo` | `#36e6ff` | electric cyan — companion accent |
| `--plasma` | `#c9a6ff` | soft violet — tertiary spark only |

Signature gradient: lime → cyan (`.text-lume`, button fills, glows).

### Type
- **Display / headings:** `Unbounded` (geometric, futuristic) — Google Fonts.
- **Body:** `Hanken Grotesk` — refined, readable.
- **Mono / eyebrows / data labels:** `Space Mono` — "lab readout" feel.

### Reusable classes (`index.css`)
`.shell` (max-width container), `.section-pad`, `.eyebrow` (mono uppercase),
`.text-lume` (gradient text), `.btn-primary` (lume pill + shine sweep),
`.btn-ghost` (outlined pill), `.glass` (frosted panel), `.card-surface`,
`.grid-bg` (molecular dot grid), `.aurora` (animated glow blob).

### Keyframes (Tailwind config)
`marquee`, `float`, `float-slow`, `spin-slow`, `pulseglow`, `shine`,
`aurora`, `fade-up`, `scan` (scanning line), `flicker`.

---

## 5. Folder structure

```
web_8/
├─ index.html              shell, title, meta
├─ package.json
├─ vite.config.ts          path alias "@/"
├─ tailwind.config.js      tokens, keyframes
├─ tsconfig*.json  postcss.config.js
├─ public/  favicon.svg  _redirects
├─ vercel.json
└─ src/
   ├─ main.tsx  App.tsx  index.css  vite-env.d.ts
   ├─ types.ts
   ├─ lib/       constants.ts  images.ts  format.ts  gsap.ts
   ├─ data/      products.ts  reviews.ts  faqs.ts
   ├─ hooks/     useLenis.ts  useMediaQuery.ts  useScrolled.ts
   ├─ context/   CartContext.tsx
   ├─ components/  (shared — see §7)
   ├─ sections/    (home sections — see §6)
   ├─ pages/       Home.tsx  Shop.tsx  ProductPage.tsx
   └─ images/      (provided)
```

---

## 6. Home page sections (order = reference site flow)

| # | Section | File | Maps to reference |
|---|---------|------|-------------------|
| 1 | Reviews ticker | `ReviewsTicker.tsx` | top trust strip |
| 2 | Hero | `Hero.tsx` | "Precision Peptides" hero + product image |
| 3 | Category rail | `CategoryRail.tsx` | category tabs |
| 4 | Featured products | `ProductsSection.tsx` | "Our Peptides" grid |
| 5 | Image band #1 | `ImageBand.tsx` | "Unlock Your Peak Performance" promo |
| 6 | Why ALLUVI | `WhySection.tsx` | "Science Meets Wellness" + stats |
| 7 | Image band #2 | `ImageBand.tsx` | second promo block |
| 8 | FAQ | `FaqSection.tsx` | FAQ accordion |
| 9 | Trust badges | `TrustBadges.tsx` | purity/dispatch bullets |
| 10 | Newsletter / Contact CTA | `ContactSection.tsx` | "Unlock 10% off" + contact |
| — | Footer | `components/Footer.tsx` | multi-column footer |

---

## 7. Shared components (`src/components/`)

Global shell mounted once in `Layout.tsx`: `Header`, `Footer`, `BottomNav`,
`CartDrawer`, `SearchOverlay`, `WhatsappButton`, `CookieBanner`, `Cursor`,
`ScrollManager`.

Building blocks: `ProductCard`, `ProductGallery`, `Accordion`,
`SectionHeading`, `Reveal`, `TiltCard`, `Magnetic`, `Counter`, `Stars`,
`Img`, `Placeholder`, `Logo`, `icons.tsx`.

---

## 8. Content & data

### Products (8 — names from `src/images/`)
| slug | name | category | price (AED) |
|------|------|----------|-------------|
| `bpc-157-tb-500-40mg` | BPC-157 & TB-500 40mg | Healing & Recovery | 450 |
| `glow-70mg` | Glow 70mg | Anti-Aging | 520 |
| `nad-1000mg` | NAD+ 1000mg | Energy & Vitality | 380 |
| `retatrutide-20mg` | Retatrutide 20mg | Weight Management | 410 |
| `retatrutide-40mg` | Retatrutide 40mg | Weight Management | 690 |
| `tirzepatide-5mg` | Tirzepatide 5mg | Weight Management | 190 |
| `tirzepatide-20mg` | Tirzepatide 20mg | Weight Management | 430 |
| `tirzepatide-40mg` | Tirzepatide 40mg | Weight Management | 720 |

Categories: Healing & Recovery, Weight Management, Energy & Vitality,
Mood & Cognitive, Anti-Aging.

### Brand
ALLUVI — premium UAE research-peptide lab. Contact uses editable UAE
placeholders in `lib/constants.ts` (Dubai address, +971 placeholder,
`hello@alluvi.com`). WhatsApp checkout deep-link.

### Reviews & FAQs
`data/reviews.ts` (3 with avatars + extras), `data/faqs.ts` (home FAQ +
per-product FAQ generator).

### Images — slot system (`lib/images.ts`, `import.meta.glob`)
Auto-resolved by file name. Folders: `logo/ hero/ about/ extra/ products/
product-gallery/ testimonials/`. Missing file → graceful placeholder.

---

## 9. Motion catalogue

Lenis smooth scroll · marquee ticker · staggered hero blur-in · GSAP
parallax (hero bg, image bands) · animated aurora blobs · glass header on
scroll · scroll reveals (once) · 3D tilt cards w/ sheen · magnetic buttons ·
button shine sweep · count-up stats · accordion expand · product image zoom ·
floating proof badges · sticky add-to-cart bar · cart drawer slide-in ·
WhatsApp pulse glow · custom glow cursor · scanning-line accents · route
fade transitions.

All motion gated by `prefers-reduced-motion`. Animate only `transform` /
`opacity`. Shared easing `cubic-bezier(0.22, 1, 0.36, 1)`.

---

## 10. Build order

1. Plan (this file) → 2. Configs/scaffold → 3. Design tokens + lib + data +
hooks + context + types → 4. Shared components → 5. Home sections →
6. Pages + routing → 7. `npm install`, typecheck, build, Playwright QA at
390px + 1440px.

---

## 11. Conventions

- No hardcoded hex in components — use tokens.
- Real images always via `<Img>`.
- Reuse `Reveal` / `TiltCard` / `Magnetic` for motion.
- Keep `prefers-reduced-motion` handling intact.
- Log notable changes in `changes/changes.md`.
