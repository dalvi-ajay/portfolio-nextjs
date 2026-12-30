import { profile } from "@/data/portfolio";
import { ogContentType, ogSize, renderOgCard } from "@/lib/og";

export const alt = `${profile.name} — ${profile.role}`;
export const size = ogSize;
export const contentType = ogContentType;

const words = profile.headline.split(" ");
const lastWord = words.pop() ?? "";
const lead = words.join(" ");

/** Home-page social share card (generated at build time with next/og). */
export default function OpengraphImage() {
  return renderOgCard({
    eyebrow: `${profile.name} — ${profile.role}`,
    title: `${lead} `,
    accent: lastWord,
    footerLeft: "React.js · Next.js · Tailwind CSS · Redux",
  });
}
