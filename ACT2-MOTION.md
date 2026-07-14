# ACT II MOTION — working document

> Status: APPROVED by Taj 2026-07-10. Answers: Q1 B (cream), Q2 skip,
> Q3 yes, Q4 #log, Q5 pin after Act II, Q6 park.
> M1 BUILT + verified. M2 BUILT + verified (awaiting Taj's gate review).
> M3 (polish + deploy + LinkedIn pin) pending.
> Scope: rework the Hero and the Selected Work section using two reference
> components Taj supplied (a "prmpt" scroll-takeover archive page and a
> "TOONHUB" figurine carousel). CLAUDE.md remains the locked brief; this file
> is the Act II addendum. Where they conflict, CLAUDE.md wins.

---

## 0. Ground rules (non-negotiable, carried over)

1. **Identity stays.** We steal *techniques* from the references, never their
   dressing. No fashion styling, no Inter Tight/Anton, no pastel backgrounds,
   no "$97,33" commerce framing, no figurines. Ground Truth stays dark, warm,
   truck-art saturated, Clash Display + Switzer + Nastaliq.
2. **Real content only.** Cards and captions use the facts already in
   `src/data/content.ts`. No new metrics, no invented imagery.
3. **Performance is 30% of the score.** No framer-motion reintroduction (the
   references spec Motion 12; we adapt with GSAP + CSS, which we already ship).
   No lucide-react for two arrows; inline SVG. Transform/opacity only in
   scroll loops; no per-frame layout reads.
4. **Accessibility.** Reduced-motion path for every new scene. Keyboard
   operable. Content present in DOM order without JS.
5. **Zero em-dashes in visible copy.**
6. **No videos for now.** The prmpt hero is built on two real fashion films.
   We have no footage. Faking it with stock would break rule 2. The
   cursor-scrub technique is PARKED until Taj films real farm/ring footage
   (it would then map perfectly: left of center scrubs the ring, right of
   center scrubs the farm). See §6 Q6.

---

## 1. Reference decode

### Reference A: "prmpt" archive page

| Technique | Verdict | Where it goes |
|---|---|---|
| Fixed UI chrome in `mix-blend-mode: exclusion` (readable over anything) | STEAL | Site-wide nav/clock/footer chrome (§3.3) |
| Two-phase scroll: pinned hero, next panel slides up over it | STEAL | Hero to Ground I handoff (§3.2) |
| Scattered editorial grid, algorithmic layout with deliberate empty cells | STEAL | Selected Work rebuild (§4) |
| Cards scale 0 to 1 entering, 1 to 0 exiting, corner transform-origins | STEAL | Selected Work cards (§4.4) |
| RAF-driven whole-page fixed architecture with dynamic spacer | ADAPT | We use section-scoped ScrollTrigger pins instead (§4.6, engineering) |
| Outro: overlay fade + CTA scaling from a corner | STEAL | Archive outro (§4.5) |
| Cursor-position video scrubbing with dead zone + `!video.seeking` guard | PARK | Until real footage exists (§6 Q6) |
| White page, Inter Tight, commerce copy, cart | REJECT | Off-brand |

### Reference B: "TOONHUB" carousel

| Technique | Verdict | Where it goes |
|---|---|---|
| Giant ghost display text behind layered subjects | ALREADY OURS | The Grounds' 34vw index numerals do this; hero headline is the monument |
| Role-based carousel (center/left/right/back), everything crossfades 650ms | OPTIONAL | Hero "ground selector" variant (§3.4, Q2) |
| Background color crossfade keyed to active item | ADAPT | Never the page bg (dark base is locked); crossfade the *field gradient hue* instead |
| Animation lock + preload all subjects | STEAL | If Q2 approved |
| Grain overlay | ALREADY OURS | Shipped in Phase 1 |
| Pastel bgs, Anton, figurine content, testimonial copy | REJECT | Off-brand |

---

## 2. Act II site map

```
Preloader            (unchanged)
Hero v2              PINNED; cursor-reactive field; Ground I slides up over it
Ground I   The Farm  (unchanged inside; now arrives as the takeover panel)
Ground II  Language  (unchanged)
Ground III The Ring  (unchanged)
THE ARCHIVE          full takeover rebuild of Selected Work (the big set-piece)
Build in Public      (unchanged; Archive outro hands off to it)
About / Contact      (unchanged)
```

Two big moves, not five. Memorable > comprehensive (CLAUDE.md §WOW).

---

## 3. Hero v2 (from reference A, plus optional B)

### 3.1 What stays
Kinetic SplitText "Ground Truth" headline, positioning line, frontier line,
Faisalabad clock, sound toggle, scroll cue, custom cursor, film grain. The
hero's identity is approved; we upgrade its *behavior*, not its face.

### 3.2 Pinned hero + slide-over (the prmpt phase-1 move)
- `#top` gets `ScrollTrigger{ pin: true, pinSpacing: false, start: "top top",
  end: "+=100%" }`. With `pinSpacing: false` the Farm section scrolls up OVER
  the motionless hero exactly like prmpt's black panel.
- While covered (progress 0 to 1): hero content eases `opacity 1 -> 0.35`,
  `scale 1 -> 0.96` (subtle depth, transform-only).
- Farm already pins itself when it reaches top; sequential pins are fine.
  `refreshPriority` set in page order (hero highest).
- Mobile (`matchMedia`): no hero pin; normal flow (cheap, and touch scrolling
  over pinned content feels wrong at this size).
- Reduced motion: no pin, no fade; plain sections.

### 3.3 Cursor-reactive field (CLAUDE.md WOW #3, via prmpt's cursor idea)
- The existing hero field gradient becomes an oversized layer (160% x 160%,
  `will-change: transform`) that *leans toward the cursor*: translate range
  +-6% of viewport, driven by `gsap.quickTo` (0.8s, `power3.out`) from
  `pointermove`. Transform-only, one compositor layer, effectively free.
- Chroma shift: cursor left of center biases the field emerald, right biases
  crimson (the farm-to-ring axis), via a CSS var crossfade on two stacked
  gradient layers' opacity. Subtle: 20% max swing.
- Fine pointers only. Touch: field drifts autonomously on a slow 40s loop
  (or holds static; cheapest). Reduced motion: static, exactly as today.
- No R3F. The brief allows a shader here; we hit the same feeling for zero
  bundle cost. R3F stays out unless Taj asks.

### 3.4 OPTIONAL: "ground selector" (the TOONHUB move, Q2)
- Under the positioning line: three small labels [The farm / The language /
  The ring] + prev/next inline-SVG arrows. Active ground crossfades (650ms,
  `power2.inOut`, animation lock): field hue swings to that ground's chroma,
  the supporting line swaps to that ground's signature stat, and the scroll
  cue retargets to that ground's anchor.
- Keyboard: arrows are real buttons; left/right arrow keys work; `aria-live`
  polite announce. Reduced motion: instant swap.
- My take: looks great, but it is a second idea inside one fold and risks
  overstuffing. Recommend SKIP for launch; revisit if the hero feels static
  after 3.2 + 3.3 land. Taj decides (Q2).

### 3.5 Exclusion chrome (site-wide, small but transformative)
- Nav links, wordmark, clock, scroll cue, footer strip move to
  `mix-blend-mode: exclusion` white ink, replacing the nav's blur bar.
  They stay legible over the dark base, the saturated Grounds, and (if Q1
  chooses cream) the Archive panel, with zero conditional styling.
- The custom cursor already does this (`difference`); it stays.
- Contrast note: exclusion output over our surfaces computes near-white or
  near-ink; each state re-checked at the a11y gate.

---

## 4. THE ARCHIVE (Selected Work rebuild, from reference A)

The flat card grid is replaced by a scroll takeover: a panel rises over
Ground III's end, then its inner content scrolls while the section is pinned,
with project cards scaling in and out as they pass. This is Taj's explicit
ask ("this kind of scroll for the work section instead of flat blocks").

### 4.1 Panel material (Q1, pick one)

| | Option | Read | Risk |
|---|---|---|---|
| A | `--surface2` dark | Safe, subtle, low drama | Phase change barely registers on a dark site |
| B | **Cream `#ECE6DA` (RECOMMENDED)** | The archive as *paper*: ledger, files, decal sheet. Huge phase change. Already in our system (member-card photo backing + barcode strip). Truck-art chroma pops hardest on cream. Exclusion chrome flips to ink automatically | Must stay ONE chapter, never a retheme; ink text `#1A171B` on cream is 14.3:1 AAA |
| C | Cobalt drench | Loud truck-art panel | `--ink` on cobalt fails body AA (3.8:1); grades against the cinematic dark; not recommended |

With B, cards stay our dark `--surface` with chroma metrics (all AA-verified
on dark): dark decals on a cream panel. The site's one drenched moment.

### 4.2 Grid algorithm (verbatim from reference A)
- Columns: 2 (<640px), 3 (640 to 1024), 4 (>=1024).
- `buildLayout(count, cols)`: row `r` places a card at
  `a = (r*2 + (r%2)) % cols`; every 3rd row adds a second at `(a+2) % cols`
  (bump by 1 on collision); other cells render as empty spacers.
- 7 projects at 4 cols yields 5 rows: r0:[0,2] r1:[3] r2:[0] r3:[3,1] r4:[0].
  Scattered, editorial, nothing "flat".

### 4.3 Cards (real content, mixed types)
- **Figure cards (5):** KISSAN (kissan-fig1), Sentiment (sentiment-space),
  Advisor (agri-app), XLM-R (xlmr-loss-curves), Truck Art
  (truckart-confusion). Figure on top, metric + title + status chip below.
- **Type cards (2):** Skin Classifier and Spam Detector have no figure; they
  become typographic monuments (Clash Display metric huge, summary small).
  Honest content, and the mix breaks grid monotony.
- Cell aspect ~3/4; figures `object-contain` (they are charts; never crop).
- Cards with live links stay real `<a>` (HF Space, GitHub); rest `<article>`.
- Order and copy: exactly `content.ts`. Nothing new.

### 4.4 Card motion (verbatim math from reference A)
- `transform-origin`: card in left half of grid = `right bottom`, right half
  = `left bottom` (they grow out of the gutter corners).
- Per frame: `enter = min(1, (vh - top) / (vh * 0.6))`,
  `exit = min(1, bottom / (vh * 0.4))`, `scale = min(enter, exit)`,
  clamped to 0 when fully off-screen. `will-change: transform`, released
  under reduced motion.

### 4.5 Phases and outro
- **Rise:** panel slides up over Ground III's tail (ScrollTrigger scrub,
  `ease: none`), exactly like the hero handoff.
