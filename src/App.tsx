import { useEffect, useState } from "react";
import { useLenis } from "./lib/useLenis";
import { prefersReducedMotion, ScrollTrigger } from "./lib/gsap";
import { markIntroDone } from "./lib/intro";
import { SoundProvider } from "./lib/sound";
import Preloader from "./components/chrome/Preloader";
import Cursor from "./components/chrome/Cursor";
import Grain from "./components/chrome/Grain";
import EasterEgg from "./components/chrome/EasterEgg";
import Nav from "./components/chrome/Nav";
import Hero from "./components/Hero";
import Grounds from "./components/grounds";
import Archive from "./components/sections/Archive";
import BuildInPublic from "./components/sections/BuildInPublic";
import About from "./components/sections/About";

/*
  Full single-page site (CLAUDE.md §SITE STRUCTURE): preloader + hero + the three
  pinned Grounds + Selected Work + Build in Public + About/Contact. The preloader
  only runs when motion is allowed; under prefers-reduced-motion the intro is
  already "done" and the hero renders static. A fallback timer guarantees content
  is never gated behind a stuck intro.
*/

export default function App() {
  useLenis();

  const reduced = prefersReducedMotion();
  const [introDone, setIntroDone] = useState(reduced);
  const [showPreloader, setShowPreloader] = useState(!reduced);

  const finishIntro = () => {
    setIntroDone(true);
    markIntroDone();
  };

  // Safety net: never let a stuck intro keep the hero hidden or the preloader up.
  useEffect(() => {
    if (introDone) return;
    const id = window.setTimeout(() => {
      finishIntro();
      setShowPreloader(false);
    }, 3500);
    return () => window.clearTimeout(id);
  }, [introDone]);

  // Once the display font swaps in, headline metrics change; recompute the
  // pinned Ground trigger positions so pins start and end at the right scroll.
  useEffect(() => {
    let cancelled = false;
    document.fonts.ready.then(() => {
      if (!cancelled) ScrollTrigger.refresh();
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <SoundProvider>
      <Cursor />
      <Grain />
      <EasterEgg />

      {showPreloader && (
        <Preloader
          onReady={finishIntro}
          onExit={() => setShowPreloader(false)}
        />
      )}

      <a
        href="#main"
        className="sr-only rounded-pill bg-ink px-5 py-2.5 text-bg focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-nav"
      >
        Skip to content
      </a>

      <Nav />

      <main id="main">
        <Hero />
        <Grounds />
        <Archive />
        <BuildInPublic />
        <About />
      </main>

      <footer className="border-t border-line px-6 py-16 text-sm text-muted md:px-12">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-2">
          <p className="font-display text-ink">Ground Truth</p>
          <p>Built in public, one logged day at a time. Faisalabad, Pakistan.</p>
        </div>
      </footer>
    </SoundProvider>
  );
}
