import { type CSSProperties } from "react";

/*
  Per-Ground signature visuals (CLAUDE.md §Phase 2). Farm carries the green ->
  yellow -> red diagnostic motif; Language leads with the کسان Nastaliq wordmark;
  Ring is purely typographic since there is no boxing asset yet. Images sit in
  fixed aspect-ratio frames so they never shift the pinned ScrollTrigger layout.

  کسان is the Phase 4 kinetic keeper (CLAUDE.md §WOW #1). SplitText would break
  Nastaliq's connected ligatures, so instead the real text is "written" right to
  left (Urdu direction) as the Ground scrubs: the [data-g-write] element's --kw
  clip-path variable is driven by the Ground's own pin timeline, so the word
  assembles as you scroll into Ground II and un-writes as you scroll back. The
  glyphs stay real and shaped; the motion is decorative and the accessible name is
  on the element; the CSS fallback keeps it visible if the script never runs.
*/

function Figure({
  src,
  alt,
  caption,
}: {
  src: string;
  alt: string;
  caption: string;
}) {
  return (
    <figure className="overflow-hidden rounded-card border border-line bg-surface">
      <div className="aspect-[16/10] w-full">
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className="h-full w-full object-contain"
        />
      </div>
      <figcaption className="border-t border-line px-4 py-3 text-xs text-muted">
        {caption}
      </figcaption>
    </figure>
  );
}

export function FarmVisual() {
  const lights: { name: string; value: string }[] = [
    { name: "healthy", value: "var(--color-emerald)" },
    { name: "caution", value: "var(--color-gold)" },
    { name: "alert", value: "var(--color-crimson)" },
  ];
  return (
    <div className="flex flex-col gap-5">
      <ul
        className="flex items-center gap-6"
        aria-label="Crop-health signal, read as a traffic light"
      >
        {lights.map((l) => (
          <li key={l.name} className="flex items-center gap-2.5">
            <span
              aria-hidden="true"
              className="h-4 w-4 rounded-full"
              style={{ background: l.value, boxShadow: `0 0 18px ${l.value}` }}
            />
            <span className="text-xs uppercase tracking-[0.2em] text-muted">
              {l.name}
            </span>
          </li>
        ))}
      </ul>
      <Figure
        src="/assets/agri-shap.webp"
        alt="SHAP bar chart answering why the crop model recommended coffee, with Humidity and Nitrogen on top"
        caption="SHAP: Humidity and Nitrogen drive the call, the same as Brazil's coffee belt."
      />
    </div>
  );
}

export function LanguageVisual() {
  return (
    <div className="flex flex-col gap-7">
      <div className="flex flex-wrap items-baseline gap-x-6 gap-y-2">
        <span
          data-g-write
          lang="ur"
          dir="rtl"
          aria-label="KISSAN, the Urdu word for farmer"
          className="nastaliq inline-block text-[clamp(3rem,7.5vw,6rem)] leading-[1.15] text-chrome"
          // Negative top/right/bottom insets so the wipe only clips horizontally
          // (the RTL write) and never severs Nastaliq's tall strokes / overflow.
          style={{ clipPath: "inset(-0.5em -0.2em -0.4em var(--kw, 0%))" } as CSSProperties}
        >
          کسان
        </span>
        <span className="text-sm uppercase tracking-[0.25em] text-muted">
          kissan &middot; &ldquo;farmer&rdquo;
        </span>
      </div>
      <Figure
        src="/assets/sentiment-space.webp"
        alt="The live sentiment Space reading a neutral Roman Urdu sentence as negative at 35.8% confidence"
        caption="A documented failure: a neutral sentence read negative, 35.8% confidence."
      />
    </div>
  );
}

export function RingVisual() {
  return (
    <div className="rounded-card border border-line bg-surface p-8 md:p-10">
      <p className="font-display text-[clamp(2rem,4vw,3rem)] leading-[1.05] text-ink">
        The ring is a{" "}
        <span className="text-crimson">labeled dataset.</span>
      </p>
      <p className="mt-5 max-w-[38ch] leading-relaxed text-muted">
        Every round is ground truth, annotated in real time. The eye that scores a
        fight is the eye that catches a mislabeled frame.
      </p>
    </div>
  );
}
