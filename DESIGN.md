# DESIGN.md — Ground Truth (Taj's direction, supersedes Gallery Stone)

Cinematic, saturated, motion-driven. Pakistani truck-art boldness executed with
research-engineer discipline. Confident, not cluttered. CLAUDE.md is the locked
brief and wins on any conflict; this file records the built system.

## Color (tokens in `src/index.css`)
- `--bg #0B0A08` warm near-black page · `--surface #14110C` / `--surface2 #1D1913`
  raised layers · `--ink #F4F1EA` primary text (7:1+ on bg) · `--muted #A7A093`
  secondary text (~7:1 on bg, AA verified) · `--line #2A251D` hairlines.
- Chroma, spent 2-3 per chapter, never all at once: `--chrome #C7CBD1`,
  `--cobalt #1E5BFF`, `--emerald #0FB07A`, `--gold #E8B23A`, `--crimson #E0233A`,
  `--turquoise #16C7C0` (focus ring).
- Chapter palettes: Farm = emerald / gold / crimson (green->yellow->red
  diagnostic). Language = cobalt / chrome / ink. Ring = crimson / gold / chrome.
- Chrome / gold metallic gradients on ornament and type accents. Magenta / rani
  pink is retired as a hero. Cobalt is large-text-only (3.2:1, below body AA).

## Type
- **Clash Display** (Fontshare) display, 400-700, poster scale up to 7rem (clamp),
  letter-spacing floor -0.02em. Weight animates on scroll where it earns it.
- **Switzer** body/UI. `.tnum` (tabular figures) for the clock, counters, metrics.
- **Noto Nastaliq Urdu** for کسان only; `.nastaliq` gives it line-height 2.1.
- No fourth family. Numerals carry the instrument-panel read, not a mono font.

## Motion
- Lenis smooth scroll + GSAP/ScrollTrigger for scroll scenes; GSAP/CSS for
  component transitions (framer-motion was removed in the perf pass, ~40KB gzip).
  `useGSAP()` for all setup/cleanup.
- Easings: `power4.out` entrances, `expo.out` reveals, `power2.out` micro. No
  linear, no default ease. Durations: hero 1.2-1.8s, reveal 0.6-1.0s, micro
  0.2-0.4s, stagger 0.06s.
- `prefers-reduced-motion`: Lenis disabled, scenes fall back to fades/instant;
  the site stays fully usable and handsome. No cursor effects or loops in that path.

## Act II motion (spec: ACT2-MOTION.md, built Jul 2026)
- **Hero v3 (the unpainted truck panel):** light steel `#D7DADF` (token
  `--color-steel`), charcoal ink, NO color at rest. Pointer movement (mouse or
  touch drag) paints a dissolving chroma trail on a 2D canvas behind the type:
  emerald on the farm side blending through gold to crimson on the ring side;
  each frame washes a translucent steel veil so the paint fades like a trail.
  Reduced motion: plain steel, no canvas. Pins (pinSpacing false) for 100vh
  while Ground I slides up over it; content dims to 0.35 / scale 0.96 on the
  scrub. Grounds carry opaque `bg-bg` for the overlap. The custom cursor
  renders null on coarse pointers (never a parked dot on phones).
- **THE ARCHIVE (Selected Work):** the site's one drenched light chapter. A
  cream `#ECE6DA` "paper" panel (tokens: cream / charcoal / charcoal-soft)
  rises over the dark site, pins while the scattered grid scrolls (buildLayout,
  2/3/4 cols, deliberate empty cells), cards scale 0->1->0 by viewport position
  from gutter-corner origins in a px-mapped scrubbed timeline (rise 1vh, inner
  wrapH-1vh, exit 1vh), outro CTA "Day N of 681" anchors to #log. Mobile is a
  normal-flow cream section with one-shot entrances; reduced motion is static.
- **Nav chrome** is `mix-blend-exclusion`: white over dark chapters, flips to
  ink over the cream Archive automatically. The mobile menu overlay is a
  sibling of the blended bar (children cannot opt out of a parent's blend).

## Structure (`src/App.tsx`)
Single-page chaptered scroll: Hero · Ground I The Farm · Ground II The Language ·
Ground III The Ring · Selected Work · Build in Public (Day 32 of 681) ·
About / Contact. Semantic landmarks, skip link, stable section ids for anchors.

## Copy
Zero em/en-dashes in visible copy (hard rule). Warm first person, real numbers,
failures stay in. Facts come from CLAUDE.md §CONTENT only; never invented.
