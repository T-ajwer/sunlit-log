import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion, ENTRANCE } from "../lib/gsap";
import { about } from "../data/content";

const posterType =
  "font-body font-bold uppercase leading-[0.9] tracking-[-0.02em] text-[13vw] xl:text-[10rem]";

const annotation =
  "hidden font-mono text-[0.62rem] font-medium uppercase tracking-[0.16em] text-ink/80 md:flex md:items-center md:gap-2";

export default function About() {
  const scope = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.from("[data-poster-line]", {
        yPercent: 60,
        opacity: 0,
        duration: 1,
        ease: "expo.out",
        stagger: 0.12,
        scrollTrigger: { trigger: scope.current, start: "top 75%", once: true },
      });
      gsap.from("[data-member-card]", {
        y: 48,
        opacity: 0,
        rotate: -2,
        duration: 1.1,
        ease: "expo.out",
        scrollTrigger: { trigger: "[data-member-card]", start: "top 82%", once: true },
      });
      gsap.from("[data-rise]", {
        ...ENTRANCE,
        stagger: 0.08,
        scrollTrigger: { trigger: "[data-member-card]", start: "top 78%", once: true },
      });
    },
    { scope },
  );

  return (
    <section ref={scope} id="about" aria-label="About Taj" className="mt-32 bg-butter py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div aria-hidden="true">
          <p data-poster-line className={`${posterType} text-left`}>
            {about.poster[0]}
          </p>
          <p data-poster-line className={`${posterType} text-right`}>
            {about.poster[1]}
          </p>
        </div>
        <h2 className="sr-only">At the heart of the field</h2>

        <div className="relative mx-auto my-6 max-w-2xl sm:my-8">
          {/* annotation labels, McLaren-poster style */}
          <p className={`${annotation} absolute -left-6 -top-8 lg:-left-24`}>
            {about.annotations[0]}
            <span aria-hidden="true" className="h-px w-12 bg-ink/50" />
          </p>
          <p className={`${annotation} absolute -right-6 -top-6 lg:-right-24`}>
            <span aria-hidden="true" className="h-px w-12 bg-ink/50" />
            {about.annotations[1]}
          </p>
          <p className={`${annotation} absolute -bottom-8 -left-6 lg:-left-24`}>
            {about.annotations[2]}
            <span aria-hidden="true" className="h-px w-12 bg-ink/50" />
          </p>
          <p className={`${annotation} absolute -bottom-6 -right-6 lg:-right-24`}>
            <span aria-hidden="true" className="h-px w-12 bg-ink/50" />
            {about.annotations[3]}
          </p>

          {/* the membership card */}
          <div
            data-member-card
            className="relative z-10 flex overflow-hidden rounded-[20px] bg-ink shadow-lift"
          >
            <div className="w-32 flex-none bg-burgundy sm:w-40">
              <img
                src={about.photo.src}
                alt={about.photo.alt}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="flex flex-1 flex-col gap-4 p-5 sm:p-6">
              <div className="flex items-start justify-between gap-4">
                <p className="font-mono text-[0.6rem] uppercase tracking-[0.18em] text-butter">
                  {about.card.club}
                </p>
                <span
                  aria-hidden="true"
                  className="flex h-7 w-7 flex-none items-center justify-center rounded-full bg-butter font-display text-sm font-semibold text-ink"
                >
                  T
                </span>
              </div>
              <div>
                <p className="font-mono text-[0.6rem] uppercase tracking-[0.18em] text-cloud/60">
                  {about.card.memberLabel}
                </p>
                <p className="font-display text-xl font-semibold text-cloud sm:text-2xl">
                  {about.card.member}
                </p>
              </div>
              <div className="flex items-end justify-between gap-4">
                <div>
                  <p className="font-mono text-[0.6rem] uppercase tracking-[0.18em] text-cloud/60">
                    {about.card.numberLabel}
                  </p>
                  <p className="font-mono text-lg text-cloud">{about.card.number}</p>
                </div>
                <div className="text-right">
                  <p className="font-mono text-[0.6rem] uppercase tracking-[0.18em] text-cloud/60">
                    {about.card.signatureLabel}
                  </p>
                  <p className="font-display text-2xl italic text-butter">{about.card.signature}</p>
                </div>
              </div>
              <div
                aria-hidden="true"
                className="mt-1 h-6 w-40 opacity-80"
                style={{
                  background:
                    "repeating-linear-gradient(90deg, var(--color-cloud) 0 2px, transparent 2px 4px, var(--color-cloud) 4px 5px, transparent 5px 9px)",
                }}
              />
            </div>
          </div>
        </div>

        <div aria-hidden="true">
          <p data-poster-line className={`${posterType} text-left`}>
            {about.poster[2]}
          </p>
          <p data-poster-line className={`${posterType} text-right`}>
            {about.poster[3]}
          </p>
        </div>

        {/* mobile: annotations as a simple strip */}
        <ul className="mt-8 flex flex-wrap justify-center gap-x-5 gap-y-2 md:hidden">
          {about.annotations.map((note) => (
            <li key={note} className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-ink/80">
              {note}
            </li>
          ))}
        </ul>

        <p data-rise className="mx-auto mt-10 max-w-md text-center text-ink/85">
          {about.line}
        </p>
      </div>
    </section>
  );
}
