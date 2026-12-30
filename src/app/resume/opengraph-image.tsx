import { profile } from "@/data/portfolio";
import { ogContentType, ogSize, renderOgCard } from "@/lib/og";

export const alt = `Résumé — ${profile.name}, ${profile.role}`;
export const size = ogSize;
export const contentType = ogContentType;

/** Social share card for the /resume page. */
export default function ResumeOpengraphImage() {
  return renderOgCard({
    eyebrow: `${profile.name} — ${profile.role}`,
    title: "Résumé",
    accent: ".",
    footerLeft: "Experience · Education · Certifications · Projects",
  });
}
