import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion, ENTRANCE } from "../lib/gsap";
import { about } from "../data/content";

export default function About() {
  const scope = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.from("[data-rise]", {
        ...ENTRANCE,
        stagger: 0.09,
        scrollTrigger: { trigger: scope.current, start: "top 75%", once: true },
      });
    },
    { scope },
  );

  return (
    <section ref={scope} id="about" aria-label="About Taj" className="px-5 pt-28 sm:px-8">
      <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-[2fr_3fr] md:gap-16">
        {/* photo slot — neutral placeholder until Taj provides one */}
        <div
          data-rise
          className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-3xl bg-mint/40 shadow-soft"
        >
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
            <span aria-hidden="true" className="h-16 w-16 rounded-full bg-cloud/80" />
            <span aria-hidden="true" className="h-8 w-24 rounded-t-full bg-cloud/80" />
            <p className="mt-4 font-mono text-[0.65rem] uppercase tracking-[0.18em] text-stone">
              photo on its way
            </p>
          </div>
        </div>

        <div>
          <p
            data-rise
            className="font-mono text-[0.72rem] font-medium uppercase tracking-[0.22em] text-iris"
          >
            About
          </p>
          <h2
            data-rise
            className="mt-4 font-display text-4xl font-semibold tracking-tight sm:text-5xl"
          >
            {about.heading}
          </h2>
          {about.body.map((paragraph) => (
            <p key={paragraph.slice(0, 24)} data-rise className="mt-5 max-w-xl text-stone">
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
