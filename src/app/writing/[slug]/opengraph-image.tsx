import { articles, getArticle } from "@/data/writing";
import { ogContentType, ogSize, renderOgCard } from "@/lib/og";

export const alt = "Writing — Ajay Dalvi, Front-End Developer";
export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

/** Social share card for each /writing/[slug] article. */
export default async function ArticleOpengraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticle(slug);

  return renderOgCard({
    eyebrow: "Writing · Ajay Dalvi",
    title: article?.title ?? "Notes on building for the web",
    accent: ".",
    footerLeft: article
      ? `${article.tags.slice(0, 3).join(" · ")}`
      : "Next.js · React · Tailwind CSS",
  });
}