- **Pinned scroll:** section pins; inner wrapper translates
  `y: -(wrapHeight - vh)` over `end: "+=" + wrapHeight`, scrub true. Card
  scales computed per frame from pin progress (see 4.6).
- **Outro (last ~15% of pin):** a band fades in on the panel:
  "The archive keeps growing." + a pill CTA scaling from `right bottom`
  0 to 1 (the prmpt "view" move) reading **Day 32 of 681 ->** and anchoring
  to `#log` (Q4). Then the pin releases and Build in Public scrolls in
  normally. The takeover hands the story to the build-in-public counter,
  which is the brand's differentiator.
- **Mobile:** no takeover (matchMedia). Cream section in normal flow,
  2-col scatter, cards do a single entrance reveal (batch, `once: true`).
  Continuous per-frame scaling on mid-range Android is exactly the kind of
  thing that misses the 60fps gate.
- **Reduced motion:** static cream section, everything visible.

### 4.6 Engineering (why not the reference's architecture)
- Reference A makes the WHOLE PAGE fixed and drives everything from a manual
  RAF + dynamic spacer. That works for a single-purpose landing page; our
  site continues after the Archive. We get the identical effect with a
  section-scoped `pin` + scrubbed inner translate, which composes with the
  existing Grounds pins, Lenis, and anchors, and cleans up via `useGSAP`.
