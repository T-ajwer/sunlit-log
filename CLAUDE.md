# CLAUDE.md — Portfolio "Ground Truth" build brief

> **How to use this file:** Place at the repo root as `CLAUDE.md`. To start, tell Claude Code:
> *"Read CLAUDE.md fully, then begin Phase 0. Work one phase at a time and stop for my review at each phase gate."*
> Build incrementally. Do not scaffold the whole site in one shot.

---

## MISSION

Build a single-page, cinematic, motion-driven personal portfolio for **Tajwer Fatima** — an ML engineer whose work lives in three domains she personally owns the ground truth of: **the farm, the language, the ring**. The site must feel like a moving, saturated, confident *experience* — bold display type, scroll-choreographed reveals, one signature 3D/kinetic moment — while staying fast and accessible. Target: Awwwards Honorable Mention floor, Site of the Day ceiling.

**Aesthetic north star:** the boldness and saturated color of Pakistani truck art, executed with the discipline of a research engineer. Cinematic, NOT decorative. Confident, NOT cluttered.

---

## SKILLS — invoke these explicitly

You have three skills. Use them deliberately, not passively:

- **`impeccable`** — apply to ALL code. Every file typed, no `any`, no dead code, no commented-out blocks, no console noise in production. Components small and single-purpose. Semantic HTML. Clean git history. If something feels hacky, stop and do it right.
- **`taste`** — apply at EVERY aesthetic decision point. Do not default to generic. Specifically invoke `taste` when choosing: exact spacing/rhythm, type scale, easing curves, color balance per chapter, motion timing, hover states, and any "how bold is too bold" call. When in doubt between two options, run them through `taste` and pick the one with more intention.
- **`gstack`** — apply to ALL GSAP/animation work. Timeline structure, ScrollTrigger patterns, cleanup, performance-safe animation, stagger orchestration. Every scroll scene goes through `gstack`.

At each phase, name which skill(s) you're leaning on and why.

---

## NON-NEGOTIABLES (hard constraints — never violate)

1. **Performance is 30% of the score. Do not tank it.** Enforce the budget in §PERFORMANCE. If a cinematic idea can't hit the budget, find a lighter way to achieve the same feeling — don't ship the heavy version.
2. **Accessibility is required, not optional.** Keyboard-navigable, visible focus, semantic landmarks, alt text on everything (yes, the art too), WCAG AA contrast on all text, `prefers-reduced-motion` honored with a graceful fallback.
3. **Keep the identity.** Do NOT genericize this into a dark-mode agency clone. The specificity (Pakistan, agri-ML, Roman Urdu, boxing, farm) IS the creative differentiator. Truck-art DNA stays; it just gets expressed cinematically, not as a cute sticker.
4. **Real content only.** Use the facts in §CONTENT. Do not invent bio details, numbers, or project outcomes. If a field is marked `[Taj: ...]`, leave a clear placeholder and flag it — never fabricate.
5. **Ask before irreversible or ambiguous calls.** See §WHEN-TO-ASK.

---

## TECH STACK (locked — do not re-litigate)

- **Base:** Vite + React + TypeScript + Tailwind (already in place — keep it).
- **Smooth scroll:** Lenis (`lenis`).
- **Scroll choreography + animation:** GSAP + ScrollTrigger. Use the React integration `@gsap/react` and its `useGSAP()` hook for all animation setup/cleanup — do NOT hand-roll `useEffect`/`useLayoutEffect` for GSAP. 
  - **GSAP is now 100% free including all former Club plugins** (SplitText, ScrollTrigger, ScrollSmoother, Flip, DrawSVG, MorphSVG, etc.), free for commercial use. Use them freely.
  - Use **SplitText** for kinetic headlines. It was rewritten with screen-reader accessibility baked in and an `autoSplit`/`onSplit()` pattern for responsive re-splitting — always build your tweens inside the `onSplit()` callback so animations survive re-splits on resize/font-load.
- **Component/state transitions:** Framer Motion (`motion` / motion.dev) for mount/unmount and route-like overlay transitions. Use GSAP for scroll scenes, Framer Motion for component state — don't mix the two on the same element.
- **3D (single signature moment only):** React Three Fiber (`@react-three/fiber` + `@react-three/drei`). One well-executed 3D moment beats five mediocre ones. Lazy-load it; never block first paint.
- **Custom cursor:** subtle, reactive, magnetic on interactive elements. Respect reduced-motion (disable magnetism).
- **Deploy:** Vercel. Set a custom domain (kill the `sunlit-log` slug).

