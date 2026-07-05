# CLAUDE.md — Tajwer Fatima Portfolio, "SUNLIT LOG"
**Build brief for Claude Code · v1.0 · July 2026**
**This file is the source of truth. Read it fully before writing any code.**

---

## 0. How to work on this project (orchestrator mode)

You are the **orchestrator**. Do not do everything in the main thread. On first run:

1. Read this entire file.
2. Create the subagents defined in §8 under `.claude/agents/`.
3. Scaffold the project (§6), commit, then work milestone by milestone (§9), delegating per-task to subagents. Simple mechanical work goes to Haiku-powered agents; design-critical and animation work stays with stronger models.
4. After every milestone: run `npm run build`, fix all TypeScript errors, take stock against §10 quality gates, commit with a conventional message, and print a one-paragraph status for Taj.
5. Never invent content. Every fact, metric, and link comes from §5. If something is missing, ask Taj — do not fabricate.

---

## 1. What this is

A single-page portfolio for **Tajwer Fatima** — AI engineering student (University of Agriculture Faisalabad), graphic designer, national-level boxer — inspired by **diabrowser.com**'s design language. Previous concepts were dark/cosmic; this one deliberately pivots to Dia's register: **light, warm, rounded, human, quietly confident**. A portfolio you won't dread opening.

**Audience:** graduate admissions reviewers, researchers, freelance clients arriving from LinkedIn. Do not name any program or institution as a goal anywhere in site copy.
**Goal:** in 10 seconds, a visitor understands Taj ships real, measured work — and enjoys finding that out.

## 2. Design language (extracted from Dia — follow precisely)

### 2.1 Feel
Soft daylight. Generous whitespace. Rounded everything. One playful element per screen, never two. Copy written like a calm human, with one wink allowed per section. Marketing-site polish, personal-site warmth.

### 2.2 Tokens (LOCKED — Swiss editorial × truck art)
```
--paper:   #F8F8F8   /* page background */
--cloud:   #FFFFFF   /* cards */
--ink:     #141416   /* primary text — near black, Swiss ink */
--stone:   #6E6E78   /* secondary text */
--rani:    #E23A6E   /* THE accent — rani pink, Swiss red's Pakistani cousin */
--radius-card: 24px; --radius-pill: 999px;
--shadow-soft: 0 8px 30px rgba(20,20,22,0.07);
```
Rules: `--rani` is the ONLY color. Links, toggles, one word per headline, the Nastaliq render, chart highlights — nothing else. No mint/peach washes, no gradients anywhere. Whitespace and scale do the decorating. If a section feels empty, the type isn't big enough.

### 2.3 Type (LOCKED — Swiss poster)
- **Everything: Switzer** (Fontshare). Display 700/800, set enormous — hero and section headlines at 10–16vw, tracking -0.03em, line-height 0.92, hard left alignment on a visible grid discipline. Body 400/500 at 1.05rem/1.65.
- **Utility: JetBrains Mono** — indexes, metrics, chips, the day counter.
- **Nastaliq: Noto Nastaliq Urdu** (Google Fonts) — used for کسان beside/behind the Latin KISSAN in the story section, and nowhere else. Rendered large, in `--rani` or ink, treated as typographic art with generous breathing room (Nastaliq needs extra line-height; test rendering carefully).
- Headlines are statements, not labels: sentence case or full caps, Swiss confidence, no decorative fonts ever.

### 2.4 Motion (EXPERIENCE-GRADE — this is an immersive site, not a brochure)
Taj's requirement: the site is an experience. The immersion comes from **typography in motion**, not particles or 3D.
- **Lenis smooth scroll** as the substrate + GSAP ScrollTrigger for all choreography.
- Hero headline: words at poster scale that shear/settle on load, then scrub slightly apart on scroll (velocity-staggered per word).
- Section headlines: split by word, scrubbed into place over the section's entry — big type arriving is the experience.
- THE signature moment stays: the numbered sticky story (01/02/03) with pinned cross-fading visuals; the کسان Nastaliq render draws in (SVG stroke or masked reveal) when beat 01 activates.
- Metrics count up once on first view. Toggles spring on. Case-study chart bars grow on entry.
- Image assets (§5.1) parallax gently (±20px) inside their rounded masks.
- Hard limits: no cursor followers, no particles, no 3D, nothing loops except nothing. Pinned distance ≤ 250vh per pinned section. 60fps on a mid-range phone or the effect gets cut.
- Full `prefers-reduced-motion` fallback: everything static, fully readable.

