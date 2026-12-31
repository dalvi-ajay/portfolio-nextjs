import type { ReactNode } from "react";

type AccentTextProps = {
  /** Plain-text heading. Never pass HTML — only the accent word is styled. */
  text: string;
  /**
   * Optional substring to render in the italic serif face. When omitted, the
   * final word (before any trailing punctuation) gets the accent treatment.
   */
  accent?: string;
};

const TRAILING_WORD = /^(.*?)([\p{L}\p{N}][\p{L}\p{N}'’-]*)([^\p{L}\p{N}]*)$/u;

/**
 * Adds the site's editorial signature: a single word in Instrument Serif
 * italic. Purely presentational — the accessible name remains the full text.
 */
export default function AccentText({
  text,
  accent,
}: AccentTextProps): ReactNode {
  let before = text;
  let highlighted = "";
  let after = "";

  if (accent && text.includes(accent)) {
    const at = text.indexOf(accent);
    before = text.slice(0, at);
    highlighted = accent;
    after = text.slice(at + accent.length);
  } else {
    const match = text.match(TRAILING_WORD);
    if (!match) return text;
    before = match[1];
    highlighted = match[2];
    after = match[3];
  }

  if (!highlighted) return text;

  return (
    <>
      {before}
      <em className="accent-serif">{highlighted}</em>
      {after}
    </>
  );
}
