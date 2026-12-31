import type { Metadata } from "next";
import Link from "next/link";
import AccentText from "@/components/AccentText";
import InspectFrame from "@/components/InspectFrame";
import PageTransition from "@/components/PageTransition";
import { SubpageFooter, SubpageHeader } from "@/components/SubpageChrome";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  GithubIcon,
  LinkedinIcon,
  MailIcon,
  PenIcon,
  socialIcons,
} from "@/components/icons";
import {
  formatContentDate,
  readingMinutes,
} from "@/data/content";
import { caseStudies } from "@/data/case-studies";
import { profile } from "@/data/portfolio";
import { articles } from "@/data/writing";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Writing",
  description:
    "Practical notes on front-end craft, Next.js, React, design handoff and building for the web — written by Ajay Dalvi from real projects.",
  alternates: { canonical: "/writing" },
  openGraph: {
    type: "website",
    title: `Writing · ${profile.name}`,
    description:
      "Practical notes on front-end craft, Next.js, React, design handoff and building for the web.",
    url: "/writing",
  },
  twitter: {
    card: "summary_large_image",
    title: `Writing · ${profile.name}`,
    description:
      "Practical notes on front-end craft, Next.js, React, design handoff and building for the web.",
  },
};

const socialLinks = [
  {
    label: "GitHub",
    hint: `@${profile.githubUsername}`,
    href: `https://github.com/${profile.githubUsername}`,
    Icon: GithubIcon,
  },
  ...(profile.socials.find((social) => social.icon === "linkedin")
    ? [
        {
          label: "LinkedIn",
          hint: "Connect professionally",
          href: profile.socials.find((social) => social.icon === "linkedin")!
            .url,
          Icon: LinkedinIcon,
        },
      ]
    : []),
  {
    label: "Email",
    hint: profile.email,
    href: `mailto:${profile.email}`,
    Icon: socialIcons.mail ?? MailIcon,
  },
];

export default function WritingIndexPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": `${siteUrl}/writing#blog`,
    name: `Writing — ${profile.name}`,
    description:
      "Practical notes on front-end craft, Next.js, React, design handoff and building for the web.",
    url: `${siteUrl}/writing`,
    author: { "@type": "Person", name: profile.name, url: siteUrl },
    blogPost: articles.map((article) => ({
      "@type": "BlogPosting",
      headline: article.title,
      description: article.description,
      datePublished: article.date,
      url: `${siteUrl}/writing/${article.slug}`,
      author: { "@type": "Person", name: profile.name, url: siteUrl },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <SubpageHeader active="writing" />

      <PageTransition>
        <main className="inspect-frame relative flex-1">
          <InspectFrame
            name="Writing index"
            spec="list + sidebar · 300px"
            dev={`<main class="writing-index">`}
            className="left-4 top-20 sm:left-6"
          />
          <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[520px] overflow-hidden"
        >
          <div className="grid-bg absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_15%,transparent_72%)]" />
          <div className="absolute -top-40 left-1/2 h-[24rem] w-[40rem] max-w-full -translate-x-1/2 rounded-full bg-accent/[0.08] blur-3xl" />
        </div>

        <div className="mx-auto max-w-6xl px-5 pb-24 pt-12 sm:px-6 sm:pt-16">
          <header className="max-w-3xl">
            <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.22em] text-accent">
              <span className="h-px w-6 bg-accent/60" />
              Writing
            </p>
            <h1 className="mt-5 text-balance text-4xl font-semibold leading-[1.06] tracking-tight text-foreground sm:text-5xl lg:text-[3.4rem]">
              Notes on{" "}
              <AccentText text="building for the web." />
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-muted sm:text-lg">
              Short, practical pieces on front-end craft, design handoff and
              the tools I use — written from real projects rather than theory.
            </p>
            <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.16em] text-subtle">
              {String(articles.length).padStart(2, "0")} notes · updated
              regularly
            </p>
          </header>

          <div className="mt-14 grid gap-10 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-14">
            {/* Article list */}
            <div className="divide-y divide-line-soft border-y border-line-soft">
              {articles.map((article, index) => (
                <article key={article.slug} className="group relative">
                  <Link
                    href={`/writing/${article.slug}`}
                    transitionTypes={["nav-forward"]}
                    data-cursor="Read article"
                    className="block py-8 transition-colors sm:py-10"
                  >
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[11px] uppercase tracking-[0.16em] text-subtle">
                      <span className="text-accent">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span>{formatContentDate(article.date)}</span>
                      <span aria-hidden="true">·</span>
                      <span>{readingMinutes(article.sections)} min read</span>
                    </div>

                    <div className="mt-3 flex items-start justify-between gap-5">
                      <h2 className="max-w-2xl text-balance text-2xl font-semibold leading-tight tracking-tight text-foreground transition-colors group-hover:text-accent sm:text-[1.75rem]">
                        {article.title}
                      </h2>
                      <span
                        aria-hidden="true"
                        className="mt-1 grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line bg-card text-subtle transition-all duration-300 group-hover:border-accent/40 group-hover:bg-accent/10 group-hover:text-accent"
                      >
                        <ArrowUpRightIcon className="h-4 w-4" />
                      </span>
                    </div>

                    <p className="mt-3 max-w-2xl text-[15px] leading-7 text-muted">
                      {article.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {article.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-line bg-card px-2.5 py-1 font-mono text-[11px] text-muted"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </Link>
                </article>
              ))}
            </div>

            {/* Sidebar */}
            <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
              <div className="rounded-3xl border border-line bg-card p-6">
                <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-subtle">
                  <PenIcon className="h-3.5 w-3.5 text-accent" />
                  Follow along
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  I share what I&apos;m building and learning on GitHub and
                  LinkedIn — let&apos;s connect.
                </p>
                <ul className="mt-5 space-y-1">
                  {socialLinks.map(({ label, hint, href, Icon }) => (
                    <li key={label}>
                      <a
                        href={href}
                        target={href.startsWith("http") ? "_blank" : undefined}
                        rel={
                          href.startsWith("http")
                            ? "noopener noreferrer"
                            : undefined
                        }
                        className="group flex items-center gap-3 rounded-xl px-2 py-2.5 transition-colors hover:bg-card-hover"
                      >
                        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-line bg-background/40 text-muted transition-colors group-hover:border-accent/35 group-hover:text-accent">
                          <Icon className="h-4 w-4" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-sm font-medium text-foreground">
                            {label}
                          </span>
                          <span className="block truncate font-mono text-[11px] text-subtle">
                            {hint}
                          </span>
                        </span>
                        <ArrowUpRightIcon className="h-4 w-4 shrink-0 text-subtle transition-colors group-hover:text-accent" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-3xl border border-line bg-card p-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-subtle">
                  Case studies
                </p>
                <ul className="mt-4 space-y-3">
                  {caseStudies.map((study) => (
                    <li key={study.slug}>
                      <Link
                        href={`/work/${study.slug}`}
                        transitionTypes={["nav-forward"]}
                        data-cursor="View case study"
                        className="group flex items-center justify-between gap-3 text-sm font-medium text-foreground transition-colors hover:text-accent"
                      >
                        <span>
                          {study.projectTitle}
                          <span className="mt-0.5 block text-xs font-normal text-subtle">
                            {study.eyebrow.replace("Case study · ", "")}
                          </span>
                        </span>
                        <ArrowRightIcon className="h-4 w-4 shrink-0 text-subtle transition-transform group-hover:translate-x-0.5 group-hover:text-accent" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </div>
        </main>
      </PageTransition>

      <SubpageFooter />
    </>
  );
}