### 2.5 The playful element
Dia has scream stickers; Taj gets **one hand-drawn-style sticker**: a small boxing glove or a flower with a sweatband (inline SVG, slight tilt, subtle wiggle on hover) pinned near the hero heading. One. Only.

### 2.6 Identity decisions (RESOLVED by Taj — implement)
- Accent: **rani pink #E23A6E** (locked in §2.2).
- Type: **Switzer**, Swiss-poster scale (locked in §2.3).
- **Nastaliq moment: YES** — کسان rendered alongside the Latin KISSAN in story beat 01.
- Sticker: truck-art-style phool-patti flower, hand-drawn SVG, ink + rani only.

## 3. Voice & copy rules
- Warm, plain, first person. Contractions welcome. One gentle joke per section max.
- No emojis. No "delve", "crucial", "seamless", "passionate". Real numbers only.
- Failures stay in the copy — honesty is the brand ("the model was never wrong; the label was").

## 4. Page structure (single page, in order)

1. **Nav** — name left; links: Work · Now · About · GitHub ↗. Pill hover states. Sticky, backdrop-blur on scroll.
2. **Hero** — eyebrow in mono: `FIELD LOG · DAY {n} OF 681 · FAISALABAD`. Heading: **"AI you won't dread deploying."** Subline: "I'm Taj — I build measured, honest AI systems that learn whatever field they're dropped into. Crops this season, something new the next. Shown in public, every day." Buttons: `See the work` (rani pill) + `Read the label story` (ghost, links to the case study). Sticker nearby. Background stays clean paper — no blobs; the poster-scale type IS the visual. Day counter computed at runtime from start date **2026-01-25** (clamp 1–681, zero-padded). Positioning rule: agriculture is the current arena, never the identity — the copy must read as a vision/perception engineer who happens to be pointed at farms right now.
3. **"Taj reads between the fields"** — THE Dia moment. Sticky-visual numbered story, three beats:
   - **01 · See the field** — KISSAN: offline-first XR with spatial memory for smallholder farmers; CV traffic-light crop signaling. Status chip: `Under review — IEEE ISMAR 2026, notification Jul 17`.
   - **02 · Hear the language** — Roman Urdu NLP: 150-sentence hand-built dataset → XLM-RoBERTa 82% → fine-tuning on a 134K corpus; negation failure ("nhi") diagnosed and documented.
   - **03 · Trust the numbers** — Agriculture Advisor: Random Forest 99.32% with SHAP; real Faisalabad climate data moves coffee viability 10%→39%.
   Each beat's visual: rounded card with soft wash + simple illustrative composition (CSS/SVG, no stock photos).
5. **Case study — "The label was wrong, not the model."** One deep cut between the story and the grid. Verified narrative (do not alter the facts): Taj grew the dataset from 30 to 50 sentences — accuracy didn't move a decimal. Then she found the one sentence the model got wrong every run: "mein parhy lagi hn", labeled positive but actually ambiguous/neutral. She fixed that single data point (rewrote it as the unambiguous "mujhy parhna acha lagta ha") and retrained, touching nothing else. Accuracy jumped **67.66% → 83.33%** — 15.67 percentage points from one sentence. Structure: three short paragraphs (hunt → fix → lesson), the before/after bar chart built in code from those two numbers (bars grow on scroll, rani highlight on the after-bar), the PROVIDED screenshot `case-colab-cell.png` (predictions table — the corrected sentence visible in row 9 — plus the classification report showing 0.83), and the lesson line set at poster scale: "The model was never wrong. The label was." Closing beat: "More data didn't fix it. Cleaner data did."
6. **Work grid** — "Built for how research actually goes." Seven white rounded cards (KISSAN, Sentiment Analyzer, Agri Advisor, XLM-R fine-tune, Skin Classifier, Truck Art Classifier, Spam Detector): title, one-line summary, mono metric, status chip, thumbnail from §5.1 where available, live link where §5 has one. The Truck Art Classifier card links Taj's design heritage to her CV work ("teaching a network to see the art I grew up around").
7. **Now** — "Currently on the desk." Toggle board, real toggles, exactly four rows:
   - `KISSAN review — On (until Jul 17)`
   - `XLM-R 134K fine-tune — On`
   - `Coffee — On` (this toggle is rendered noticeably LARGER than the others — the joke and the callback: her own model rates coffee 39% viable in Faisalabad)
   - `Sleep — Off`
   No Blender arc row — do not add it.
