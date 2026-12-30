"use client";

import { useEffect, useMemo, useState } from "react";

type TypewriterProps = {
  words: string[];
  className?: string;
};

const TYPE_MS = 72;
const DELETE_MS = 36;
const HOLD_MS = 1900;
const BETWEEN_MS = 420;

/**
 * Types, holds, deletes, and cycles through a list of words.
 * Renders the first word statically on the server and switches itself off for
 * visitors who prefer reduced motion (or when JavaScript is unavailable).
 */
export default function Typewriter({ words, className = "" }: TypewriterProps) {
  const list = useMemo(
    () => (words.length > 0 ? words : [""]),
    [words]
  );
  const [index, setIndex] = useState(0);
  const [text, setText] = useState(list[0]);
  const [deleting, setDeleting] = useState(false);
  const [active, setActive] = useState(false);

  // Wait for the hero entrance animation before the first word starts deleting.
  useEffect(() => {
    if (words.length <= 1) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setTimeout(() => setActive(true), 1600);
    return () => window.clearTimeout(timer);
  }, [words.length]);

  useEffect(() => {
    if (!active) return;

    const current = list[index % list.length];
    let delay = deleting ? DELETE_MS : TYPE_MS;

    if (!deleting && text === current) {
      delay = HOLD_MS;
    } else if (deleting && text === "") {
      delay = BETWEEN_MS;
    }

    const timer = window.setTimeout(() => {
      if (!deleting && text === current) {
        setDeleting(true);
      } else if (deleting && text === "") {
        setDeleting(false);
        setIndex((value) => (value + 1) % list.length);
      } else {
        const nextLength = text.length + (deleting ? -1 : 1);
        setText(current.slice(0, nextLength));
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [active, deleting, index, list, text]);

  return (
    <span className={className}>
      <span>{text || "\u00A0"}</span>
      <span
        aria-hidden="true"
        className="animate-caret ml-1 inline-block h-[1.05em] w-[2px] translate-y-[0.18em] rounded-[1px] bg-accent align-baseline"
      />
    </span>
  );
}
