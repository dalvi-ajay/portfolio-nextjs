import { marqueeSkills, profile } from "@/data/portfolio";
import LocalTime from "./LocalTime";
import MagneticLink from "./MagneticLink";
import ParticleField from "./ParticleField";
import Typewriter from "./Typewriter";
import {
  ArrowDownIcon,
  ArrowUpRightIcon,
  DownloadIcon,
  SparkleIcon,
  socialIcons,
} from "./icons";

export default function Hero() {
  const words = profile.headline.split(" ");
  const lastWord = words.pop();

  return (
    <section
      id="home"
      className="relative isolate overflow-hidden pt-32 sm:pt-40"
    >
      {/* Interactive constellation layer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <ParticleField />
      </div>

      <div className="relative mx-auto max-w-6xl px-6">
        <div className="grid items-center gap-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10">
          {/* Left column */}
          <div className="min-w-0">
            <p
              className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-line bg-card px-3.5 py-1.5 text-xs font-medium text-muted"
              style={{ animationDelay: "0ms" }}
            >
              <span className="animate-pulse-dot h-2 w-2 rounded-full bg-accent" />
              {profile.availability}
            </p>

            <p
              className="animate-fade-up mt-8 font-mono text-sm text-accent"
              style={{ animationDelay: "80ms" }}
            >
              <span className="sr-only">
                Hi, I&apos;m {profile.name} — {profile.role}
              </span>
              <span aria-hidden="true">
                Hi, I&apos;m {profile.name} —{" "}
                <Typewriter words={profile.roles} />
              </span>
            </p>

            <h1
              className="animate-fade-up mt-4 text-balance text-5xl font-semibold leading-[1.03] tracking-tight text-foreground sm:text-6xl lg:text-[4.4rem]"
              style={{ animationDelay: "160ms" }}
            >
              {words.join(" ")}{" "}
              <span className="text-gradient-accent">{lastWord}</span>
            </h1>

            <p
              className="animate-fade-up mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
              style={{ animationDelay: "240ms" }}
            >
              {profile.intro}
            </p>

            <div
              className="animate-fade-up mt-9 flex flex-wrap items-center gap-3"
              style={{ animationDelay: "320ms" }}
            >
              <MagneticLink
                href="#work"
                className="group inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-semibold text-accent-contrast"
              >
                View my work
                <ArrowDownIcon className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
              </MagneticLink>
              <MagneticLink
                href="#contact"
                className="group inline-flex items-center gap-2 rounded-full border border-line bg-card px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:border-line-strong hover:bg-card-hover"
              >
                Start a project
                <ArrowUpRightIcon className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </MagneticLink>
              {profile.resumeUrl !== "#" ? (
                <MagneticLink
                  href={profile.resumeUrl}
                  download
                  className="group inline-flex items-center gap-2 rounded-full border border-line bg-card px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:border-line-strong hover:bg-card-hover"
                >
                  Résumé
                  <DownloadIcon className="h-4 w-4 text-accent transition-transform group-hover:translate-y-0.5" />
                </MagneticLink>
              ) : null}
            </div>

            <div
              className="animate-fade-up mt-9 flex flex-wrap items-center gap-x-5 gap-y-3"
              style={{ animationDelay: "400ms" }}
            >
              {profile.socials.map((social) => {
                const Icon = socialIcons[social.icon];
                return (
                  <a
                    key={social.label}
                    href={social.url}
                    target={
                      social.url.startsWith("mailto:") ? undefined : "_blank"
                    }
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="text-subtle transition-colors hover:text-accent"
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                );
              })}
              <span className="h-px w-8 bg-line" />
              <LocalTime location={profile.location} />
            </div>
          </div>

          {/* Right column: code card (always dark for a terminal feel) */}
          <div
            className="animate-fade-up relative mx-auto w-full min-w-0 max-w-md lg:max-w-none"
            style={{ animationDelay: "260ms" }}
          >
            <div className="absolute -inset-8 -z-10 rounded-full bg-accent/10 blur-3xl" />

            <div className="animate-float relative">
              <div className="glow-ring min-w-0 overflow-hidden rounded-2xl border border-white/10 bg-[#0c0e12]/90 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)] backdrop-blur">
                {/* Window bar */}
                <div className="flex items-center justify-between border-b border-white/[0.07] px-4 py-3">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                  </div>
                  <span className="font-mono text-[11px] text-neutral-500">
                    developer.js
                  </span>
                  <SparkleIcon className="h-3.5 w-3.5 text-neutral-600" />
                </div>

                {/* Code */}
                <pre className="w-full overflow-x-auto p-5 font-mono text-[12.5px] leading-7 sm:text-[13px]">
                  <code>
                    <span className="text-sky-300">const</span>{" "}
                    <span className="text-white">developer</span>{" "}
                    <span className="text-neutral-500">=</span>{" "}
                    <span className="text-neutral-500">{"{"}</span>
                    {"\n"}
                    {"  "}
                    <span className="text-violet-300">name</span>
                    <span className="text-neutral-500">:</span>{" "}
                    <span className="text-[#c8f56a]">
                      &quot;{profile.name}&quot;
                    </span>
                    <span className="text-neutral-500">,</span>
                    {"\n"}
                    {"  "}
                    <span className="text-violet-300">role</span>
                    <span className="text-neutral-500">:</span>{" "}
                    <span className="text-[#c8f56a]">
                      &quot;{profile.role}&quot;
                    </span>
                    <span className="text-neutral-500">,</span>
                    {"\n"}
                    {"  "}
                    <span className="text-violet-300">location</span>
                    <span className="text-neutral-500">:</span>{" "}
                    <span className="text-[#c8f56a]">
                      &quot;{profile.location}&quot;
                    </span>
                    <span className="text-neutral-500">,</span>
                    {"\n"}
                    {"  "}
                    <span className="text-violet-300">stack</span>
                    <span className="text-neutral-500">:</span>{" "}
                    <span className="text-neutral-500">[</span>
                    <span className="text-amber-200">
                      &quot;React.js&quot;
                    </span>
                    <span className="text-neutral-500">, </span>
                    <span className="text-amber-200">&quot;Next.js&quot;</span>
                    <span className="text-neutral-500">, </span>
                    <span className="text-amber-200">
                      &quot;Tailwind CSS&quot;
                    </span>
                    <span className="text-neutral-500">],</span>
                    {"\n"}
                    {"  "}
                    <span className="text-violet-300">focus</span>
                    <span className="text-neutral-500">:</span>{" "}
                    <span className="text-[#c8f56a]">
                      &quot;Clean code, great UX&quot;
                    </span>
                    <span className="text-neutral-500">,</span>
                    {"\n"}
                    {"  "}
                    <span className="text-violet-300">openToWork</span>
                    <span className="text-neutral-500">:</span>{" "}
                    <span className="text-orange-300">true</span>
                    <span className="text-neutral-500">,</span>
                    {"\n"}
                    <span className="text-neutral-500">{"}"};</span>
                  </code>
                </pre>

                {/* Status bar */}
                <div className="flex items-center justify-between border-t border-white/[0.07] px-4 py-2.5 font-mono text-[11px] text-neutral-500">
                  <span className="flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    main
                  </span>
                  <span>JavaScript · UTF-8</span>
                </div>
              </div>
            </div>

            {/* Floating badge */}
            <div className="absolute -bottom-16 -left-4 hidden items-center gap-3 rounded-2xl border border-white/10 bg-[#101217]/95 px-4 py-3 shadow-xl backdrop-blur sm:flex">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#c8f56a]/15 font-mono text-sm font-bold text-[#c8f56a]">
                {"</>"}
              </span>
              <div>
                <p className="text-xs font-medium text-white">
                  Building for the web
                </p>
                <p className="font-mono text-[11px] text-neutral-500">
                  React.js · Tailwind CSS
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Skills marquee */}
      <div className="marquee-mask relative mt-24 border-y border-line-soft py-5 sm:mt-28">
        <div className="animate-marquee flex items-center gap-10">
          {[...marqueeSkills, ...marqueeSkills].map((skill, index) => (
            <span
              key={`${skill}-${index}`}
              aria-hidden={index >= marqueeSkills.length}
              className="flex shrink-0 items-center gap-10 font-mono text-sm text-subtle"
            >
              {skill}
              <SparkleIcon className="h-3 w-3 text-accent/70" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
