"use client";

import { useEffect, useRef } from "react";

/**
 * Oversized outlined wordmark that closes the home page. It leans against the
 * scroll direction: scrolling down nudges it left, scrolling up nudges it
 * right, then it eases back to rest. Static for reduced-motion visitors.
 */
export default function FooterWordmark() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let lastY = window.scrollY;
    let shift = 0;
    let targetShift = 0;
    let raf = 0;

    const tick = () => {
      raf = 0;
      const y = window.scrollY;
      const delta = y - lastY;
      lastY = y;

      if (delta !== 0) {
        targetShift = Math.max(-36, Math.min(36, -delta * 2.4));
      } else {
        targetShift *= 0.86;
      }

      shift += (targetShift - shift) * 0.24;

      if (Math.abs(shift) < 0.05 && Math.abs(targetShift) < 0.05) {
        shift = 0;
        targetShift = 0;
        el.style.setProperty("--wordmark-shift", "0px");
        return;
      }

      el.style.setProperty("--wordmark-shift", `${shift.toFixed(2)}px`);
      raf = window.requestAnimationFrame(tick);
    };

    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(tick);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="footer-wordmark-wrap pointer-events-none select-none"
    >
      <p className="footer-wordmark">AJAY DALVI</p>
    </div>
  );
}
