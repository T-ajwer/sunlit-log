/** The one playful element (§2.5): a hand-drawn boxing glove sticker. */
export default function Sticker() {
  return (
    <span
      className="sticker inline-block rotate-[-8deg] drop-shadow-[0_6px_14px_rgba(22,22,26,0.14)]"
      aria-hidden="true"
    >
      <svg width="88" height="88" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* sticker backing */}
        <path
          d="M61 4c31 0 53 21 53 52s-21 58-54 58S7 92 7 59 30 4 61 4Z"
          fill="var(--color-cloud)"
        />
        {/* mitt */}
        <path
          d="M38 66c-9-15-4-34 13-41 17-7 36-1 42 14 5 13 0 26-10 33-3 2-7 4-11 5l-1 9-23-3v-8c-4-2-8-5-10-9Z"
          fill="var(--color-peach)"
          stroke="var(--color-ink)"
          strokeWidth="4"
          strokeLinejoin="round"
        />
        {/* thumb */}
        <path
          d="M38 66c-7 0-13 5-12 11 1 6 7 9 13 8l10-2"
          fill="var(--color-peach)"
          stroke="var(--color-ink)"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* cuff */}
        <rect
          x="47"
          y="86"
          width="31"
          height="17"
          rx="8"
          fill="var(--color-mint)"
          stroke="var(--color-ink)"
          strokeWidth="4"
        />
        {/* laces */}
        <path
          d="M57 45l14 6M59 54l13 5"
          stroke="var(--color-ink)"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        {/* motion ticks */}
        <path
          d="M99 28l9-7M103 41l11-3"
          stroke="var(--color-ink)"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}
