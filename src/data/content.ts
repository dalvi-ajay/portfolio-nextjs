// Shared content types for long-form pages (case studies and writing).
// Like the rest of the site, everything here is plain data — edit the
// matching file in src/data/ to update the page.

export type ContentBlock =
  | { type: "paragraph"; text: string }
  | { type: "list"; items: string[]; ordered?: boolean }
  | { type: "callout"; title: string; text: string }
  | { type: "quote"; text: string; cite?: string }
  | { type: "code"; language: string; code: string };

export type ContentSection = {
  /** Anchor id used for the "On this page" table of contents. */
  id: string;
  title: string;
  blocks: ContentBlock[];
};

/** A numbered callout placed on a case-study screenshot, in % of width/height. */
export type CaseStudyPin = {
  x: number;
  y: number;
  /** Short chip label, also used as the callout heading. */
  label: string;
  /** One or two sentences explaining what the pin points at. */
  note: string;
};

export type CaseStudyMedia = {
  image: string;
  alt: string;
  pins: CaseStudyPin[];
};

export type CaseStudy = {
  slug: string;
  /** Matches a `Project.title` in src/data/portfolio.ts. */
  projectTitle: string;
  eyebrow: string;
  headline: string;
  summary: string;
  role: string;
  /** Honest status note shown next to the project links. */
  status?: string;
  /** Optional annotated hero screenshot. */
  media?: CaseStudyMedia;
  sections: ContentSection[];
};

export type Article = {
  slug: string;
  title: string;
  description: string;
  /** Word (or phrase) in the title set in the italic serif accent. */
  accent?: string;
  /** ISO date (YYYY-MM-DD). */
  date: string;
  tags: string[];
  sections: ContentSection[];
};

export function blocksToText(blocks: ContentBlock[]): string {
  return blocks
    .map((block) => {
      switch (block.type) {
        case "paragraph":
          return block.text;
        case "list":
          return block.items.join(" ");
        case "callout":
          return `${block.title} ${block.text}`;
        case "quote":
          return block.text;
        case "code":
          return block.code;
      }
    })
    .join(" ");
}

/** Rough reading time based on ~200 words per minute. */
export function readingMinutes(sections: ContentSection[]): number {
  const text = sections
    .map((section) => blocksToText(section.blocks))
    .join(" ");
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

/** Formats an ISO date (YYYY-MM-DD) in UTC so server and client agree. */
export function formatContentDate(iso: string): string {
  const date = new Date(`${iso}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

/** All text on the site is plain text; keep string helpers in one place. */
export function splitTags(tags: string[], max = 3): string[] {
  return tags.slice(0, max);
}
