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

## Structure (`src/App.tsx`)
Single-page chaptered scroll: Hero · Ground I The Farm · Ground II The Language ·
Ground III The Ring · Selected Work · Build in Public (Day 32 of 681) ·
About / Contact. Semantic landmarks, skip link, stable section ids for anchors.

## Copy
Zero em/en-dashes in visible copy (hard rule). Warm first person, real numbers,
failures stay in. Facts come from CLAUDE.md §CONTENT only; never invented.
