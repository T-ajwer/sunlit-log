import { useSound } from "../../lib/sound";

/*
  Sound toggle: off by default, clearly labeled, never autoplaying
  (CLAUDE.md §ACCESSIBILITY). aria-pressed exposes state to assistive tech; the
  animated bars are decorative and hidden from it.
*/

export default function SoundToggle() {
  const { enabled, toggle } = useSound();

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={enabled}
      data-magnetic
      className="group flex items-center gap-2.5 rounded-pill border border-line px-3.5 py-2 text-xs uppercase tracking-[0.2em] text-muted transition-colors hover:border-chrome hover:text-ink"
    >
      <span
        aria-hidden="true"
        className="flex h-3 items-end gap-[3px]"
      >
        {[0.5, 1, 0.7].map((h, i) => (
          <span
            key={i}
            className="w-[2px] rounded-full transition-all duration-300"
            style={{
              height: enabled ? `${h * 100}%` : "18%",
              background: enabled ? "var(--color-gold)" : "var(--color-muted)",
            }}
          />
        ))}
      </span>
      Sound {enabled ? "on" : "off"}
    </button>
  );
}
