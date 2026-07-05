# DESIGN.md — Swiss editorial × truck art

## Color (locked)
- `--paper #F8F8F8` body bg (true neutral, chroma 0) · `--cloud #FFFFFF` cards ·
  `--ink #141416` text · `--stone #6E6E78` secondary (4.75:1 on paper, verified) ·
  `--rani #E23A6E` — **the only color**. Links, toggles, one word per headline,
  the Nastaliq render, chart highlights. No gradients anywhere. No other hues.

## Type (locked)
- **Switzer** for everything. Display 700/800 at poster scale (10–16vw,
  tracking −0.03em, line-height 0.92, hard left). Body 400/500 at 1.0625rem/1.65.
- **JetBrains Mono** — indexes, metrics, chips, the day counter.
- **Noto Nastaliq Urdu** — کسان beside the Latin KISSAN in story beat 01, nowhere
  else. Needs generous line-height (2+).

## Motion (experience-grade, typography in motion)
- Lenis smooth scroll substrate + GSAP ScrollTrigger for all choreography.
- Hero headline words shear/settle on load, then drift apart on scroll (scrubbed).
- Section headlines split by word, scrubbed into place on section entry.
- ONE pinned moment: the 01/02/03 sticky story (pinned distance ≤ 250vh).
- Metrics count up once; toggles spring on; chart bars grow on entry (scaleX, not
  width); images parallax ±20px inside rounded masks.
- Bans: cursor followers, particles, 3D, loops. Full prefers-reduced-motion
  fallback — everything static and readable.

## Layout & idiom
- Generous whitespace; rounded-24 cards; pill buttons; poster type does the
  decorating. If a section feels empty, the type isn't big enough.
- The story section's 01/02/03 is the one deliberate numbered sequence. No
  uppercase tracked eyebrows or numbered markers as scaffolding on other sections.
- One playful element per screen: the hand-drawn phool-patti flower sticker
  (ink + rani), slight tilt, wiggle on hover. One. Only.
- Focus ring 2px rani, offset 3. All interactive elements keyboard-reachable.
