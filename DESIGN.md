# DESIGN.md — Gallery Stone (Taj's pick, Jul 6 2026; supersedes CLAUDE.md §2.2)

## Color
- `--paper #E9E8E6` stone gallery wall (page bg) · `--cloud #F7F6F4` porcelain cards ·
  `--ink #1A171B` near-black text · `--stone #666267` secondary (4.8:1 verified) ·
  `--rani #6E1B38` deep burgundy, THE accent: CTAs, toggles, focus ring, chart
  highlight, accent words, کسان (9:1 on stone, cream-on-burgundy 9.4:1 AAA) ·
  `--butter #D9B48C` warm tan: drenched moments (lesson band, About poster) ·
  `--burgundy #B02652` raspberry, portrait-echo details only (member-card photo patch).
- The pixel-art portrait is deliberately the strongest color on the page.

## Type
- **Melodrama** display (500/600), poster scale 10–16vw, tracking −0.01em, lh 1.02.
- **Accent word = same-family italic + burgundy** (never a different font).
- **Switzer** body/UI; Switzer 700 caps only for the About poster lines (McLaren style).
- **JetBrains Mono** utility. **Noto Nastaliq Urdu** only for کسان.

## Signature moments (one each, never repeated)
- Hero: centered poster headline with the pixel portrait IN FRONT of the type.
- Sticky 01/02/03 story with pinned cross-fading receipts.
- Tan drenched lesson band ("The model was never wrong. The *label* was.").
- About: tan poster section, staggered AT THE / HEART / OF THE / FIELD caps,
  black membership card (member 001) with annotation call-outs.
- Page end: Dia-style pixel cascade in the site's own sunset family
  (stone → tan → raspberry → burgundy). 16×9 solid cells, no gradients.

## Motion
- Lenis + GSAP, all `expo.out`, word reveals play ONCE (never scroll-scrubbed).
- Reduced motion: fully static. No cursor effects, particles, 3D, or loops.

## Copy
- Zero em/en-dashes visible. Warm first person, real numbers, failures stay in.
