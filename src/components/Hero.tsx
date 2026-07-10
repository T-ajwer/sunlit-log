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
  Hero (CLAUDE.md §SITE STRUCTURE). The kinetic display headline uses SplitText,
  built inside onSplit() so the reveal survives the Clash Display font load and
  resize re-splits. The reveal timeline is created PAUSED on mount and played when
  the preloader hands off (intro event), never via a re-render — the component is
  memoized so App state changes cannot re-reconcile the split headline. Under
  prefers-reduced-motion nothing is hidden or animated, and because every tween is
  a from(), the content is fully present even if JS never runs.
*/

function Hero() {
  const root = useRef<HTMLElement>(null);
  const heading = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion() || !heading.current) return;

      // Split synchronously (no autoSplit): the two lines are forced by the block
      // spans, not font metrics, so async re-splitting is unnecessary and its
      // observers are what fought React's reconciler. useGSAP scopes and reverts
      // the tweens; we revert the split itself on cleanup.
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
      {/* Field gradient: ONE cohesive warm field (not scattered spots), centered
          off-screen bottom-left so only a continuous soft wash shows, blending the
          farm's green -> gold -> red diagnostic through a single blurred field.
          Dark adaptation of the "field gradient" reference. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          filter: "blur(36px)",
          background:
            "radial-gradient(130% 115% at 8% 100%, color-mix(in srgb, var(--color-emerald) 34%, transparent) 0%, color-mix(in srgb, var(--color-gold) 26%, transparent) 28%, color-mix(in srgb, var(--color-crimson) 20%, transparent) 50%, color-mix(in srgb, var(--color-cobalt) 12%, transparent) 66%, transparent 80%)",
        }}
      />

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
        <p className="text-xs uppercase tracking-[0.3em] text-muted">
          The farm &middot; the language &middot; the ring
        </p>
      </div>
    </section>
  );
}

export default memo(Hero);
