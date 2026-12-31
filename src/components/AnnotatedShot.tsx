"use client";

import { useId, useRef, useState, ViewTransition } from "react";
import Image from "next/image";
import type { CaseStudyMedia } from "@/data/content";

type AnnotatedShotProps = {
  slug: string;
  media: CaseStudyMedia;
};

/**
 * Browser-framed screenshot with numbered, clickable pins. The screenshot is
 * wrapped in a named ViewTransition so it morphs out of the matching project
 * card on the home page. Each pin is a toggle button; arrow keys step through
 * the annotations and the panel below announces the active note.
 */
export default function AnnotatedShot({ slug, media }: AnnotatedShotProps) {
  const [active, setActive] = useState(0);
  const pinRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const panelId = useId();

  const pins = media.pins;
  const safeActive = pins.length > 0 ? Math.min(active, pins.length - 1) : -1;
  const current = safeActive >= 0 ? pins[safeActive] : null;

  const select = (index: number, focusPin = false) => {
    if (pins.length === 0) return;
    const next = (index + pins.length) % pins.length;
    setActive(next);
    if (focusPin) pinRefs.current[next]?.focus();
  };

  return (
    <div
      role="group"
      aria-label={`${media.alt} — annotated screenshot`}
      className="mt-10"
    >
      <div className="overflow-hidden rounded-2xl border border-line bg-surface shadow-[0_30px_80px_-44px_rgba(0,0,0,0.8)]">
        {/* Browser chrome */}
        <div className="flex items-center gap-3 border-b border-line-soft bg-card px-4 py-2.5">
          <span className="flex shrink-0 gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]/80" />
          </span>
          <span className="flex min-w-0 flex-1 items-center gap-2 rounded-full border border-line-soft bg-background/50 px-3 py-1 font-mono text-[10px] text-subtle">
            <span aria-hidden="true" className="text-accent">
              ⌘
            </span>
            <span className="truncate">/work/{slug}</span>
          </span>
          <span className="hidden shrink-0 font-mono text-[10px] uppercase tracking-[0.16em] text-subtle sm:inline">
            Annotated · {String(pins.length).padStart(2, "0")} pins
          </span>
        </div>

        {/* Screenshot + pins */}
        <div className="relative aspect-[16/10] overflow-hidden bg-surface">
          <ViewTransition
            name={`case-shot-${slug}`}
            share="morph"
            default="none"
          >
            <Image
              src={media.image}
              alt={media.alt}
              fill
              priority
              quality={85}
              sizes="(min-width: 1024px) 1100px, 100vw"
              className="object-cover object-top"
            />
          </ViewTransition>

          {pins.map((pin, index) => {
            const isActive = index === safeActive;
            return (
              <button
                key={pin.label}
                ref={(node) => {
                  pinRefs.current[index] = node;
                }}
                type="button"
                style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
                className={`case-pin ${isActive ? "is-active" : ""}`}
                aria-label={`Annotation ${index + 1}: ${pin.label}`}
                aria-pressed={isActive}
                aria-controls={panelId}
                onClick={() => select(index)}
                onKeyDown={(event) => {
                  if (event.key === "ArrowRight" || event.key === "ArrowDown") {
                    event.preventDefault();
                    select(index + 1, true);
                  } else if (
                    event.key === "ArrowLeft" ||
                    event.key === "ArrowUp"
                  ) {
                    event.preventDefault();
                    select(index - 1, true);
                  } else if (event.key === "Home") {
                    event.preventDefault();
                    select(0, true);
                  } else if (event.key === "End") {
                    event.preventDefault();
                    select(pins.length - 1, true);
                  }
                }}
              >
                {String(index + 1).padStart(2, "0")}
              </button>
            );
          })}
        </div>

        {/* Callout panel + chips */}
        {current ? (
          <div
            id={panelId}
            aria-live="polite"
            className="border-t border-line-soft bg-card/60 p-5 sm:p-6"
          >
            <div className="flex flex-wrap items-center gap-2">
              {pins.map((pin, index) => {
                const isActive = index === safeActive;
                return (
                  <button
                    key={pin.label}
                    type="button"
                    onClick={() => select(index)}
                    aria-pressed={isActive}
                    className={`rounded-full border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] transition-colors ${
                      isActive
                        ? "border-accent/50 bg-accent/10 text-accent"
                        : "border-line text-subtle hover:border-line-strong hover:text-foreground"
                    }`}
                  >
                    <span className="mr-1 opacity-70">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {pin.label}
                  </button>
                );
              })}
            </div>

            <div className="mt-4 flex gap-4 sm:gap-6">
              <span className="shrink-0 pt-1.5 font-mono text-[11px] text-accent">
                {String(safeActive + 1).padStart(2, "0")} /
                {String(pins.length).padStart(2, "0")}
              </span>
              <div className="min-w-0">
                <p className="font-serif text-xl italic leading-tight text-foreground">
                  {current.label}
                </p>
                <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-muted">
                  {current.note}
                </p>
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
