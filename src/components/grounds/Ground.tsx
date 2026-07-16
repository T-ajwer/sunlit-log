import { useRef, type ReactNode } from "react";
import { gsap, useGSAP, EASE, DUR } from "../../lib/gsap";

/*
  A Ground is one pinned ScrollTrigger set-piece (CLAUDE.md §Phase 2). It leads
  with its signature number, then choreographs the finding and the visual as the
  section is pinned and the timeline scrubs. gsap.matchMedia ships three motion
  sets: desktop pins + scrubs; mobile reveals on enter without pinning (lighter);
  reduced-motion does neither and everything stays statically visible (every tween
  is a from(), so the content is fully present if the scene never runs).

  Text reveals use JSX-structured line masks (React owns the DOM) rather than
  SplitText, so an App re-render can never re-reconcile mutated headline nodes.
*/

export interface GroundData {
  id: string;
  index: string;
  kicker: string;
  title: string;
  signature: { value: string; label: string };
  statement: string;
  /** substring of statement rendered in the chapter accent */
  accentWord?: string;
  detail: string;
  /** primary chroma for this chapter, as a CSS color value */
  accent: string;
  link?: { label: string; href: string };
  /** typed terminal line at the top of the scene (Language's kissan invite) */
  overture?: string;
  /** fired when the overture line is clicked/tapped (keyboard-free entry) */
  overtureAction?: () => void;
}

function Statement({
  text,
  accentWord,
  accent,
}: {
  text: string;
  accentWord?: string;
  accent: string;
}) {
  if (!accentWord || !text.includes(accentWord)) return <>{text}</>;
  const at = text.indexOf(accentWord);
  return (
    <>
      {text.slice(0, at)}
      <span style={{ color: accent }}>{accentWord}</span>
      {text.slice(at + accentWord.length)}
    </>
  );
}

