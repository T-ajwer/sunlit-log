import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "../../lib/gsap";
import { links } from "../../data/content";
import MemberCard from "./MemberCard";

/*
  About / Contact (CLAUDE.md §Phase 3). Short, human, one clear call to action.
  Leads with the frontier positioning line, keeps one warm sentence in Taj's
  voice, lists the real facts as chips, and ends on a single email CTA plus the
  live profiles. Every fact is from the brief; nothing is invented.
*/

const FACTS = [
  "National-level boxer, Bronze 2025",
  "Design Lead, Rotaract UAF",
  "4th-semester BS Artificial Intelligence, UAF",
  "CGPA 3.5",
  "Faisalabad, Pakistan",
];

const PROFILES = [
  { label: "GitHub", href: links.github },
  { label: "Hugging Face", href: links.huggingface },
  { label: "LinkedIn", href: links.linkedin },
];

export default function About() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.from("[data-reveal]", {
        y: 32,
        opacity: 0,
        duration: 0.75,
        ease: "expo.out",
        stagger: 0.09,
        scrollTrigger: { trigger: root.current, start: "top 72%" },
      });
    },
    { scope: root },
  );

  return (
    <section
      id="about"
      ref={root}
      aria-labelledby="about-title"
      className="relative isolate overflow-hidden border-t border-line px-6 py-28 md:px-12"
    >
      {/* Mesh gradient: chroma overlapped in one upper-right region so it blends
          into a single continuous flowing mesh (the dark adaptation of the "mesh
          gradient" reference), heavily blurred. Biased off the copy for contrast. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-16 -z-10 h-[130%] w-3/4"
        style={{
          filter: "blur(46px)",
          background: [
            "radial-gradient(70% 60% at 78% 34%, color-mix(in srgb, var(--color-cobalt) 42%, transparent) 0%, transparent 70%)",
            "radial-gradient(64% 58% at 96% 60%, color-mix(in srgb, var(--color-crimson) 38%, transparent) 0%, transparent 68%)",
            "radial-gradient(58% 54% at 72% 78%, color-mix(in srgb, var(--color-gold) 32%, transparent) 0%, transparent 66%)",
            "radial-gradient(50% 50% at 60% 46%, color-mix(in srgb, var(--color-turquoise) 26%, transparent) 0%, transparent 64%)",
          ].join(", "),
        }}
      />

      <div className="relative mx-auto grid w-full max-w-6xl gap-16 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <div
            data-reveal
            className="flex items-baseline gap-4 text-sm uppercase tracking-[0.3em] text-muted"
          >
            <span className="tnum font-display">06</span>
            <span>About</span>
          </div>

          <h2
            id="about-title"
            data-reveal
            className="font-display mt-6 max-w-[16ch] text-[clamp(2.25rem,5vw,4rem)] font-semibold leading-[1.02] text-ink"
          >
            The person behind the numbers.
          </h2>

          <p data-reveal className="mt-8 max-w-[48ch] text-lg leading-relaxed text-ink">
            I build AI that works under frontier conditions: low data, low compute,
            low connectivity. Proven across agriculture, language, and sport in
            Pakistan.
          </p>
          <p data-reveal className="mt-5 max-w-[48ch] leading-relaxed text-muted">
            I grew up in an agricultural family in Faisalabad, and that is the whole
            reason KISSAN exists.
          </p>

          <ul data-reveal className="mt-9 flex flex-wrap gap-2.5">
            {FACTS.map((f) => (
              <li
                key={f}
                className="rounded-pill border border-line px-3.5 py-1.5 text-sm text-muted"
              >
                {f}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-10">
          <div data-reveal>
            <MemberCard />
          </div>

          <div data-reveal>
            <p className="text-sm uppercase tracking-[0.2em] text-muted">
              Start a conversation
            </p>
            <a
              href={links.email}
              data-magnetic
              className="group mt-4 inline-flex items-baseline gap-3 font-display text-[clamp(1.75rem,3.5vw,2.75rem)] font-semibold leading-tight text-ink transition-colors hover:text-chrome"
            >
              Write to Taj
              <span
                aria-hidden="true"
                className="text-2xl transition-transform duration-300 group-hover:translate-x-1"
              >
                &rarr;
              </span>
            </a>
          </div>

          <ul data-reveal className="flex flex-col divide-y divide-line border-y border-line">
            {PROFILES.map((p) => (
              <li key={p.label}>
                <a
                  href={p.href}
                  target="_blank"
                  rel="noreferrer"
                  data-magnetic
                  className="group flex items-center justify-between py-4 text-ink transition-colors hover:text-chrome"
                >
                  <span className="font-display text-lg">{p.label}</span>
                  <span
                    aria-hidden="true"
                    className="text-muted transition-transform duration-300 group-hover:translate-x-1 group-hover:text-chrome"
                  >
                    &rarr;
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
