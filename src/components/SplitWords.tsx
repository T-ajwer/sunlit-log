/**
 * Splits a headline into per-word spans for GSAP choreography.
 * Outer span ([data-wordwrap]) clips the reveal; inner span ([data-word])
 * is the animation target. Padding compensates for descender clipping.
 * Trailing gap is a non-breaking space: normal trailing spaces collapse inside
 * inline-blocks, which would weld the words together.
 */
export default function SplitWords({
  text,
  accent,
  accentClass = "italic text-rani",
}: {
  text: string;
  accent?: string;
  accentClass?: string;
}) {
  const words = text.split(" ");
  return (
    <>
      {words.map((word, i) => (
        <span
          key={`${word}-${i}`}
          data-wordwrap
          className="inline-block overflow-hidden align-top pb-[0.12em] -mb-[0.12em]"
        >
          <span
            data-word
            className={`inline-block ${
              accent && word.replace(/[.,!?]/g, "") === accent ? accentClass : ""
            }`}
          >
            {word}
            {i < words.length - 1 ? " " : ""}
          </span>
        </span>
      ))}
    </>
  );
}
