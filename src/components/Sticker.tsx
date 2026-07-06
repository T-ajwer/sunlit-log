/** The one playful element: a truck-art phool-patti flower in the luxe palette. */
export default function Sticker() {
  const petals = Array.from({ length: 8 }, (_, i) => i * 45);
  return (
    <span
      className="sticker inline-block rotate-[-8deg] drop-shadow-[0_8px_18px_rgba(4,10,22,0.5)]"
      aria-hidden="true"
    >
      <svg width="84" height="84" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* sticker backing */}
        <path
          d="M61 4c31 0 53 21 53 52s-21 58-54 58S7 92 7 59 30 4 61 4Z"
          fill="var(--color-ink)"
        />
        {/* phool-patti petals */}
        {petals.map((angle) => (
          <g key={angle} transform={`rotate(${angle} 60 60)`}>
            <path
              d="M60 14c7 8 9 18 0 27-9-9-7-19 0-27Z"
              fill={angle % 90 === 0 ? "var(--color-burgundy)" : "var(--color-butter)"}
              stroke="var(--color-paper)"
              strokeWidth="3.5"
              strokeLinejoin="round"
            />
          </g>
        ))}
        {/* center */}
        <circle cx="60" cy="60" r="12" fill="var(--color-rani)" stroke="var(--color-paper)" strokeWidth="3.5" />
        <circle cx="60" cy="60" r="4" fill="var(--color-paper)" />
        {/* patti dots between petals */}
        {petals.map((angle) => (
          <g key={`dot-${angle}`} transform={`rotate(${angle + 22.5} 60 60)`}>
            <circle cx="60" cy="22" r="3" fill="var(--color-burgundy)" />
          </g>
        ))}
      </svg>
    </span>
  );
}
