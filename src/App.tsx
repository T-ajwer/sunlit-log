import { useEffect } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "./lib/gsap";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import FeatureStory from "./components/FeatureStory";
import CaseStudy from "./components/CaseStudy";
import WorkGrid from "./components/WorkGrid";
import NowBoard from "./components/NowBoard";
import About from "./components/About";
import Footer from "./components/Footer";

/** Lenis smooth scroll substrate, synced to ScrollTrigger (§2.4). */
function useLenis() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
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

export default function App() {
  useLenis();

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-cloud focus:px-5 focus:py-2.5 focus:shadow-soft"
      >
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <FeatureStory />
        <CaseStudy />
        <WorkGrid />
        <NowBoard />
        <About />
      </main>
      <Footer />
    </>
  );
}
