import { memo, useRef } from "react";
import {
  gsap,
  useGSAP,
  SplitText,
  prefersReducedMotion,
  EASE,
  DUR,
} from "../lib/gsap";
import { onIntroDone } from "../lib/intro";
import Clock from "./chrome/Clock";
import ScrollCue from "./chrome/ScrollCue";

/*
  Hero v2 (ACT2-MOTION.md §3, Taj approved Q3).

  Reveal: kinetic SplitText headline, built synchronously (no autoSplit; the two
  lines are forced by block spans) and played on the preloader's intro event,
  never via a re-rendering prop: the component is memoized so App state changes
  cannot re-reconcile the split DOM. Every tween is a from(), so content is
  fully present if JS never runs.

  Pin + slide-over (§3.2): on desktop the hero pins with pinSpacing:false for
  100vh while Ground I slides up over it (the Grounds are opaque bg-bg); the
  content dims/recedes on the same scrub. Mobile and reduced-motion keep the
  normal flow.

  Cursor-reactive field (§3.3, WOW #3): the field gradient is two oversized
  layers (160%, edges never exposed at a +-6% lean) that translate toward the
  cursor via quickTo, with a crimson-biased layer crossfading in as the cursor
  moves right (farm -> ring axis) and emerald leading on the left. Fine
  pointers only; touch and reduced-motion get the static field.
*/

const FIELD_A =
  "radial-gradient(130% 115% at 8% 100%, color-mix(in srgb, var(--color-emerald) 34%, transparent) 0%, color-mix(in srgb, var(--color-gold) 26%, transparent) 28%, color-mix(in srgb, var(--color-crimson) 20%, transparent) 50%, color-mix(in srgb, var(--color-cobalt) 12%, transparent) 66%, transparent 80%)";

const FIELD_B =
  "radial-gradient(130% 115% at 92% 100%, color-mix(in srgb, var(--color-crimson) 34%, transparent) 0%, color-mix(in srgb, var(--color-gold) 24%, transparent) 30%, color-mix(in srgb, var(--color-cobalt) 14%, transparent) 55%, transparent 78%)";