export default function Ground({
  data,
  visual,
}: {
  data: GroundData;
  visual: ReactNode;
}) {
  const root = useRef<HTMLElement>(null);
  const headingId = `${data.id}-title`;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(
        {
          desktop: "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
          mobile: "(max-width: 767px) and (prefers-reduced-motion: no-preference)",
        },
        (ctx) => {
          const conditions = ctx.conditions as {
            desktop: boolean;
            mobile: boolean;
          };

          if (conditions.desktop) {
            const tl = gsap.timeline({
              scrollTrigger: {
                trigger: root.current,
                start: "top top",
                end: "+=150%",
                pin: true,
                scrub: 1,
              },
            });
            tl.to("[data-g-bg]", { yPercent: -14, ease: "none" }, 0);

            // The typed overture owns the scene's first beat alone: it types
            // into the otherwise-empty frame, holds, then fades away before the
            // kissan content arrives (Taj: "once I scroll up to the kissan
            // screen, it should go invisible").
            const overt = gsap.utils.toArray<HTMLElement>("[data-g-overt]");
            const chars = gsap.utils.toArray<HTMLElement>("[data-g-ch]");
            if (overt.length && chars.length) {
              gsap.set(chars, { opacity: 0 });
              tl.to(
                chars,
                {
                  opacity: 1,
                  duration: 0.02,
                  ease: "none",
                  stagger: 0.55 / chars.length,
                },
                0.05,
              );
              tl.to(
                overt,
                { autoAlpha: 0, y: -50, duration: 0.35, ease: "none" },
                1.05,
              );
            }

            // Scene content begins after the overture clears (or immediately in
            // scenes without one): sequential appends land at the current end.
            const contentAt = tl.duration();
            tl.from(
              "[data-g-num]",
              { yPercent: 55, opacity: 0, duration: 1, ease: EASE.reveal },
              contentAt,
            );
            tl.from(
              "[data-g-line]",
              { yPercent: 115, opacity: 0, stagger: 0.12, duration: 1, ease: EASE.reveal },
              "<0.15",
            );
            tl.from(
              "[data-reveal]",
              { y: 46, opacity: 0, stagger: 0.25, duration: 1, ease: EASE.reveal },
              ">-0.3",
            );

            // Kinetic Nastaliq: کسان assembles with the scene content, whole
            // early enough to stay readable for most of the pinned read.
            const write = gsap.utils.toArray<HTMLElement>("[data-g-write]");
            if (write.length) {
              tl.fromTo(
                write,
                { "--kw": "100%" },
                { "--kw": "0%", ease: "none", duration: 0.6 },
                contentAt + 0.3,
              );
            }
          } else if (conditions.mobile) {
            gsap.from("[data-g-num], [data-g-line], [data-reveal], [data-g-overt]", {
              y: 30,
              opacity: 0,
              duration: DUR.reveal,
              ease: EASE.entrance,
              stagger: 0.1,
              scrollTrigger: { trigger: root.current, start: "top 72%" },
            });
          }
        },
      );
    },
    { scope: root },
  );

  return (
    <section
      id={data.id}
      ref={root}
      aria-labelledby={headingId}
      // bg-bg is load-bearing: the Farm slides up OVER the pinned hero (M2), so
      // Ground sections must be opaque or the hero would show through.
      className="relative min-h-screen overflow-hidden border-t border-line bg-bg"
    >
      <span
        data-g-bg
        aria-hidden="true"
        className="pointer-events-none absolute -right-4 top-1/2 -translate-y-1/2 font-display text-[42vw] font-semibold leading-none text-surface2 opacity-60 md:text-[34vw]"
      >
        {data.index}
      </span>

      <div className="relative mx-auto flex min-h-screen w-full max-w-6xl flex-col justify-center px-6 py-28 md:px-12">
        {data.overture && (
          // Poster interstitial (Taj's ROUGH BOLD direction): on desktop it owns
          // the scene's empty first beat as a full-screen centered typing moment,
          // then fades out before the kissan content arrives. On mobile it is a
          // normal in-flow line. Words are inline-block so the giant type wraps
          // at word boundaries while characters reveal one by one.
          <button
            type="button"
            onClick={data.overtureAction}
            aria-label={data.overture}
            data-g-overt
            data-magnetic
            className="font-poster z-10 mb-12 block w-full cursor-pointer text-left text-4xl uppercase leading-[1.05] text-ink md:absolute md:inset-0 md:mb-0 md:grid md:place-items-center md:px-[7vw] md:text-center md:text-[clamp(2.75rem,6.5vw,6.75rem)] md:leading-[0.98]"
          >
            <span aria-hidden="true" className="block">
              {data.overture.split(" ").map((word, w) => (
                <span key={w}>
                  <span className="inline-block">
                    {word.split("").map((ch, i) => (
                      <span key={i} data-g-ch className="inline-block">
                        {ch}
                      </span>
                    ))}
                  </span>{" "}
                </span>
              ))}
              <span
                className="caret-blink ml-2 inline-block"
                style={{ color: data.accent }}
              >
                &#9612;
              </span>
            </span>
          </button>
        )}

        <div className="flex flex-col gap-12 lg:flex-row lg:items-center lg:gap-16">
        <div className="lg:w-[46%]">
          <div
            data-reveal
            className="flex items-baseline gap-4 text-sm uppercase tracking-[0.3em] text-muted"
          >
            <span className="tnum font-display">{data.index}</span>
            <span>{data.kicker}</span>
          </div>

          <h2
            id={headingId}
            className="font-display mt-6 text-[clamp(2.75rem,7vw,5.5rem)] font-semibold leading-[0.95] text-ink"
          >
            <span className="block overflow-hidden pb-[0.08em]">
              <span data-g-line className="block">
                {data.title}
              </span>
            </span>
          </h2>

          <p
            data-reveal
            className="mt-8 max-w-[22ch] font-display text-[clamp(1.6rem,3vw,2.4rem)] leading-tight text-ink"
          >
            <Statement
              text={data.statement}
              accentWord={data.accentWord}
              accent={data.accent}
            />
          </p>

          <p data-reveal className="mt-6 max-w-[46ch] leading-relaxed text-muted">
            {data.detail}
          </p>

          {data.link && (
            <a
              data-reveal
              data-magnetic
              href={data.link.href}
              target={data.link.href.startsWith("http") ? "_blank" : undefined}
              rel={data.link.href.startsWith("http") ? "noreferrer" : undefined}
              className="mt-8 inline-flex items-center gap-2 border-b border-line pb-1 text-sm text-ink transition-colors hover:border-chrome"
            >
              {data.link.label}
              <span aria-hidden="true">&rarr;</span>
            </a>
          )}
        </div>

        <div className="lg:w-[54%]">
          <div data-reveal className="flex items-end gap-4">
            <span
              data-g-num
              className="font-display text-[clamp(3.5rem,9vw,7rem)] font-semibold leading-none"
              style={{ color: data.accent }}
            >
              {data.signature.value}
            </span>
            <span className="mb-2 max-w-[16ch] text-sm uppercase leading-snug tracking-[0.2em] text-muted">
              {data.signature.label}
            </span>
          </div>

          <div data-reveal className="mt-10">
            {visual}
          </div>
        </div>
        </div>
      </div>
    </section>
  );
}
