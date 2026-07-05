import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion, ENTRANCE } from "../lib/gsap";
import { caseStudy } from "../data/content";
import SplitWords from "./SplitWords";

export default function CaseStudy() {
  const scope = useRef<HTMLElement>(null);
  const { chart } = caseStudy;

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      // headline + lesson line: words scrubbed into place on entry (§2.4)
      gsap.utils.toArray<HTMLElement>("[data-split]", scope.current!).forEach((el) => {
        gsap.from(el.querySelectorAll("[data-word]"), {
          yPercent: 110,
          ease: "none",
          stagger: 0.05,
          scrollTrigger: { trigger: el, start: "top 92%", end: "top 55%", scrub: true },
        });
      });

      gsap.from("[data-rise]", {
        ...ENTRANCE,
        stagger: 0.09,
        scrollTrigger: { trigger: "[data-case-body]", start: "top 78%", once: true },
      });

      // chart bars grow once on entry — scaleX, not width
      gsap.from("[data-bar]", {
        scaleX: 0,
        transformOrigin: "left center",
        duration: 1,
        ease: "power3.out",
        stagger: 0.18,
        scrollTrigger: { trigger: "[data-chart]", start: "top 80%", once: true },
      });

      // metrics count up once on first view
      gsap.utils.toArray<HTMLElement>("[data-count]", scope.current!).forEach((el) => {
        const end = parseFloat(el.dataset.count!);
        const state = { v: 0 };
        gsap.to(state, {
          v: end,
          duration: 1.2,
          ease: "power2.out",
          onUpdate: () => {
            el.textContent = `${state.v.toFixed(2)}%`;
          },
          scrollTrigger: { trigger: el, start: "top 85%", once: true },
        });
      });

      // screenshot parallax inside its rounded mask (±20px)
      gsap.fromTo(
        "[data-parallax]",
        { y: -14 },
        {
          y: 14,
          ease: "none",
          scrollTrigger: {
            trigger: "[data-case-figure]",
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        },
      );
    },
    { scope },
  );

  const rows = [
    { label: chart.beforeLabel, value: chart.before, fill: "bg-ink/20" },
    { label: chart.afterLabel, value: chart.after, fill: "bg-rani" },
  ];

  return (
    <section
      ref={scope}
      id={caseStudy.id}
      aria-label="Case study: the label was wrong"
      className="px-5 pt-32 sm:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <p className="font-mono text-[0.72rem] font-medium uppercase tracking-[0.22em] text-stone sm:text-xs">
          {caseStudy.kicker}
        </p>
        <h2
          data-split
          className="mt-5 max-w-[16ch] font-display text-[9.5vw] font-extrabold leading-[0.95] tracking-[-0.03em] sm:text-[7vw] xl:text-[6.5rem]"
        >
          <SplitWords text={caseStudy.heading} accent="label" />
        </h2>

        <div data-case-body className="mt-14 grid gap-12 lg:grid-cols-[3fr_2fr] lg:gap-16">
          <div className="max-w-prose">
            {caseStudy.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 24)} data-rise className="mt-5 text-stone first:mt-0">
                {paragraph}
              </p>
            ))}
            <p data-rise className="mt-7 text-lg font-medium">
              {caseStudy.closing}
            </p>
          </div>

          <div className="space-y-6">
            <div data-rise data-chart className="rounded-card bg-cloud p-6 shadow-soft sm:p-7">
              <div className="space-y-6">
                {rows.map((row) => (
                  <div key={row.label}>
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="font-mono text-[0.7rem] uppercase tracking-[0.12em] text-stone">
                        {row.label}
                      </span>
                      <span
                        data-count={row.value}
                        className="font-mono text-xl font-medium tabular-nums"
                      >
                        {row.value.toFixed(2)}%
                      </span>
                    </div>
                    <div className="mt-2 h-3 rounded-pill bg-ink/5" aria-hidden="true">
                      <div
                        data-bar
                        className={`h-full rounded-pill ${row.fill}`}
                        style={{ width: `${row.value}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <p className="mt-5 font-mono text-[0.65rem] uppercase tracking-[0.18em] text-stone">
                one label changed · +15.67 pp
              </p>
            </div>

            <figure data-rise data-case-figure className="overflow-hidden rounded-card bg-ink p-3 shadow-soft">
              <div className="overflow-hidden rounded-[14px]">
                <img
                  data-parallax
                  src={caseStudy.screenshot.src}
                  alt={caseStudy.screenshot.alt}
                  loading="lazy"
                  className="w-full scale-[1.06]"
                />
              </div>
              <figcaption className="px-2 pb-1 pt-3 font-mono text-[0.7rem] text-paper/70">
                {caseStudy.screenshot.caption}
              </figcaption>
            </figure>
          </div>
        </div>

        <p
          data-split
          className="mt-24 max-w-[18ch] font-display text-[8vw] font-extrabold leading-[0.95] tracking-[-0.03em] sm:text-[6vw] xl:text-[5rem]"
        >
          <SplitWords text={caseStudy.lessonLine} accent="label" />
        </p>
      </div>
    </section>
  );
}
