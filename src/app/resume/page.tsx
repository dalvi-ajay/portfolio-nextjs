import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  DownloadIcon,
} from "@/components/icons";
import InspectFrame from "@/components/InspectFrame";
import PageTransition from "@/components/PageTransition";
import PrintButton from "@/components/PrintButton";
import {
  certifications,
  education,
  experience,
  profile,
  projects,
  services,
  skillGroups,
  stats,
} from "@/data/portfolio";
import { siteUrl } from "@/lib/site";

const host = new URL(siteUrl).host;

const github = profile.socials.find((social) => social.icon === "github");
const githubLabel = github
  ? github.url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")
  : `github.com/${profile.githubUsername}`;

const pdfHref = profile.resumeUrl !== "#" ? profile.resumeUrl : "/resume.pdf";

export const metadata: Metadata = {
  title: "Résumé",
  description: `Résumé of ${profile.name} — ${profile.role}. Experience, education, certifications, selected projects, and toolkit.`,
  alternates: { canonical: "/resume" },
  openGraph: {
    title: `Résumé · ${profile.name}`,
    description: `Experience, education, certifications, selected projects, and toolkit of ${profile.name} — ${profile.role}.`,
    url: "/resume",
  },
};

const FEATURED_PROJECTS = projects.slice(0, 4);

function ResumeSection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section>
      <h2 className="flex items-center gap-2.5 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-paper-accent">
        {title}
        <span aria-hidden="true" className="h-px flex-1 bg-paper-line" />
      </h2>
      <div className="mt-2.5">{children}</div>
    </section>
  );
}

