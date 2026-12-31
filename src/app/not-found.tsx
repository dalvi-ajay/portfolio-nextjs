import type { Metadata } from "next";
import Link from "next/link";
import { profile, testimonials } from "@/data/portfolio";
import {
  ArrowRightIcon,
  DownloadIcon,
  HomeIcon,
  LayersIcon,
  PenIcon,
} from "@/components/icons";

export const metadata: Metadata = {
  title: "404 — Page not found",
  description: "The page you're looking for doesn't exist.",
};

const ROUTES = [
  "work/",
  "services/",
  "packages/",
  "process/",
  "about/",
  "experience/",
  "certifications/",
  "github/",
  ...(testimonials.length > 0 ? ["testimonials/"] : []),
  "writing/",
  "contact/",
  "resume/",
];

export default function NotFound() {
  return (
    <main className="relative flex flex-1 items-center justify-center overflow-hidden px-5 py-20 sm:px-6">
      {/* Ambient background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="grid-bg absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_10%,transparent_70%)]" />
        <div className="absolute left-1/2 top-1/2 h-72 w-[38rem] max-w-full -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/[0.09] blur-3xl" />
      </div>

      <div className="w-full max-w-xl">
        <div className="glow-ring overflow-hidden rounded-2xl border border-white/10 bg-[#0a0c10]/95 font-mono text-[13px] leading-6 text-neutral-300 shadow-[0_30px_100px_-30px_rgba(0,0,0,0.9)]">
          {/* Terminal title bar */}
          <div className="flex items-center justify-between gap-3 border-b border-white/[0.07] px-4 py-3">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
            </div>
            <span className="truncate text-[11px] text-neutral-500">
              {profile.shortName.toLowerCase()}@portfolio: ~ — zsh
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-600">
              404
            </span>
          </div>

          {/* Terminal body */}
          <div className="px-5 py-6 sm:px-7 sm:py-8">
            <p className="break-words text-white">
              <span aria-hidden="true" className="text-[#c8f56a]">
                ➜
              </span>{" "}
              <span aria-hidden="true" className="text-sky-300">
                ~
              </span>{" "}
              <span>open /this-page</span>
            </p>
            <p className="text-rose-400">
              error: ENOENT — no such file or directory
            </p>

            <h1 className="mt-6 text-5xl font-semibold tracking-tight text-white sm:text-6xl">
              404
            </h1>
            <p className="mt-3 max-w-md font-sans text-sm leading-relaxed text-neutral-400 sm:text-base">
              This page doesn&apos;t exist, moved, or never shipped. Let&apos;s
              get you back to something real.
            </p>

            <p className="mt-7 break-words text-white">
              <span aria-hidden="true" className="text-[#c8f56a]">
                ➜
              </span>{" "}
              <span aria-hidden="true" className="text-sky-300">
                ~
              </span>{" "}
              <span>ls</span>
            </p>
            <p className="whitespace-pre-wrap break-words text-neutral-500">
              {ROUTES.map((route, index) => (
                <span key={route}>
                  {index > 0 ? "  " : ""}
                  <span className="text-neutral-400">{route}</span>
                </span>
              ))}
            </p>

            <p className="mt-7 text-white">
              <span aria-hidden="true" className="text-[#c8f56a]">
                ➜
              </span>{" "}
              <span aria-hidden="true" className="text-sky-300">
                ~
              </span>{" "}
              <span
                aria-hidden="true"
                className="animate-caret ml-0.5 inline-block h-4 w-[7px] translate-y-[3px] bg-[#c8f56a]"
              />
            </p>
          </div>
        </div>

        {/* Ways back */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="group inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-semibold text-accent-contrast transition-transform hover:-translate-y-0.5"
          >
            <HomeIcon className="h-4 w-4" />
            Back to home
          </Link>
          <Link
            href="/#work"
            className="group inline-flex items-center gap-2 rounded-full border border-line bg-card px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:border-line-strong hover:bg-card-hover"
          >
            <LayersIcon className="h-4 w-4 text-accent" />
            View my work
            <ArrowRightIcon className="h-4 w-4 text-subtle transition-transform group-hover:translate-x-0.5" />
          </Link>
          <Link
            href="/writing"
            className="group inline-flex items-center gap-2 rounded-full border border-line bg-card px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:border-line-strong hover:bg-card-hover"
          >
            <PenIcon className="h-4 w-4 text-accent" />
            Read my notes
            <ArrowRightIcon className="h-4 w-4 text-subtle transition-transform group-hover:translate-x-0.5" />
          </Link>
          {profile.resumeUrl !== "#" ? (
            <a
              href={profile.resumeUrl}
              download
              className="inline-flex items-center gap-2 rounded-full border border-line bg-card px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:border-line-strong hover:bg-card-hover"
            >
              <DownloadIcon className="h-4 w-4 text-accent" />
              Résumé
            </a>
          ) : null}
        </div>

        <p className="mt-5 text-center font-mono text-[11px] text-subtle">
          Or press{" "}
          <kbd className="rounded border border-line bg-card px-1.5 py-0.5 text-[10px] text-muted">
            `
          </kbd>{" "}
          on the home page to poke around the terminal.
        </p>
      </div>
    </main>
  );
}
