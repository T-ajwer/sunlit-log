import { useEffect, useState } from "react";
import { links, nav } from "../data/content";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-[background-color,box-shadow] duration-300 ${
        scrolled
          ? "bg-paper/80 shadow-[0_1px_0_rgba(242,237,226,0.08)] backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-8"
      >
        <a
          href="#top"
          className="rounded-pill px-3 py-1.5 font-display text-lg font-semibold tracking-tight transition-colors hover:bg-ink/5"
        >
          <span className="sm:hidden">Taj</span>
          <span className="hidden sm:inline">{nav.name}</span>
        </a>
        <ul className="flex items-center gap-0.5 sm:gap-1">
          {nav.links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="rounded-pill px-3 py-2 text-[0.95rem] font-medium text-stone transition-colors hover:bg-ink/5 hover:text-ink sm:px-4"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href={links.github}
              target="_blank"
              rel="noreferrer"
              className="rounded-pill px-3 py-2 text-[0.95rem] font-medium text-stone transition-colors hover:bg-ink/5 hover:text-ink sm:px-4"
            >
              GitHub <span aria-hidden="true">↗</span>
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
