import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import AccentText from "@/components/AccentText";
import AnnotatedShot from "@/components/AnnotatedShot";
import ContentBlocks from "@/components/ContentBlocks";
import InspectFrame from "@/components/InspectFrame";
import PageTransition from "@/components/PageTransition";
import { SubpageFooter, SubpageHeader } from "@/components/SubpageChrome";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  LayersIcon,
  WhatsAppIcon,
} from "@/components/icons";
import { caseStudies, getCaseStudy } from "@/data/case-studies";
import { readingMinutes } from "@/data/content";
import { profile, projects, whatsappUrl } from "@/data/portfolio";
import { siteUrl } from "@/lib/site";

type WorkPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({
  params,
}: WorkPageProps): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return {};

  const title = `${study.projectTitle} — Case study`;
  return {
    title,
    description: study.summary,
    alternates: { canonical: `/work/${study.slug}` },
    openGraph: {
      type: "article",
      title: `${title} · ${profile.name}`,
      description: study.summary,
      url: `/work/${study.slug}`,
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} · ${profile.name}`,
      description: study.summary,
    },
  };
}

export default async function WorkPage({ params }: WorkPageProps) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  const index = caseStudies.findIndex((item) => item.slug === study.slug);
  const next = caseStudies[(index + 1) % caseStudies.length];
  const project = projects.find((item) => item.title === study.projectTitle);
  const minutes = readingMinutes(
    study.sections.map((section) => ({
      id: section.id,
      title: section.title,
      blocks: section.blocks,
    }))
  );

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${siteUrl}/work/${study.slug}#article`,
    headline: study.headline,
    description: study.summary,
    url: `${siteUrl}/work/${study.slug}`,
    mainEntityOfPage: `${siteUrl}/work/${study.slug}`,
    author: { "@type": "Person", name: profile.name, url: siteUrl },
    publisher: { "@type": "Person", name: profile.name, url: siteUrl },
    about: study.projectTitle,
    keywords: project?.tags.join(", "),
    inLanguage: "en",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <SubpageHeader active="work" />

      <PageTransition>
        <main className="inspect-frame relative flex-1">
          <InspectFrame
            name={`Case study · ${study.projectTitle}`}
            spec="long-form · max-w-6xl"
            dev={`<main class="case-study" data-slug="${study.slug}">`}
            className="left-4 top-20 sm:left-6"
          />
          <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[560px] overflow-hidden"
        >
          <div className="grid-bg absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_15%,transparent_72%)]" />
          <div className="absolute -top-40 left-1/2 h-[26rem] w-[42rem] max-w-full -translate-x-1/2 rounded-full bg-accent/[0.08] blur-3xl" />
        </div>

        <article className="mx-auto max-w-6xl px-5 pb-24 pt-12 sm:px-6 sm:pt-16">
          {/* Breadcrumb */}
          <Link
            href="/#work"
            transitionTypes={["nav-back"]}
            className="group inline-flex items-center gap-2 font-mono text-xs text-muted transition-colors hover:text-accent"
          >
            <ArrowRightIcon className="h-3.5 w-3.5 rotate-180 transition-transform group-hover:-translate-x-0.5" />
            All work
          </Link>

          {/* Hero */}
          <header className="mt-8 max-w-4xl">
            <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.22em] text-accent">
              <span className="h-px w-6 bg-accent/60" />
              {study.eyebrow}
            </p>
            <h1 className="mt-5 text-balance text-4xl font-semibold leading-[1.06] tracking-tight text-foreground sm:text-5xl lg:text-[3.6rem]">
              <AccentText text={study.headline} />
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-muted sm:text-lg">
              {study.summary}
            </p>
            <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.16em] text-subtle">
              {study.role} · {minutes} min read
            </p>
          </header>

          {study.media ? (
            <AnnotatedShot slug={study.slug} media={study.media} />
          ) : null}

          {/* At a glance */}
          <section
            aria-label="Case study at a glance"
            className="mt-10 grid gap-5 rounded-3xl border border-line bg-card p-6 sm:grid-cols-[1fr_auto] sm:items-end sm:p-7"
          >
            <dl className="grid gap-5 sm:grid-cols-3">
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-subtle">
                  Project
                </dt>
                <dd className="mt-1.5 text-sm font-semibold text-foreground">
                  {study.projectTitle}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-subtle">
                  Role
                </dt>
                <dd className="mt-1.5 text-sm font-semibold text-foreground">
                  {study.role}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-subtle">
                  Stack
                </dt>
                <dd className="mt-1.5 flex flex-wrap gap-1.5">
                  {(project?.tags ?? []).map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-line bg-background/40 px-2.5 py-0.5 font-mono text-[11px] text-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </dd>
              </div>
            </dl>

            {project &&
            (project.liveUrl !== "#" || project.sourceUrl !== "#") ? (
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-medium sm:justify-end">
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
          </section>

          {study.status ? (
            <p className="mt-4 flex items-start gap-2.5 rounded-2xl border border-accent/20 bg-accent/[0.05] px-4 py-3 text-sm leading-relaxed text-muted">
              <span
                aria-hidden="true"
                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
              />
              <span>
                <span className="font-medium text-foreground">Status: </span>
                {study.status}
              </span>
            </p>
          ) : null}

          {/* Body */}
          <div className="mt-16 grid gap-12 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-16">
            <aside className="hidden lg:block">
              <nav
                aria-label="On this page"
                className="sticky top-24 rounded-2xl border border-line-soft bg-card p-4"
              >
                <p className="px-2 font-mono text-[10px] uppercase tracking-[0.2em] text-subtle">
                  On this page
                </p>
                <ol className="mt-3 space-y-0.5 text-sm">
                  {study.sections.map((section, sectionIndex) => (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        className="flex items-baseline gap-2.5 rounded-lg px-2 py-1.5 text-muted transition-colors hover:bg-card-hover hover:text-foreground"
                      >
                        <span className="font-mono text-[10px] text-accent">
                          {String(sectionIndex + 1).padStart(2, "0")}
                        </span>
                        {section.title}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            </aside>

            <div className="min-w-0 space-y-14">
              {study.sections.map((section, sectionIndex) => (
                <section
                  key={section.id}
                  id={section.id}
                  className="scroll-mt-28"
                >
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-xs text-accent">
                      {String(sectionIndex + 1).padStart(2, "0")}
                    </span>
                    <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                      {section.title}
                    </h2>
                  </div>
                  <div className="mt-5">
                    <ContentBlocks blocks={section.blocks} />
                  </div>
                </section>
              ))}
            </div>
          </div>

          {/* Next case study + CTA */}
          <div className="mt-20 grid gap-5 lg:grid-cols-2">
            <Link
              href={`/work/${next.slug}`}
              transitionTypes={["nav-forward"]}
              data-cursor={`Next: ${next.projectTitle}`}
              className="inspect-outline group flex flex-col justify-between gap-8 rounded-3xl border border-line bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/35 hover:bg-card-hover sm:p-7"
            >
              <div className="flex items-center justify-between gap-4">
                <span className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-subtle">
                  <LayersIcon className="h-3.5 w-3.5 text-accent" />
                  Next case study
                </span>
                <ArrowRightIcon className="h-4 w-4 text-subtle transition-transform group-hover:translate-x-0.5 group-hover:text-accent" />
              </div>
              <div>
                <p className="font-mono text-xs text-accent">
                  {next.eyebrow}
                </p>
                <p className="mt-2 text-2xl font-semibold tracking-tight text-foreground">
                  {next.projectTitle}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {next.summary}
                </p>
              </div>
            </Link>

            <div className="flex flex-col justify-between gap-6 rounded-3xl border border-accent/25 bg-gradient-to-b from-accent/[0.07] to-card p-6 sm:p-7">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
                  Have a project in mind?
                </p>
                <h2 className="mt-3 text-2xl font-semibold tracking-tight text-foreground">
                  Let&apos;s build something like this together.
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  Tell me what you&apos;re working on — I&apos;m open to
                  freelance projects and full-time front-end roles.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/#contact"
                  transitionTypes={["nav-back"]}
                  className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-accent-contrast transition-transform hover:scale-[1.02] active:scale-[0.98]"
                >
                  Start a conversation
                  <ArrowUpRightIcon className="h-4 w-4" />
                </Link>
                {whatsappUrl !== "#" ? (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-line bg-card px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-accent/40"
                  >
                    <WhatsAppIcon className="h-4 w-4 text-accent" />
                    WhatsApp
                  </a>
                ) : null}
              </div>
            </div>
          </div>
        </article>
        </main>
      </PageTransition>

      <SubpageFooter />
    </>
  );
}
