import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type ElementType,
} from "react";
import { gsap, ScrollTrigger, useGSAP } from "../../lib/gsap";
import { STUDY_DAY, JOURNEY_LENGTH } from "../../lib/journey";
import { trailColor, type RGB } from "../../lib/paint";
import {
  projects,
  workSection,
  type Project,
  type ProjectStatus,
} from "../../data/content";

/*
  THE ARCHIVE (ACT2-MOTION.md §4, Taj's picks: cream panel, outro to #log).
  Selected Work rebuilt as a scroll takeover: a cream "paper" panel rises over
  the dark site, pins, and its scattered project grid scrolls through while
  cards scale in from the gutter corners and out again (enter/exit math from
  the reference, §4.4). The outro hands off to Build in Public, then the panel
  exits upward revealing the log.

  Engineering (§4.6): section-scoped, not whole-page RAF. The in-flow section
  provides scroll length (height = grid content height, set on measure); the
  panel is position:fixed only inside the takeover matchMedia context, driven
  by one scrubbed timeline whose durations are in PIXELS so scroll maps 1:1:
  rise (1vh) -> inner scroll (wrapH - vh) -> exit (1vh). Card offsets are
  measured once per refresh; each frame is arithmetic + quickSetter writes,
  no layout reads. Mobile (<768px) gets a normal-flow cream section with a
  one-shot entrance; reduced motion gets the static section. Content is fully
  present without JS in all paths.
*/

const ACCENTS = [
  "var(--color-emerald)",
  "var(--color-cobalt)",
  "var(--color-gold)",
  "var(--color-turquoise)",
  "var(--color-crimson)",
  "var(--color-chrome)",
];

const STATUS_COLOR: Record<ProjectStatus, string> = {
  Deployed: "var(--color-emerald)",
  "Under review": "var(--color-gold)",
  "In progress": "var(--color-cobalt)",
  Complete: "var(--color-chrome)",
};

interface Cell {
  project: number;
  col: number;
  row: number;
}

/** Scatter layout from the reference (ACT2-MOTION.md §4.2): one card per row at
 *  a staggered column, a second card every third row, other cells left empty. */
function buildLayout(count: number, cols: number): Cell[] {
  const cells: Cell[] = [];
  let placed = 0;
  let row = 0;
  while (placed < count) {
    const a = (row * 2 + (row % 2)) % cols;
    cells.push({ project: placed++, col: a, row });
    if (placed < count && row % 3 === 0) {
      let b = (a + 2) % cols;
      if (b === a) b = (a + 1) % cols;
      cells.push({ project: placed++, col: b, row });
    }
    row++;
  }
  return cells;
}

function useCols(): number {
  const read = () =>
    window.innerWidth >= 1024 ? 4 : window.innerWidth >= 640 ? 3 : 2;
  const [cols, setCols] = useState(read);
  useEffect(() => {
    const onResize = () => setCols(read());
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);
  return cols;
}

function StatusChip({ status }: { status: ProjectStatus }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.12em] text-muted">
      <span
        aria-hidden="true"
        className="h-1.5 w-1.5 rounded-full"
        style={{ background: STATUS_COLOR[status] }}
      />
      {status}
    </span>
  );
}

/* Dark decal on the cream panel: figure cards lead with their chart, type-only
   projects become typographic monuments (ACT2-MOTION.md §4.3). */
