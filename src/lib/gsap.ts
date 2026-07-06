import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export const prefersReducedMotion = (): boolean =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Shared entrance: rise + fade. Exponential ease-out for glide, no bounce. */
export const ENTRANCE = {
  y: 32,
  opacity: 0,
  duration: 0.8,
  ease: "expo.out",
} as const;

/** Word reveal for split headlines: plays once, smooth, never scroll-scrubbed. */
export const WORD_REVEAL = {
  yPercent: 110,
  duration: 1.1,
  ease: "expo.out",
  stagger: 0.06,
} as const;

export { gsap, ScrollTrigger, useGSAP };
