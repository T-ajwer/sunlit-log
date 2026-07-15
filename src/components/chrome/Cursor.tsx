import { useRef, useState } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "../../lib/gsap";

/*
  Custom cursor (CLAUDE.md §TECH STACK): a precise dot with a lagging ring that
  grows over interactive targets. Mounts only on fine-pointer devices with motion
  allowed; touch and prefers-reduced-motion keep the native cursor and this
  renders nothing, so magnetism is disabled exactly where the brief requires.
*/

const INTERACTIVE = "a, button, [data-magnetic]";

export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  // Touch devices must not mount the cursor AT ALL: rendering the divs while
  // skipping only the listeners leaves a dead dot+ring parked at 0,0 (the
  // "static cursor in the corner" bug on phones).
  const [active] = useState(
    () =>
      window.matchMedia("(pointer: fine)").matches && !prefersReducedMotion(),
  );

  useGSAP(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (prefersReducedMotion() || !fine || !dot.current || !ring.current) return;

    document.documentElement.classList.add("has-custom-cursor");
    gsap.set([dot.current, ring.current], { xPercent: -50, yPercent: -50 });

    const dx = gsap.quickTo(dot.current, "x", { duration: 0.08, ease: "power3" });
    const dy = gsap.quickTo(dot.current, "y", { duration: 0.08, ease: "power3" });
    const rx = gsap.quickTo(ring.current, "x", { duration: 0.42, ease: "power3" });
    const ry = gsap.quickTo(ring.current, "y", { duration: 0.42, ease: "power3" });

    const move = (e: PointerEvent) => {
      dx(e.clientX);
      dy(e.clientY);
      rx(e.clientX);
      ry(e.clientY);
    };

    const over = (e: PointerEvent) => {
      const hit = (e.target as Element | null)?.closest(INTERACTIVE);
      gsap.to(ring.current, {
        scale: hit ? 1.9 : 1,
        borderColor: hit ? "var(--color-gold)" : "var(--color-chrome)",
        duration: 0.3,
        ease: "power2.out",
      });
    };

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerover", over, { passive: true });

    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", over);
      document.documentElement.classList.remove("has-custom-cursor");
    };
  }, []);

  if (!active) return null;

  return (
    <div aria-hidden="true">
      <div
        ref={ring}
        className="pointer-events-none fixed left-0 top-0 z-cursor h-9 w-9 rounded-full border border-chrome mix-blend-difference"
      />
      <div
        ref={dot}
        className="pointer-events-none fixed left-0 top-0 z-cursor h-1.5 w-1.5 rounded-full bg-chrome mix-blend-difference"
      />
    </div>
  );
}
