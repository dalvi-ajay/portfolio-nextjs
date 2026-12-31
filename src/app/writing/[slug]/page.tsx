import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import AccentText from "@/components/AccentText";
import ContentBlocks from "@/components/ContentBlocks";
import InspectFrame from "@/components/InspectFrame";
import Monogram from "@/components/Monogram";
import PageTransition from "@/components/PageTransition";
import { SubpageFooter, SubpageHeader } from "@/components/SubpageChrome";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  GithubIcon,
  LinkedinIcon,
} from "@/components/icons";
import {
  formatContentDate,
  readingMinutes,
} from "@/data/content";
import { profile } from "@/data/portfolio";
import { articles, getArticle } from "@/data/writing";
import { siteUrl } from "@/lib/site";

type ArticlePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};

  const title = article.title;
  return {
    title,
    description: article.description,
    alternates: { canonical: `/writing/${article.slug}` },
    openGraph: {
      type: "article",
      title: `${title} · ${profile.name}`,
      description: article.description,
      url: `/writing/${article.slug}`,
      publishedTime: `${article.date}T00:00:00.000Z`,
      authors: [profile.name],
      tags: article.tags,
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} · ${profile.name}`,
      description: article.description,
    },
  };
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const index = articles.findIndex((item) => item.slug === article.slug);
  const next = articles[(index + 1) % articles.length];
  const minutes = readingMinutes(article.sections);
  const articleUrl = `${siteUrl}/writing/${article.slug}`;
  const linkedin = profile.socials.find((social) => social.icon === "linkedin");

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${articleUrl}#article`,
    headline: article.title,
    description: article.description,
    url: articleUrl,
    mainEntityOfPage: articleUrl,
    datePublished: `${article.date}T00:00:00.000Z`,
    dateModified: `${article.date}T00:00:00.000Z`,
    author: { "@type": "Person", name: profile.name, url: siteUrl },
    publisher: { "@type": "Person", name: profile.name, url: siteUrl },
    keywords: article.tags.join(", "),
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
      <SubpageHeader active="writing" />

      <PageTransition>
        <main className="inspect-frame relative flex-1">
          <InspectFrame
            name="Article"
            spec="long-form · 68ch measure"
            dev={`<article class="note" data-slug="${article.slug}">`}
            className="left-4 top-20 sm:left-6"
          />
          <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[520px] overflow-hidden"
        >
          <div className="grid-bg absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_15%,transparent_72%)]" />
          <div className="absolute -top-40 left-1/2 h-[24rem] w-[42rem] max-w-full -translate-x-1/2 rounded-full bg-accent/[0.08] blur-3xl" />
        </div>

        <article className="mx-auto max-w-6xl px-5 pb-24 pt-12 sm:px-6 sm:pt-16">
          <Link
            href="/writing"
            transitionTypes={["nav-back"]}
            className="group inline-flex items-center gap-2 font-mono text-xs text-muted transition-colors hover:text-accent"
          >
            <ArrowRightIcon className="h-3.5 w-3.5 rotate-180 transition-transform group-hover:-translate-x-0.5" />
            All notes
          </Link>

          <header className="mt-8 max-w-3xl">
            <div className="flex flex-wrap gap-2">
              {article.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-accent/25 bg-accent/[0.07] px-2.5 py-1 font-mono text-[11px] text-accent"
                >
                  {tag}
                </span>
              ))}
            </div>
            <h1 className="mt-5 text-balance text-4xl font-semibold leading-[1.07] tracking-tight text-foreground sm:text-5xl">
              <AccentText text={article.title} accent={article.accent} />
            </h1>
            <p className="mt-5 text-lg leading-8 text-muted">
              {article.description}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] uppercase tracking-[0.16em] text-subtle">
              <span>{profile.name}</span>
              <span aria-hidden="true">·</span>
              <time dateTime={article.date}>
                {formatContentDate(article.date)}
              </time>
              <span aria-hidden="true">·</span>
              <span>{minutes} min read</span>
            </div>
          </header>

          <div className="mt-12 border-t border-line-soft pt-12">
            <div className="grid gap-12 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-16">
              <aside className="hidden lg:block">
                <nav
                  aria-label="On this page"
                  className="sticky top-24 rounded-2xl border border-line-soft bg-card p-4"
                >
                  <p className="px-2 font-mono text-[10px] uppercase tracking-[0.2em] text-subtle">
                    On this page
                  </p>
                  <ol className="mt-3 space-y-0.5 text-sm">
                    {article.sections.map((section, sectionIndex) => (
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

              <div className="min-w-0">
                <div className="max-w-[68ch] space-y-12">
                  {article.sections.map((section, sectionIndex) => (
                    <section
                      key={section.id}
                      id={section.id}
                      className="scroll-mt-28"
                    >
                      <h2 className="text-2xl font-semibold tracking-tight text-foreground">
                        <span className="mr-3 font-mono text-sm font-normal text-accent">
                          {String(sectionIndex + 1).padStart(2, "0")}
                        </span>
                        {section.title}
                      </h2>
                      <div className="mt-4">
                        <ContentBlocks blocks={section.blocks} />
                      </div>
                    </section>
                  ))}
                </div>

                {/* Author card */}
                <div className="mt-16 max-w-[68ch] rounded-3xl border border-line bg-card p-6 sm:p-7">
                  <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                    <div className="flex items-start gap-4">
                      <Monogram className="h-11 w-11" />
                      <div>
                        <p className="text-sm font-semibold text-foreground">
                          {profile.name}
                        </p>
                        <p className="mt-0.5 text-xs text-subtle">
                          {profile.role} · {profile.location}
                        </p>
                        <p className="mt-2 text-sm leading-relaxed text-muted">
                          I build fast, responsive websites and web apps with
                          React.js, Next.js and Tailwind CSS.
                        </p>
                      </div>
                    </div>
                    <div className="flex shrink-0 flex-wrap items-center gap-2">
                      <a
                        href={`https://github.com/${profile.githubUsername}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-line bg-background/40 px-3.5 py-2 text-xs font-medium text-foreground transition-colors hover:border-accent/40 hover:text-accent"
                      >
                        <GithubIcon className="h-3.5 w-3.5" />
                        GitHub
                      </a>
                      {linkedin ? (
                        <a
                          href={linkedin.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full border border-line bg-background/40 px-3.5 py-2 text-xs font-medium text-foreground transition-colors hover:border-accent/40 hover:text-accent"
                        >
                          <LinkedinIcon className="h-3.5 w-3.5" />
                          LinkedIn
                        </a>
                      ) : null}
                    </div>
                  </div>
                </div>

                {/* Next note */}
                {next.slug !== article.slug ? (
                  <Link
                    href={`/writing/${next.slug}`}
                    transitionTypes={["nav-forward"]}
                    data-cursor="Next note"
                    className="inspect-outline group mt-6 flex max-w-[68ch] flex-col gap-3 rounded-3xl border border-line bg-card p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/35 hover:bg-card-hover sm:flex-row sm:items-center sm:justify-between sm:p-7"
                  >
                    <span>
                      <span className="block font-mono text-[11px] uppercase tracking-[0.18em] text-subtle">
                        Next note
                      </span>
                      <span className="mt-1.5 block text-lg font-semibold tracking-tight text-foreground transition-colors group-hover:text-accent">
                        {next.title}
                      </span>
                    </span>
                    <ArrowUpRightIcon className="h-5 w-5 shrink-0 text-subtle transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
                  </Link>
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
