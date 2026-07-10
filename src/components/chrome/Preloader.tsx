import { useRef, useState } from "react";
import { gsap, useGSAP, SplitText } from "../../lib/gsap";

/*
  Preloader (CLAUDE.md §SITE STRUCTURE): counter 00 -> 100 with the wordmark
  assembling from its letters, perceived under ~1.8s. Only mounts when motion is
  allowed (App gates it). When the count completes it calls onReady (which starts
  the hero reveal), then slides itself up with GSAP and calls onExit to unmount,
  so the hero reveal overlaps the exit wipe. Uses GSAP (already loaded) rather
  than a second animation library, keeping the critical path light. It is
  aria-hidden: the real content sits behind it.
*/

const DURATION = 1.4;

export default function Preloader({
  onReady,
  onExit,
}: {
  onReady: () => void;
  onExit: () => void;
}) {
  const root = useRef<HTMLDivElement>(null);
  const mark = useRef<HTMLSpanElement>(null);
  const [count, setCount] = useState(0);

  useGSAP(
    () => {
      const split = SplitText.create(mark.current, {
        type: "chars",
        aria: "hidden",
      });
      gsap.from(split.chars, {
        yPercent: 120,
        opacity: 0,
        stagger: 0.03,
        duration: 0.7,
        ease: "power3.out",
      });

      const counter = { v: 0 };
      gsap.to(counter, {
        v: 100,
        duration: DURATION,
        ease: "power2.inOut",
        onUpdate: () => setCount(Math.round(counter.v)),
        onComplete: () => {
          onReady();
          gsap.to(root.current, {
            yPercent: -100,
            duration: 0.7,
            ease: "power4.inOut",
            onComplete: onExit,
          });
        },
      });

      return () => split.revert();
    },
    { scope: root },
  );

  return (
    <div
      ref={root}
      aria-hidden="true"
      className="fixed inset-0 z-preloader flex flex-col justify-between bg-bg px-6 py-8 md:px-12"
    >
      <span className="text-xs uppercase tracking-[0.3em] text-muted">
        Tajwer Fatima
      </span>

      <div className="flex flex-1 items-center justify-center overflow-hidden">
        <span
          ref={mark}
          className="font-display text-[clamp(2.5rem,10vw,8rem)] font-semibold leading-none text-ink"
        >
          Ground&nbsp;Truth
        </span>
      </div>

      <div className="flex items-end justify-between gap-6">
        <span className="tnum font-display text-2xl text-muted">
          {String(count).padStart(3, "0")}
        </span>
        <span
          aria-hidden="true"
          className="relative mb-2 h-[2px] flex-1 overflow-hidden bg-line"
        >
          <span
            className="metallic absolute inset-y-0 left-0 block"
            style={{ width: `${count}%` }}
          />
        </span>
      </div>
    </div>
  );
}
