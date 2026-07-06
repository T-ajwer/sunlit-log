# SUNLIT LOG — Tajwer Fatima's portfolio

Single-page portfolio. Swiss editorial × truck art: `#F8F8F8` paper, `#141416` ink,
**rani pink `#E23A6E`** as the only color, everything set in Switzer with a
Noto Nastaliq Urdu کسان moment. Built per the locked brief in [CLAUDE.md](CLAUDE.md).

## Stack

- Vite + React 18 + TypeScript
- Tailwind CSS v4 (`@tailwindcss/vite`)
- GSAP 3 + ScrollTrigger, Lenis smooth scroll
- Fonts: Switzer (Fontshare), JetBrains Mono + Noto Nastaliq Urdu (Google)

## Develop

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build → dist/
npm run preview    # serve the production build locally
```

## Where things live

- `src/data/content.ts` — **all** copy, facts, metrics, and links. Edit here, not in components.
- `src/lib/journey.ts` — the day counter (Day 1 = 2026-01-25, clamped 1–681).
- `src/components/` — one file per section, in page order.
- `public/assets/` — the asset manifest images (CLAUDE.md §5.1 names).

## Deploy (Vercel)

1. Push this repo to GitHub.
2. [vercel.com/new](https://vercel.com/new) → import the repo.
3. Framework preset: **Vite** (auto-detected). Build `npm run build`, output `dist`. No env vars.
4. Deploy. Every push to `main` redeploys.

## Before launch — open items

- [ ] `og:image`: add an absolute-URL social image once the domain exists
      (`taj-photo.jpg` works at a pinch; 1200×630 is ideal).
- [ ] Truck-art confusion matrix spells "Potrait" — regenerate the plot, replace
      `public/assets/truckart-confusion.png`.
- [ ] Optional: `skin-gap-curves.png` (the 33%→1% curves) still missing from the manifest.
- [ ] `truckart-dataset.png` must **not** be published (watermarked stock) until rebuilt
      from rights-clean images.
- [x] White-on-rani CTAs: set bold at ≥18.7px so they qualify as WCAG large text
      (3:1 required, 4.15:1 actual). Keep them bold if you restyle.
