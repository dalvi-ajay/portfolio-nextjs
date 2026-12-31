import { NextResponse, type NextRequest } from "next/server";
import { caseStudies } from "@/data/case-studies";
import { articles } from "@/data/writing";

// With Cache Components, pages stream with a 200 status before `notFound()`
// runs. Checking the slug here — before rendering — lets unknown case-study
// and article URLs return a real 404 status instead of a streamed 200.
const caseStudySlugs = new Set(caseStudies.map((study) => study.slug));
const articleSlugs = new Set(articles.map((article) => article.slug));

export function proxy(request: NextRequest) {
  const segments = request.nextUrl.pathname.split("/").filter(Boolean);
  if (segments.length !== 2) return;

  const [section, rawSlug] = segments;
  let slug: string;
  try {
    slug = decodeURIComponent(rawSlug);
  } catch {
    return;
  }

  // `/writing/opengraph-image` is a real metadata route, not an article slug.
  if (section === "writing" && rawSlug === "opengraph-image") return;

  const exists =
    section === "work"
      ? caseStudySlugs.has(slug)
      : section === "writing"
        ? articleSlugs.has(slug)
        : true;

  if (!exists) {
    return NextResponse.rewrite(new URL("/_not-found", request.url));
  }
}

export const config = {
  matcher: ["/work/:slug", "/writing/:slug"],
};
