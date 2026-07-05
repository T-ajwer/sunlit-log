import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion, ENTRANCE } from "../lib/gsap";
import { nowRows, nowSection } from "../data/content";
import SplitWords from "./SplitWords";

export default function NowBoard() {
  const scope = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.from("[data-now-head] [data-word]", {
        yPercent: 110,
        ease: "none",
        stagger: 0.06,
        scrollTrigger: {
          trigger: "[data-now-head]",
          start: "top 92%",
          end: "top 55%",
          scrub: true,
        },
      });
      gsap.from("[data-now-card]", {
        ...ENTRANCE,
        scrollTrigger: { trigger: "[data-now-card]", start: "top 80%", once: true },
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
    <section ref={scope} id="now" aria-label="Currently on the desk" className="px-5 pt-32 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <header data-now-head className="max-w-3xl">
          <h2 className="font-display text-[9.5vw] font-extrabold leading-[0.95] tracking-[-0.03em] sm:text-[7vw] xl:text-[6.5rem]">
            <SplitWords text={nowSection.heading} accent={nowSection.accentWord} />
          </h2>
          <p className="mt-6 text-lg text-stone">{nowSection.intro}</p>
        </header>

        <ul data-now-card className="mx-auto mt-12 max-w-3xl rounded-card bg-cloud p-2 shadow-soft sm:p-3">
          {nowRows.map((row, i) => (
            <li
              key={row.label}
              className={`flex items-center justify-between gap-4 px-4 py-5 sm:px-6 ${
                i > 0 ? "border-t border-ink/5" : ""
              }`}
            >
              <div className="min-w-0">
                <p className={row.big ? "text-lg font-bold" : "font-medium"}>{row.label}</p>
                {row.note && (
                  <p className="mt-0.5 font-mono text-xs text-stone">{row.note}</p>
                )}
              </div>
              <div className="flex flex-none items-center gap-3">
                <span className="font-mono text-xs text-stone">{row.on ? "On" : "Off"}</span>
                <span
                  aria-hidden="true"
                  className={`relative inline-block rounded-pill transition-colors ${
                    row.big ? "h-10 w-[4.25rem]" : "h-7 w-12"
                  } ${row.on ? "bg-rani" : "bg-ink/15"}`}
                >
                  <span
                    {...(row.on ? { "data-knob-on": true } : {})}
                    className={`absolute rounded-full bg-cloud shadow-soft ${
                      row.big
                        ? `top-1 h-8 w-8 ${row.on ? "left-[30px]" : "left-1"}`
                        : `top-1 h-5 w-5 ${row.on ? "left-[22px]" : "left-1"}`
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
