import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export const prefersReducedMotion = (): boolean =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Shared entrance: rise + fade per §2.4. Skips itself under reduced motion. */
export const ENTRANCE = {
  y: 32,
  opacity: 0,
  duration: 0.7,
  ease: "power3.out",
} as const;

export { gsap, ScrollTrigger, useGSAP };
