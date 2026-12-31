import Link from "next/link";
import { profile } from "@/data/portfolio";
import { ArrowRightIcon, DownloadIcon, PenIcon } from "./icons";
import Monogram from "./Monogram";

const NAV = [
  { href: "/#work", label: "Work", key: "work" },
  { href: "/writing", label: "Writing", key: "writing" },
  { href: "/resume", label: "Résumé", key: "resume" },
] as const;

type ActiveKey = (typeof NAV)[number]["key"] | null;

/** Links that return to the home page slide back; lateral moves fade. */
const backIfHome = (href: string) =>
  href === "/" || href.startsWith("/#") ? ["nav-back"] : undefined;

/** Slim sticky header shared by case studies, writing index and articles. */
export function SubpageHeader({ active = null }: { active?: ActiveKey }) {
  return (
    <header className="sticky top-0 z-40 border-b border-line-soft bg-[var(--nav-bg)] backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-6">
        <Link
          href="/"
          transitionTypes={["nav-back"]}
          className="flex shrink-0 items-center gap-2 font-mono text-sm font-semibold tracking-tight text-foreground"
        >
          <Monogram className="h-7 w-7" />
          <span>{profile.name}</span>
        </Link>

        <nav
          aria-label="Site"
          className="flex items-center gap-1 text-sm text-muted"
        >
          <div className="hidden items-center gap-1 sm:flex">
            {NAV.map((item) => {
              const isActive = active === item.key;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  transitionTypes={backIfHome(item.href)}
                  aria-current={isActive ? "page" : undefined}
                  className={`rounded-full px-3 py-1.5 transition-colors ${
                    isActive
                      ? "bg-accent/10 text-foreground"
                      : "hover:text-foreground"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
          <Link
            href="/#contact"
            transitionTypes={["nav-back"]}
            className="ml-1 inline-flex items-center gap-1.5 rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background transition-transform hover:scale-[1.03] active:scale-[0.98]"
          >
            Let&apos;s talk
          </Link>
        </nav>
      </div>
    </header>
  );
}

/** Compact footer for long-form subpages. */
export function SubpageFooter() {
  return (
    <footer className="border-t border-line-soft">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 text-sm text-subtle sm:flex-row">
        <p>© {profile.name}. All rights reserved.</p>
        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 font-mono text-xs">
          <Link
            href="/"
            transitionTypes={["nav-back"]}
            className="text-muted transition-colors hover:text-accent"
          >
            Home
          </Link>
          <Link
            href="/writing"
            className="inline-flex items-center gap-1.5 text-muted transition-colors hover:text-accent"
          >
            <PenIcon className="h-3.5 w-3.5" />
            Writing
          </Link>
          {profile.resumeUrl !== "#" ? (
            <a
              href={profile.resumeUrl}
              download
              className="inline-flex items-center gap-1.5 text-muted transition-colors hover:text-accent"
            >
              <DownloadIcon className="h-3.5 w-3.5" />
              Résumé
            </a>
          ) : null}
          <Link
            href="/#contact"
            transitionTypes={["nav-back"]}
            className="inline-flex items-center gap-1 text-muted transition-colors hover:text-accent"
          >
            Get in touch
            <ArrowRightIcon className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </footer>
  );
}
