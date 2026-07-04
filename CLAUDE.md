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

**Audience:** grad-school reviewers (EDISS 2028), researchers, freelance clients arriving from LinkedIn.
**Goal:** in 10 seconds, a visitor understands Taj ships real, measured work — and enjoys finding that out.

## 2. Design language (extracted from Dia — follow precisely)

### 2.1 Feel
Soft daylight. Generous whitespace. Rounded everything. One playful element per screen, never two. Copy written like a calm human, with one wink allowed per section. Marketing-site polish, personal-site warmth.

### 2.2 Tokens
```
--paper:   #F8F8F8   /* page background (Dia's exact theme color) */
--cloud:   #FFFFFF   /* cards */
--ink:     #16161A   /* primary text */
--stone:   #6E6E78   /* secondary text */
--iris:    #7C6CF0   /* single accent — soft violet */
--mint:    #BFF0E0   /* wash for imagery/blobs */
--peach:   #FFE1CF   /* wash for imagery/blobs */
--radius-card: 24px; --radius-pill: 999px;
--shadow-soft: 0 8px 30px rgba(22,22,26,0.07);
```
Rules: `--iris` is the ONLY saturated color for UI (links, toggles, one word per heading). `--mint`/`--peach` appear only as soft background washes/blobs behind visuals. No pure black, no gradients on text except one hero word.

### 2.3 Type
- Display: **Clash Display** 500/600 (Fontshare) — headings, tight tracking.
- Body: **Satoshi** 400/500 (Fontshare) — 1.05–1.1rem, line-height 1.65.
- Utility: **JetBrains Mono** — section numbers (01, 02…), metrics, chips.
- Headings are sentence case and conversational, Dia-style: "Taj reads between the fields", not "SELECTED WORK".

