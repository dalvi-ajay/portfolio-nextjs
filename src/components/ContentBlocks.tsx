import type { ReactNode } from "react";
import type { ContentBlock } from "@/data/content";
import { SparkleIcon } from "./icons";

/** Renders inline `code` spans inside prose blocks. */
function InlineText({ text }: { text: string }): ReactNode {
  if (!text.includes("`")) return text;

  return text.split(/(`[^`]+`)/g).map((part, index) => {
    if (part.length > 2 && part.startsWith("`") && part.endsWith("`")) {
      return (
        <code
          key={index}
          className="rounded-md border border-line-soft bg-card px-1.5 py-0.5 font-mono text-[0.84em] text-foreground"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return part;
  });
}

/** Renders the shared long-form content blocks used by case studies and articles. */
export default function ContentBlocks({ blocks }: { blocks: ContentBlock[] }) {
  return (
    <div className="space-y-5">
      {blocks.map((block, index) => {
        switch (block.type) {
          case "paragraph":
            return (
              <p
                key={index}
                className="text-[15px] leading-7 text-muted sm:text-base sm:leading-8"
              >
                <InlineText text={block.text} />
              </p>
            );

          case "list":
            return block.ordered ? (
              <ol
                key={index}
                className="space-y-2.5 rounded-2xl border border-line-soft bg-card px-5 py-4"
              >
                {block.items.map((item, itemIndex) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-[15px] leading-7 text-muted"
                  >
                    <span className="mt-1 font-mono text-xs font-semibold text-accent">
                      {String(itemIndex + 1).padStart(2, "0")}
                    </span>
                    <span>
                      <InlineText text={item} />
                    </span>
                  </li>
                ))}
              </ol>
            ) : (
              <ul key={index} className="space-y-2.5">
                {block.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-[15px] leading-7 text-muted"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-[0.7rem] h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                    />
                    <span>
                      <InlineText text={item} />
                    </span>
                  </li>
                ))}
              </ul>
            );

          case "callout":
            return (
              <aside
                key={index}
                className="rounded-2xl border border-accent/25 bg-accent/[0.06] p-5 sm:p-6"
              >
                <p className="flex items-center gap-2 text-sm font-semibold text-foreground">
                  <SparkleIcon className="h-4 w-4 shrink-0 text-accent" />
                  <span>
                    <InlineText text={block.title} />
                  </span>
                </p>
                <p className="mt-2 text-[15px] leading-7 text-muted">
                  <InlineText text={block.text} />
                </p>
              </aside>
            );

          case "quote":
            return (
              <blockquote
                key={index}
                className="border-l-2 border-accent pl-5 text-lg font-medium leading-relaxed tracking-tight text-foreground"
              >
                &ldquo;
                <InlineText text={block.text} />
                &rdquo;
                {block.cite ? (
                  <footer className="mt-2 font-mono text-[11px] uppercase tracking-[0.16em] text-subtle">
                    — {block.cite}
                  </footer>
                ) : null}
              </blockquote>
            );

          case "code":
            return (
              <figure
                key={index}
                className="overflow-hidden rounded-2xl border border-white/10 bg-[#0a0c10] shadow-[0_20px_60px_-30px_rgba(0,0,0,0.8)]"
              >
                <figcaption className="flex items-center justify-between border-b border-white/[0.07] px-4 py-2.5 font-mono text-[10.5px] uppercase tracking-[0.16em] text-neutral-500">
                  <span>{block.language}</span>
                  <span className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-[#ff5f57]" />
                    <span className="h-2 w-2 rounded-full bg-[#febc2e]" />
                    <span className="h-2 w-2 rounded-full bg-[#28c840]" />
                  </span>
                </figcaption>
                <pre className="overflow-x-auto p-4 font-mono text-[12.5px] leading-6 text-neutral-300 sm:p-5">
                  <code>{block.code}</code>
                </pre>
              </figure>
            );
        }
      })}
    </div>
  );
}
