/**
 * Public site URL used for canonical links, Open Graph metadata, sitemap.xml,
 * robots.txt, and structured data. Set NEXT_PUBLIC_SITE_URL in .env.local to
 * your real domain before deploying (no trailing slash needed).
 */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://ajaydalvi.dev"
).replace(/\/+$/, "");
