import { profile } from "@/data/portfolio";
import { ogContentType, ogSize, renderOgCard } from "@/lib/og";

export const alt = `Writing — ${profile.name}, ${profile.role}`;
export const size = ogSize;
export const contentType = ogContentType;

/** Social share card for the /writing index. */
export default function WritingOpengraphImage() {
  return renderOgCard({
    eyebrow: `${profile.name} — Writing`,
    title: "Notes on ",
    accent: "building for the web.",
    footerLeft: "Next.js · React · Tailwind CSS · Design handoff",
  });
}
