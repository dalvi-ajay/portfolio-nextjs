"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { projects } from "@/data/portfolio";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import TiltCard from "./TiltCard";
import { ArrowRightIcon, ArrowUpRightIcon } from "./icons";

const FILTERS = ["All", "Web App", "Template", "E-commerce", "Game"];

function ProjectPreview({ project }: { project: (typeof projects)[number] }) {
  return (
    <div className="relative aspect-[16/10] overflow-hidden border-b border-line-soft bg-surface">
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
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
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
    <section id="work" className="relative py-28 sm:py-32">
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
                <TiltCard className="glow-ring-hover group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-card hover:border-line-strong hover:bg-card-hover hover:shadow-[0_24px_60px_-24px_rgba(0,0,0,0.6)]">
                  <ProjectPreview project={project} />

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