---

## ART DIRECTION

### Palette (starting tokens — refine with `taste`)
Dark, warm base so saturated color glows like painted chrome. Define as CSS variables:

```css
--bg:        #0B0A08;  /* warm near-black, NOT pure black */
--surface:   #14110C;
--chrome:    #C7CBD1;  /* steel/chrome accents + metallic gradients */
--cobalt:    #1E5BFF;
--emerald:   #0FB07A;  /* farm / "healthy" diagnostic */
--gold:      #E8B23A;  /* "caution" diagnostic */
--crimson:   #E0233A;  /* ring / "alert" diagnostic */
--turquoise: #16C7C0;
--ink:       #F4F1EA;  /* text on dark */
/* magenta is optional and MINOR — not the brand accent. The old rani-pink-as-hero is retired. */
```

Use **2–3 chroma colors per chapter**, not all at once. Farm → emerald/gold/crimson (the green→yellow→red diagnostic motif). Language → cobalt/chrome/ink. Ring → crimson/gold/chrome. Add chrome/gold **metallic gradients** on ornament and type accents — this is what makes truck art read as rich rather than flat. Subtle film grain over the whole site.

### Typography
- **Display (headlines):** a bold, characterful variable font. Candidates for `taste` to choose between: Clash Display, PP Neue Montreal, Author, or a more expressive display face. Must feel confident at 8–20vw. Animate weight/width on scroll where it earns it.
- **Body:** Switzer (keep — Swiss discipline is good at the body level).
- **Urdu:** Noto Nastaliq Urdu — animated, not static (see §WOW).

### Motion conventions
- Hero sequences: 1.2–1.8s. Section reveals: 0.6–1.0s. Micro-interactions: 0.2–0.4s. Stagger: 0.05–0.1s.
- Easing: GSAP `power3`/`power4`/`expo` for entrances; custom cubic-beziers via `taste` for signature moments. No default linear/ease.
- Every animation must justify itself: does it serve the story, or just decorate? Cut decoration.

---

## CONTENT (real — use verbatim facts; do not invent)

