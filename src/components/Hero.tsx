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
  Hero v3 (Taj, Jul 10): the unpainted truck panel. The hero is light steel with
  NO color until the visitor moves: cursor movement (or a finger drag on touch)
  paints a fading chroma trail behind it on a 2D canvas, emerald on the farm
  side blending through gold to crimson on the ring side. Each frame washes a
  translucent steel veil over the canvas so the paint dissolves like a trail.
  Reduced motion: no canvas, calm plain steel. Content ink is charcoal on the
  light panel; the exclusion nav and difference cursor flip automatically.

  Reveal: kinetic SplitText headline played on the preloader's intro event,
  never via a re-rendering prop (component memoized; SplitText DOM must not be
  re-reconciled). Pin + slide-over (desktop): the hero pins for 100vh while
  Ground I slides up over it and the content recedes.
*/

const STEEL: [number, number, number] = [215, 218, 223];
// farm -> ring axis: emerald through gold to crimson
const TRAIL_STOPS: [number, number, number][] = [
  [15, 176, 122],
  [232, 178, 58],
  [224, 35, 58],
];

function trailColor(t: number): [number, number, number] {
  const clamped = Math.min(1, Math.max(0, t));
  const seg = clamped < 0.5 ? 0 : 1;
  const local = (clamped - seg * 0.5) / 0.5;
  const a = TRAIL_STOPS[seg];
  const b = TRAIL_STOPS[seg + 1];
  return [
    Math.round(a[0] + (b[0] - a[0]) * local),
    Math.round(a[1] + (b[1] - a[1]) * local),
    Math.round(a[2] + (b[2] - a[2]) * local),
  ];
}

function Hero() {
  const root = useRef<HTMLElement>(null);
  const heading = useRef<HTMLDivElement>(null);
  const dim = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useGSAP(
    () => {
      if (!heading.current || !root.current) return;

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

      // Paint trail: every pointer (mouse AND touch) on every size, motion
      // permitting. Pointer events cover touch drags; pointerdown paints the
      // first tap before any movement.
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const cv = canvas.current;
        const ctx2d = cv?.getContext("2d");
        if (!cv || !ctx2d) return;

        const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
        const prime = () => {
          cv.width = section.clientWidth * dpr;
          cv.height = section.clientHeight * dpr;
          ctx2d.fillStyle = `rgb(${STEEL[0]},${STEEL[1]},${STEEL[2]})`;
          ctx2d.fillRect(0, 0, cv.width, cv.height);
        };
        prime();

        let stamps: { x: number; y: number; c: [number, number, number] }[] = [];
        const onPointer = (e: PointerEvent) => {
          const rect = section.getBoundingClientRect();
          stamps.push({
            x: (e.clientX - rect.left) * dpr,
            y: (e.clientY - rect.top) * dpr,
            c: trailColor(e.clientX / window.innerWidth),
          });
          if (stamps.length > 40) stamps = stamps.slice(-40);
        };

        const radius = 110 * dpr;
        const tick = () => {
          // steel veil: old paint dissolves toward the panel each frame
          ctx2d.fillStyle = `rgba(${STEEL[0]},${STEEL[1]},${STEEL[2]},0.06)`;
          ctx2d.fillRect(0, 0, cv.width, cv.height);
          for (const s of stamps) {
            const grad = ctx2d.createRadialGradient(s.x, s.y, 0, s.x, s.y, radius);
            grad.addColorStop(0, `rgba(${s.c[0]},${s.c[1]},${s.c[2]},0.5)`);
            grad.addColorStop(1, `rgba(${s.c[0]},${s.c[1]},${s.c[2]},0)`);
            ctx2d.fillStyle = grad;
            ctx2d.beginPath();
            ctx2d.arc(s.x, s.y, radius, 0, Math.PI * 2);
            ctx2d.fill();
          }
          stamps = [];
        };

        gsap.ticker.add(tick);
        section.addEventListener("pointermove", onPointer, { passive: true });
        section.addEventListener("pointerdown", onPointer, { passive: true });
        window.addEventListener("resize", prime);
        return () => {
          gsap.ticker.remove(tick);
          section.removeEventListener("pointermove", onPointer);
          section.removeEventListener("pointerdown", onPointer);
          window.removeEventListener("resize", prime);
        };
      });

      // Pin + slide-over (desktop): Ground I scrolls up over the motionless
      // hero while the content recedes.
      mm.add(
        "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
        () => {
          if (!dim.current) return;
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
      className="relative isolate flex min-h-screen flex-col overflow-hidden bg-steel px-6 pb-8 pt-28 md:px-12"
    >
      <canvas
        ref={canvas}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 h-full w-full"
      />

      <div ref={dim} className="flex flex-1 flex-col">
        <div className="flex items-start justify-between gap-6" data-hero-reveal>
          <p className="max-w-[44ch] text-base leading-relaxed text-charcoal-soft md:text-lg">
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
            className="mb-5 font-display text-lg tracking-tight text-charcoal md:text-2xl"
          >
            AI you won&rsquo;t dread deploying.
          </p>

          <h1 className="sr-only">Ground Truth</h1>
          <div
            ref={heading}
            aria-hidden="true"
            className="font-display text-[clamp(3rem,15vw,11rem)] font-semibold leading-[0.86] tracking-[-0.02em] text-charcoal"
          >
            <span className="block">Ground</span>
            <span className="block">Truth</span>
          </div>

          <div
            data-hero-reveal
            aria-hidden="true"
            className="mt-8 h-[2px] w-40 origin-left bg-charcoal/60"
          />

          <p
            data-hero-reveal
            className="mt-8 max-w-[52ch] text-lg leading-relaxed text-charcoal-soft"
          >
            ML under scarcity, in the domains I personally own the ground truth of:
            the farm, the language, the ring.
          </p>

          <div data-hero-reveal className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#work"
              data-magnetic
              className="rounded-pill bg-charcoal px-7 py-3.5 font-medium text-cream transition-colors hover:bg-bg"
            >
              See the work
            </a>
            <a
              href="#language"
              data-magnetic
              className="rounded-pill border border-charcoal/30 px-7 py-3.5 font-medium text-charcoal transition-colors hover:border-charcoal"
            >
              Read the label story
            </a>
          </div>
        </div>

        <div
          data-hero-reveal
          className="flex items-end justify-between gap-6 border-t border-charcoal/20 pt-6"
        >
          <ScrollCue />
          <p className="text-xs uppercase tracking-[0.3em] text-charcoal-soft">
            The farm &middot; the language &middot; the ring
          </p>
        </div>
      </div>
    </section>
  );
}

export default memo(Hero);
