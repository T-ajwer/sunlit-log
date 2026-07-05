/**
 * Splits a headline into per-word spans for GSAP choreography (§2.4).
 * Outer span ([data-wordwrap]) clips the shear/settle; inner span ([data-word])
 * is the animation target. Padding compensates for descender clipping.
 * Trailing gap is a non-breaking space: normal trailing spaces collapse inside
 * inline-blocks, which would weld the words together.
 */
export default function SplitWords({ text, accent }: { text: string; accent?: string }) {
  const words = text.split(" ");
  return (
    <>
      {words.map((word, i) => (
        <span
          key={`${word}-${i}`}
          data-wordwrap
          className="inline-block overflow-hidden align-top pb-[0.1em] -mb-[0.1em]"
        >
          <span
            data-word
            className={`inline-block ${
              accent && word.replace(/[.,!?]/g, "") === accent ? "text-rani" : ""
            }`}
          >
            {word}
            {i < words.length - 1 ? " " : ""}
          </span>
        </span>
      ))}
    </>
  );
}
