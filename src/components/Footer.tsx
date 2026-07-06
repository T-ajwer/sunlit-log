import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion, ENTRANCE, WORD_REVEAL } from "../lib/gsap";
import { footer, links } from "../data/content";
import { journeyDay, JOURNEY_LENGTH } from "../lib/journey";
import SplitWords from "./SplitWords";

const pill =
  "rounded-pill border border-ink/15 bg-cloud px-5 py-2.5 font-medium text-ink shadow-soft transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-lift";

/* Dia-style end-of-page pixel cascade, built from the site's own sunset family. */
const BANDS = ["#e9e8e6", "#e3c9a6", "#d9b48c", "#b02652", "#6e1b38"];
const COLS = 16;
const ROWS = 9;
const JITTER = [0, 1, 0, 2, 1, 0, 1, 2, 0, 1, 1, 0, 2, 1, 0, 1];

function PixelSunset() {
  const cells: string[] = [];
  for (let row = 0; row < ROWS; row++) {
    for (let col = 0; col < COLS; col++) {
      const idx = Math.min(
        BANDS.length - 1,
        Math.floor(((row + JITTER[col]) / (ROWS + 1)) * BANDS.length),
      );
      cells.push(BANDS[idx]);
    }
  }
  return (
    <div
      aria-hidden="true"
      className="grid h-[30vh] min-h-[190px] w-full"
      style={{
        gridTemplateColumns: `repeat(${COLS}, 1fr)`,
        gridTemplateRows: `repeat(${ROWS}, 1fr)`,
      }}
    >
      {cells.map((color, i) => (
        <div key={i} style={{ backgroundColor: color }} />
      ))}
    </div>
  );
}

export default function Footer() {
  const scope = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.from("[data-word]", {
        ...WORD_REVEAL,
        scrollTrigger: { trigger: scope.current, start: "top 85%", once: true },
      });
      gsap.from("[data-rise]", {
        ...ENTRANCE,
        stagger: 0.08,
        scrollTrigger: { trigger: scope.current, start: "top 70%", once: true },
      });
    },
    { scope },
  );

  return (
    <footer ref={scope} className="pt-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <h2 className="max-w-[14ch] font-display text-[11vw] font-semibold leading-[1.02] tracking-[-0.01em] xl:text-[8.5rem]">
          <SplitWords text={footer.heading} />
        </h2>

        <div className="mt-12 flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <a
            data-rise
            href={footer.cta.href}
            className="w-fit rounded-pill bg-rani px-8 py-4 text-[1.17rem] font-bold text-cloud shadow-soft transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-lift"
          >
            {footer.cta.label}
          </a>
          <ul data-rise className="flex flex-wrap items-center gap-3">
            <li>
              <a href={links.github} target="_blank" rel="noreferrer" className={pill}>
                GitHub <span aria-hidden="true">↗</span>
              </a>
            </li>
            <li>
              <a href={links.huggingface} target="_blank" rel="noreferrer" className={pill}>
                Hugging Face <span aria-hidden="true">↗</span>
              </a>
            </li>
            <li>
              <a href={links.linkedin} target="_blank" rel="noreferrer" className={pill}>
                LinkedIn <span aria-hidden="true">↗</span>
              </a>
            </li>
            <li>
              <a href={links.email} className={pill}>
                Email
              </a>
            </li>
          </ul>
        </div>

        <p className="mt-16 border-t border-ink/10 pb-10 pt-6 text-center font-mono text-xs text-stone">
          © 2026 Tajwer Fatima · Day {journeyDay()} of {JOURNEY_LENGTH}
        </p>
      </div>

      <PixelSunset />
    </footer>
  );
}
