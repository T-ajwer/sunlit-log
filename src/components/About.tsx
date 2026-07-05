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
        <div
          data-rise
          className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-3xl shadow-soft"
        >
          <img
            src={about.photo.src}
            alt={about.photo.alt}
            className="h-full w-full object-cover"
            loading="lazy"
          />
        </div>

        <div>
          <p
            data-rise
            className="font-mono text-[0.72rem] font-medium uppercase tracking-[0.22em] text-rani"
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
