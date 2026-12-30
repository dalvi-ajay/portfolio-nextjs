"use client";

import { useRef, type MouseEvent, type ReactNode } from "react";

type MagneticLinkProps = {
  href: string;
  children: ReactNode;
  className?: string;
  target?: string;
  rel?: string;
  download?: boolean | string;
  strength?: number;
  "aria-label"?: string;
};

/**
 * A link that gently leans toward the cursor while hovered and springs back on leave.
 * Disabled automatically for touch input and reduced-motion users.
 */
export default function MagneticLink({
  href,
  children,
  className = "",
  target,
  rel,
  strength = 0.22,
  ...rest
}: MagneticLinkProps) {
  const ref = useRef<HTMLAnchorElement>(null);

  const handleMove = (event: MouseEvent<HTMLAnchorElement>) => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.matchMedia("(hover: none)").matches) return;

    const rect = el.getBoundingClientRect();
    const offsetX = (event.clientX - rect.left - rect.width / 2) * strength;
    const offsetY = (event.clientY - rect.top - rect.height / 2) * strength;
    el.style.transform = `translate(${offsetX.toFixed(2)}px, ${offsetY.toFixed(2)}px)`;
  };

  const handleLeave = () => {
    const el = ref.current;
    if (el) el.style.transform = "translate(0px, 0px)";
  };

  return (
    <a
      ref={ref}
      href={href}
      target={target}
      rel={rel}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={`magnetic ${className}`}
      {...rest}
    >
      {children}
    </a>
  );
}
