import { useRef } from "react";
import {
  gsap,
  ScrollTrigger,
  useGSAP,
  prefersReducedMotion,
  ENTRANCE,
} from "../lib/gsap";
import { storyBeats, storySection } from "../data/content";
import type { StoryBeat } from "../data/content";
import SplitWords from "./SplitWords";

function BeatVisual({ beat }: { beat: StoryBeat }) {
  return (
    <figure className="flex h-full w-full flex-col justify-center rounded-card bg-cloud p-4 shadow-soft">
      <div className="overflow-hidden rounded-[14px] bg-paper">
        <img src={beat.image.src} alt={beat.image.alt} loading="lazy" className="w-full" />
      </div>
      <figcaption className="px-1 pt-3 font-mono text-[0.65rem] uppercase tracking-[0.14em] text-stone">
        {beat.image.caption}
      </figcaption>
    </figure>
  );
}

export default function FeatureStory() {
  const scope = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (!prefersReducedMotion()) {
        // section headline scrubbed into place, word by word (§2.4)
        gsap.from("[data-story-head] [data-word]", {
          yPercent: 110,
          ease: "none",
          stagger: 0.05,
          scrollTrigger: {
            trigger: "[data-story-head]",
            start: "top 92%",
            end: "top 55%",
            scrub: true,
          },
        });

        gsap.utils.toArray<HTMLElement>("[data-beat-inner]", scope.current!).forEach((el) => {
          gsap.from(el, {
            ...ENTRANCE,
            scrollTrigger: { trigger: el, start: "top 80%", once: true },
          });
        });

        // کسان draws in (masked reveal, right→left for RTL) when beat 01 activates
        gsap.fromTo(
          "[data-nastaliq]",
          { clipPath: "inset(0 0 0 100%)" },
          {
            clipPath: "inset(0 0 0 0%)",
            duration: 1.1,
            ease: "power3.out",
            scrollTrigger: { trigger: "[data-nastaliq]", start: "top 78%", once: true },
          },
        );
      }

      // THE signature moment: pinned visual cross-fade (desktop only)
      const mm = gsap.matchMedia();
      mm.add(
        {
          isDesktop: "(min-width: 768px)",
          reduce: "(prefers-reduced-motion: reduce)",
        },
        (ctx) => {
          const { isDesktop, reduce } = ctx.conditions as {
            isDesktop: boolean;
            reduce: boolean;
          };
          if (!isDesktop) return;

          const visuals = gsap.utils.toArray<HTMLElement>("[data-visual]", scope.current!);
          const beats = gsap.utils.toArray<HTMLElement>("[data-beat]", scope.current!);
          gsap.set(visuals, { opacity: 0, scale: 0.97 });
          gsap.set(visuals[0], { opacity: 1, scale: 1 });

          let active = 0;
          const show = (next: number) => {
            if (next === active) return;
            const duration = reduce ? 0 : 0.45;
            gsap.to(visuals[active], {
              opacity: 0,
              scale: 0.97,
              duration,
              ease: "power2.out",
              overwrite: "auto",
            });
            gsap.to(visuals[next], {
              opacity: 1,
              scale: 1,
              duration,
              ease: "power2.out",
              overwrite: "auto",
            });
            active = next;
          };

          beats.forEach((beat, i) => {
            ScrollTrigger.create({
              trigger: beat,
              start: "top center",
              end: "bottom center",
              onEnter: () => show(i),
              onEnterBack: () => show(i),
            });
          });
        },
      );
    },
    { scope },
  );

  return (
    <section ref={scope} id="story" aria-label="How Taj works" className="px-5 pt-32 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <header data-story-head className="max-w-3xl">
          <h2 className="font-display text-[9.5vw] font-extrabold leading-[0.95] tracking-[-0.03em] sm:text-[7vw] xl:text-[6.5rem]">
            <SplitWords text={storySection.heading} accent={storySection.accentWord} />
          </h2>
          <p className="mt-6 text-lg text-stone">{storySection.intro}</p>
        </header>

        <div className="mt-8 md:mt-0 md:grid md:grid-cols-2 md:gap-12 lg:gap-20">
          <div>
            {storyBeats.map((beat) => (
              <article
                key={beat.number}
                data-beat
                className="flex py-10 md:min-h-[80vh] md:items-center md:py-0"
              >
                <div data-beat-inner className="w-full">
                  <p className="font-mono text-sm font-medium text-rani">{beat.number}</p>
                  <h3 className="mt-3 font-display text-2xl font-bold tracking-tight sm:text-3xl">
                    {beat.title}
                  </h3>
                  {beat.nastaliq && (
                    <div className="mt-2">
                      <p
                        data-nastaliq
                        dir="rtl"
                        lang="ur"
                        className="nastaliq w-fit text-5xl font-bold text-rani sm:text-6xl"
                      >
                        {beat.nastaliq}
                      </p>
                      <p className="mt-1 font-mono text-[0.7rem] uppercase tracking-[0.18em] text-stone">
                        {beat.nastaliqGloss}
                      </p>
                    </div>
                  )}
                  <p className="mt-4 max-w-md text-stone">{beat.body}</p>
                  {beat.chip && (
                    <p className="mt-5 inline-block rounded-pill bg-rani/10 px-4 py-1.5 font-mono text-xs">
                      {beat.chip}
                    </p>
                  )}
                  <div className="mt-8 md:hidden">
                    <BeatVisual beat={beat} />
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="hidden md:block">
            <div className="sticky top-[calc(50vh-15rem)] h-[30rem]">
              {storyBeats.map((beat) => (
                <div key={beat.number} data-visual className="absolute inset-0">
                  <BeatVisual beat={beat} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
