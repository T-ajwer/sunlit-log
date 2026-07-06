import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion, ENTRANCE } from "../lib/gsap";
import { hero } from "../data/content";
import { journeyDayPadded, JOURNEY_LENGTH } from "../lib/journey";
import Sticker from "./Sticker";
import SplitWords from "./SplitWords";

export default function Hero() {
  const scope = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      // poster headline: words shear in and settle (§2.4)
      gsap.from("[data-word]", {
        yPercent: 110,
        skewY: 7,
        duration: 0.9,
        ease: "power3.out",
        stagger: 0.07,
      });
      gsap.from("[data-rise]", { ...ENTRANCE, stagger: 0.09, delay: 0.5 });
      // then the words drift slightly apart as the hero scrolls away
      gsap.to("[data-wordwrap]", {
        y: (i) => -8 - (i % 3) * 14,
        ease: "none",
        scrollTrigger: {
          trigger: scope.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    },
    { scope },
  );

  return (
    <section
      ref={scope}
      id="top"
      aria-label="Introduction"
      className="relative flex min-h-[92svh] flex-col justify-center px-5 pb-16 pt-32 sm:px-8"
    >
      <div className="mx-auto w-full max-w-7xl">
        <p
          data-rise
          className="font-mono text-[0.72rem] font-medium uppercase tracking-[0.22em] text-stone sm:text-xs"
        >
          Field log · Day {journeyDayPadded()} of {JOURNEY_LENGTH} · Faisalabad
        </p>

        <div className="relative mt-6">
          <h1 className="max-w-[12ch] font-display text-[13.5vw] font-extrabold leading-[0.92] tracking-[-0.03em] sm:text-[11vw] xl:text-[10rem]">
            <SplitWords text={hero.heading} accent={hero.accentWord} />
          </h1>
          <div data-rise className="absolute right-2 top-[-2.5rem] sm:right-[6%] sm:top-[-1.5rem]">
            <Sticker />
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <p data-rise className="max-w-xl text-lg text-stone">
            {hero.subline}
          </p>
          <div data-rise className="flex flex-none flex-wrap items-center gap-3">
            <a
              href={hero.primaryCta.href}
              className="rounded-pill bg-rani px-7 py-3.5 text-[1.17rem] font-bold text-white shadow-soft transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-lift"
            >
              {hero.primaryCta.label}
            </a>
            <a
              href={hero.secondaryCta.href}
              className="rounded-pill border border-ink/10 bg-cloud/60 px-7 py-3.5 font-medium text-ink transition-colors duration-200 hover:bg-ink/5"
            >
              {hero.secondaryCta.label}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
