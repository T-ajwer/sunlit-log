import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion, ENTRANCE } from "../lib/gsap";
import { about } from "../data/content";
import SplitWords from "./SplitWords";

export default function About() {
  const scope = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.from("[data-about-head] [data-word]", {
        yPercent: 110,
        ease: "none",
        stagger: 0.06,
        scrollTrigger: {
          trigger: "[data-about-head]",
          start: "top 92%",
          end: "top 55%",
          scrub: true,
        },
      });
      gsap.from("[data-rise]", {
        ...ENTRANCE,
        stagger: 0.09,
        scrollTrigger: { trigger: "[data-about-body]", start: "top 78%", once: true },
      });
      // photo parallax inside its rounded mask (±20px, §2.4)
      gsap.fromTo(
        "[data-photo]",
        { y: -16 },
        {
          y: 16,
          ease: "none",
          scrollTrigger: {
            trigger: "[data-photo-frame]",
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        },
      );
    },
    { scope },
  );

  return (
    <section ref={scope} id="about" aria-label="About Taj" className="px-5 pt-32 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <header data-about-head className="max-w-3xl">
          <h2 className="font-display text-[9.5vw] font-extrabold leading-[0.95] tracking-[-0.03em] sm:text-[7vw] xl:text-[6.5rem]">
            <SplitWords text={about.heading} accent={about.accentWord} />
          </h2>
        </header>

        <div data-about-body className="mt-12 grid items-center gap-10 md:grid-cols-[2fr_3fr] md:gap-16">
          <div
            data-rise
            data-photo-frame
            className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-3xl shadow-soft"
          >
            <img
              data-photo
              src={about.photo.src}
              alt={about.photo.alt}
              loading="lazy"
              className="h-full w-full scale-[1.08] object-cover"
            />
          </div>

          <div className="max-w-xl">
            {about.body.map((paragraph) => (
              <p key={paragraph.slice(0, 24)} data-rise className="mt-5 text-stone first:mt-0">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
