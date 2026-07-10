import { useEffect, useRef, useState } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "../../lib/gsap";
import { useSound } from "../../lib/sound";

/*
  Hidden interaction (CLAUDE.md §WOW #2): type "kissan" and farm mode blooms a
  burst of phool-patti (truck-art florals) with the horn honk. The flowers are
  clean geometric ornament, not sketchy illustration. The horn only sounds if the
  visitor has turned sound on (tied to the toggle, never autoplayed). GSAP drives
  the bloom + auto-dismiss (a single timeline, no extra animation lib); the whole
  overlay is pointer-events-none and collapses to a plain hold under
  prefers-reduced-motion.
*/

const SEQUENCE = "kissan";

const FLOWERS = [
  { top: "14%", left: "9%", size: 120, color: "var(--color-emerald)" },
  { top: "20%", left: "80%", size: 150, color: "var(--color-crimson)" },
  { top: "63%", left: "15%", size: 138, color: "var(--color-cobalt)" },
  { top: "70%", left: "82%", size: 116, color: "var(--color-turquoise)" },
  { top: "84%", left: "46%", size: 104, color: "var(--color-crimson)" },
];

function Flower({ color, size }: { color: string; size: number }) {
  const petals = 8;
  return (
    <svg viewBox="-50 -50 100 100" width={size} height={size} aria-hidden="true">
      {Array.from({ length: petals }).map((_, i) => (
        <ellipse
          key={i}
          cx="0"
          cy="-26"
          rx="9"
          ry="22"
          transform={`rotate(${(i * 360) / petals})`}
          style={{ fill: color, opacity: 0.9 }}
        />
      ))}
      <circle r="12" style={{ fill: "var(--color-gold)" }} />
      <circle r="5" style={{ fill: "var(--color-bg)" }} />
    </svg>
  );
}

export default function EasterEgg() {
  const [active, setActive] = useState(false);
  const overlay = useRef<HTMLDivElement>(null);
  const { play } = useSound();

  useEffect(() => {
    let buffer = "";
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName)) return;
      if (e.key.length !== 1) return;

      buffer = (buffer + e.key.toLowerCase()).slice(-SEQUENCE.length);
      if (buffer === SEQUENCE) {
        buffer = "";
        setActive((prev) => {
          if (!prev) play("horn");
          return true;
        });
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [play]);

  useGSAP(
    () => {
      if (!active || !overlay.current) return;

      if (prefersReducedMotion()) {
        gsap.delayedCall(2.4, () => setActive(false));
        return;
      }

      const tl = gsap.timeline({ onComplete: () => setActive(false) });
      tl.fromTo(overlay.current, { opacity: 0 }, { opacity: 1, duration: 0.3 });
      tl.from(
        "[data-flower]",
        {
          scale: 0,
          opacity: 0,
          rotate: -40,
          transformOrigin: "center",
          stagger: 0.06,
          duration: 0.6,
          ease: "back.out(1.7)",
        },
        "<",
      );
      tl.from("[data-egg-label]", { opacity: 0, y: 12, duration: 0.45 }, "-=0.3");
      tl.to({}, { duration: 1.6 });
      tl.to(overlay.current, { opacity: 0, duration: 0.4, ease: "power2.in" });
    },
    { scope: overlay, dependencies: [active] },
  );

  if (!active) return null;

  return (
    <div
      ref={overlay}
      role="status"
      aria-label="Farm mode"
      className="pointer-events-none fixed inset-0 z-overlay flex items-center justify-center"
    >
      {FLOWERS.map((f, i) => (
        <div
          key={i}
          data-flower
          className="absolute"
          style={{ top: f.top, left: f.left }}
        >
          <Flower color={f.color} size={f.size} />
        </div>
      ))}

      <div data-egg-label className="relative text-center">
        <span
          lang="ur"
          dir="rtl"
          className="nastaliq block text-[clamp(3rem,10vw,5rem)] leading-none text-chrome"
        >
          کسان
        </span>
        <span className="mt-3 block text-xs uppercase tracking-[0.35em] text-muted">
          farm mode
        </span>
      </div>
    </div>
  );
}
