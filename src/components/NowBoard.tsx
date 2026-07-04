import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion, ENTRANCE } from "../lib/gsap";
import { nowRows, nowSection } from "../data/content";

export default function NowBoard() {
  const scope = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.from("[data-now-head], [data-now-card]", {
        ...ENTRANCE,
        stagger: 0.1,
        scrollTrigger: { trigger: scope.current, start: "top 75%", once: true },
      });
      // toggles land with a soft spring when the board scrolls into view (§2.4)
      gsap.from("[data-knob-on]", {
        left: 4,
        duration: 0.65,
        ease: "back.out(2.5)",
        stagger: 0.09,
        scrollTrigger: { trigger: "[data-now-card]", start: "top 78%", once: true },
      });
    },
    { scope },
  );

  return (
    <section ref={scope} id="now" aria-label="Currently on the desk" className="px-5 pt-28 sm:px-8">
      <div className="mx-auto max-w-3xl">
        <header data-now-head className="max-w-2xl">
          <p className="font-mono text-[0.72rem] font-medium uppercase tracking-[0.22em] text-iris">
            Now
          </p>
          <h2 className="mt-4 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
            {nowSection.heading}
          </h2>
          <p className="mt-4 text-lg text-stone">{nowSection.intro}</p>
        </header>

        <ul data-now-card className="mt-12 rounded-card bg-cloud p-2 shadow-soft sm:p-3">
          {nowRows.map((row, i) => (
            <li
              key={row.label}
              className={`flex items-center justify-between gap-4 px-4 py-5 sm:px-6 ${
                i > 0 ? "border-t border-ink/5" : ""
              }`}
            >
              <div className="min-w-0">
                <p className="font-medium">{row.label}</p>
                {row.note && (
                  <p className="mt-0.5 font-mono text-xs text-stone">{row.note}</p>
                )}
              </div>
              <div className="flex flex-none items-center gap-3">
                <span className="font-mono text-xs text-stone">{row.on ? "On" : "Off"}</span>
                <span
                  aria-hidden="true"
                  className={`relative inline-block h-7 w-12 rounded-pill transition-colors ${
                    row.on ? "bg-iris" : "bg-ink/15"
                  }`}
                >
                  <span
                    {...(row.on ? { "data-knob-on": true } : {})}
                    className={`absolute top-1 h-5 w-5 rounded-full bg-cloud shadow-soft ${
                      row.on ? "left-[22px]" : "left-1"
                    }`}
                  />
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
