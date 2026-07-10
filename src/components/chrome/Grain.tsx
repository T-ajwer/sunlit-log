/*
  Subtle, static film grain over the whole site (CLAUDE.md §ART DIRECTION). This
  is cinematic texture, not a decorative paper filter: it is fixed, non-animated
  (no flicker), purely decorative, and hidden from assistive tech. The noise is
  an inline SVG data URI so it ships zero network requests.
*/

const NOISE =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='140' height='140'>` +
      `<filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/>` +
      `<feColorMatrix type='saturate' values='0'/></filter>` +
      `<rect width='100%' height='100%' filter='url(#n)'/></svg>`,
  );

export default function Grain() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-overlay opacity-[0.05] mix-blend-soft-light"
      style={{ backgroundImage: `url("${NOISE}")`, backgroundSize: "140px 140px" }}
    />
  );
}
