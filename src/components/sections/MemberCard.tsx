/*
  Member card (Taj's request, echoing the Sunlit Log credential, reworked for the
  Ground Truth dark + metallic aesthetic). Stacked label/value typography with
  metallic divider lines, her pixel-art cutout as the ID photo on a cream backing
  (so the residual white edges of the cutout disappear), a real barcode for the
  credential finish, and a soft blurred field-gradient glow for a luxe feel.
  Member 001 and the 25 Jan 2026 start are real facts.
*/

const GROUNDS = [
  { label: "The farm", color: "var(--color-emerald)" },
  { label: "The language", color: "var(--color-cobalt)" },
  { label: "The ring", color: "var(--color-crimson)" },
];

// Deterministic bar widths (px) for the credential barcode; even = ink, odd = gap.
const BARS = [
  2, 1, 3, 1, 1, 2, 1, 3, 2, 1, 1, 2, 3, 1, 2, 1, 1, 3, 1, 2, 2, 1, 3, 1, 1, 2, 1,
  1, 3, 2, 1, 2, 1, 3, 1, 1, 2, 1, 3, 1,
];

function Barcode() {
  return (
    <div
      aria-hidden="true"
      className="flex h-9 items-stretch overflow-hidden rounded-[3px] px-2"
      style={{ background: "var(--color-cream)" }}
    >
      {BARS.map((w, i) => (
        <span
          key={i}
          className="shrink-0"
          style={{
            width: `${w}px`,
            background: i % 2 === 0 ? "var(--color-charcoal)" : "transparent",
          }}
        />
      ))}
    </div>
  );
}

export default function MemberCard() {
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-line bg-surface2 p-6 transition-transform duration-300 hover:-translate-y-1">
      {/* Blurred field-gradient glow: the luxe touch, behind the content. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          filter: "blur(40px)",
          background: [
            "radial-gradient(60% 55% at 18% 18%, color-mix(in srgb, var(--color-crimson) 32%, transparent), transparent 70%)",
            "radial-gradient(58% 52% at 92% 82%, color-mix(in srgb, var(--color-cobalt) 28%, transparent), transparent 70%)",
          ].join(", "),
        }}
      />
      <div aria-hidden="true" className="metallic absolute inset-x-0 top-0 h-1" />

      <div className="relative">
        <div className="flex items-center justify-between text-[0.7rem] uppercase tracking-[0.25em] text-muted">
          <span>Ground Truth &middot; Field Club</span>
          <span className="tnum text-chrome">No. 001</span>
        </div>

        <div className="mt-6 flex items-start justify-between gap-4">
          <div className="min-w-0">
            <span className="text-[0.7rem] uppercase tracking-[0.2em] text-muted">
              Employee
            </span>
            <p className="font-display text-2xl font-semibold leading-tight text-ink">
              Tajwer Fatima
            </p>
            <p className="mt-1 text-[0.7rem] uppercase tracking-[0.3em] text-gold">
              AI Engineer
            </p>
            <ul className="mt-4 flex flex-col gap-1.5 text-xs text-muted">
              {GROUNDS.map((g) => (
                <li key={g.label} className="flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-full"
                    style={{ background: g.color }}
                  />
                  {g.label}
                </li>
              ))}
            </ul>
          </div>

          <div
            className="w-[80px] shrink-0 overflow-hidden rounded-lg border border-line"
            style={{ background: "var(--color-cream)" }}
          >
            <div className="aspect-[3/4] w-full">
              <img
                src="/assets/taj-hero.webp"
                alt="Pixel-art portrait of Tajwer Fatima"
                loading="lazy"
                className="h-full w-full object-cover object-top"
                style={{ imageRendering: "pixelated" }}
              />
            </div>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="metallic my-5 h-px w-full opacity-70"
        />

        <div className="flex items-end justify-between">
          <div>
            <span className="text-[0.7rem] uppercase tracking-[0.2em] text-muted">
              Logging since
            </span>
            <p className="tnum font-display text-ink">25.01.2026</p>
          </div>
          <div className="text-right">
            <span className="text-[0.7rem] uppercase tracking-[0.2em] text-muted">
              Signature
            </span>
            <p className="font-display text-xl text-chrome">Tajwer</p>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="metallic my-5 h-px w-full opacity-70"
        />

        <div className="flex items-center justify-between gap-4">
          <Barcode />
          <span className="tnum text-[0.7rem] uppercase tracking-[0.2em] text-muted">
            GT &middot; 001 &middot; 2026
          </span>
        </div>
      </div>
    </div>
  );
}
