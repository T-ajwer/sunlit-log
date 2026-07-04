import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion, ENTRANCE } from "../lib/gsap";
import { hero } from "../data/content";
import { journeyDayPadded, JOURNEY_LENGTH } from "../lib/journey";
import Sticker from "./Sticker";

export default function Hero() {
  const scope = useRef<HTMLElement>(null);
  const [before, after] = hero.heading.split(hero.accentWord);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.from("[data-rise]", { ...ENTRANCE, stagger: 0.09, delay: 0.15 });
    },
    { scope },
  );

  return (
    <section
      ref={scope}
      id="top"
      aria-label="Introduction"
      className="relative isolate flex min-h-[92svh] items-center overflow-hidden px-5 pb-16 pt-32 sm:px-8"
    >
      {/* soft washes behind the hero — imagery only, per §2.2 */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="absolute -top-24 right-[-10%] h-[26rem] w-[26rem] rounded-full bg-mint/60 blur-3xl" />
        <div className="absolute bottom-[-18%] left-[-8%] h-[24rem] w-[24rem] rounded-full bg-peach/70 blur-3xl" />
      </div>

      <div className="mx-auto w-full max-w-3xl text-center">
        <p
          data-rise
          className="font-mono text-[0.72rem] font-medium uppercase tracking-[0.22em] text-stone sm:text-xs"
        >
          Field log · Day {journeyDayPadded()} of {JOURNEY_LENGTH} · Faisalabad
        </p>

        <div className="relative mt-6 inline-block">
          <h1
            data-rise
            className="font-display text-[2.6rem] font-semibold leading-[1.06] tracking-tight sm:text-6xl md:text-7xl"
          >
            {before}
            <span className="text-iris">{hero.accentWord}</span>
            {after}
          </h1>
          <div
            data-rise
            className="absolute -right-4 -top-12 sm:-right-20 sm:-top-10"
          >
            <Sticker />
          </div>
        </div>

        <p data-rise className="mx-auto mt-7 max-w-xl text-lg text-stone">
          {hero.subline}
        </p>

        <div
          data-rise
          className="mt-10 flex flex-wrap items-center justify-center gap-3"
        >
          <a
            href={hero.primaryCta.href}
            className="rounded-pill bg-iris px-7 py-3.5 font-medium text-white shadow-soft transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-lift"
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
    </section>
  );
}