8. **About** — short. Designer × engineer × boxer; the agricultural family in Faisalabad is why KISSAN exists, but the discipline is bigger than one domain — every new project deliberately rotates to a field she hasn't touched yet. No stated career goals, no institutions named as ambitions; the work implies the trajectory. One photo slot (rounded-3xl, soft shadow) with a neutral placeholder until Taj provides one.
9. **Footer** — heading **"Show up daily. Measure honestly."** plus a direct contact CTA (mailto button in rani, "Write to Taj"). Links: GitHub · Hugging Face · LinkedIn · Email. Colophon: `© 2026 Tajwer Fatima · Day {n} of 681`.

## 5.1 Asset manifest (build with placeholders + TODO flags until each lands)
All images live in `public/assets/` with these exact names:
- `case-colab-cell.png` — **PROVIDED** (predictions table + classification report; frame in a rounded ink-dark card)
- `case-report-tight.png` — **PROVIDED** (optional alternate)
- (before/after chart: built in code from 67.66 and 83.33 — no image needed)
- `agri-shap.png` — **PROVIDED** ("Why did the model recommend COFFEE?" SHAP bars — use in story beat 03 AND as the visual license for the oversized Coffee toggle)
- `agri-app.png` — **PROVIDED** (Advisor UI with soil/climate sliders)
- `xlmr-loss-curves.png` — **PROVIDED** (Cell 8 epoch table: validation loss rising 0.6549 → 0.7245 while accuracy climbs to 76.67% — the overfitting receipt; caption should point at the two columns moving in opposite directions)
- `sentiment-space.png` — **PROVIDED** (live Space, input "aj khet mein jana hai" → Negative 35.8% confidence — NOTE: this is a low-confidence miss on a neutral sentence; if used, caption it honestly as a documented failure mode, which fits the brand)
- `kissan-fig1.png`, `kissan-fig2.png` — **PROVIDED** (paper figures: architecture + traffic-light signaling; clean white-background PNGs, no reframing needed)
- `truckart-confusion.png` — **PROVIDED** (confusion matrix, 4 classes). VERIFIED FACTS from the repo README: 94% training / 61% validation accuracy, a 33% overfitting gap, 139 images total, calligraphy class had only 10 train / 2 val images. Card copy should lead with the honest experiment framing — "an experimental study in class imbalance," including the "100% Accuracy Myth" finding (Calligraphy scored 100% on 2 samples — statistically meaningless, and Taj said so). This project is also the ORIGIN of the 33%→1% journey arc: Day 4 opened the gap, later classifiers closed it. Note: the plot spells "Potrait" — flag to Taj to regenerate with fixed spelling before launch.
- `truckart-dataset.png` — **PROVIDED BUT DO NOT PUBLISH AS-IS**: the dataset sample grid contains watermarked Alamy stock images. Using them to *train* a personal classifier is one thing; republishing watermarked stock on a public portfolio is a copyright and credibility problem. Until Taj rebuilds the grid from her own photos or rights-clean (CC0) images, the Truck Art card uses `truckart-confusion.png` as its visual.
- `mnist-day3.png` — **PROVIDED** (Day-3 MNIST notebook, Final Test Accuracy 97.98% — usable for the Phase 1 / journey section)
- `skin-gap-curves.png` — STILL MISSING (the 33%→1% generalization-gap curves; optional, journey section works without it)
- `taj-photo.jpg` — **PROVIDED** (outdoor portrait, 4:5 crop — use in About, rounded-3xl, soft shadow)

