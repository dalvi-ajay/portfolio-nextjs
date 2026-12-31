"use client";

import { useEffect, useRef } from "react";

const INTERACTIVE_SELECTOR =
  'a, button, input, textarea, select, summary, [role="button"], [role="option"]';

// Text fields keep the native I-beam cursor and hide the custom one.
const TEXT_FIELD_SELECTOR = 'input, textarea, [contenteditable="true"]';

const FINE_POINTER = "(hover: hover) and (pointer: fine)";
const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

/**
 * Pill label for whatever sits under the pointer. Only elements with an
 * explicit `data-cursor` attribute get one — ordinary buttons and links just
 * grow the ring, so no generic "Open" popup appears all over the page.
 */
function labelFor(target: EventTarget | null): string | null {
  if (!(target instanceof Element)) return null;
  const explicit = target.closest<HTMLElement>("[data-cursor]");
  const value = explicit?.dataset.cursor?.trim();
  return value ? value : null;
}

/**
 * Bespoke cursor: a small accent dot and a trailing ring that swells over
 * interactive elements and morphs into a labelled pill over links. On top of
 * that, a soft accent spotlight follows the pointer. Everything only runs for
 * fine pointers without reduced-motion; the native cursor is hidden only once
 * the custom one is actually running, and text fields always keep the native
 * caret cursor.
 */
export default function CursorGlow() {
  const glowRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const glow = glowRef.current;
    const ring = ringRef.current;
    const dot = dotRef.current;
    const label = labelRef.current;
    if (!glow || !ring || !dot || !label) return;

    const finePointer = window.matchMedia(FINE_POINTER);
    const reduceMotion = window.matchMedia(REDUCED_MOTION);

    let active = false;
    let visible = false;
    let hovering = false;
    let currentLabel: string | null = null;
    let hiddenForField = false;

    // Position everything synchronously with the pointer — no rAF interpolation,
    // so the dot never trails behind the real cursor and nothing feels laggy.
    const place = (x: number, y: number) => {
      glow.style.transform = `translate3d(${x}px, ${y}px, 0) scale(var(--glow-scale, 1))`;
      ring.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      dot.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    };

    const applyState = () => {
      ring.classList.toggle("is-hovering", hovering && !currentLabel);
      dot.classList.toggle("is-hovering", hovering);
      ring.classList.toggle("has-label", Boolean(currentLabel));
      dot.classList.toggle("has-label", Boolean(currentLabel));
      ring.classList.toggle("is-hidden", hiddenForField);
      dot.classList.toggle("is-hidden", hiddenForField);

      if (currentLabel && label.textContent !== currentLabel) {
        label.textContent = currentLabel;
      }

      glow.classList.toggle("is-visible", visible && !hiddenForField);
      ring.classList.toggle("is-visible", visible && !hiddenForField);
      dot.classList.toggle("is-visible", visible && !hiddenForField);
      glow.style.setProperty(
        "--glow-scale",
        hovering || currentLabel ? "1.35" : "1"
      );
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;

      place(event.clientX, event.clientY);

      if (!visible) {
        visible = true;
        // Hide the native pointer only once the custom cursor is on screen.
        document.documentElement.classList.add("has-cursor-fx");
        applyState();
      }

      const node = event.target instanceof Element ? event.target : null;
      const inTextField = Boolean(node?.closest(TEXT_FIELD_SELECTOR));
      const nextHovering = Boolean(node?.closest(INTERACTIVE_SELECTOR));
      const nextLabel = inTextField ? null : labelFor(event.target);

      if (
        inTextField !== hiddenForField ||
        nextHovering !== hovering ||
        nextLabel !== currentLabel
      ) {
        hiddenForField = inTextField;
        hovering = nextHovering;
        currentLabel = nextLabel;
        applyState();
      } else if (!ring.classList.contains("is-visible") && !inTextField) {
        applyState();
      }
    };

    const reset = () => {
      visible = false;
      hovering = false;
      currentLabel = null;
      hiddenForField = false;
      document.documentElement.classList.remove("has-cursor-fx");
      applyState();
    };

    const onPointerOut = (event: PointerEvent) => {
      if (!event.relatedTarget) reset();
    };

    const onPointerDown = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      ring.classList.add("is-down");
    };

    const onPointerUp = () => {
      ring.classList.remove("is-down");
    };

    const enable = () => {
      if (active) return;
      active = true;
      window.addEventListener("pointermove", onPointerMove, { passive: true });
      window.addEventListener("pointerdown", onPointerDown, { passive: true });
      window.addEventListener("pointerup", onPointerUp, { passive: true });
      document.addEventListener("pointerout", onPointerOut);
      window.addEventListener("blur", reset);
    };

    const disable = () => {
      if (!active) return;
      active = false;
      reset();
      ring.classList.remove("is-down");
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      document.removeEventListener("pointerout", onPointerOut);
      window.removeEventListener("blur", reset);
    };

    const sync = () => {
      if (finePointer.matches && !reduceMotion.matches) {
        enable();
      } else {
        disable();
      }
    };

    sync();
    finePointer.addEventListener("change", sync);
    reduceMotion.addEventListener("change", sync);

    return () => {
      finePointer.removeEventListener("change", sync);
      reduceMotion.removeEventListener("change", sync);
      disable();
    };
  }, []);

  return (
    <>
      <div ref={glowRef} aria-hidden="true" className="cursor-glow" />
      <div ref={ringRef} aria-hidden="true" className="cursor-ring">
        <span className="cursor-ring-inner">
          <span ref={labelRef} className="cursor-ring-label" />
        </span>
      </div>
      <div ref={dotRef} aria-hidden="true" className="cursor-dot">
        <span className="cursor-dot-inner" />
      </div>
    </>
  );
}
