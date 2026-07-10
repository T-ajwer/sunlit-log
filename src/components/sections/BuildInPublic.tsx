import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "../../lib/gsap";
import { STUDY_DAY, JOURNEY_LENGTH } from "../../lib/journey";

/*
  Build in Public (CLAUDE.md §Phase 3 / §SITE STRUCTURE). The 681-day run
  visualized as a logged-day streak: one cell per day, STUDY_DAY of them filled.
  Most folios show the finished thing; this one shows the run, which is the point.
  On scroll the progress bar grows and the filled days ripple in; under
  prefers-reduced-motion both are simply present. STUDY_DAY is hand-edited in
  lib/journey.ts, never computed from the calendar.
*/

const percent = Math.round((STUDY_DAY / JOURNEY_LENGTH) * 1000) / 10;
const days = Array.from({ length: JOURNEY_LENGTH }, (_, i) => i < STUDY_DAY);

export default function BuildInPublic() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const tl = gsap.timeline({
        scrollTrigger: { trigger: root.current, start: "top 70%", once: true },
      });
      tl.from("[data-bar]", { scaleX: 0, transformOrigin: "left center", duration: 1.1, ease: "expo.out" });
      tl.from(
        "[data-day='on']",
        { scale: 0, opacity: 0, transformOrigin: "center", duration: 0.5, ease: "back.out(2)", stagger: 0.012 },
        "-=0.8",
      );
    },
    { scope: root },
  );

  return (
    <section
      id="log"
      ref={root}
      aria-labelledby="log-title"
      className="border-t border-line px-6 py-28 md:px-12"
    >
      <div className="mx-auto w-full max-w-6xl">
        <div className="flex items-baseline gap-4 text-sm uppercase tracking-[0.3em] text-muted">
          <span className="tnum font-display">05</span>
          <span>Build in Public</span>
        </div>

        <div className="mt-8 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <h2 id="log-title" className="font-display text-ink">
            <span className="block text-[clamp(3rem,10vw,8rem)] font-semibold leading-[0.9]">
              Day {STUDY_DAY}
            </span>
            <span className="tnum mt-2 block text-2xl text-muted">
              of {JOURNEY_LENGTH}
            </span>
          </h2>
          <p className="max-w-[42ch] leading-relaxed text-muted">
            Most portfolios show the finished thing. This one shows the run. The
            log began 25 January 2026 and ends in 2028. I record the day, not the
            mood.
          </p>
        </div>

        <div className="mt-12">
          <div className="flex items-center justify-between text-xs uppercase tracking-[0.2em] text-muted">
            <span>Logged</span>
            <span className="tnum">
              {percent}% &middot; {STUDY_DAY}/{JOURNEY_LENGTH}
            </span>
          </div>
          <div className="mt-3 h-[3px] w-full overflow-hidden rounded-full bg-line">
            <div
              data-bar
              className="metallic h-full rounded-full"
              style={{ width: `${percent}%` }}
            />
          </div>
        </div>

        <div
          aria-hidden="true"
          className="mt-10 flex flex-wrap gap-[5px]"
        >
          {days.map((on, i) => (
            <span
              key={i}
              data-day={on ? "on" : "off"}
              className="h-2.5 w-2.5 rounded-[2px]"
              style={{
                background: on ? "var(--color-gold)" : "var(--color-surface2)",
                boxShadow: on ? "0 0 10px color-mix(in srgb, var(--color-gold) 55%, transparent)" : "none",
              }}
            />
          ))}
        </div>
        <p className="mt-6 text-sm text-muted">
          {STUDY_DAY} days logged, {JOURNEY_LENGTH - STUDY_DAY} to go.
        </p>
      </div>
    </section>
  );
}