### 2.4 Motion (subtle > kinetic; this is not the dark version)
- GSAP + ScrollTrigger. Entrances only: 24–40px rise + fade, ≤0.8s, power3.out, small stagger.
- ONE signature scroll moment: the numbered feature story (§4, section 03) — left column of numbered text blocks; the right visual is pinned/sticky and cross-fades as each block scrolls past (exactly Dia's 01/02/03 pattern).
- Toggle switches animate with a soft spring when scrolled into view.
- Hover: cards lift 4px, shadow deepens. Nothing follows the cursor. No particles, no 3D.
- Full `prefers-reduced-motion` fallback: everything renders in final state.

### 2.5 The playful element
Dia has scream stickers; Taj gets **one hand-drawn-style sticker**: a small boxing glove or a flower with a sweatband (inline SVG, slight tilt, subtle wiggle on hover) pinned near the hero heading. One. Only.

## 3. Voice & copy rules
- Warm, plain, first person. Contractions welcome. One gentle joke per section max.
- No emojis. No "delve", "crucial", "seamless", "passionate". Real numbers only.
- Failures stay in the copy — honesty is the brand ("the model was never wrong; the label was").

## 4. Page structure (single page, in order)

1. **Nav** — name left; links: Work · Now · About · GitHub ↗. Pill hover states. Sticky, backdrop-blur on scroll.
2. **Hero** — eyebrow in mono: `FIELD LOG · DAY {n} OF 681 · FAISALABAD`. Heading: **"AI you won't dread deploying."** Subline: "I'm Taj — I build measured, honest AI systems for agriculture and low-resource languages, and I show my work in public. Every day." Buttons: `See the work` (iris pill) + `Read the paper story` (ghost). Sticker nearby. Soft mint/peach blobs behind. Day counter computed at runtime from start date **2026-01-25** (clamp 1–681, zero-padded).
3. **"Taj reads between the fields"** — THE Dia moment. Sticky-visual numbered story, three beats:
   - **01 · See the field** — KISSAN: offline-first XR with spatial memory for smallholder farmers; CV traffic-light crop signaling. Status chip: `Under review — IEEE ISMAR 2026, notification Jul 17`.
   - **02 · Hear the language** — Roman Urdu NLP: 150-sentence hand-built dataset → XLM-RoBERTa 82% → fine-tuning on a 134K corpus; negation failure ("nhi") diagnosed and documented.
   - **03 · Trust the numbers** — Agriculture Advisor: Random Forest 99.32% with SHAP; real Faisalabad climate data moves coffee viability 10%→39%.
   Each beat's visual: rounded card with soft wash + simple illustrative composition (CSS/SVG, no stock photos).
4. **Work grid** — "Built for how research actually goes." Six white rounded cards (KISSAN, Sentiment Analyzer, Agri Advisor, XLM-R fine-tune, Skin Classifier, Spam Detector): title, one-line summary, mono metric, status chip, live link where §5 has one.
5. **Now** — "Currently on the desk." Dia's privacy-toggle motif repurposed as an honest status board: rows with real toggle switches — `KISSAN review — On (until Jul 17)`, `XLM-R 134K fine-tune — On`, `Blender arc — On (from Jul 6)`, `Sleep schedule — Off`. The last one is the permitted joke.
6. **About** — short. Designer × engineer × boxer; agricultural family in Faisalabad is why KISSAN exists; EDISS 2028 target. One photo slot (rounded-3xl, soft shadow) with a neutral placeholder until Taj provides one.
7. **Footer** — "Ready for a better résumé?" → heading **"Show up daily. Measure honestly."** Links: GitHub · Hugging Face · LinkedIn · Email. Colophon: `© 2026 Tajwer Fatima · Day {n} of 681`.

## 5. Content inventory (the only permitted facts)

| Project | Metric | Status | Link |
|---|---|---|---|
| KISSAN — offline-first XR framework, spatial memory, smallholder farmers | 5-page IEEE paper | Under review, ISMAR 2026 XRMemory Wkshp (submitted Jul 1; notif Jul 17) | — |
| Roman Urdu Sentiment Analyzer | 82% acc, 150-sentence set | Deployed | huggingface.co/spaces/Tajwer/roman_urdu_sentiment |
| Pakistan Agriculture Advisor | 99.32% acc, SHAP, 22 crops | Deployed | github.com/T-ajwer/pakistan-agriculture-advisor |
| XLM-R fine-tune, 134K Roman Urdu corpus | 76.7% val acc (ep. 3); overfitting + negation findings | In progress | — |
| Skin Disease Classifier | 92% acc, 8 classes, 1% gap (from 33%) | Complete | — |
| Spam Detector | 98.83% acc, Naive Bayes + TF-IDF | Complete | — |

Profiles: GitHub `T-ajwer` · Hugging Face `Tajwer` · LinkedIn (ASK TAJ for exact URL before shipping footer).
Journey facts usable in copy: Day 22 — one corrected label = +15.67%; Day 9 — shuffle=False validation bug; 33%→1% generalization gap; Day 27 post — 5,000+ impressions.

## 6. Tech stack & scaffold

- **Vite + React 18 + TypeScript**, **Tailwind CSS v4** (`@tailwindcss/vite`), **GSAP 3 + ScrollTrigger**. No Three.js in this version. No component library by default — hand-build; shadcn/ui may be added via MCP only if a primitive is genuinely needed (dialog, tooltip).
- Structure: `src/components/{Nav,Hero,FeatureStory,WorkGrid,NowBoard,About,Footer,Sticker}.tsx`, `src/data/content.ts` (ALL §5 content lives here, typed), `src/lib/journey.ts` (day counter).
- Fonts via Fontshare/Google `<link>` in `index.html`, `display=swap`.
- Deploy target: Vercel. Provide `vercel.json` only if needed; static build otherwise.

## 7. Quality gates (check before declaring any milestone done)

- `npm run build` passes with zero TS errors.
- Lighthouse (mobile): Performance ≥ 90, A11y ≥ 95. LCP ≤ 2.0s (light sites have no excuse).
- Contrast: `--stone` on `--paper` ≥ 4.5:1 at body size (verify; darken if not).
- Keyboard: all interactive elements focusable, visible focus ring (2px `--iris`, offset 3).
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
