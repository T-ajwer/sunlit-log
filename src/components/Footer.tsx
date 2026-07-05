import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion, ENTRANCE } from "../lib/gsap";
import { footer, links } from "../data/content";
import { journeyDay, JOURNEY_LENGTH } from "../lib/journey";
import SplitWords from "./SplitWords";

const pill =
  "rounded-pill border border-ink/10 bg-cloud px-5 py-2.5 font-medium text-ink shadow-soft transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-lift";

export default function Footer() {
  const scope = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      // section headline scrubbed into place over the section's entry (§2.4)
      gsap.from("[data-word]", {
        yPercent: 110,
        ease: "none",
        stagger: 0.06,
        scrollTrigger: {
          trigger: scope.current,
          start: "top 92%",
          end: "top 55%",
          scrub: true,
        },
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
    <footer ref={scope} className="px-5 pb-10 pt-32 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <h2 className="max-w-[14ch] font-display text-[11vw] font-extrabold leading-[0.92] tracking-[-0.03em] sm:text-[8vw] xl:text-[7rem]">
          <SplitWords text={footer.heading} />
        </h2>

        <div className="mt-12 flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <a
            data-rise
            href={footer.cta.href}
            className="w-fit rounded-pill bg-rani px-8 py-4 text-lg font-medium text-white shadow-soft transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-lift"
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

        <p className="mt-16 border-t border-ink/5 pt-6 text-center font-mono text-xs text-stone">
          © 2026 Tajwer Fatima · Day {journeyDay()} of {JOURNEY_LENGTH}
        </p>
      </div>
    </footer>
  );
}