export default function ResumePage() {
  return (
    <PageTransition>
      <main className="resume-page inspect-frame relative flex-1 px-4 py-6 sm:px-6 sm:py-10 print:p-0">
        <InspectFrame
          name="Résumé"
          spec="A4 · print stylesheet"
          dev={`<main class="resume-page">`}
          className="left-1/2 top-0 hidden -translate-x-1/2 sm:block"
        />
        {/* Ambient background (screen only) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden print:hidden"
      >
        <div className="grid-bg absolute inset-0 opacity-70 [mask-image:radial-gradient(ellipse_at_top,black_15%,transparent_70%)]" />
        <div className="absolute -top-32 left-1/2 h-72 w-[42rem] max-w-full -translate-x-1/2 rounded-full bg-accent/[0.08] blur-3xl" />
      </div>

      <div className="mx-auto flex w-full max-w-[860px] flex-col gap-5">
        {/* Toolbar */}
        <div className="resume-toolbar flex flex-wrap items-center justify-between gap-3 print:hidden">
          <Link
            href="/"
            transitionTypes={["nav-back"]}
            className="inline-flex items-center gap-2 font-mono text-xs text-muted transition-colors hover:text-foreground"
          >
            <ArrowRightIcon className="h-3.5 w-3.5 rotate-180" />
            Back to portfolio
          </Link>
          <div className="flex items-center gap-2">
            <PrintButton className="inline-flex items-center gap-2 rounded-full border border-line bg-card px-4 py-2 text-xs font-medium text-muted transition-colors hover:border-line-strong hover:text-foreground" />
            <a
              href={pdfHref}
              download
              className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-xs font-semibold text-accent-contrast transition-transform hover:-translate-y-0.5"
            >
              <DownloadIcon className="h-3.5 w-3.5" />
              Download PDF
            </a>
          </div>
        </div>

        {/* Paper */}
        <article className="resume-paper mx-auto w-full max-w-[820px] rounded-2xl border border-line bg-paper p-6 text-ink shadow-[0_30px_80px_-40px_rgba(0,0,0,0.7)] sm:p-10 print:max-w-none print:rounded-none print:border-0 print:p-0 print:shadow-none">
          {/* Header */}
          <header className="border-b border-paper-line pb-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="font-mono text-[10px] font-medium uppercase tracking-[0.24em] text-paper-accent">
                  Résumé
                </p>
                <h1 className="mt-2 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
                  {profile.name}
                </h1>
                <p className="mt-1 text-base font-medium text-paper-accent">
                  {profile.role}
                </p>
              </div>
              <span className="inline-flex items-center gap-2 rounded-full border border-paper-line bg-paper-accent-soft px-3 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-paper-accent">
                <span className="h-1.5 w-1.5 rounded-full bg-paper-accent" />
                {profile.availability}
              </span>
            </div>

            <p className="mt-4 flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[11px] text-ink-muted">
              <a
                href={`mailto:${profile.email}`}
                className="underline decoration-paper-line underline-offset-2 transition-colors hover:text-paper-accent"
              >
                {profile.email}
              </a>
              <span aria-hidden="true" className="text-ink-subtle">
                ·
              </span>
              <a
                href={`tel:${profile.phone}`}
                className="underline decoration-paper-line underline-offset-2 transition-colors hover:text-paper-accent"
              >
                {profile.phoneDisplay}
              </a>
              <span aria-hidden="true" className="text-ink-subtle">
                ·
              </span>
              <span>{profile.location}</span>
              <span aria-hidden="true" className="text-ink-subtle">
                ·
              </span>
              <a
                href={github?.url ?? `https://github.com/${profile.githubUsername}`}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-paper-line underline-offset-2 transition-colors hover:text-paper-accent"
              >
                {githubLabel}
              </a>
              <span aria-hidden="true" className="text-ink-subtle">
                ·
              </span>
              <span>{host}</span>
            </p>
          </header>

          {/* Summary */}
          <p className="mt-6 text-[13.5px] leading-relaxed text-ink-muted">
            {profile.intro}
          </p>

          <div className="mt-6 grid gap-7 md:grid-cols-[1.6fr_0.9fr] md:gap-9">
            {/* Main column */}
            <div className="flex flex-col gap-5">
              <ResumeSection title="Experience">
                <div className="flex flex-col gap-5">
                  {experience.map((item) => (
                    <article
                      key={`${item.role}-${item.company}`}
                      className="break-inside-avoid"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                        <h3 className="text-[15px] font-semibold tracking-tight text-ink">
                          {item.role}{" "}
                          <span className="font-normal text-ink-muted">
                            · {item.company}
                          </span>
                        </h3>
                        <span className="font-mono text-[11px] text-paper-accent">
                          {item.period}
                        </span>
                      </div>
                      <p className="mt-1 text-[13px] leading-relaxed text-ink-muted">
                        {item.description}
                      </p>
                      <ul className="mt-1.5 space-y-1">
                        {item.highlights.map((highlight) => (
                          <li
                            key={highlight}
                            className="flex items-start gap-2 text-[12.5px] leading-relaxed text-ink-muted"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-[0.5rem] h-1 w-1 shrink-0 rounded-full bg-paper-accent"
                            />
                            {highlight}
                          </li>
                        ))}
                      </ul>
                      <p className="mt-1.5 font-mono text-[10.5px] text-ink-subtle">
                        {item.tags.join(" · ")}
                      </p>
                    </article>
                  ))}
                </div>
              </ResumeSection>

              <ResumeSection title="Education">
                <div className="flex flex-col gap-3.5">
                  {education.map((item) => (
                    <article
                      key={`${item.qualification}-${item.period}`}
                      className="break-inside-avoid"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                        <h3 className="text-[13.5px] font-semibold tracking-tight text-ink">
                          {item.qualification}
                        </h3>
                        <span className="font-mono text-[11px] text-paper-accent">
                          {item.period} · {item.score}
                        </span>
                      </div>
                      <p className="mt-0.5 text-[12.5px] leading-relaxed text-ink-muted">
                        {item.institution}{" "}
                        <span className="text-ink-subtle">
                          · {item.university}
                        </span>
                      </p>
                    </article>
                  ))}
                </div>
              </ResumeSection>

              <ResumeSection title="Licenses & certifications">
                <div className="flex flex-col gap-3">
                  {certifications.map((cert) => (
                    <article
                      key={cert.title}
                      className="break-inside-avoid"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                        <h3 className="text-[13.5px] font-semibold tracking-tight text-ink">
                          {cert.title}
                        </h3>
                        <span className="font-mono text-[11px] text-paper-accent">
                          {cert.issued}
                          {cert.expires ? ` · Expires ${cert.expires}` : ""}
                        </span>
                      </div>
                      <div className="mt-0.5 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                        <p className="text-[12.5px] leading-relaxed text-ink-muted">
                          {cert.issuer}
                          {cert.credentialId ? (
                            <span className="font-mono text-[10.5px] text-ink-subtle">
                              {" "}
                              · ID {cert.credentialId}
                            </span>
                          ) : null}
                        </p>
                        <a
                          href={cert.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-mono text-[10.5px] font-medium text-paper-accent underline decoration-paper-line underline-offset-2 transition-colors hover:text-ink"
                        >
                          Verify credential
                          <ArrowUpRightIcon className="h-3 w-3" />
                        </a>
                      </div>
                    </article>
                  ))}
                </div>
              </ResumeSection>

              <ResumeSection title="Selected projects">
                <div className="flex flex-col gap-4">
                  {FEATURED_PROJECTS.map((project) => (
                    <article
                      key={project.title}
                      className="break-inside-avoid"
                    >
                      <h3 className="text-[14px] font-semibold tracking-tight text-ink">
                        {project.title}{" "}
                        <span className="font-normal text-ink-subtle">
                          — {project.category}
                        </span>
                      </h3>
                      <p className="mt-0.5 text-[12.5px] leading-relaxed text-ink-muted">
                        {project.description}
                      </p>
                      <div className="mt-1 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                        <p className="font-mono text-[10.5px] text-ink-subtle">
                          {project.tags.join(" · ")}
                        </p>
                        {project.liveUrl !== "#" ? (
                          <p className="font-mono text-[10.5px] font-medium text-paper-accent">
                            {project.liveUrl
                              .replace(/^https?:\/\/(www\.)?/, "")
                              .replace(/\/$/, "")}
                          </p>
                        ) : null}
                      </div>
                    </article>
                  ))}
                </div>
              </ResumeSection>
            </div>

            {/* Sidebar */}
            <aside className="flex flex-col gap-5">
              <ResumeSection title="Toolkit">
                <div className="flex flex-col gap-3">
                  {skillGroups.map((group) => (
                    <div key={group.title} className="break-inside-avoid">
                      <p className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-ink-subtle">
                        {group.title}
                      </p>
                      <p className="mt-1 text-[12.5px] leading-relaxed text-ink">
                        {group.items.join(" · ")}
                      </p>
                    </div>
                  ))}
                </div>
              </ResumeSection>

              <ResumeSection title="Highlights">
                <dl className="grid grid-cols-2 gap-2.5">
                  {stats.map((stat) => (
                    <div
                      key={stat.label}
                      className="break-inside-avoid rounded-xl border border-paper-line bg-paper-accent-soft px-3 py-2.5"
                    >
                      <dd className="text-lg font-semibold tracking-tight text-ink">
                        {stat.value}
                      </dd>
                      <dt className="mt-0.5 text-[11px] leading-snug text-ink-muted">
                        {stat.label}
                      </dt>
                    </div>
                  ))}
                </dl>
              </ResumeSection>

              <ResumeSection title="What I do">
                <ul className="grid grid-cols-2 gap-x-3 gap-y-1">
                  {services.map((service) => (
                    <li
                      key={service.title}
                      className="flex items-start gap-1.5 text-[12px] leading-snug text-ink-muted"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-[0.4rem] h-1 w-1 shrink-0 rounded-full bg-paper-accent"
                      />
                      <span className="font-medium text-ink">
                        {service.title}
                      </span>
                    </li>
                  ))}
                </ul>
              </ResumeSection>
            </aside>
          </div>

          {/* Footer */}
          <footer className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-paper-line pt-3.5 font-mono text-[10.5px] text-ink-subtle">
            <span>References available on request.</span>
            <span className="text-paper-accent">{host}/resume</span>
          </footer>
        </article>
      </div>
      </main>
    </PageTransition>
  );
}
