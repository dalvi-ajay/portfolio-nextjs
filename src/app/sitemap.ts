import type { MetadataRoute } from "next";
import { cacheLife } from "next/cache";
import { caseStudies } from "@/data/case-studies";
import { profile } from "@/data/portfolio";
import { articles } from "@/data/writing";
import { siteUrl } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  "use cache";
  cacheLife("days");

  const lastModified = new Date();
  const routes: {
    path: string;
    priority: number;
    changeFrequency: "weekly" | "monthly" | "yearly";
  }[] = [
    { path: "/", priority: 1, changeFrequency: "monthly" },
    ...caseStudies.map((study) => ({
      path: `/work/${study.slug}`,
      priority: 0.8,
      changeFrequency: "monthly" as const,
    })),
    { path: "/writing", priority: 0.7, changeFrequency: "weekly" },
    ...articles.map((article) => ({
      path: `/writing/${article.slug}`,
      priority: 0.6,
      changeFrequency: "monthly" as const,
    })),
  ];

  // Only list the résumé page while it's linked from the site.
  if (profile.resumeUrl !== "#") {
    routes.push({ path: "/resume", priority: 0.5, changeFrequency: "monthly" });
  }

  return routes.map(({ path, priority, changeFrequency }) => ({
    url: `${siteUrl}${path === "/" ? "" : path}`,
    lastModified,
    changeFrequency,
    priority,
  }));
}