**Name / brand:** Tajwer Fatima ("Taj"). Concept name for the site: **Ground Truth**.
**Tagline (keep — it's good):** "AI you won't dread deploying."
**Positioning line:** ML under scarcity, in the domains I personally own the ground truth of — the farm, the language, the ring.
**Who:** 4th-semester BS Artificial Intelligence, University of Agriculture Faisalabad (UAF), Pakistan. CGPA 3.5. Farmer's daughter from Faisalabad (family land: rice, cotton, maize, mango). National-level competitive boxer (Bronze Medal, 2025). Design Lead, Rotaract UAF.
**Journey counter:** "Day XX of 681" — currently **Day 32** (Taj updates this value; do NOT compute it from a date — it's her logged study-day count, not elapsed calendar days). Journey began 25 Jan 2026, targeting EDISS Erasmus Mundus 2028.

**Projects:**

1. **KISSAN** *(hero project)* — a three-layer XR framework for agriculture: Computer Vision + Spatial Memory + NLP. Baselines: Random Forest crop advisor **99.32%**, XLM-RoBERTa sentiment **82%**. Paper submitted to the **IEEE ISMAR 2026 XRMemory workshop** (submitted 1 Jul 2026; notification 17 Jul). Frame as: research-grade work from a 4th-semester undergrad. Render Urdu wordmark "کسان" as kinetic Nastaliq art.
2. **Roman Urdu Sentiment Analyzer** — XLM-RoBERTa, 82% on a small hand-labeled dataset. Two signature findings to feature: (a) fixing **one** mislabeled sentence produced a **+15.67%** accuracy jump — "the model was never wrong, the label was"; (b) the negation finding — "nhi" functions as a *reverser*, not a negative signal. **Live demo:** https://huggingface.co/spaces/Tajwer/roman_urdu_sentiment
3. **Pakistan Agriculture Advisor** — Random Forest crop recommender (99.32%). Signature finding: with real Faisalabad climate data, Coffee confidence shifted **10% → 39%**; SHAP confirmed Humidity + Nitrogen as top drivers (mirrors Brazil's coffee climate). `[Taj: MIGRATE this demo from Streamlit to Hugging Face Spaces before launch — a Streamlit cold-start on jury day is a self-inflicted loss. Link the HF Space here once live.]`
4. *(Supporting, optional)* Spam detector 98.83% (Naive Bayes); DCN "KISSAN Emergency Alert" VLAN IoT network in Cisco Packet Tracer, 0% packet loss.

**Links:**
- LinkedIn: https://linkedin.com/in/tajwer-fatima-71822130b
- GitHub: https://github.com/T-ajwer
- Hugging Face: https://huggingface.co/Tajwer
- Email: `[tajwerfatima78@gmail.com]`

---

## SITE STRUCTURE (the chaptered scroll)

1. **Preloader** — counter 00→100, brand mark assembling from strokes. ≤1.8s perceived.
2. **Hero** — full-bleed. Name + "Ground Truth" + positioning line. Live **Faisalabad clock** + timezone (Monolith-style). **Sound toggle** (off by default, clearly labeled). Scroll cue.
3. **Ground I — The Farm** — agri-ML. KISSAN + crop advisor + coffee/SHAP finding. Soil/cotton texture; green→yellow→red diagnostic motif.
4. **Ground II — The Language** — Roman Urdu NLP. The "nhi" finding + the +15.67% relabel story. **Kinetic Nastaliq** set piece is the hero visual here.
5. **Ground III — The Ring** — boxing + annotation-authority framing + pose/motion ambitions. Fastest, most aggressive motion in the site.
6. **Selected Work** — project grid/gallery, hover reveals in truck-art chroma, links to live HF demos.
7. **Build in Public** — "Day 32 of 681" visualized (streak strip / progress arc / live counter). Differentiator — most folios don't have this.
8. **About / Contact** — short, human, one clear CTA. Copy stays in Taj's voice.

Keep it single-page; project details can open as overlays/modals rather than separate routes.

---

## BUILD PHASES (stop at each gate for review)

**Phase 0 — Foundation**
- Confirm/upgrade the Vite+React+TS+Tailwind base. Install: `lenis`, `gsap`, `@gsap/react`, `framer-motion`. (R3F only when Phase 4 needs it.)
- Set up CSS variable tokens (§ART DIRECTION), font loading (subset + `font-display: swap`), Lenis smooth scroll, a global GSAP context, and the `prefers-reduced-motion` switch at the root.
- Build the section skeleton (empty chapters, correct scroll length) with semantic landmarks.
- Gate: clean build, no console errors, Lenis scrolling, reduced-motion switch wired. *(Skills: `impeccable`.)*

**Phase 1 — Hero + shell**
- Preloader, hero layout, kinetic display type (SplitText), live Faisalabad clock, sound toggle (no autoplay), custom cursor, nav.
- Gate: hero feels bold and lands in <2.5s LCP. *(Skills: `gstack`, `taste`.)*

**Phase 2 — The three Grounds**
- Pinned ScrollTrigger scenes for Farm / Language / Ring. Each leads with its signature number and choreographs headline + finding + visual on scroll.
- Gate: all three scenes scrub smoothly at 60fps on a mid-range Android. *(Skills: `gstack`, `taste`.)*

**Phase 3 — Work + Build-in-Public + About/Contact**
- Project gallery with hover reveals + demo links; the Day-32-of-681 visualization; about/contact with working CTA.
- Gate: all links resolve, demos open, contact works. *(Skills: `impeccable`, `taste`.)*

**Phase 4 — Signature moments (pick 2–3 from §WOW), then polish**
- Implement the kinetic Nastaliq piece + one more wow moment (+ optional R3F moment, lazy-loaded).
- Full accessibility pass, mobile pass, performance pass to budget.
- Gate: §DEFINITION-OF-DONE fully green. *(Skills: all three.)*

---

## MOTION SYSTEM

- One shared GSAP context; register plugins once. Use `useGSAP()` for setup + automatic cleanup.
- ScrollTrigger for all scroll scenes; pin + scrub for chapter set-pieces. Scope selectors carefully; refresh on resize.
- SplitText headlines built inside `onSplit()` so they survive responsive re-splits.
- Use `gsap.matchMedia()` to ship a lighter motion set on mobile and a reduced/near-static set under `prefers-reduced-motion`.
- Never animate layout-thrashing properties in scroll loops; prefer transforms/opacity. Will-change used sparingly.

---

## WOW MOMENTS (pick 2–3, execute flawlessly)

1. **Kinetic Nastaliq** *(required keeper)* — "کسان" / Urdu type that stroke-draws or assembles as you scroll into Ground II (SVG path draw or SplitText on the Nastaliq). This is the signature; make it perfect and accessible (real text + `aria-label`, animation is decorative layer only).
2. **A hidden interaction** (Ning-Huang energy) — a truck-art easter egg: e.g., a horn honk tied to the sound toggle, a hidden phool-patti bloom, or a "farm mode" Konami code. One, done well.
3. **A live/reactive hero** — cursor-reactive soil/heat-haze field (R3F shader) OR clock-driven lighting. Optional; only if it hits the perf budget.

Memorable > comprehensive. Three flawless moments beat ten half-finished ones.

---

## PERFORMANCE (measurable — do not ship until met)

- **LCP < 2.5s**, **CLS ≈ 0**, TTI reasonable on mid-range mobile + throttled 4G.
- Images: **AVIF/WebP**, correctly sized, lazy-loaded below the fold.
- Video (if any): compressed hard, poster frames, no autoplay-with-audio.
- Code-split by chapter; dynamic-import the 3D and any heavy libs.
- Fonts subset; only ship the Nastaliq glyphs actually used.
- **Lighthouse ≥ 90 on Performance AND Accessibility** before any Awwwards submission.
- Toggle heavy MCP/browser tools off when not verifying (they're token-heavy).

---

## ACCESSIBILITY & MOBILE

- Design the mobile scroll deliberately — do not just shrink desktop. Test on a real mid-range Android (Taj's device), not only a simulator.
- Keyboard nav, visible focus rings, semantic landmarks, skip-to-content.
- Alt text on all imagery/art. Decorative-only motion marked `aria-hidden`.
- WCAG AA contrast on every text/background pairing (saturated-on-dark can fail — check each).
- `prefers-reduced-motion`: fades/instant instead of parallax; the site must be fully usable and still handsome with motion off.
- Sound off by default; never autoplay audio.

---

## WHEN-TO-ASK (check with Taj before doing any of these)

- Choosing/deploying a custom domain, or changing DNS/hosting settings.
- Anything that spends money or creates external accounts.
- Deleting or force-pushing over existing work.
- Big art-direction departures from this brief (e.g., changing the core concept, palette direction, or dropping a chapter).
- Committing anything with a real email/personal contact detail — confirm the value first.
- If a `[Taj: ...]` placeholder blocks progress, ask rather than inventing content.

Otherwise: proceed autonomously within the brief, and show your work at each phase gate.

---

## DEFINITION OF DONE (pre-submission checklist)

- [ ] Custom domain live, HTTPS, no `sunlit-log` slug.
- [ ] All live demos up and awake (Pakistan Agriculture Advisor migrated off Streamlit → HF Spaces).
- [ ] Lighthouse ≥ 90 Performance **and** Accessibility.
- [ ] Flawless on real Android + iOS Safari; `prefers-reduced-motion` path verified.
- [ ] Cold load on throttled 4G: hero visible fast, no layout shift.
- [ ] Full spelling/typo pass (confirm the old "Potrait" → "Portrait" fix landed).
- [ ] OG image (1200×630) set — this is what shows when the Awwwards feature gets shared.
- [ ] Cross-browser: Chrome, Safari, Firefox.
- [ ] Nastaliq renders correctly on all target devices.
- [ ] Every animation justified; decorative-only motion cut or `aria-hidden`.
- [ ] All `[Taj: ...]` placeholders resolved.

---

## RECOMMENDED MCP SETUP (optional — see chat for full reasoning)

You do **not** strictly need any MCP to build this. If enabling any, keep it to 2–3 (each server costs context):
- **Context7** — live, version-specific docs for React/Tailwind/GSAP/Motion/R3F. Prevents outdated-API code. Highest value. `claude mcp add context7 -- npx -y @upstash/context7-mcp`
- **Playwright MCP** (Microsoft) — open the running site and verify/iterate on the real rendered UI + motion. Token-heavy; toggle off when idle. `claude mcp add playwright -- npx @playwright/mcp@latest`
- **Chrome DevTools MCP** (optional) — measure LCP/CLS/Core Web Vitals to actually hit the perf gate. `github.com/ChromeDevTools/chrome-devtools-mcp`

Stick to vendor-maintained servers only.
