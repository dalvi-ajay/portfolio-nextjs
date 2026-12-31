"use client";

import { useEffect, useSyncExternalStore } from "react";
import {
  cycleInspectMode,
  getInspectMode,
  getServerInspectMode,
  INSPECT_MODES,
  setInspectMode,
  subscribeInspectMode,
  type InspectMode,
} from "@/lib/inspect";

const LABELS: Record<InspectMode, string> = {
  site: "Site",
  design: "Design",
  dev: "Dev",
};

const HINTS: Record<InspectMode, string> = {
  site: "The normal portfolio",
  design: "Figma-style frames, layout grid and handoff labels",
  dev: "Markup labels and guides — read the page like the DOM",
};

/**
 * Three-way inspect switch: Site / Design / Dev. Design mode draws a 12-column
 * layout grid and frame labels; Dev mode swaps the labels for markup.
 * Shift+D cycles modes. The grid is only mounted while Design mode is active.
 */
export default function BuildMode() {
  const mode = useSyncExternalStore(
    subscribeInspectMode,
    getInspectMode,
    getServerInspectMode
  );

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (
        event.key.toLowerCase() !== "d" ||
        !event.shiftKey ||
        event.ctrlKey ||
        event.metaKey ||
        event.altKey ||
        event.repeat
      ) {
        return;
      }
      const target = event.target;
      if (
        target instanceof Element &&
        target.closest("input, textarea, select, [contenteditable='true']")
      ) {
        return;
      }
      event.preventDefault();
      cycleInspectMode();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      {mode === "design" ? (
        <div className="inspect-grid" aria-hidden="true">
          <div className="mx-auto grid h-full max-w-6xl grid-cols-12 gap-6 px-6">
            {Array.from({ length: 12 }, (_, index) => (
              <span key={index} />
            ))}
          </div>
        </div>
      ) : null}

      <div
        className="inspect-switch"
        role="group"
        aria-label="Inspect mode"
        title="Inspect mode — Design shows frames, grid and labels; Dev shows markup. Press Shift+D to cycle."
      >
        <button
          type="button"
          className="inspect-switch-mark"
          aria-label={`Cycle inspect mode (currently ${LABELS[mode]})`}
          title="Cycle inspect mode — Shift+D"
          onClick={() => cycleInspectMode()}
        >
          ◇
        </button>
        {INSPECT_MODES.map((item) => {
          const isActive = mode === item;
          return (
            <button
              key={item}
              type="button"
              onClick={() => setInspectMode(item)}
              aria-pressed={isActive}
              title={`${item === "site" ? "Exit inspect mode" : `${LABELS[item]} mode`} — ${HINTS[item]}`}
              data-inspect-mode={item}
              className={`inspect-switch-btn ${isActive ? "is-active" : ""}`}
            >
              {LABELS[item]}
            </button>
          );
        })}
      </div>
    </>
  );
}
