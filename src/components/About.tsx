import Image from "next/image";
import { about, profile, skillGroups, stats } from "@/data/portfolio";
import CountUp from "./CountUp";
import InspectFrame from "./InspectFrame";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { SparkleIcon } from "./icons";

export default function About() {
  return (
    <section id="about" className="inspect-frame relative py-28 sm:py-32">
      <InspectFrame
        name="About"
        spec="grid · 1.05fr / 0.95fr"
        dev={`<section id="about" className="grid lg:grid-cols-[1.05fr_0.95fr]">`}
      />
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div>
            <Reveal>
              <SectionHeading
                eyebrow="About me"
                title="Developer by trade, problem-solver by nature."
              />
            </Reveal>

            <Reveal delay={80}>
              <div className="mt-6 space-y-4 leading-relaxed text-muted">
                {about.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </Reveal>

            <Reveal delay={140}>
              <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-line-soft pt-8 sm:grid-cols-4">
                {stats.map((stat) => (
                  <div key={stat.label}>
                    <dt className="sr-only">{stat.label}</dt>
                    <dd className="text-3xl font-semibold tracking-tight text-foreground">
                      <CountUp value={stat.value} />
                    </dd>
                    <p className="mt-1 text-xs leading-snug text-subtle">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>

          {/* Portrait */}
          <Reveal
            delay={120}
            className="relative mx-auto w-full max-w-md lg:max-w-none"
          >
            <div
              aria-hidden="true"
              className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-accent/[0.08] blur-3xl"
            />

            <figure className="glow-ring glow-ring-subtle group relative overflow-hidden rounded-[2rem] border border-line bg-surface shadow-[0_30px_80px_-36px_rgba(0,0,0,0.65)]">
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#0c0f0a]">
                <Image
                  src="/images/portrait.jpg"
                  alt={`Portrait of ${profile.name}`}
                  fill
                  quality={85}
                  sizes="(max-width: 1024px) 90vw, 44vw"
                  className="object-cover object-top saturate-[0.86] transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                {/* Risograph treatment: duotone tint + halftone dot screen */}
                <div
                  aria-hidden="true"
                  className="portrait-tint pointer-events-none absolute inset-0"
                />
                <div
                  aria-hidden="true"
                  className="portrait-dots pointer-events-none absolute inset-0"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent"
                />
              </div>

              <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-6">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/60">
                    Nice to meet you
                  </p>
                  <p className="mt-1.5 text-xl font-semibold tracking-tight text-white">
                    {profile.name}
                  </p>
                </div>
                <span className="rounded-full border border-white/15 bg-black/40 px-3 py-1.5 font-mono text-[10px] text-white/85 backdrop-blur">
                  {profile.role}
                </span>
              </figcaption>
            </figure>

            {/* Rotated sticker badge, like a print proof */}
            <div className="absolute -right-2 -top-5 hidden -rotate-[7deg] transition-transform duration-300 hover:-rotate-[3deg] sm:block">
              <div className="flex items-center gap-2 rounded-2xl border-2 border-[#0a0a0a] bg-accent px-4 py-2.5 text-accent-contrast shadow-[4px_4px_0_0_rgba(0,0,0,0.35)] light:shadow-[4px_4px_0_0_rgba(28,26,20,0.28)]">
                <span className="animate-pulse-dot h-2 w-2 rounded-full bg-accent-contrast" />
                <span className="font-serif text-[19px] italic leading-none">
                  Open for work
                </span>
                <SparkleIcon className="h-3.5 w-3.5" />
              </div>
            </div>
          </Reveal>
        </div>

        {/* Toolkit */}
        <Reveal delay={80} className="mt-16">
          <div className="inspect-outline relative rounded-3xl border border-line bg-gradient-to-b from-card-hover to-card p-7 sm:p-9">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-lg font-semibold tracking-tight text-foreground">
                My toolkit
              </h3>
              <span className="font-mono text-[11px] text-subtle">
                daily drivers
              </span>
            </div>

            <div className="mt-8 grid gap-8 md:grid-cols-3">
              {skillGroups.map((group) => (
                <div key={group.title}>
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
                    {group.title}
                  </p>
                  <ul className="mt-3.5 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-full border border-line bg-card px-3 py-1.5 text-sm text-foreground transition-colors hover:border-accent/40 hover:text-accent"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="mt-8 flex items-start gap-3 rounded-2xl border border-accent/15 bg-accent/[0.06] p-4">
              <SparkleIcon className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              <p className="text-sm leading-relaxed text-muted">
                Always learning something new — currently exploring the latest
                React.js and Next.js features, animation techniques and
                AI-powered developer tools.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
