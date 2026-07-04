import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion, ENTRANCE } from "../lib/gsap";
import { projects, workSection } from "../data/content";
import type { Project, ProjectStatus } from "../data/content";

const chipStyle: Record<ProjectStatus, string> = {
  "Under review": "bg-peach/60 text-ink",
  Deployed: "bg-mint/70 text-ink",
  "In progress": "bg-iris/10 text-iris",
  Complete: "bg-ink/5 text-stone",
};

function CardBody({ project }: { project: Project }) {
  return (
    <>
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-display text-xl font-semibold tracking-tight">{project.title}</h3>
        {project.link && (
          <span className="font-mono text-xs text-iris" aria-hidden="true">
            live ↗
          </span>
        )}
      </div>
      <p className="mt-2.5 text-[0.95rem] text-stone">{project.summary}</p>
      <p className="mt-5 font-mono text-sm">{project.metric}</p>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <span
          className={`rounded-pill px-3 py-1 font-mono text-[0.7rem] ${chipStyle[project.status]}`}
        >
          {project.status}
        </span>
        {project.statusDetail && (
          <span className="font-mono text-[0.7rem] text-stone">{project.statusDetail}</span>
        )}
      </div>
    </>
  );
}

export default function WorkGrid() {
  const scope = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.from("[data-work-head]", {
        ...ENTRANCE,
        scrollTrigger: { trigger: scope.current, start: "top 75%", once: true },
      });
      gsap.from("[data-card]", {
        ...ENTRANCE,
        stagger: 0.07,
        scrollTrigger: { trigger: "[data-card]", start: "top 82%", once: true },
      });
    },
    { scope },
  );

  const cardClass =
    "flex h-full flex-col rounded-card bg-cloud p-6 shadow-soft transition-[transform,box-shadow] duration-200 hover:-translate-y-1 hover:shadow-lift sm:p-7";

  return (
    <section ref={scope} id="work" aria-label="Selected work" className="px-5 pt-28 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <header data-work-head className="max-w-2xl">
          <p className="font-mono text-[0.72rem] font-medium uppercase tracking-[0.22em] text-iris">
            Work
          </p>
          <h2 className="mt-4 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
            {workSection.heading}
          </h2>
          <p className="mt-4 text-lg text-stone">{workSection.intro}</p>
        </header>

        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <li key={project.title} data-card>
              {project.link ? (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                  className={cardClass}
                  aria-label={`${project.title} — opens in a new tab`}
                >
                  <CardBody project={project} />
                </a>
              ) : (
                <article className={cardClass}>
                  <CardBody project={project} />
                </article>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
