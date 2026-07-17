import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "../../lib/gsap";
import { links } from "../../data/content";
import { STUDY_DAY } from "../../lib/journey";
import MemberCard from "./MemberCard";

/*
  About v2 (Taj's poster references, Jul 16): the section is a typographic
  poster on radial steel light. Giant vertical CONTACT type runs through the
  frame with her pixel-art portrait floating IN FRONT of it (a slow swim, not
  static), the employment ID card and small text blocks sit on the sides like
  poster credits, and the day count is the big crimson number accent. Her
  cutout stays in color (the pixel portrait IS the brand mark); Anton is the
  poster voice, consistent with the kissan interstitial and the Archive.
  Reduced motion: no swim, no reveals, everything simply present.
*/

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

      // The swim: a slow sway pivoting on the ground line, so the portrait's
      // bottom edge stays planted on the section's bottom border (Taj: it must
      // sit on the last black line, never float with a cut edge showing).
      gsap.fromTo(
        "[data-portrait]",
        { x: -10, rotation: -1 },
        {
          x: 10,
          rotation: 1.2,
          transformOrigin: "50% 100%",
          duration: 4.4,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
        },
      );

      gsap.from("[data-reveal]", {
        y: 32,
        opacity: 0,
        duration: 0.75,
        ease: "expo.out",
        stagger: 0.09,
        scrollTrigger: { trigger: root.current, start: "top 70%" },
      });
    },
    { scope: root },
  );

  return (
    <section
      id="about"
      ref={root}
      aria-labelledby="about-title"
      className="relative isolate overflow-hidden border-t border-line px-6 py-24 text-charcoal md:px-12"
      style={{
        background:
          "radial-gradient(70% 58% at 50% 42%, #f0f1f4 0%, #dcdfe4 55%, #c2c7ce 100%)",
      }}
    >
      <div className="mx-auto w-full max-w-6xl">
        <div
          data-reveal
          className="flex items-baseline gap-4 text-sm uppercase tracking-[0.3em] text-charcoal-soft"
        >
          <span className="tnum font-display">06</span>
          <span>About / Contact</span>
        </div>

        <div className="mt-10 grid items-center gap-12 lg:grid-cols-[1fr_minmax(430px,500px)_1fr] lg:gap-10">
          {/* Left credits block, right-aligned toward the figure. */}
          <div className="order-2 lg:order-1 lg:self-start lg:pt-10 lg:text-right">
            <p
              data-reveal
              className="ml-auto max-w-[36ch] text-sm leading-relaxed text-charcoal-soft"
            >
              I build AI that works under frontier conditions: low data, low
              compute, low connectivity. Proven across agriculture, language,
              and sport in Pakistan. I grew up in an agricultural family in
              Faisalabad, and that is the whole reason KISSAN exists.
            </p>
            <p
              data-reveal
              className="mt-4 text-xs uppercase tracking-[0.18em] text-charcoal-soft"
            >
              Faisalabad &middot; CGPA 3.5 &middot; Bronze 2025
            </p>

            <div data-reveal className="mt-10 lg:mt-16">
              <span
                className="tnum font-poster block text-[clamp(4rem,8vw,7.5rem)] leading-none text-crimson"
                aria-hidden="true"
              >
                {String(STUDY_DAY).padStart(3, "0")}
              </span>
              <span className="text-xs uppercase tracking-[0.3em] text-charcoal-soft">
                Days logged of 681
              </span>
            </div>
          </div>

          {/* Center stage: CONTACT and ME run vertically in opposite directions
              (the DON'T STOP DREAMING move); the portrait interweaves in front,
              anchored to the section's bottom line. */}
          {/* flex-col is the mobile fix: as a row, Contact/Me and the portrait
              crammed side by side and both pushed out of frame. */}
          <div className="relative order-1 flex min-h-[52vh] flex-col items-center justify-center gap-8 lg:order-2 lg:min-h-[78vh]">
            <h2 id="about-title" className="sr-only">
              Contact me
            </h2>

            <span
              className="font-poster block select-none text-center uppercase leading-[0.92] text-charcoal lg:hidden"
              aria-hidden="true"
            >
              <span className="block text-[clamp(4rem,13vw,7rem)]">Contact</span>
              <span className="block text-[clamp(4rem,13vw,7rem)]">me</span>
            </span>

            {/* CONTACT reads bottom-to-top on the left ... */}
            <span
              aria-hidden="true"
              className="font-poster absolute left-0 top-1/2 hidden select-none uppercase leading-none text-charcoal lg:block lg:text-[clamp(7rem,17vh,13rem)]"
              style={{
                writingMode: "vertical-rl",
                transform: "translateY(-50%) rotate(180deg)",
                letterSpacing: "-0.01em",
              }}
            >
              CONTACT
            </span>
            {/* ... ME reads top-to-bottom on the right. */}
            <span
              aria-hidden="true"
              className="font-poster absolute right-10 top-1/2 hidden -translate-y-1/2 select-none uppercase leading-none text-charcoal lg:block lg:text-[clamp(7rem,17vh,13rem)]"
              style={{ writingMode: "vertical-rl", letterSpacing: "-0.01em" }}
            >
              ME
            </span>
            {/* Credits run parallel to ME from the stage top: top-aligned and
                pinned to the outer edge so the two vertical lines never cross. */}
            <span
              aria-hidden="true"
              className="absolute -right-2 top-2 hidden text-[0.7rem] uppercase tracking-[0.5em] text-charcoal-soft lg:block"
              style={{ writingMode: "vertical-rl" }}
            >
              Tajwer Fatima &middot; AI Engineer &middot; Ground Truth
            </span>

            <img
              data-portrait
              src="/assets/taj-hero.webp"
              alt="Pixel-art portrait of Tajwer Fatima"
              className="relative z-10 mx-auto h-[50vh] w-auto lg:hidden"
              style={{ imageRendering: "pixelated" }}
            />
          </div>

          {/* Right: the employment ID + the one clear CTA. */}
          <div className="order-3 flex flex-col gap-8 lg:self-center">
            <div data-reveal className="lg:max-w-[340px]">
              <MemberCard />
            </div>

            <div data-reveal>
              <a
                href={links.email}
                data-magnetic
                className="group inline-flex items-baseline gap-3 rounded-pill bg-charcoal px-8 py-4 font-display text-xl font-medium text-cream transition-colors hover:bg-bg"
              >
                Write to Taj
                <span
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-1"
                >
                  &rarr;
                </span>
              </a>
              <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm">
                {PROFILES.map((p) => (
                  <li key={p.label}>
                    <a
                      href={p.href}
                      target="_blank"
                      rel="noreferrer"
                      data-magnetic
                      className="border-b border-charcoal/25 pb-0.5 text-charcoal transition-colors hover:border-charcoal"
                    >
                      {p.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Desktop portrait: a direct child of the section so bottom-0 is the
          section's own bottom border — the cut edge of the cutout sits exactly
          on the last black line instead of floating (Taj's note). */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 z-10 hidden -translate-x-1/2 lg:block"
      >
        {/* Centering lives on the wrapper: the swim tween owns the img's own
            transform and would otherwise clobber a translate utility. */}
        <img
          data-portrait
          src="/assets/taj-hero.webp"
          alt=""
          className="h-[74vh] w-auto"
          style={{ imageRendering: "pixelated" }}
        />
      </div>
    </section>
  );
}
