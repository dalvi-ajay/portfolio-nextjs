import type { MetadataRoute } from "next";
import { cacheLife } from "next/cache";
import { profile } from "@/data/portfolio";
import { siteUrl } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  "use cache";
  cacheLife("days");

  const lastModified = new Date();
  const routes: { path: string; priority: number }[] = [
    { path: "/", priority: 1 },
  ];

  // Only list the résumé page while it's linked from the site.
  if (profile.resumeUrl !== "#") {
    routes.push({ path: "/resume", priority: 0.5 });
  }

  return routes.map(({ path, priority }) => ({
    url: `${siteUrl}${path === "/" ? "" : path}`,
    lastModified,
    changeFrequency: "monthly",
    priority,
  }));
}
