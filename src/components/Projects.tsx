"use client";

import {
  useState,
  ViewTransition,
  type CSSProperties,
} from "react";
import Image from "next/image";
import Link from "next/link";
import { projects } from "@/data/portfolio";
import InspectFrame from "./InspectFrame";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import TiltCard from "./TiltCard";
import { ArrowRightIcon, ArrowUpRightIcon } from "./icons";

const FILTERS = ["All", "Web App", "Template", "E-commerce", "Game"];

// One wash per project so the work grid has rhythm while lime stays the global accent.
const PROJECT_TONES: Record<string, { from: string; to: string }> = {
  "This Portfolio": {
    from: "rgba(200, 245, 106, 0.62)",
    to: "rgba(110, 231, 183, 0.4)",
  },
  Lyrikss: {
    from: "rgba(167, 139, 250, 0.68)",
    to: "rgba(244, 114, 182, 0.42)",
  },
  "Photography Site": {
    from: "rgba(251, 191, 36, 0.6)",
    to: "rgba(251, 113, 133, 0.36)",
  },
  "University Site": {
    from: "rgba(56, 189, 248, 0.6)",
    to: "rgba(99, 102, 241, 0.4)",
  },
  Metaversus: {
    from: "rgba(232, 121, 249, 0.6)",
    to: "rgba(34, 211, 238, 0.4)",
  },
  "Boat Headphones": {
    from: "rgba(251, 113, 133, 0.58)",
    to: "rgba(45, 212, 191, 0.42)",
  },
  "Snake Game": {
    from: "rgba(52, 211, 153, 0.6)",
    to: "rgba(200, 245, 106, 0.42)",
  },
};

const FALLBACK_TONE = {
  from: "rgba(200, 245, 106, 0.55)",
  to: "rgba(110, 231, 183, 0.35)",
};

function ProjectPreview({ project }: { project: (typeof projects)[number] }) {
  const tone = PROJECT_TONES[project.title] ?? FALLBACK_TONE;
  const toneStyle = {
    "--tone-from": tone.from,
    "--tone-to": tone.to,
  } as CSSProperties;

  return (
    <div
      className="project-tone relative aspect-[16/10] overflow-hidden border-b border-line-soft bg-surface"
      style={toneStyle}
    >
      <Image
        src={project.image}
        alt={`${project.title} — ${project.category} screenshot`}
        fill
        quality={85}
        sizes="(min-width: 768px) 50vw, 100vw"
        className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-t from-black/25 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
      />
    </div>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState("All");

  const visible =
    filter === "All"
      ? projects
      : projects.filter((project) => project.filters.includes(filter));

  return (
    <section id="work" className="inspect-frame relative py-28 sm:py-32">
      <InspectFrame
        name="Work"
        spec="grid · 2 cols · gap 24"
        dev={`<section id="work" className="grid gap-6 md:grid-cols-2">`}
      />
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <SectionHeading
            eyebrow="Selected work"
            title="Projects I've built"
            description="A selection of things I've designed and built — from React.js web apps and an e-commerce storefront to responsive templates, a browser game and this site itself. Open a case study for the story behind the build."
          />
        </Reveal>

        <Reveal delay={80} className="mt-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div
              role="group"
              aria-label="Filter projects by category"
              className="flex flex-wrap items-center gap-2"
            >
              {FILTERS.map((item) => {
                const isActive = filter === item;
                const count =
                  item === "All"
                    ? projects.length
                    : projects.filter((project) =>
                        project.filters.includes(item)
                      ).length;

                return (
                  <button
                    key={item}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setFilter(item)}
                    className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-all duration-300 ${
                      isActive
                        ? "border-accent/40 bg-accent/10 text-foreground shadow-[0_0_0_4px_var(--spot)]"
                        : "border-line bg-card text-muted hover:border-line-strong hover:bg-card-hover hover:text-foreground"
                    }`}
                  >
                    {item}
                    <span
                      className={`font-mono text-[11px] ${
                        isActive ? "text-accent" : "text-subtle"
                      }`}
                    >
                      {String(count).padStart(2, "0")}
                    </span>
                  </button>
                );
              })}
            </div>

            <p
              aria-live="polite"
              className="font-mono text-xs text-subtle"
            >
              Showing {String(visible.length).padStart(2, "0")} of{" "}
              {String(projects.length).padStart(2, "0")}
            </p>
          </div>
        </Reveal>

        <Reveal delay={120} className="mt-8">
          <div className="grid gap-6 md:grid-cols-2">
            {visible.map((project, index) => (
              <div
                key={`${filter}-${project.title}`}
                className="animate-filter-in h-full"
                style={{ animationDelay: `${index * 70}ms` }}
              >
                <TiltCard className="glow-ring-hover inspect-outline group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-card hover:border-line-strong hover:bg-card-hover hover:shadow-[0_24px_60px_-24px_rgba(0,0,0,0.6)]">
                  {project.caseStudy ? (
                    <ViewTransition
                      name={`case-shot-${project.caseStudy}`}
                      share="morph"
                      default="none"
                    >
                      <ProjectPreview project={project} />
                    </ViewTransition>
                  ) : (
                    <ProjectPreview project={project} />
                  )}

                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-subtle">
                      <span>{project.category}</span>
                    </div>

                    <h3 className="mt-3 text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                      {project.title}
                    </h3>

                    <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                      {project.description}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-line bg-card px-2.5 py-1 font-mono text-[11px] text-muted"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {project.caseStudy ||
                    project.liveUrl !== "#" ||
                    project.sourceUrl !== "#" ? (
                      <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line-soft pt-5 text-sm font-medium">
                        {project.caseStudy ? (
                          <Link
                            href={`/work/${project.caseStudy}`}
                            transitionTypes={["nav-forward"]}
                            data-cursor="View case study"
                            className="group inline-flex items-center gap-1.5 text-accent transition-colors hover:text-foreground"
                          >
                            Read case study
                            <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                          </Link>
                        ) : null}
                        {project.liveUrl !== "#" ? (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-foreground transition-colors hover:text-accent"
                          >
                            Live demo
                            <ArrowUpRightIcon className="h-4 w-4" />
                          </a>
                        ) : null}
                        {project.sourceUrl !== "#" ? (
                          <a
                            href={project.sourceUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-muted transition-colors hover:text-accent"
                          >
                            Source code
                            <ArrowUpRightIcon className="h-4 w-4" />
                          </a>
                        ) : null}
                      </div>
                    ) : null}
                  </div>
                </TiltCard>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
