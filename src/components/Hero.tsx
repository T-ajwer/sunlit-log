import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion, ENTRANCE, WORD_REVEAL } from "../lib/gsap";
import { hero } from "../data/content";
import { journeyDayPadded, JOURNEY_LENGTH } from "../lib/journey";
import SplitWords from "./SplitWords";

export default function Hero() {
  const scope = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.from("[data-word]", { ...WORD_REVEAL, stagger: 0.07 });
      gsap.from("[data-portrait]", {
        y: 60,
        opacity: 0,
        duration: 1.2,
        ease: "expo.out",
        delay: 0.35,
      });
      gsap.from("[data-rise]", { ...ENTRANCE, stagger: 0.09, delay: 0.55 });
    },
    { scope },
  );

  return (
    <section
      ref={scope}
      id="top"
      aria-label="Introduction"
      className="relative flex min-h-[100svh] flex-col justify-start overflow-hidden px-5 pb-16 pt-28 sm:px-8 sm:pt-32"
    >
      {/* soft warm light behind the composition */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(52%_42%_at_50%_18%,rgba(217,180,140,0.28),transparent_70%)]"
      />

      <div className="mx-auto w-full max-w-7xl text-center">
        <p
          data-rise
          className="font-mono text-[0.72rem] font-medium uppercase tracking-[0.22em] text-stone sm:text-xs"
        >
          Field log · Day {journeyDayPadded()} of {JOURNEY_LENGTH} · Faisalabad
        </p>

        {/* poster type behind, portrait in front, like the reference */}
        <h1 className="mx-auto mt-6 max-w-[14ch] font-display text-[13vw] font-semibold leading-[1.02] tracking-[-0.01em] sm:text-[11vw] xl:text-[9.5rem]">
          <SplitWords text={hero.heading} accent={hero.accentWord} />
        </h1>

        <div
          data-portrait
          className="pointer-events-none relative z-10 mx-auto -mt-[9vw] w-56 sm:w-64 md:w-72 xl:-mt-36 xl:w-80"
        >
          <div
            aria-hidden="true"
            className="absolute inset-x-[-20%] bottom-0 top-1/3 rounded-full bg-[radial-gradient(50%_50%_at_50%_60%,rgba(110,27,56,0.16),transparent_70%)] blur-2xl"
          />
          <img
            src="/assets/taj-hero.png"
            alt="Pixel-art portrait of Tajwer Fatima"
            className="relative w-full drop-shadow-[0_20px_44px_rgba(26,23,27,0.28)]"
            onError={(e) => {
              (e.currentTarget.parentElement as HTMLElement).style.display = "none";
            }}
          />
        </div>

        <p data-rise className="mx-auto mt-8 max-w-xl text-lg text-stone">
          {hero.subline}
        </p>

        <div data-rise className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a
            href={hero.primaryCta.href}
            className="rounded-pill bg-rani px-7 py-3.5 text-[1.17rem] font-bold text-cloud shadow-soft transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-lift"
          >
            {hero.primaryCta.label}
          </a>
          <a
            href={hero.secondaryCta.href}
            className="rounded-pill border border-ink/15 bg-cloud/70 px-7 py-3.5 font-medium text-ink transition-colors duration-200 hover:bg-cloud"
          >
            {hero.secondaryCta.label}
          </a>
        </div>
      </div>
    </section>
  );
}
