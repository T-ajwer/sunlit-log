import { useEffect } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger, prefersReducedMotion } from "./gsap";

/*
  Lenis smooth-scroll substrate synced to ScrollTrigger (CLAUDE.md §TECH STACK).
  Disabled entirely under prefers-reduced-motion: the page falls back to the
  browser's native scroll, which is the graceful, fully-usable path the brief
  requires. Cleanup removes the ticker callback and destroys the instance.
*/
export function useLenis(): void {
  useEffect(() => {
    if (prefersReducedMotion()) return;

    const lenis = new Lenis({ anchors: true });
    lenis.on("scroll", ScrollTrigger.update);

    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  }, []);
}
