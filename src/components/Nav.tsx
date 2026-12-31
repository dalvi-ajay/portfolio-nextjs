"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { profile } from "@/data/portfolio";
import CommandTrigger from "./CommandTrigger";
import ThemeToggle from "./ThemeToggle";

const links = [
  { href: "#work", label: "Work" },
  { href: "#services", label: "Services" },
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#writing", label: "Writing" },
  { href: "#contact", label: "Contact" },
];

const LINKED_IDS = links.map((link) => link.href.slice(1));

// Every top-level section, in page order — used so the highlight clears while
// the visitor is in sections that aren't in the navbar.
const SECTION_IDS = [
  "home",
  "work",
  "services",
  "packages",
  "process",
  "about",
  "experience",
  "certifications",
  "github",
  "testimonials",
  "writing",
  "contact",
];

export default function Nav() {
  const [active, setActive] = useState("");
  const [pill, setPill] = useState({ left: 0, width: 0, visible: false });
  const listRef = useRef<HTMLUListElement>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  // Scrollspy: track the section crossing the upper-middle of the viewport.
  useEffect(() => {
    let raf = 0;

    const update = () => {
      raf = 0;
      const marker = window.scrollY + window.innerHeight * 0.38;
      const doc = document.documentElement;
      const atBottom =
        window.innerHeight + window.scrollY >= doc.scrollHeight - 4;

      let current = "";
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top + window.scrollY;
        if (top <= marker) current = id;
      }
      if (atBottom) current = SECTION_IDS[SECTION_IDS.length - 1];

      setActive(LINKED_IDS.includes(current) ? current : "");
    };

    const schedule = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  // Measure the active link so the pill can slide to it.
  useLayoutEffect(() => {
    const updatePill = () => {
      const el = active ? linkRefs.current[active] : null;
      if (!el) {
        setPill((previous) =>
          previous.visible ? { ...previous, visible: false } : previous
        );
        return;
      }
      setPill({ left: el.offsetLeft, width: el.offsetWidth, visible: true });
    };

    updatePill();
    window.addEventListener("resize", updatePill);
    const observer = new ResizeObserver(updatePill);
    if (listRef.current) observer.observe(listRef.current);

    let cancelled = false;
    document.fonts?.ready.then(() => {
      if (!cancelled) updatePill();
    });

    return () => {
      cancelled = true;
      window.removeEventListener("resize", updatePill);
      observer.disconnect();
    };
  }, [active]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="mx-auto max-w-6xl px-4 pt-4 sm:px-6">
        <nav className="flex items-center justify-between gap-3 rounded-2xl border border-line bg-[var(--nav-bg)] px-4 py-3 shadow-[0_8px_30px_rgba(0,0,0,0.18)] backdrop-blur-xl sm:px-5">
          <a
            href="#home"
            className="flex shrink-0 items-center gap-2 font-mono text-sm font-semibold tracking-tight text-foreground"
          >
            <span className="grid h-7 w-7 place-items-center rounded-lg bg-accent text-[11px] font-bold text-accent-contrast">
              {profile.initials}
            </span>
            <span className="hidden lg:inline">{profile.name}</span>
          </a>

          <ul
            ref={listRef}
            className="relative hidden items-center gap-0.5 text-sm text-muted md:flex"
          >
            <li
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 rounded-full border border-accent/25 bg-accent/10 transition-[transform,width,opacity] duration-300 ease-out"
              style={{
                width: pill.width,
                transform: `translateX(${pill.left}px)`,
                opacity: pill.visible ? 1 : 0,
              }}
            />
            {links.map((link) => {
              const id = link.href.slice(1);
              const isActive = active === id;
              return (
                <li key={link.href}>
                  <a
                    ref={(node) => {
                      linkRefs.current[id] = node;
                    }}
                    href={link.href}
                    aria-current={isActive ? "location" : undefined}
                    className={`relative z-10 block rounded-full px-2.5 py-1.5 transition-colors lg:px-3 ${
                      isActive
                        ? "text-foreground"
                        : "text-muted hover:text-foreground"
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <CommandTrigger />
            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background transition-transform hover:scale-[1.03] active:scale-[0.98]"
            >
              Let&apos;s talk
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
