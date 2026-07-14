import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "../../lib/gsap";

/*
  Hero scroll cue. A single line travels down its track on a soft loop. The loop
  is the only ambient motion on the page; under prefers-reduced-motion it holds
  still and the label alone carries the affordance.
*/

export default function ScrollCue() {
  const root = useRef<HTMLAnchorElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.to("[data-cue-line]", {
        yPercent: 220,
        opacity: 0,
        duration: 1.6,
        ease: "power2.in",
        repeat: -1,
        repeatDelay: 0.2,
      });
    },
    { scope: root },
  );

  return (
    <a
      ref={root}
      href="#farm"
      // Chrome, not muted: this label sits in the field gradient's brightest
      // corner, where muted dips below AA for small text.
      className="flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-chrome transition-colors hover:text-ink"
    >
      <span
        aria-hidden="true"
        className="relative block h-8 w-[1px] overflow-hidden bg-line"
      >
        <span
          data-cue-line
          className="absolute inset-x-0 top-0 block h-3 bg-chrome"
        />
      </span>
      Scroll
    </a>
  );
}
