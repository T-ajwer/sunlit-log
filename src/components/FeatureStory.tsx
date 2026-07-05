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

const washBg: Record<StoryBeat["wash"], string> = {
  mint: "bg-ink/5",
  peach: "bg-rani/10",
  duo: "bg-ink/5",
};

function FieldVisual() {
  return (
    <div className="relative w-full max-w-xs">
      <div className="rounded-card bg-cloud p-5 shadow-soft">
        <div className="space-y-3" aria-hidden="true">
          {[0, 1, 2, 3].map((row) => (
            <div key={row} className="flex items-center gap-2.5">
              {Array.from({ length: 8 }).map((_, i) => (
                <span
                  key={i}
                  className={`h-2.5 w-2.5 rounded-full ${
                    (row + i) % 5 === 3 ? "bg-rani/40" : "bg-rani/30"
                  }`}
                />
              ))}
            </div>
          ))}
        </div>
        <p className="mt-4 font-mono text-[0.65rem] uppercase tracking-[0.18em] text-stone">
          field scan · offline
        </p>
      </div>
      <div
        className="absolute -right-3 -top-5 flex items-center gap-1.5 rounded-pill bg-cloud px-3 py-2 shadow-soft"
        aria-hidden="true"
      >
        <span className="h-2.5 w-2.5 rounded-full bg-rani/40" />
        <span className="h-2.5 w-2.5 rounded-full bg-ink/10" />
        <span className="h-2.5 w-2.5 rounded-full bg-rani/30 ring-2 ring-ink/10" />
      </div>
    </div>
  );
}

function LanguageVisual() {
  const bars = [10, 18, 8, 22, 14, 26, 12, 20, 9, 16];
  return (
    <div className="w-full max-w-xs">
      <div className="w-fit max-w-[85%] rounded-card rounded-bl-md bg-cloud px-4 py-3 shadow-soft">
        <p className="font-mono text-sm">“ye acha nhi hai”</p>
      </div>
      <div className="ml-auto mt-3 w-fit rounded-card rounded-br-md bg-ink px-4 py-3 shadow-soft">
        <p className="font-mono text-sm text-paper">negative — caught it</p>
      </div>
      <div className="mt-5 flex items-end gap-1.5" aria-hidden="true">
        {bars.map((h, i) => (
          <span
            key={i}
            className="w-1.5 rounded-full bg-ink/15"
            style={{ height: `${h}px` }}
          />
        ))}
      </div>
      <p className="mt-4 font-mono text-[0.65rem] uppercase tracking-[0.18em] text-stone">
        150 sentences by hand · 134k corpus next
      </p>
    </div>
  );
}

function NumbersVisual() {
  const rows = [
    { label: "coffee — before", value: "10%", width: "10%", color: "bg-ink/15" },
    { label: "coffee — real climate data", value: "39%", width: "39%", color: "bg-rani/80" },
    { label: "advisor accuracy", value: "99.32%", width: "99.32%", color: "bg-rani/30" },
  ];
  return (
    <div className="w-full max-w-xs rounded-card bg-cloud p-5 shadow-soft">
      <div className="space-y-4">
        {rows.map((row) => (
          <div key={row.label}>
            <div className="flex justify-between gap-3 font-mono text-[0.65rem] uppercase tracking-[0.12em] text-stone">
              <span>{row.label}</span>
              <span>{row.value}</span>
            </div>
            <div className="mt-1.5 h-2.5 rounded-full bg-ink/5" aria-hidden="true">
              <div className={`h-full rounded-full ${row.color}`} style={{ width: row.width }} />
            </div>
          </div>
        ))}
      </div>
      <p className="mt-4 font-mono text-[0.65rem] uppercase tracking-[0.18em] text-stone">
        shap · every call explained
      </p>
    </div>
  );
}

function BeatVisual({ beat }: { beat: StoryBeat }) {
  return (
    <div
      className={`relative flex h-full w-full items-center justify-center overflow-hidden rounded-card p-6 ${washBg[beat.wash]}`}
    >
      {beat.wash === "duo" && (
        <div
          aria-hidden="true"
          className="absolute -bottom-10 -right-10 h-44 w-44 rounded-full bg-ink/5 blur-2xl"
        />
      )}
      {beat.number === "01" && <FieldVisual />}
      {beat.number === "02" && <LanguageVisual />}
      {beat.number === "03" && <NumbersVisual />}
    </div>
  );
}

export default function FeatureStory() {
  const scope = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (!prefersReducedMotion()) {
        gsap.from("[data-story-head]", {
          ...ENTRANCE,
          scrollTrigger: { trigger: scope.current, start: "top 75%", once: true },
        });
        gsap.utils.toArray<HTMLElement>("[data-beat-inner]", scope.current!).forEach((el) => {
          gsap.from(el, {
            ...ENTRANCE,
            scrollTrigger: { trigger: el, start: "top 80%", once: true },
          });
        });
      }

      // The one signature scroll moment: pinned visual cross-fade (desktop only)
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
    <section ref={scope} id="story" aria-label="How Taj works" className="px-5 pt-28 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <header data-story-head className="max-w-2xl">
          <p className="font-mono text-[0.72rem] font-medium uppercase tracking-[0.22em] text-rani">
            The thread
          </p>
          <h2 className="mt-4 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
            {storySection.heading}
          </h2>
          <p className="mt-4 text-lg text-stone">{storySection.intro}</p>
        </header>

        <div className="mt-8 md:mt-0 md:grid md:grid-cols-2 md:gap-12 lg:gap-20">
          <div>
            {storyBeats.map((beat) => (
              <article
                key={beat.number}
                data-beat
                className="flex py-10 md:min-h-[85vh] md:items-center md:py-0"
              >
                <div data-beat-inner className="w-full">
                  <p className="font-mono text-sm font-medium text-rani">{beat.number}</p>
                  <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight sm:text-3xl">
                    {beat.title}
                  </h3>
                  <p className="mt-4 max-w-md text-stone">{beat.body}</p>
                  {beat.chip && (
                    <p className="mt-5 inline-block rounded-pill bg-rani/10 px-4 py-1.5 font-mono text-xs">
                      {beat.chip}
                    </p>
                  )}
                  <div className="mt-8 h-72 md:hidden">
                    <BeatVisual beat={beat} />
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="hidden md:block">
            <div className="sticky top-[calc(50vh-14rem)] h-[28rem]">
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
