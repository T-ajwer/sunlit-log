import { useState } from "react";
import SoundToggle from "./SoundToggle";

/*
  Site shell nav. Desktop shows the chapter links inline; small screens collapse
  them into a full-screen overlay menu that mounts with a CSS entrance (no JS
  animation lib on the critical path). The nav is a real <header>/<nav> landmark
  and every link is a same-page anchor Lenis eases to.
*/

const LINKS = [
  { label: "The Farm", href: "#farm" },
  { label: "The Language", href: "#language" },
  { label: "The Ring", href: "#ring" },
  { label: "Work", href: "#work" },
  { label: "Log", href: "#log" },
  { label: "About", href: "#about" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    // Exclusion blend (ACT2-MOTION.md §3.5): the white chrome stays legible over
    // the dark base AND flips to ink over the Archive's cream panel, with zero
    // conditional styling. The mobile menu is a SIBLING of the blended bar: a
    // child cannot opt out of a parent's blend (the subtree flattens first), so
    // the solid-surface overlay must live outside it.
    <header className="fixed inset-x-0 top-0 z-nav">
      <div className="flex items-center justify-between px-6 py-4 mix-blend-exclusion md:px-12">
        <a
          href="#top"
          data-magnetic
          className="font-display text-lg font-semibold tracking-tight text-ink"
        >
          Tajwer Fatima
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              data-magnetic
              className="text-sm text-muted transition-colors hover:text-ink"
            >
              {l.label}
            </a>
          ))}
          <SoundToggle />
        </nav>

        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open menu"
          className="font-display text-sm uppercase tracking-[0.2em] text-ink md:hidden"
        >
          Menu
        </button>
      </div>

      {open && (
        <div className="menu-in fixed inset-0 z-overlay flex flex-col bg-surface px-6 py-4">
          <div className="flex items-center justify-between">
            <span className="font-display text-lg font-semibold text-ink">
              Tajwer Fatima
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="font-display text-sm uppercase tracking-[0.2em] text-ink"
            >
              Close
            </button>
          </div>

          <nav
            aria-label="Mobile"
            className="flex flex-1 flex-col justify-center gap-2"
          >
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="font-display text-4xl font-medium text-ink transition-colors hover:text-muted"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="pb-4">
            <SoundToggle />
          </div>
        </div>
      )}
    </header>
  );
}
