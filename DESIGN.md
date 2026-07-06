# DESIGN.md — Court & Neon luxe (supersedes CLAUDE.md §2.2, per Taj, Jul 6 2026)

## Color
- `--paper #0E1D35` deep navy court (page bg) · `--cloud #152743` card surface ·
  `--ink #F2EDE2` cream primary text · `--stone #9FABC3` secondary (7.2:1 on navy) ·
  `--rani #C8F14F` neon lime, ALL interactive elements (CTAs, toggles, focus ring,
  chart highlight) · `--butter #F0DC9B` display accents (one word per headline,
  کسان, the drenched lesson band) · `--burgundy #6B2438` chips and washes.
- One drenched moment per page: the butter lesson band in the case study.
- CTAs are navy-on-lime (≈12:1, WCAG AAA). No other hues, ever.

## Type
- **Melodrama** (Fontshare) for all display headlines: weights 500–700,
  poster scale 10–16vw, tracking −0.01em, line-height 1.02 (serif needs air).
- **Switzer** body/UI 400/500 at 1.0625rem/1.65. **JetBrains Mono** utility.
- **Noto Nastaliq Urdu** only for کسان (poster scale, butter, story beat 01).

## Motion (smooth, never jittery)
- Lenis substrate + GSAP. All eases exponential (`expo.out`), no bounce.
- Word reveals play ONCE on section entry (never scroll-scrubbed; scrubbing
  ties type to scroll velocity and reads as jitter).
- Hero words shear in on load, drift gently on scroll (scrub 0.6, smoothed).
- One pinned moment: the 01/02/03 sticky story. Metrics count up once, bars
  grow via scaleX, parallax ±14px, toggles spring. Full reduced-motion fallback.

## Copy rules
- ZERO em-dashes or en-dashes anywhere visible (taste-skill hard ban).
  Use periods, commas, colons. Middle dot (·) rationed to metadata strips.
- Voice: warm, first person, real numbers, failures stay in.

## Layout
- Weighted bento work grid: KISSAN and Truck Art span 2 columns (featured).
- No uppercase eyebrow labels except the hero field-log line and the case
  kicker. The 01/02/03 numbering is the one deliberate sequence.
- One playful element: the phool-patti sticker (cream/butter/burgundy/lime).
