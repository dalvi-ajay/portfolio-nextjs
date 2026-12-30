"use client";

import { useEffect, useState } from "react";
import { testimonials } from "@/data/portfolio";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  QuoteIcon,
  StarIcon,
} from "./icons";

const AUTOPLAY_MS = 6500;

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = testimonials.length;

  // Auto-advance, pausing on hover/focus and respecting reduced-motion.
  useEffect(() => {
    if (paused || count <= 1) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % count);
    }, AUTOPLAY_MS);

    return () => window.clearInterval(timer);
  }, [paused, count]);

  const go = (direction: number) => {
    setIndex((current) => (current + direction + count) % count);
  };

  const active = testimonials[index];

  return (
    <section
      id="testimonials"
      className="relative border-y border-line-soft bg-surface/40 py-28 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <SectionHeading
            eyebrow="Testimonials"
            title="Kind words from people I've worked with."
            description="Good work is a team sport. Here's what collaborators say about building together."
          />
        </Reveal>

        <Reveal delay={100} className="mt-12">
          <div
            role="region"
            aria-roledescription="carousel"
            aria-label="Client testimonials"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocusCapture={() => setPaused(true)}
            onBlurCapture={() => setPaused(false)}
            className="relative overflow-hidden rounded-[2rem] border border-line bg-gradient-to-b from-card-hover to-card p-6 shadow-[0_30px_80px_-40px_rgba(0,0,0,0.5)] sm:p-10 lg:p-14"
          >
            <div
              aria-hidden="true"
              className="grid-bg pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_65%)]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-accent/10 blur-3xl"
            />
            <QuoteIcon
              aria-hidden="true"
              className="pointer-events-none absolute right-6 top-6 h-16 w-16 text-accent/15 sm:right-10 sm:top-10 sm:h-24 sm:w-24"
            />

            <div className="relative">
              <figure key={index} className="animate-quote-in">
                <div
                  className="flex items-center gap-1 text-accent"
                  role="img"
                  aria-label="Rated 5 out of 5"
                >
                  {Array.from({ length: 5 }).map((_, star) => (
                    <StarIcon key={star} className="h-3.5 w-3.5" />
                  ))}
                </div>

                <blockquote className="mt-6 max-w-3xl text-balance text-xl font-medium leading-relaxed tracking-tight text-foreground sm:text-2xl sm:leading-[1.5]">
                  &ldquo;{active.quote}&rdquo;
                </blockquote>

                <figcaption className="mt-8 flex items-center gap-4">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-accent/30 bg-accent/10 font-mono text-sm font-semibold text-accent">
                    {active.initials}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-foreground">
                      {active.name}
                    </p>
                    <p className="mt-0.5 text-xs text-muted">
                      {active.role} · {active.company}
                    </p>
                  </div>
                </figcaption>
              </figure>

              <div
                aria-live="polite"
                aria-atomic="true"
                className="sr-only"
              >
                Testimonial {index + 1} of {count}: {active.name}
              </div>

              <div className="mt-10 flex items-center justify-between gap-4 border-t border-line-soft pt-6">
                <div className="flex items-center gap-2">
                  {testimonials.map((item, dotIndex) => (
                    <button
                      key={item.name}
                      type="button"
                      onClick={() => setIndex(dotIndex)}
                      aria-label={`Show testimonial from ${item.name}`}
                      aria-current={dotIndex === index ? "true" : undefined}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        dotIndex === index
                          ? "w-7 bg-accent"
                          : "w-1.5 bg-line-strong hover:bg-muted"
                      }`}
                    />
                  ))}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => go(-1)}
                    aria-label="Previous testimonial"
                    className="grid h-10 w-10 place-items-center rounded-full border border-line bg-card text-muted transition-colors hover:border-line-strong hover:bg-card-hover hover:text-foreground"
                  >
                    <ChevronLeftIcon className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => go(1)}
                    aria-label="Next testimonial"
                    className="grid h-10 w-10 place-items-center rounded-full border border-line bg-card text-muted transition-colors hover:border-line-strong hover:bg-card-hover hover:text-foreground"
                  >
                    <ChevronRightIcon className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
