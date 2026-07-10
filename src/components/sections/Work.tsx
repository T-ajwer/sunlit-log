import { useRef, type CSSProperties, type ElementType } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "../../lib/gsap";
import { projects, workSection, type Project, type ProjectStatus } from "../../data/content";

/*
  Selected Work (CLAUDE.md §Phase 3). A weighted gallery: featured projects span
  two columns and lead with their thumbnail; the rest are metric-forward cards
  that reveal their chroma and figure on hover. Every card leads with the real
  number, because the honest metric is the brand. Cards reveal on scroll (skipped
  under prefers-reduced-motion); links open the live demos and repos.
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

function StatusChip({ status }: { status: ProjectStatus }) {
  const color = STATUS_COLOR[status];
  return (
    <span className="inline-flex shrink-0 items-center gap-2 rounded-pill border border-line px-3 py-1 text-xs uppercase tracking-[0.15em] text-muted">
      <span
        aria-hidden="true"
        className="h-1.5 w-1.5 rounded-full"
        style={{ background: color }}
      />
      {status}
    </span>
  );
}

function ProjectCard({ project, accent }: { project: Project; accent: string }) {
  const isLink = Boolean(project.link);
  const Tag = (isLink ? "a" : "article") as ElementType;
  const linkProps = isLink
    ? { href: project.link, target: "_blank", rel: "noreferrer", "data-magnetic": true }
    : {};

  return (
    <Tag
      data-card
      {...linkProps}
      style={{ "--card-accent": accent } as CSSProperties}
      className={`group relative flex flex-col overflow-hidden rounded-card border border-line bg-surface p-6 transition-transform duration-300 hover:-translate-y-1 hover:[border-color:var(--card-accent)] ${
        project.featured ? "md:col-span-2 md:flex-row md:gap-8" : ""
      }`}
    >
      <div className={project.featured ? "md:w-1/2" : ""}>
        <div className="flex items-start justify-between gap-3">
          <span
            className="font-display text-[clamp(1.5rem,2.4vw,2rem)] font-semibold leading-none"
            style={{ color: accent }}
          >
            {project.metric}
          </span>
          <StatusChip status={project.status} />
        </div>

        <h3 className="mt-5 font-display text-xl text-ink">{project.title}</h3>
        <p className="mt-2 max-w-[42ch] text-sm leading-relaxed text-muted">
          {project.summary}
        </p>
        {project.statusDetail && (
          <p className="mt-3 text-xs uppercase tracking-[0.12em] text-muted/80">
            {project.statusDetail}
          </p>
        )}

        {isLink && (
          <span className="mt-5 inline-flex items-center gap-2 text-sm text-ink">
            <span className="border-b border-line pb-0.5 transition-colors group-hover:border-chrome">
              {project.link?.includes("huggingface") ? "Open live demo" : "View the repo"}
            </span>
            <span
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-1"
            >
              &rarr;
            </span>
          </span>
        )}
      </div>

      {project.thumb ? (
        <div
          className={`mt-6 overflow-hidden rounded-lg border border-line bg-bg ${
            project.featured ? "md:mt-0 md:w-1/2" : ""
          }`}
        >
          <div className="aspect-[16/10] w-full">
            <img
              src={project.thumb}
              alt={`${project.title} figure`}
              loading="lazy"
              className="h-full w-full object-contain opacity-90 transition-transform duration-500 group-hover:scale-[1.03]"
            />
          </div>
        </div>
      ) : (
        <div
          aria-hidden="true"
          className="mt-6 h-1 w-16 rounded-full transition-all duration-300 group-hover:w-28"
          style={{ background: accent }}
        />
      )}
    </Tag>
  );
}

export default function Work() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.from("[data-card]", {
        y: 36,
        opacity: 0,
        duration: 0.75,
        ease: "expo.out",
        stagger: 0.08,
        scrollTrigger: { trigger: root.current, start: "top 72%" },
      });
    },
    { scope: root },
  );

  return (
    <section
      id="work"
      ref={root}
      aria-labelledby="work-title"
      className="border-t border-line px-6 py-28 md:px-12"
    >
      <div className="mx-auto w-full max-w-6xl">
        <div className="flex items-baseline gap-4 text-sm uppercase tracking-[0.3em] text-muted">
          <span className="tnum font-display">04</span>
          <span>Selected Work</span>
        </div>
        <h2
          id="work-title"
          className="font-display mt-6 max-w-[18ch] text-[clamp(2.25rem,5vw,4rem)] font-semibold leading-[1.02] text-ink"
        >
          {workSection.heading}
        </h2>
        <p className="mt-5 max-w-[52ch] leading-relaxed text-muted">
          {workSection.intro}
        </p>

        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2">
          {projects.map((project, i) => (
            <ProjectCard
              key={project.title}
              project={project}
              accent={ACCENTS[i % ACCENTS.length]}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
