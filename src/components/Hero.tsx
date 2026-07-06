import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion, ENTRANCE, WORD_REVEAL } from "../lib/gsap";
import { hero } from "../data/content";
import { journeyDayPadded, JOURNEY_LENGTH } from "../lib/journey";
import Sticker from "./Sticker";
import SplitWords from "./SplitWords";

export default function Hero() {
  const scope = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      // headline words settle in once, smooth exponential glide
      gsap.from("[data-word]", { ...WORD_REVEAL, stagger: 0.07 });
      gsap.from("[data-rise]", { ...ENTRANCE, stagger: 0.09, delay: 0.5 });
      // gentle drift apart as the hero scrolls away (smoothed by Lenis)
      gsap.to("[data-wordwrap]", {
        y: (i) => -6 - (i % 3) * 10,
        ease: "none",
        scrollTrigger: {
          trigger: scope.current,
          start: "top top",
          end: "bottom top",
          scrub: 0.6,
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
      className="relative flex min-h-[92svh] flex-col justify-center overflow-hidden px-5 pb-16 pt-32 sm:px-8"
    >
      {/* soft stage light behind the composition */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(58%_46%_at_62%_30%,rgba(230,183,146,0.1),transparent_70%)]"
      />

      {/* the portrait, in front of the poster type like the reference */}
      <div
        data-rise
        className="pointer-events-none absolute bottom-0 right-0 z-10 hidden md:block md:w-[30vw] md:max-w-[480px] lg:right-[4%]"
      >
        <div
          aria-hidden="true"
          className="absolute inset-x-[-15%] bottom-0 top-1/4 rounded-full bg-[radial-gradient(50%_50%_at_50%_60%,rgba(194,43,92,0.22),transparent_70%)] blur-2xl"
        />
        <img
          src="/assets/taj-hero.png"
          alt="Pixel-art portrait of Tajwer Fatima"
          className="relative w-full drop-shadow-[0_24px_60px_rgba(8,5,8,0.6)]"
          onError={(e) => {
            (e.currentTarget.parentElement as HTMLElement).style.display = "none";
          }}
        />
      </div>

      <div className="mx-auto w-full max-w-7xl">
        <p
          data-rise
          className="font-mono text-[0.72rem] font-medium uppercase tracking-[0.22em] text-stone sm:text-xs"
        >
          Field log · Day {journeyDayPadded()} of {JOURNEY_LENGTH} · Faisalabad
        </p>

        <div className="relative mt-6">
          <h1 className="max-w-[12ch] font-display text-[13vw] font-semibold leading-[1.02] tracking-[-0.01em] sm:text-[11vw] xl:text-[10rem]">
            <SplitWords text={hero.heading} accent={hero.accentWord} />
          </h1>
          <div data-rise className="absolute right-2 top-[-2.5rem] sm:right-[6%] sm:top-[-1.5rem]">
            <Sticker />
          </div>
        </div>

        {/* mobile: portrait sits in flow, centered under the headline */}
        <div data-rise className="pointer-events-none relative mx-auto mt-8 w-60 md:hidden">
          <img
            src="/assets/taj-hero.png"
            alt="Pixel-art portrait of Tajwer Fatima"
            className="w-full drop-shadow-[0_18px_44px_rgba(8,5,8,0.6)]"
            onError={(e) => {
              (e.currentTarget.parentElement as HTMLElement).style.display = "none";
            }}
          />
        </div>

        <div className="relative z-20 mt-10 flex flex-col gap-8 md:flex-row md:items-end md:justify-between md:pr-[30vw] lg:pr-[26vw]">
          <p data-rise className="max-w-xl text-lg text-stone">
            {hero.subline}
          </p>
          <div data-rise className="flex flex-none flex-wrap items-center gap-3">
            <a
              href={hero.primaryCta.href}
              className="rounded-pill bg-rani px-7 py-3.5 text-[1.17rem] font-bold text-paper shadow-soft transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-lift"
            >
              {hero.primaryCta.label}
            </a>
            <a
              href={hero.secondaryCta.href}
              className="rounded-pill border border-ink/15 bg-cloud/50 px-7 py-3.5 font-medium text-ink transition-colors duration-200 hover:bg-ink/10"
            >
              {hero.secondaryCta.label}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