## 5. Content inventory (the only permitted facts)

| Project | Metric | Status | Link |
|---|---|---|---|
| KISSAN — offline-first XR framework, spatial memory, smallholder farmers | 5-page IEEE paper | Under review, ISMAR 2026 XRMemory Wkshp (submitted Jul 1; notif Jul 17) | — |
| Roman Urdu Sentiment Analyzer | 82% acc, 150-sentence set | Deployed | huggingface.co/spaces/Tajwer/roman_urdu_sentiment |
| Pakistan Agriculture Advisor | 99.32% acc, SHAP, 22 crops | Deployed | github.com/T-ajwer/pakistan-agriculture-advisor |
| XLM-R fine-tune, 134K Roman Urdu corpus | 76.7% val acc (ep. 3); overfitting + negation findings | In progress | — |
| Skin Disease Classifier | 92% acc, 8 classes, 1% gap (from 33%) | Complete | — |
| Truck Art Classifier — MobileNetV2 study of class imbalance + data scarcity on Pakistani truck art (Day 4) | 94% train / 61% val — the 33% gap, documented; 139 images, 4 classes | Complete | github.com/T-ajwer/Truck_art_classifier- |
| Spam Detector | 98.83% acc, Naive Bayes + TF-IDF | Complete | — |

Profiles: GitHub `T-ajwer` · Hugging Face `Tajwer` · LinkedIn (ASK TAJ for exact URL before shipping footer).
Journey facts usable in copy: Day 4 — truck art classifier opens the 33% overfitting gap (94% train / 61% val) and the "100% Accuracy Myth" lesson; later Phase 1 classifiers close the gap to 1%; Day 22 — one corrected label = +15.67 pp; Day 9 — shuffle=False validation bug; Day 27 post — 5,000+ impressions.

## 6. Tech stack & scaffold

- **Vite + React 18 + TypeScript**, **Tailwind CSS v4** (`@tailwindcss/vite`), **GSAP 3 + ScrollTrigger**, **Lenis** (`lenis` npm — smooth scroll substrate, synced to ScrollTrigger). No Three.js in this version. No component library by default — hand-build; shadcn/ui may be added via MCP only if a primitive is genuinely needed (dialog, tooltip).
- Structure: `src/components/{Nav,Hero,FeatureStory,WorkGrid,NowBoard,About,Footer,Sticker}.tsx`, `src/data/content.ts` (ALL §5 content lives here, typed), `src/lib/journey.ts` (day counter).
- Fonts via Fontshare/Google `<link>` in `index.html`, `display=swap`.
- Deploy target: Vercel. Provide `vercel.json` only if needed; static build otherwise.

## 7. Quality gates (check before declaring any milestone done)

- `npm run build` passes with zero TS errors.
- Lighthouse (mobile): Performance ≥ 90, A11y ≥ 95. LCP ≤ 2.0s (light sites have no excuse).
- Contrast: `--stone` on `--paper` ≥ 4.5:1 at body size (verify; darken if not).
- Keyboard: all interactive elements focusable, visible focus ring (2px `--rani`, offset 3).
- 360px → 1920px clean; sticky story degrades to stacked cards under 768px.
- Reduced-motion audit: toggle it in devtools and confirm zero movement.
- Zero dead links; zero placeholder text except the photo slot and LinkedIn URL (both flagged to Taj).

## 8. Subagents to create (write these files verbatim, then use them)

### `.claude/agents/content-writer.md`
```markdown
---
name: content-writer
description: Writes and edits all site copy. Use for headings, card summaries, microcopy, meta tags. MUST be given §3 voice rules and §5 facts.
model: haiku
tools: Read, Edit, Write
---
You write short, warm, honest portfolio copy in Taj's voice. Sentence case,
conversational, no emojis, no AI-typical words (delve, crucial, seamless,
passionate), one gentle joke per section max. Never invent facts, metrics,
dates, or links — only use what's in src/data/content.ts or CLAUDE.md §5.
If a fact is missing, output: NEEDS-TAJ: <question>.
```

