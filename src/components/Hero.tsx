import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion, ENTRANCE } from "../lib/gsap";
import { hero, heroBubbles, links } from "../data/content";
import type { HeroBubble } from "../data/content";
import { journeyDayPadded, JOURNEY_LENGTH } from "../lib/journey";
import Sticker from "./Sticker";

const toneClass: Record<HeroBubble["tone"], string> = {
  cloud: "bg-cloud",
  mint: "bg-mint/60",
};

function Bubble({ bubble, positioned }: { bubble: HeroBubble; positioned: boolean }) {
  return (
    <div
      data-bubble
      className={`${positioned ? `absolute ${bubble.narrow ? "max-w-[170px]" : "max-w-[240px]"} ${bubble.lgOnly ? "hidden lg:block" : "hidden sm:block"}` : "max-w-[280px]"} rounded-2xl rounded-bl-md px-4 py-3 shadow-soft ${toneClass[bubble.tone]}`}
      style={
        positioned
          ? {
              left: bubble.pos.left,
              right: bubble.pos.right,
              top: bubble.pos.top,
              transform: `rotate(${bubble.rotate}deg)`,
            }
          : { transform: `rotate(${bubble.rotate}deg)` }
      }
    >
      <p className="font-mono text-[0.65rem] font-medium text-iris">{bubble.tag}</p>
      <p className="mt-1 text-sm leading-snug">{bubble.text}</p>
    </div>
  );
}

export default function Hero() {
  const scope = useRef<HTMLElement>(null);
  const [before, after] = hero.heading.split(hero.accentWord);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.from("[data-rise]", { ...ENTRANCE, stagger: 0.09, delay: 0.1 });
      gsap.from("[data-bubble]", {
        y: 18,
        opacity: 0,
        scale: 0.94,
        duration: 0.55,
        ease: "power3.out",
        stagger: { each: 0.06, from: "random" },
        delay: 0.35,
      });
    },
    { scope },
  );

  return (
    <section
      ref={scope}
      id="top"
      aria-label="Introduction"
      className="relative isolate overflow-hidden px-5 pb-16 pt-28 sm:px-8 sm:pt-32"
    >
      {/* soft washes — imagery only, per §2.2 */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="absolute -top-24 right-[-10%] h-[26rem] w-[26rem] rounded-full bg-mint/60 blur-3xl" />
        <div className="absolute bottom-[-18%] left-[-8%] h-[24rem] w-[24rem] rounded-full bg-peach/70 blur-3xl" />
      </div>

      <div className="mx-auto max-w-5xl text-center">
        <p
          data-rise
          className="font-mono text-[0.72rem] font-medium uppercase tracking-[0.22em] text-stone sm:text-xs"
        >
          Field log · Day {journeyDayPadded()} of {JOURNEY_LENGTH} · Faisalabad
        </p>

        <h1
          data-rise
          className="mx-auto mt-5 max-w-3xl font-display text-[2.4rem] font-semibold leading-[1.06] tracking-tight sm:text-5xl md:text-6xl"
        >
          {before}
          <span className="text-iris">{hero.accentWord}</span>
          {after}
        </h1>

        {/* compact bubble strip — small screens only */}
        <div className="mt-8 flex flex-wrap items-start justify-center gap-3 sm:hidden">
          {heroBubbles
            .filter((bubble) => bubble.mobile)
            .map((bubble) => (
              <Bubble key={bubble.tag} bubble={bubble} positioned={false} />
            ))}
        </div>

        {/* the collage stage: portrait bottom-center, receipts floating around */}
        <div className="relative mx-auto mt-8 max-w-4xl sm:mt-2 sm:pt-40">
          <div data-rise className="relative mx-auto w-[260px] sm:w-[380px]">
            <img
              src={hero.photo.src}
              alt={hero.photo.alt}
              width={724}
              height={682}
              className="w-full rounded-t-[28px] grayscale"
            />
            <div className="absolute -right-6 -top-7 sm:-right-10">
              <Sticker />
            </div>
          </div>
          {heroBubbles.map((bubble) => (
            <Bubble key={bubble.tag} bubble={bubble} positioned />
          ))}
        </div>

        {/* chat input bar, floating over the portrait bottom like the reference */}
        <a
          data-rise
          href={links.email}
          className="relative z-10 mx-auto -mt-8 flex w-[min(100%,540px)] items-center justify-between gap-4 rounded-pill border border-ink/5 bg-cloud py-2.5 pl-6 pr-2.5 text-left shadow-lift transition-transform duration-200 hover:-translate-y-0.5"
        >
          <span className="truncate text-stone">{hero.inputPrompt}</span>
          <span
            aria-hidden="true"
            className="flex h-10 w-10 flex-none items-center justify-center rounded-full bg-iris"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M2 8h10M8.5 3.5 13 8l-4.5 4.5"
                stroke="#fff"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </a>

        <p data-rise className="mt-6">
          <a
            href={hero.scrollCta.href}
            className="rounded-pill px-3 py-1.5 font-mono text-xs uppercase tracking-[0.18em] text-stone transition-colors hover:text-ink"
          >
            {hero.scrollCta.label} ↓
          </a>
        </p>
      </div>
    </section>
  );
}
