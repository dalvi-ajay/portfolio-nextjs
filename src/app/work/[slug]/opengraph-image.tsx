import { caseStudies, getCaseStudy } from "@/data/case-studies";
import { ogContentType, ogSize, renderOgCard } from "@/lib/og";

export const alt = "Case study — Ajay Dalvi, Front-End Developer";
export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

/** Social share card for each /work/[slug] case study. */
export default async function WorkOpengraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = getCaseStudy(slug);

  return renderOgCard({
    eyebrow: study?.eyebrow ?? "Case study",
    title: study?.projectTitle ?? "Case study",
    accent: ".",
    footerLeft: study
      ? `Case study · ${study.role}`
      : "Case study · Front-end development",
  });
}
