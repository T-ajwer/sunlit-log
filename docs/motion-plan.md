# Ground Truth — Motion Redesign Working Doc

Status: **planning, not building.** For Taj's review. Nothing here is committed until you pick a direction.

---

## 1. What you asked for

Two reference component specs, both high-craft:

- **Reference A — "prmpt"** (fashion/archive): a scroll-driven hero where a **black panel slides up over a full-bleed video** during the first 100vh, revealing a **scattered gallery grid whose cards scale 0 → 1 → 0** as they pass through the viewport, ending on a white overlay + pill CTA. Cursor-X **scrubs between two videos**. Everything is `mix-blend-exclusion` over the media.
- **Reference B — "TOONHUB"** (figurine shop): a **carousel** where 4 items rotate through roles (center / left / right / back), each role a different scale + blur + opacity, crossfading over 650ms, with **giant ghost display type** behind the products.

Your words: *"can we do this for the hero"* and *"this kind of scroll for the work section instead of flat blocks."*

---

## 2. The references, decoded (technique vs. dressing)

| Technique (keep) | Dressing (drop — it's another brand) |
|---|---|
| Scroll-driven panel that slides up and hands off to a gallery | Fashion product videos, "$97,33", "ARCHIVE COLLECTION" |
| Cards that **scale in/out by viewport position** (RAF, transforms only) | Figurine PNGs, "TOONHUB", "3D SHAPE" ghost text |
| Cursor-reactive media (X position drives the scene) | Two 1080p CloudFront videos we don't own and aren't on-brand |
| Carousel **role-rotation** (center/side/back) with crossfade | "DISCOVER IT", pastel figurine backgrounds |
| Giant ghost display type behind the subject | — |

**The motion vocabulary is gold. The content is someone else's.** We port the choreography onto Ground Truth's real material: the farm, the language, the ring, and the seven projects.

---

## 3. Hard constraints (the honest part)

1. **Identity is the whole point.** The brief's #1 non-negotiable is *"do NOT genericize this into a dark-mode agency clone."* A fashion video-scrub hero on an ML engineer's portfolio would erase "Ground Truth." So: no literal video hero.
2. **Assets.** The references live on lush video + product photography. You have **no video** and your "products" are charts/screenshots. A scattered gallery of chart PNGs is not the same lushness as fashion photography — so the Work redesign needs an honest answer on imagery (see §6).
3. **We just won the perf battle.** Yesterday we cut framer-motion (−40KB gzip) and shipped WebP (−76%) to protect LCP. **Both reference prompts re-add framer-motion and two autoplaying videos.** We can get identical motion from **GSAP + RAF** (already loaded) and pay nothing. I will not re-add framer-motion or background video without a hard reason.
4. **Reduced-motion + mobile.** Every scale-on-scroll needs a static, fully-usable fallback (already how the Grounds work).

---

## 4. Proposed direction

### 4A. Work section → scattered scaling gallery ✅ (strong yes, this is the clear win)

This is exactly what "not flat blocks, this movement" should become, and it fits the brief's cinematic mandate.

**What changes:** the current tidy 2-column card grid becomes an **asymmetric, sparse grid** (like prmpt's `buildLayout`: not every cell filled, columns staggered per row). Each project card **scales from 0 → 1 as it enters, 1 → 0 as it exits the top**, driven by a single RAF loop reading each card's rect — transforms only, GPU-cheap.

**Kept on-brand:**
- Cards are your real project cards (metric-forward, Ground Truth chroma, status chips) — not fashion tiles.
- `transform-origin` left/right by grid half (the prmpt detail that makes cards "open toward center").
- Dark bg, chrome/chroma accents, the honest metrics stay the hero of each card.
- Reduced-motion → the current static grid, untouched.
- Mobile → lighter (fewer columns, gentler scale), same as the Grounds' matchMedia split.

**Cost:** one RAF loop + a layout function. No new library. Low risk. **Recommend we do this.**

### 4B. Hero → three options (pick one)

The hero shipped yesterday (kinetic "Ground Truth" + field gradient + clock + CTAs) is strong. Options, most-recommended first:

- **Option 1 — Reactive hero (recommended).** Keep the current hero, add the *cursor-reactivity* energy from prmpt's video-scrub: the **field gradient + a faint farm/language/ring layer react to cursor X** (drift/parallax/warmth). This is literally the brief's WOW #3 ("cursor-reactive hero"), keeps identity, costs ~nothing (RAF + transforms), no video. Adds the "alive" feel you liked without the fashion baggage.
- **Option 2 — Panel hand-off.** Adopt prmpt's signature move as a **transition, not the whole hero**: a panel (or the first Ground) **slides up over the hero** as you scroll into the grounds — a cinematic seam between chapters. Pairs well with Option 1.
- **Option 3 — Grounds-as-carousel (TOONHUB energy).** Reimagine Farm/Language/Ring as a **role-rotating carousel** (center/side/back, crossfade). Honest tradeoff: this *replaces* the pinned-scroll Grounds we just built and tested. Big rework, and the pinned scenes are already a signature. I'd keep this in the back pocket, not lead with it.

**My recommendation: Option 1 + Option 2** (reactive hero + panel hand-off) + the §4A work gallery. That's the reference's whole feel — reactive media, a panel seam, a scaling gallery — rebuilt as Ground Truth, GSAP-only, perf intact.

---

## 5. Technical plan (if approved)

- **Engine:** one shared RAF loop (like prmpt), or GSAP ScrollTrigger `onUpdate` — both already in the stack. **No framer-motion, no video.**
- **Work gallery:** `buildScatterLayout(count, cols)` → sparse grid; per-card scale from rect; `transform-origin` by half; `will-change: transform` only while animating.
- **Reactive hero:** pointermove → normalized X → GSAP `quickTo` on the gradient/parallax layer (reuses the cursor infra we already have). Disabled on touch + reduced-motion.
- **Panel hand-off:** ScrollTrigger scrub translating a panel/section over the hero (same pattern as the Grounds' pin).
- **Accessibility:** every effect has a static default; content visible with JS off; AA already verified.
- **Perf budget:** transforms/opacity only; target the same ~113KB gzip (no new libs). Re-check LCP after.

---

## 6. What I need from you (decisions + assets)

**Decisions:**
1. Hero: **Option 1 / 2 / 3** (or 1+2)?
2. Work: confirm we replace the flat grid with the **scattered scaling gallery**?
3. Scope: is this a **v2 pass on top of what's live**, or do we hold the LinkedIn pin until it ships? (I'd hold the pin.)

**Assets (the honest gap):**
4. The scaling gallery is only as good as its imagery. Your current Work thumbnails are **charts/screenshots**. Options: (a) use them as-is (clean, honest, less lush), (b) you supply/generate stronger visuals per project, (c) go **typographic** — big metric + title tiles instead of images (very on-brand, no asset dependency). **My lean: (c) or (a).** Which?
5. The reactive hero could use a subtle background layer — the field gradient alone works, or we add a faint farm/soil texture. Do you have/want one, or keep it pure gradient?

---

## 7. Build order (once decided)

1. Work section → scattered scaling gallery (self-contained, low risk, immediate payoff).
2. Reactive hero (Option 1).
3. Panel hand-off (Option 2), if chosen.
4. Perf + reduced-motion + mobile re-verify → redeploy → then pin LinkedIn.

---

### TL;DR
The technique is worth stealing; the fashion/toy dressing is not. **Yes** to the scaling gallery for Work. For the hero, I recommend a **cursor-reactive** version of what you already have plus a **panel seam** — same energy as the references, still unmistakably Ground Truth, and it keeps the perf we just won. Tell me the picks in §6 and I'll build in the order above.