### `.claude/agents/component-builder.md`
```markdown
---
name: component-builder
description: Builds and edits React components to spec. Use for each section component after the orchestrator defines its spec.
model: sonnet
tools: Read, Edit, Write, Bash
---
You build clean React 18 + TypeScript + Tailwind v4 components. Follow
CLAUDE.md §2 tokens exactly (CSS variables, radius, shadow). Entrance
animations only per §2.4; respect prefers-reduced-motion. Semantic HTML,
accessible names, focus-visible styles. After editing, run `npm run build`
and fix your own type errors before returning.
```

### `.claude/agents/design-reviewer.md`
```markdown
---
name: design-reviewer
description: Reviews implemented sections against the Dia-inspired design spec. Use PROACTIVELY after each milestone, before commit.
model: sonnet
tools: Read, Bash
---
You are a strict design reviewer. Check the diff and rendered structure
against CLAUDE.md §2 (tokens, type, motion rules, one-playful-element rule)
and §7 gates. Look specifically for: more than one saturated accent, gradient
abuse, motion beyond entrances + the one sticky story, cramped spacing,
missing reduced-motion fallbacks, contrast failures. Output a numbered list:
PASS/FAIL per rule, with file:line for each FAIL. Be blunt.
```

### `.claude/agents/qa-runner.md`
```markdown
---
name: qa-runner
description: Runs builds, link checks, and accessibility checks. Use after design review passes.
model: haiku
tools: Bash, Read
---
Run `npm run build`, then `npm run preview` on a free port and verify it
serves. Grep the source for http(s) links and list them for manual
verification. Check every <img> has alt, every button/link has an accessible
name, and report any hardcoded hex colors that bypass the CSS variables.
Report findings as a checklist; fix nothing yourself.
```

## 9. Milestones (one commit each; report to Taj after each)

- **M1 — Scaffold:** Vite+React+TS+Tailwind+GSAP, tokens in CSS, fonts, `content.ts` fully populated from §5, day counter working, empty sections rendering in order.
- **M2 — Hero + Nav + Footer:** full copy (via content-writer), sticker SVG, entrance animations.
- **M3 — Sticky feature story:** the 01/02/03 pinned cross-fade section + mobile stacked fallback. Hardest milestone; do not delegate the ScrollTrigger logic to Haiku.
- **M4 — Work grid + Now board:** cards, chips, animated toggles.
- **M5 — Polish:** design-reviewer pass, qa-runner pass, Lighthouse, reduced-motion audit, OG meta + social image, README with deploy steps.

## 10. MCPs / connectors Taj can add (optional; ask her, don't assume)

Suggest these to Taj if the need arises — each is one command on her machine:

- **shadcn MCP** — pull registry components (incl. third-party registries) straight from a prompt, if a complex primitive is ever needed: `claude mcp add --transport http shadcn https://www.shadcn.io/api/mcp` (or the official `npx shadcn@latest mcp init --client claude`). Note: some registries (e.g. unlumen Pro items) are paid.
- **Playwright MCP** — lets you screenshot localhost and visually verify the sticky story and responsive breakpoints yourself instead of guessing: `claude mcp add playwright -- npx @playwright/mcp@latest`.
- **Context7 MCP** — live docs for GSAP/Tailwind v4 APIs so you never use stale syntax: `claude mcp add --transport http context7 https://mcp.context7.com/mcp`.
- **GitHub MCP or `gh` CLI** — create the repo, push, and open the Vercel/Pages deployment from the session.
- **Figma MCP** — only if Taj designs frames first and wants pixel-faithful translation. Not required for this build.

If none are connected, proceed without them — nothing above is a blocker.

## 11. Things you must NOT do
- No dark theme, no cosmic gradients, no particles, no Three.js, no cursor effects — that's the *other* portfolio concept, not this one.
- No stock photos, no fabricated testimonials, no fake logos strip.
- No copying Dia's copy, imagery, stickers, or brand assets — the inspiration is the design language (light, rounded, numbered story, toggles, human voice), never their content.
- Do not deploy or push anywhere without Taj's explicit go-ahead.
