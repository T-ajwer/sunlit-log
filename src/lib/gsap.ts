import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

/*
  One shared GSAP context for the whole site (CLAUDE.md §MOTION SYSTEM).
  Plugins register exactly once here. SplitText and ScrollTrigger are now free,
  including former Club plugins, so we use them freely. All scene setup runs
  through useGSAP() for automatic scoped cleanup.
*/
gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

export const prefersReducedMotion = (): boolean =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Signature easings. No linear, no default ease anywhere (CLAUDE.md §MOTION). */
export const EASE = {
  entrance: "power4.out",
  reveal: "expo.out",
  micro: "power2.out",
} as const;

/* Duration bands from the brief: hero 1.2-1.8s, reveals 0.6-1.0s, micro 0.2-0.4s. */
export const DUR = {
  hero: 1.4,
  reveal: 0.8,
  micro: 0.3,
  stagger: 0.06,
} as const;

/*
  Dev-only: expose gsap so preview/QA tooling can pause the global timeline for
  stable screenshots of animated scenes. Guarded by import.meta.env.DEV, so it is
  stripped from production builds entirely.
*/
if (import.meta.env.DEV) {
  Object.assign(window as unknown as Record<string, unknown>, {
    gsap,
    ScrollTrigger,
  });
}

export { gsap, ScrollTrigger, SplitText, useGSAP };
