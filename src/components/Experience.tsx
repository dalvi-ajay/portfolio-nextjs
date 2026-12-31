"use client";

import { useEffect, useRef } from "react";
import {
  education,
  experience,
  type EducationItem,
  type ExperienceItem,
} from "@/data/portfolio";
import InspectFrame from "./InspectFrame";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

type TimelineEntry =
  | { kind: "work"; item: ExperienceItem }
  | { kind: "education"; item: EducationItem };

const entries: TimelineEntry[] = [
  ...experience.map((item) => ({ kind: "work" as const, item })),
  ...education.map((item) => ({ kind: "education" as const, item })),
];

/**
 * Career & education timeline. A single scroll listener draws the accent line
 * down the rail and lights up each dot as it crosses the reading line.
 */
export default function Experience() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);
  const dotRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const wrap = wrapRef.current;
    const fill = fillRef.current;
    if (!wrap || !fill) return;

    let raf = 0;

    const update = () => {
      raf = 0;
      const rect = wrap.getBoundingClientRect();
      const refLine = window.innerHeight * 0.58;

      // 0 when the list enters the reading line, 1 once it has fully passed it.
      const progress = Math.min(
        1,
        Math.max(0, (refLine - rect.top) / Math.max(rect.height, 1))
      );
      fill.style.transform = `scaleY(${progress})`;

      for (const dot of dotRefs.current) {
        if (!dot) continue;
        const dotRect = dot.getBoundingClientRect();
        const lit = dotRect.top + dotRect.height / 2 <= refLine;
        dot.classList.toggle("is-lit", lit);
      }
    };

    const schedule = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section id="experience" className="inspect-frame relative py-28 sm:py-32">
      <InspectFrame
        name="Experience"
        spec="timeline · 0.8fr / 1.2fr"
        dev={`<section id="experience" className="grid lg:grid-cols-[0.8fr_1.2fr]">`}
      />
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Reveal>
              <SectionHeading
                eyebrow="Experience & education"
                title="A path shaped by curiosity."
                description="2+ years of building for the web at Starlink Technology, backed by a strong academic foundation in computer applications."
              />
            </Reveal>
          </div>

          <div ref={wrapRef} className="relative">
            {/* Timeline rail + accent fill */}
            <div
              aria-hidden="true"
              className="absolute inset-y-0 left-0 w-px bg-line"
            />
            <div
              ref={fillRef}
              aria-hidden="true"
              className="timeline-fill absolute inset-y-0 left-0 w-px"
              style={{ transform: "scaleY(0)" }}
            />

            <ol className="space-y-10 sm:space-y-12">
              {entries.map((entry, index) => (
                <li
                  key={
                    entry.kind === "work"
                      ? `${entry.item.role}-${entry.item.company}`
                      : `${entry.item.qualification}-${entry.item.period}`
                  }
                  className="relative pl-8"
                >
                  <span
                    ref={(node) => {
                      dotRefs.current[index] = node;
                    }}
                    aria-hidden="true"
                    className="timeline-dot absolute left-0 top-[7px] h-3 w-3 -translate-x-1/2 rounded-full border-2"
                  />

                  {entry.kind === "work" ? (
                    <Reveal delay={index * 70}>
                      <p className="font-mono text-xs tracking-wide text-accent">
                        {entry.item.period}
                      </p>

                      <div className="mt-2 flex flex-wrap items-baseline gap-x-2 gap-y-1">
                        <h3 className="text-xl font-semibold tracking-tight text-foreground">
                          {entry.item.role}
                        </h3>
                        <span className="text-subtle">·</span>
                        <span className="text-sm font-medium text-muted">
                          {entry.item.company}
                        </span>
                      </div>

                      <p className="mt-3 leading-relaxed text-muted">
                        {entry.item.description}
                      </p>

                      <ul className="mt-4 space-y-2">
                        {entry.item.highlights.map((highlight) => (
                          <li
                            key={highlight}
                            className="flex items-start gap-3 text-sm leading-relaxed text-muted"
                          >
                            <span className="mt-[0.55rem] h-1 w-1 shrink-0 rounded-full bg-accent" />
                            {highlight}
                          </li>
                        ))}
                      </ul>

                      <div className="mt-5 flex flex-wrap gap-2">
                        {entry.item.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md border border-line bg-card px-2 py-1 font-mono text-[11px] text-muted"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </Reveal>
                  ) : (
                    <Reveal delay={index * 70}>
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                        <p className="font-mono text-xs tracking-wide text-accent">
                          {entry.item.period}
                        </p>
                        <span className="rounded-full border border-accent/25 bg-accent/10 px-2 py-0.5 font-mono text-[10px] text-accent">
                          {entry.item.score}
                        </span>
                      </div>

                      <h3 className="mt-2 text-lg font-semibold tracking-tight text-foreground">
                        {entry.item.qualification}
                      </h3>
                      <p className="mt-1.5 text-sm font-medium text-muted">
                        {entry.item.institution}
                      </p>
                      <p className="mt-1 text-sm text-subtle">
                        {entry.item.university}
                      </p>
                    </Reveal>
                  )}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