function ArchiveCard({ project, accent }: { project: Project; accent: string }) {
  const isLink = Boolean(project.link);
  const Tag = (isLink ? "a" : "article") as ElementType;
  const linkProps = isLink
    ? { href: project.link, target: "_blank", rel: "noreferrer", "data-magnetic": true }
    : {};

  return (
    <Tag
      {...linkProps}
      style={{ "--card-accent": accent } as CSSProperties}
      className="group flex h-full flex-col overflow-hidden rounded-card border border-charcoal/20 bg-surface p-4 transition-colors hover:[border-color:var(--card-accent)]"
    >
      {project.thumb ? (
        <>
          <div className="min-h-0 flex-1 overflow-hidden rounded-lg bg-bg">
            <img
              src={project.thumb}
              alt={`${project.title} figure`}
              loading="lazy"
              className="h-full w-full object-contain"
            />
          </div>
          <div className="pt-3">
            <p
              className="font-display text-lg font-semibold leading-tight"
              style={{ color: accent }}
            >
              {project.metric}
            </p>
            <h3 className="mt-1 font-display text-sm text-ink">{project.title}</h3>
            <div className="mt-2 flex items-center justify-between gap-2">
              <StatusChip status={project.status} />
              {isLink && (
                <span
                  aria-hidden="true"
                  className="text-muted transition-transform duration-300 group-hover:translate-x-1"
                >
                  &rarr;
                </span>
              )}
            </div>
          </div>
        </>
      ) : (
        <div className="flex h-full flex-col justify-between">
          <p
            className="font-display text-[clamp(1.6rem,2.6vw,2.4rem)] font-semibold leading-[1.05]"
            style={{ color: accent }}
          >
            {project.metric}
          </p>
          <div>
            <h3 className="font-display text-base text-ink">{project.title}</h3>
            <p className="mt-2 text-xs leading-relaxed text-muted">
              {project.summary}
            </p>
            <div className="mt-3">
              <StatusChip status={project.status} />
            </div>
          </div>
        </div>
      )}
    </Tag>
  );
}

