import Link from "next/link";
import {
  formatContentDate,
  readingMinutes,
} from "@/data/content";
import { articles } from "@/data/writing";
import InspectFrame from "./InspectFrame";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { ArrowRightIcon, ArrowUpRightIcon, PenIcon } from "./icons";

export default function Writing() {
  return (
    <section id="writing" className="inspect-frame relative py-28 sm:py-32">
      <InspectFrame
        name="Writing"
        spec="grid · 3 cols · article cards"
        dev={`<section id="writing" className="grid gap-5 lg:grid-cols-3">`}
      />
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Writing"
              title="Notes on building for the web."
              description="Short, practical pieces on front-end craft, design handoff and the tools I use — written from real projects rather than theory."
            />
            <Link
              href="/writing"
              transitionTypes={["nav-forward"]}
              className="group hidden shrink-0 items-center gap-2 rounded-full border border-line bg-card px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-accent/40 hover:bg-card-hover md:inline-flex"
            >
              All notes
              <ArrowUpRightIcon className="h-4 w-4 text-accent transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {articles.map((article, index) => (
            <Reveal
              key={article.slug}
              delay={index * 90}
              className="h-full"
            >
              <Link
                href={`/writing/${article.slug}`}
                transitionTypes={["nav-forward"]}
                data-cursor="Read note"
                className="inspect-outline group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/35 hover:bg-card-hover hover:shadow-[0_24px_60px_-30px_rgba(0,0,0,0.55)] sm:p-7"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-accent/10 opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100"
                />

                <div className="flex items-center justify-between gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-2xl border border-accent/25 bg-accent/10 text-accent transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105">
                    <PenIcon className="h-5 w-5" />
                  </span>
                  <span className="font-mono text-[11px] text-subtle">
                    {String(index + 1).padStart(2, "0")} /{" "}
                    {String(articles.length).padStart(2, "0")}
                  </span>
                </div>

                <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.16em] text-subtle">
                  {formatContentDate(article.date)} ·{" "}
                  {readingMinutes(article.sections)} min read
                </p>
                <h3 className="mt-2.5 text-lg font-semibold leading-snug tracking-tight text-foreground transition-colors group-hover:text-accent">
                  {article.title}
                </h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted">
                  {article.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {article.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-line bg-card px-2.5 py-1 font-mono text-[11px] text-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <span className="mt-6 flex items-center justify-between gap-3 border-t border-line-soft pt-4 text-sm font-medium text-foreground transition-colors group-hover:text-accent">
                  Read note
                  <span
                    aria-hidden="true"
                    className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-line bg-card text-subtle transition-all duration-300 group-hover:border-accent/40 group-hover:text-accent"
                  >
                    <ArrowRightIcon className="h-3.5 w-3.5" />
                  </span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120} className="mt-8 md:hidden">
          <Link
            href="/writing"
            transitionTypes={["nav-forward"]}
            className="inline-flex items-center gap-2 rounded-full border border-line bg-card px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:border-accent/40 hover:bg-card-hover"
          >
            All notes
            <ArrowUpRightIcon className="h-4 w-4 text-accent" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