function Hero() {
  const root = useRef<HTMLElement>(null);
  const heading = useRef<HTMLDivElement>(null);
  const dim = useRef<HTMLDivElement>(null);
  const fieldWrap = useRef<HTMLDivElement>(null);
  const fieldB = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!heading.current || !root.current) return;

      // --- Intro reveal (plays once on the preloader handoff) ---
      if (!prefersReducedMotion()) {
        const split = SplitText.create(heading.current, {
          type: "chars, words",
          mask: "chars",
          aria: "none",
        });

        const tl = gsap.timeline({ paused: true });
        tl.from(split.chars, {
          yPercent: 118,
          duration: DUR.hero,
          ease: EASE.reveal,
          stagger: 0.028,
        });
        tl.from(
          "[data-hero-reveal]",
          {
            y: 22,
            opacity: 0,
            duration: DUR.reveal,
            ease: EASE.entrance,
            stagger: 0.09,
          },
          "-=0.9",
        );

        const off = onIntroDone(() => tl.play());
        // Revert split on cleanup; useGSAP reverts the tweens.
        return () => {
          off();
          split.revert();
        };
      }
    },
    { scope: root },
  );

  useGSAP(
    () => {
      const section = root.current;
      if (!section) return;

      const mm = gsap.matchMedia();
      mm.add(
        "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
        () => {
          // Pin + slide-over: Ground I scrolls up over the motionless hero while
          // the content recedes. pinSpacing:false is what lets the next section
          // overlap instead of being pushed down.
          if (dim.current) {
            gsap.to(dim.current, {
              opacity: 0.35,
              scale: 0.96,
              transformOrigin: "center center",
              ease: "none",
              scrollTrigger: {
                trigger: section,
                start: "top top",
                end: "+=100%",
                scrub: true,
                pin: true,
                pinSpacing: false,
              },
            });
          }

          // Cursor-reactive field, fine pointers only.
          const fine = window.matchMedia("(pointer: fine)").matches;
          if (!fine || !fieldWrap.current || !fieldB.current) return;

          const xTo = gsap.quickTo(fieldWrap.current, "x", {
            duration: 0.8,
            ease: "power3.out",
          });
          const yTo = gsap.quickTo(fieldWrap.current, "y", {
            duration: 0.8,
            ease: "power3.out",
          });
          const bTo = gsap.quickTo(fieldB.current, "opacity", {
            duration: 0.8,
            ease: "power3.out",
          });

          const onMove = (e: PointerEvent) => {
            const nx = e.clientX / window.innerWidth - 0.5;
            const ny = e.clientY / window.innerHeight - 0.5;
            xTo(nx * window.innerWidth * 0.12);
            yTo(ny * window.innerHeight * 0.12);
            // Right of center leans the field crimson (the ring); left stays
            // emerald-led (the farm).
            bTo(gsap.utils.clamp(0, 1, nx * 2) * 0.4);
          };

          window.addEventListener("pointermove", onMove, { passive: true });
          return () => window.removeEventListener("pointermove", onMove);
        },
      );
    },
    { scope: root },
  );

  return (
    <section
      id="top"
      ref={root}
      aria-label="Introduction"
      className="relative isolate flex min-h-screen flex-col overflow-hidden px-6 pb-8 pt-28 md:px-12"
    >
      <div
        ref={fieldWrap}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div
          className="absolute"
          style={{ inset: "-30%", filter: "blur(36px)", background: FIELD_A }}
        />
        <div
          ref={fieldB}
          className="absolute opacity-0"
          style={{ inset: "-30%", filter: "blur(36px)", background: FIELD_B }}
        />
      </div>

      <div ref={dim} className="flex flex-1 flex-col">
        <div className="flex items-start justify-between gap-6" data-hero-reveal>
          <p className="max-w-[44ch] text-base leading-relaxed text-muted md:text-lg">
            I build AI that works under frontier conditions: low data, low compute,
            low connectivity. Proven across agriculture, language, and sport in
            Pakistan.
          </p>
          <div className="hidden shrink-0 sm:block">
            <Clock />
          </div>
        </div>

        <div className="flex flex-1 flex-col justify-center py-10">
          <p
            data-hero-reveal
            className="mb-5 font-display text-lg tracking-tight text-chrome md:text-2xl"
          >
            AI you won&rsquo;t dread deploying.
          </p>

          <h1 className="sr-only">Ground Truth</h1>
          <div
            ref={heading}
            aria-hidden="true"
            className="font-display text-[clamp(3rem,15vw,11rem)] font-semibold leading-[0.86] tracking-[-0.02em] text-ink"
          >
            <span className="block">Ground</span>
            <span className="block">Truth</span>
          </div>

          <div
            data-hero-reveal
            aria-hidden="true"
            className="metallic mt-8 h-[2px] w-40 origin-left"
          />

          <p
            data-hero-reveal
            className="mt-8 max-w-[52ch] text-lg leading-relaxed text-muted"
          >
            ML under scarcity, in the domains I personally own the ground truth of:
            the farm, the language, the ring.
          </p>

          <div data-hero-reveal className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#work"
              data-magnetic
              className="rounded-pill bg-ink px-7 py-3.5 font-medium text-bg transition-colors hover:bg-chrome"
            >
              See the work
            </a>
            <a
              href="#language"
              data-magnetic
              className="rounded-pill border border-line px-7 py-3.5 font-medium text-ink transition-colors hover:border-chrome"
            >
              Read the label story
            </a>
          </div>
        </div>

        <div
          data-hero-reveal
          className="flex items-end justify-between gap-6 border-t border-line pt-6"
        >
          <ScrollCue />
          <p className="text-xs uppercase tracking-[0.3em] text-chrome">
            The farm &middot; the language &middot; the ring
          </p>
        </div>
      </div>
    </section>
  );
}

export default memo(Hero);