export default function Archive() {
  const root = useRef<HTMLElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const wrap = useRef<HTMLDivElement>(null);
  const outro = useRef<HTMLDivElement>(null);
  const cta = useRef<HTMLAnchorElement>(null);
  const band = useRef<HTMLDivElement>(null);
  const paint = useRef<HTMLCanvasElement>(null);
  const cols = useCols();

  const cells = useMemo(() => buildLayout(projects.length, cols), [cols]);

  useGSAP(
    () => {
      const section = root.current;
      const pan = panel.current;
      const wr = wrap.current;
      if (!section || !pan || !wr) return;

      const mm = gsap.matchMedia();
      mm.add(
        {
          takeover: "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
          flow: "(max-width: 767px) and (prefers-reduced-motion: no-preference)",
        },
        (ctx) => {
          const conditions = ctx.conditions as { takeover: boolean; flow: boolean };
          const cellEls = gsap.utils.toArray<HTMLElement>(".arc-cell", wr);

          if (conditions.takeover) {
            // The in-flow footer band is replaced by the overlay outro here.
            if (band.current) gsap.set(band.current, { display: "none" });

            // Positioning first, transform second, with a forced reflow between:
            // if GSAP converts a percent transform while the panel still has its
            // in-flow height (the whole grid), the percent bakes to a huge pixel
            // offset that a later invalidateOnRefresh re-imports as permanent
            // `y`, parking the panel below the viewport (the "empty archive"
            // bug). So the panel NEVER uses yPercent: pixel y only, with
            // function-based values that refresh cleanly.
            gsap.set(pan, {
              position: "fixed",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              zIndex: 20,
              overflow: "hidden",
              visibility: "hidden",
            });
            void pan.offsetHeight;
            gsap.set(pan, { y: window.innerHeight });
            gsap.set(cellEls, { scale: 0 });

            // quickSetter cannot write the compound "scale" (it silently no-ops);
            // pair scaleX/scaleY setters instead.
            const setters = cellEls.map((el) => {
              const sx = gsap.quickSetter(el, "scaleX");
              const sy = gsap.quickSetter(el, "scaleY");
              return (v: number) => {
                sx(v);
                sy(v);
              };
            });
            let measured: { top: number; h: number }[] = [];
            let vh = window.innerHeight;

            // One measure per refresh: card offsets within the wrapper and the
            // section's flow height. Never measured again inside the frame loop.
            const measure = () => {
              vh = window.innerHeight;
              section.style.height = `${wr.scrollHeight}px`;
              measured = cellEls.map((el) => ({ top: el.offsetTop, h: el.offsetHeight }));
            };

            const scaler = () => {
              const panelY = Number(gsap.getProperty(pan, "y"));
              const wrapY = Number(gsap.getProperty(wr, "y"));
              for (let i = 0; i < measured.length; i++) {
                const top = measured[i].top + wrapY + panelY;
                const bottom = top + measured[i].h;
                let s = 0;
                if (bottom > 0 && top < vh) {
                  s = Math.min(1, (vh - top) / (vh * 0.6), bottom / (vh * 0.4));
                }
                setters[i](s);
              }
            };

            measure();
            const inner = Math.max(1, wr.scrollHeight - vh);

            // Durations are pixels; total (vh + inner + vh) equals the scroll
            // range from "top bottom" to "bottom top", so scrub maps 1:1.
            const tl = gsap.timeline({
              defaults: { ease: "none" },
              scrollTrigger: {
                trigger: section,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
                invalidateOnRefresh: true,
                onUpdate: scaler,
                onToggle: (self) =>
                  gsap.set(pan, { visibility: self.isActive ? "visible" : "hidden" }),
              },
            });
            tl.fromTo(
              pan,
              { y: () => window.innerHeight },
              { y: 0, duration: vh },
              0,
            );
            tl.to(
              wr,
              { y: () => -(wr.scrollHeight - window.innerHeight), duration: inner },
              vh,
            );
            if (outro.current && cta.current) {
              tl.fromTo(
                outro.current,
                { autoAlpha: 0 },
                { autoAlpha: 1, duration: inner * 0.12 },
                vh + inner * 0.85,
              );
              tl.fromTo(
                cta.current,
                { scale: 0 },
                { scale: 1, duration: inner * 0.15, ease: "power2.out" },
                vh + inner * 0.85,
              );
            }
            tl.to(pan, { y: () => -window.innerHeight, duration: vh }, vh + inner);

            // Handle load/refresh landing mid-section (scroll restoration).
            gsap.set(pan, {
              visibility: tl.scrollTrigger?.isActive ? "visible" : "hidden",
            });
            scaler();

            // Dripping paint (Taj: the hero's painting, but the paint drips).
            // Pointer strokes over the cream panel spawn drops that fall and
            // dissolve; the cream veil fades old paint each frame. Takeover
            // only: the mobile flow section is too tall to canvas cheaply.
            const cv = paint.current;
            const c2 = cv?.getContext("2d");
            let dripCleanup: (() => void) | undefined;
            if (cv && c2) {
              gsap.set(cv, { display: "block" });
              const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
              const prime = () => {
                cv.width = window.innerWidth * dpr;
                cv.height = window.innerHeight * dpr;
                c2.fillStyle = "rgb(236,230,218)";
                c2.fillRect(0, 0, cv.width, cv.height);
              };
              prime();

              interface Drop {
                x: number;
                y: number;
                vy: number;
                c: RGB;
                life: number;
              }
              let drops: Drop[] = [];
              const spawn = (e: PointerEvent) => {
                drops.push({
                  x: e.clientX * dpr,
                  y: e.clientY * dpr,
                  vy: (0.4 + Math.random() * 0.5) * dpr,
                  c: trailColor(e.clientX / window.innerWidth),
                  life: 110,
                });
                if (drops.length > 160) drops = drops.slice(-160);
              };

              const dripTick = () => {
                c2.fillStyle = "rgba(236,230,218,0.045)";
                c2.fillRect(0, 0, cv.width, cv.height);
                for (const d of drops) {
                  d.y += d.vy;
                  d.vy += 0.05 * dpr;
                  d.life--;
                  const r = Math.max(2.5, 15 * (d.life / 110)) * dpr * 2.1;
                  const grad = c2.createRadialGradient(d.x, d.y, 0, d.x, d.y, r);
                  grad.addColorStop(0, `rgba(${d.c[0]},${d.c[1]},${d.c[2]},0.55)`);
                  grad.addColorStop(1, `rgba(${d.c[0]},${d.c[1]},${d.c[2]},0)`);
                  c2.fillStyle = grad;
                  c2.beginPath();
                  c2.arc(d.x, d.y, r, 0, Math.PI * 2);
                  c2.fill();
                }
                drops = drops.filter((d) => d.life > 0 && d.y < cv.height + 60);
              };

              gsap.ticker.add(dripTick);
              pan.addEventListener("pointermove", spawn, { passive: true });
              pan.addEventListener("pointerdown", spawn, { passive: true });
              window.addEventListener("resize", prime);
              dripCleanup = () => {
                gsap.ticker.remove(dripTick);
                pan.removeEventListener("pointermove", spawn);
                pan.removeEventListener("pointerdown", spawn);
                window.removeEventListener("resize", prime);
              };
            }

            ScrollTrigger.addEventListener("refreshInit", measure);
            return () => {
              ScrollTrigger.removeEventListener("refreshInit", measure);
              dripCleanup?.();
              section.style.height = "";
            };
          }

          if (conditions.flow) {
            // Same per-cell entrance pattern as the mobile Grounds (proven
            // there); ScrollTrigger.batch's deferred delivery proved flaky
            // with programmatic scrolls.
            cellEls.forEach((el) => {
              gsap.from(el, {
                opacity: 0,
                y: 28,
                duration: 0.7,
                ease: "expo.out",
                scrollTrigger: { trigger: el, start: "top 88%", once: true },
              });
            });
          }
        },
      );
    },
    { scope: root, dependencies: [cols], revertOnUpdate: true },
  );

  return (
    <section id="work" ref={root} aria-labelledby="work-title" className="relative">
      <div ref={panel} className="bg-cream text-charcoal">
        {/* Drip-paint layer: sized and shown only during the desktop takeover. */}
        <canvas
          ref={paint}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden h-full w-full"
        />
        <div
          ref={wrap}
          className="relative z-[1] w-full px-6 pb-[16vh] md:px-12"
          style={{ paddingTop: "min(160px, 18vh)" }}
        >
          <div className="mx-auto w-full max-w-6xl">
            <header className="mb-10 md:mb-12">
              <div className="flex items-baseline gap-4 text-sm uppercase tracking-[0.3em] text-charcoal-soft">
                <span className="tnum font-display">04</span>
                <span>Selected Work</span>
              </div>
              <h2
                id="work-title"
                className="font-display mt-6 max-w-[18ch] text-[clamp(2.25rem,5vw,4rem)] font-semibold leading-[1.02]"
              >
                {workSection.heading}
              </h2>
              <p className="mt-5 max-w-[52ch] leading-relaxed text-charcoal-soft">
                {workSection.intro}
              </p>
            </header>

            <div
              className="grid gap-5 md:gap-6"
              style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
            >
              {cells.map((cell) => (
                <div
                  key={projects[cell.project].title}
                  className="arc-cell aspect-[3/4]"
                  style={{
                    gridColumn: cell.col + 1,
                    gridRow: cell.row + 1,
                    transformOrigin:
                      cell.col < cols / 2 ? "right bottom" : "left bottom",
                  }}
                >
                  <ArchiveCard
                    project={projects[cell.project]}
                    accent={ACCENTS[cell.project % ACCENTS.length]}
                  />
                </div>
              ))}
            </div>

            {/* In-flow handoff for the mobile and reduced-motion paths; the
                takeover hides this and uses the overlay outro instead. */}
            <div
              ref={band}
              className="mt-16 flex flex-wrap items-center justify-between gap-6"
            >
              <p className="font-display text-2xl font-semibold">
                The archive keeps growing.
              </p>
              <a
                href="#log"
                data-magnetic
                className="tnum rounded-pill bg-charcoal px-7 py-3.5 font-display font-medium text-cream transition-colors hover:bg-bg"
              >
                Day {STUDY_DAY} of {JOURNEY_LENGTH} &rarr;
              </a>
            </div>
          </div>
        </div>

        {/* Takeover outro (ACT2-MOTION.md §4.5): fades in over the last 15% of
            the pinned scroll, CTA grows from its corner, then the panel exits
            upward revealing Build in Public. */}
        <div
          ref={outro}
          className="pointer-events-none invisible absolute inset-x-0 bottom-0 z-[2] hidden items-end justify-between gap-6 px-6 pb-10 pt-28 opacity-0 md:flex md:px-12"
          style={{
            background:
              "linear-gradient(to top, var(--color-cream) 55%, transparent)",
          }}
        >
          <p className="max-w-[16ch] font-display text-[clamp(1.6rem,3vw,2.5rem)] font-semibold leading-[1.05]">
            The archive keeps growing.
          </p>
          <a
            ref={cta}
            href="#log"
            data-magnetic
            className="tnum pointer-events-auto rounded-pill bg-charcoal px-9 py-5 font-display text-xl font-medium text-cream transition-colors hover:bg-bg"
            style={{ transformOrigin: "right bottom" }}
          >
            Day {STUDY_DAY} of {JOURNEY_LENGTH} &rarr;
          </a>
        </div>
      </div>
    </section>
  );
}
