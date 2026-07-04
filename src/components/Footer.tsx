import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion, ENTRANCE } from "../lib/gsap";
import { footer, links } from "../data/content";
import { journeyDay, JOURNEY_LENGTH } from "../lib/journey";

const pill =
  "rounded-pill border border-ink/10 bg-cloud px-5 py-2.5 font-medium text-ink shadow-soft transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-lift";

export default function Footer() {
  const scope = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.from("[data-rise]", {
        ...ENTRANCE,
        stagger: 0.08,
        scrollTrigger: { trigger: scope.current, start: "top 80%", once: true },
      });
    },
    { scope },
  );

  return (
    <footer ref={scope} className="px-5 pb-10 pt-28 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="rounded-card bg-cloud px-6 py-16 text-center shadow-soft sm:px-12 sm:py-20">
          <p
            data-rise
            className="font-mono text-[0.72rem] font-medium uppercase tracking-[0.22em] text-stone sm:text-xs"
          >
            {footer.kicker}
          </p>
          <h2
            data-rise
            className="mx-auto mt-5 max-w-2xl font-display text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl md:text-6xl"
          >
            {footer.heading}
          </h2>
          <ul data-rise className="mt-10 flex flex-wrap items-center justify-center gap-3">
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
              {links.linkedin ? (
                <a href={links.linkedin} target="_blank" rel="noreferrer" className={pill}>
                  LinkedIn <span aria-hidden="true">↗</span>
                </a>
              ) : (
                <span
                  className="rounded-pill border border-ink/10 px-5 py-2.5 font-medium text-stone"
                  title="Link on its way"
                >
                  LinkedIn — soon
                </span>
              )}
            </li>
            <li>
              <a href={links.email} className={pill}>
                Email
              </a>
            </li>
          </ul>
        </div>
        <p className="mt-8 text-center font-mono text-xs text-stone">
          © 2026 Tajwer Fatima · Day {journeyDay()} of {JOURNEY_LENGTH}
        </p>
      </div>
    </footer>
  );
}