- Per-frame cost: card offsets within the wrapper are measured ONCE per
  `ScrollTrigger.refresh`; each frame computes scales from pin progress with
  arithmetic only (no `getBoundingClientRect` in the loop) and writes via
  `gsap.quickSetter`. This is the reference's `!video.seeking` spirit:
  never fight the renderer.
- `refreshPriority` ordered: hero pin, three Grounds, Archive.
- Files: `sections/Archive.tsx` replaces `sections/Work.tsx` (section keeps
  `id="work"` so nav anchors and DESIGN.md structure hold).

---

## 5. Budgets and gates

- LCP unchanged (hero is untouched at first paint; Archive assets stay
  lazy). JS budget: +0KB new dependencies. GSAP/Lenis already shipped.
- 60fps scrub on desktop; mobile deliberately gets the cheap path.
- A11y gate re-run: exclusion chrome states, cream-panel pairings, keyboard
  through the Archive (DOM order is already linear), reduced-motion walk.
- Android real-device pass (Taj's phone) before the LinkedIn pin.
- DESIGN.md gains an "Act II motion" section once built and approved.

## 6. Decisions needed from Taj

| # | Question | Options | My recommendation |
|---|---|---|---|
| Q1 | Archive panel material | A dark / B cream / C cobalt | **B cream** |
| Q2 | Hero ground-selector carousel (TOONHUB move) | yes / skip | **Skip for launch**, revisit after 3.2+3.3 |
| Q3 | Farm slides over pinned hero | yes / keep current flow | **Yes** |
| Q4 | Archive outro CTA target | "Day 32 of 681" to #log / "Open the live demos" to HF | **#log** |
| Q5 | LinkedIn pin timing | pin current live site now / pin after Act II | **After Act II** (it is the hero + work you are reworking) |
| Q6 | Cursor-scrub video hero | park until real footage / drop forever | **Park**; revisit when farm or ring footage exists |

## 7. Milestones

- **M1 THE ARCHIVE** (the big ask): panel rise, scatter grid, card scaling,
  outro CTA, mobile + reduced-motion paths. Gate: scrub feel + build + a11y.
- **M2 HERO v2:** pin + slide-over, cursor-reactive field, exclusion chrome
  (+ ground selector only if Q2 = yes). Gate: hero feel + LCP unchanged.
- **M3 POLISH + SHIP:** contrast sweep, Android pass, DESIGN.md update,
  deploy, THEN the LinkedIn pin.

Answer the Q numbers (e.g. "Q1 B, Q2 skip, Q3 yes...") and I start M1.
