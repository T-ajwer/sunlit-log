import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion, ENTRANCE, WORD_REVEAL } from "../lib/gsap";
import { caseStudy } from "../data/content";
import SplitWords from "./SplitWords";

export default function CaseStudy() {
  const scope = useRef<HTMLElement>(null);
  const { chart } = caseStudy;

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      // headline + lesson line: words settle once on entry, no scrubbing
      gsap.utils.toArray<HTMLElement>("[data-split]", scope.current!).forEach((el) => {
        gsap.from(el.querySelectorAll("[data-word]"), {
          ...WORD_REVEAL,
          stagger: 0.05,
          scrollTrigger: { trigger: el, start: "top 85%", once: true },
        });
      });

      gsap.from("[data-rise]", {
        ...ENTRANCE,
        stagger: 0.09,
        scrollTrigger: { trigger: "[data-case-body]", start: "top 78%", once: true },
      });

      // chart bars grow once on entry (scaleX, not width)
      gsap.from("[data-bar]", {
        scaleX: 0,
        transformOrigin: "left center",
        duration: 1.1,
        ease: "expo.out",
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
          ease: "expo.out",
          onUpdate: () => {
            el.textContent = `${state.v.toFixed(2)}%`;
          },
          scrollTrigger: { trigger: el, start: "top 85%", once: true },
        });
      });

      // screenshot parallax inside its rounded mask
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
            scrub: 0.6,
          },
        },
      );
    },
    { scope },
  );

  const rows = [
    { label: chart.beforeLabel, value: chart.before, fill: "bg-ink/25" },
    { label: chart.afterLabel, value: chart.after, fill: "bg-rani" },
  ];

  return (
    <section
      ref={scope}
      id={caseStudy.id}
      aria-label="Case study: the label was wrong"
      className="pt-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <p className="font-mono text-[0.72rem] font-medium uppercase tracking-[0.22em] text-stone sm:text-xs">
          {caseStudy.kicker}
        </p>
        <h2
          data-split
          className="mt-5 max-w-[16ch] font-display text-[10.5vw] font-semibold leading-[1.02] tracking-[-0.01em] xl:text-[8.5rem]"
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
                    <div className="mt-2 h-3 rounded-pill bg-ink/10" aria-hidden="true">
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

            <figure
              data-rise
              data-case-figure
              className="overflow-hidden rounded-card bg-cloud p-3 shadow-soft"
            >
              <div className="overflow-hidden rounded-[14px]">
                <img
                  data-parallax
                  src={caseStudy.screenshot.src}
                  alt={caseStudy.screenshot.alt}
                  loading="lazy"
                  className="w-full scale-[1.06]"
                />
              </div>
              <figcaption className="px-2 pb-1 pt-3 font-mono text-[0.7rem] text-stone">
                {caseStudy.screenshot.caption}
              </figcaption>
            </figure>
          </div>
        </div>
      </div>

      {/* the drenched moment: butter band, full bleed */}
      <div className="mt-24 bg-butter py-16 sm:py-24">
        <p
          data-split
          className="mx-auto max-w-6xl px-5 font-display text-[10vw] font-semibold leading-[1.02] tracking-[-0.01em] text-paper sm:px-8 xl:text-[7.5rem]"
        >
          <SplitWords text={caseStudy.lessonLine} accent="label" accentClass="text-burgundy" />
        </p>
      </div>
    </section>
  );
}
