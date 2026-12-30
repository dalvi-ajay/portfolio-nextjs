"use client";

import { useEffect, useRef } from "react";

const INTERACTIVE_SELECTOR =
  'a, button, input, textarea, select, summary, [role="button"], [role="option"]';

/**
 * A soft accent-colored spotlight that trails the cursor and swells over
 * interactive elements. Only runs for fine pointers (mouse / trackpad) and is
 * disabled for touch devices and reduced-motion users.
 */
export default function CursorGlow() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!finePointer.matches || reduceMotion.matches) return;

    const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const pos = { ...target };
    let raf = 0;
    let visible = false;
    let hovering = false;

    const render = () => {
      raf = 0;
      pos.x += (target.x - pos.x) * 0.16;
      pos.y += (target.y - pos.y) * 0.16;
      el.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0) scale(var(--glow-scale, 1))`;

      if (Math.abs(target.x - pos.x) + Math.abs(target.y - pos.y) > 0.3) {
        raf = window.requestAnimationFrame(render);
      }
    };

    const schedule = () => {
      if (!raf && visible) raf = window.requestAnimationFrame(render);
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;

      target.x = event.clientX;
      target.y = event.clientY;

      if (!visible) {
        visible = true;
        pos.x = target.x;
        pos.y = target.y;
        el.classList.add("is-visible");
      }

      const node =
        event.target instanceof Element
          ? event.target.closest(INTERACTIVE_SELECTOR)
          : null;
      const nextHovering = Boolean(node);

      if (nextHovering !== hovering) {
        hovering = nextHovering;
        el.classList.toggle("is-hovering", hovering);
        el.style.setProperty("--glow-scale", hovering ? "1.35" : "1");
      }

      schedule();
    };

    const hide = () => {
      visible = false;
      hovering = false;
      el.classList.remove("is-visible", "is-hovering");
      el.style.setProperty("--glow-scale", "1");
      if (raf) {
        window.cancelAnimationFrame(raf);
        raf = 0;
      }
    };

    const onPointerOut = (event: PointerEvent) => {
      if (!event.relatedTarget) hide();
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerout", onPointerOut);
    window.addEventListener("blur", hide);

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerout", onPointerOut);
      window.removeEventListener("blur", hide);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  return <div ref={ref} aria-hidden="true" className="cursor-glow" />;
}
