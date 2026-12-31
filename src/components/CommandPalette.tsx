"use client";

import {
  useEffect,
  useRef,
  useState,
  type ComponentType,
  type SVGProps,
} from "react";
import { profile, testimonials, whatsappUrl } from "@/data/portfolio";
import { setInspectMode } from "@/lib/inspect";
import { toggleTheme } from "@/lib/theme";
import {
  ActivityIcon,
  ArrowRightIcon,
  ArrowUpRightIcon,
  AwardIcon,
  BriefcaseIcon,
  CalendarIcon,
  CheckIcon,
  CodeIcon,
  CopyIcon,
  DownloadIcon,
  HelpIcon,
  HomeIcon,
  LayersIcon,
  MailIcon,
  PackageIcon,
  PenIcon,
  PhoneIcon,
  QuoteIcon,
  SearchIcon,
  SunIcon,
  TerminalIcon,
  UserIcon,
  WhatsAppIcon,
  socialIcons,
} from "./icons";

type IconComponent = ComponentType<SVGProps<SVGSVGElement>>;

type PaletteAction = {
  id: string;
  label: string;
  hint: string;
  group: "Navigate" | "Connect" | "Actions";
  keywords: string;
  icon: IconComponent;
  run: () => void;
};

const KBD_CLASS =
  "rounded border border-white/10 bg-white/[0.05] px-1.5 py-0.5 font-mono text-[10px] leading-none text-neutral-400";

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [toast, setToast] = useState<string | null>(null);

  const inputRef = useRef<HTMLInputElement>(null);

  // Open via custom event (nav button) or Ctrl/Cmd+K; close on Escape.
  useEffect(() => {
    const onOpenEvent = () => {
      setQuery("");
      setActiveIndex(0);
      setOpen(true);
    };

    const onKeyDown = (event: KeyboardEvent) => {
      const isModifier = event.metaKey || event.ctrlKey;
      if (isModifier && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (open) {
          setOpen(false);
        } else {
          setQuery("");
          setActiveIndex(0);
          setOpen(true);
        }
        return;
      }
      if (event.key === "Escape" && open) {
        setOpen(false);
      }
    };

    window.addEventListener("open-command-palette", onOpenEvent);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("open-command-palette", onOpenEvent);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  // Focus the search field when opened.
  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  // Lock background scroll while open.
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  // Auto-dismiss the toast.
  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2400);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const goTo = (hash: string) => {
    setOpen(false);
    window.history.replaceState(null, "", hash);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document
      .querySelector(hash)
      ?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
  };

  const openExternal = (url: string) => {
    setOpen(false);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const copyEmail = async () => {
    setOpen(false);
    try {
      await navigator.clipboard.writeText(profile.email);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = profile.email;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand("copy");
      } catch {
        // Clipboard unavailable — nothing else we can do.
      }
      textarea.remove();
    }
    setToast("Email copied to clipboard");
  };

  const socialActions: PaletteAction[] = profile.socials
    .filter((social) => social.url.startsWith("http"))
    .map((social) => ({
      id: `social-${social.icon}`,
      label: social.label,
      hint: "Open profile",
      group: "Connect" as const,
      keywords: `${social.label.toLowerCase()} social profile connect ${social.icon}`,
      icon: socialIcons[social.icon],
      run: () => openExternal(social.url),
    }));

  const actions: PaletteAction[] = [
    {
      id: "home",
      label: "Home",
      hint: "Back to top",
      group: "Navigate",
      keywords: "home hero start top landing",
      icon: HomeIcon,
      run: () => goTo("#home"),
    },
    {
      id: "work",
      label: "Projects",
      hint: "Selected work",
      group: "Navigate",
      keywords: "work projects portfolio case studies",
      icon: LayersIcon,
      run: () => goTo("#work"),
    },
    {
      id: "services",
      label: "Services",
      hint: "What I can do for you",
      group: "Navigate",
      keywords: "services offerings hire freelance what i do",
      icon: CodeIcon,
      run: () => goTo("#services"),
    },
    {
      id: "packages",
      label: "Packages",
      hint: "Freelance scopes & quotes",
      group: "Navigate",
      keywords:
        "packages pricing plans hire freelance quote landing page business website web app",
      icon: PackageIcon,
      run: () => goTo("#packages"),
    },
    {
      id: "process",
      label: "How I work & FAQ",
      hint: "Process, timelines & answers",
      group: "Navigate",
      keywords:
        "process faq questions how it works workflow timeline revisions payments handover",
      icon: HelpIcon,
      run: () => goTo("#process"),
    },
    {
      id: "about",
      label: "About",
      hint: "Bio, photo, stats & toolkit",
      group: "Navigate",
      keywords: "about bio photo portrait skills toolkit story",
      icon: UserIcon,
      run: () => goTo("#about"),
    },
    {
      id: "experience",
      label: "Experience",
      hint: "Career timeline",
      group: "Navigate",
      keywords: "experience career jobs timeline work history",
      icon: BriefcaseIcon,
      run: () => goTo("#experience"),
    },
    {
      id: "certifications",
      label: "Certifications",
      hint: "Licenses & credentials",
      group: "Navigate",
      keywords:
        "certifications certs licenses certificates credentials anthropic claude google microsoft openai ai",
      icon: AwardIcon,
      run: () => goTo("#certifications"),
    },
    {
      id: "github",
      label: "GitHub activity",
      hint: "Live stats & contribution calendar",
      group: "Navigate",
      keywords:
        "github open source contributions activity stats commits repositories heatmap",
      icon: ActivityIcon,
      run: () => goTo("#github"),
    },
    ...(testimonials.length > 0
      ? [
          {
            id: "testimonials",
            label: "Testimonials",
            hint: "Kind words from clients",
            group: "Navigate" as const,
            keywords: "testimonials reviews clients quotes feedback",
            icon: QuoteIcon,
            run: () => goTo("#testimonials"),
          },
        ]
      : []),
    {
      id: "writing",
      label: "Writing",
      hint: "Notes on building for the web",
      group: "Navigate",
      keywords:
        "writing blog articles notes journal posts nextjs figma react",
      icon: PenIcon,
      run: () => goTo("#writing"),
    },
    {
      id: "contact",
      label: "Contact",
      hint: "Get in touch",
      group: "Navigate",
      keywords: "contact hire get in touch message form",
      icon: MailIcon,
      run: () => goTo("#contact"),
    },
    ...socialActions,
    ...(profile.bookingUrl !== "#"
      ? [
          {
            id: "booking",
            label: "Book a call",
            hint: "Schedule an intro call",
            group: "Connect" as const,
            keywords: "book call meeting schedule calendly cal.com consult hire",
            icon: CalendarIcon,
            run: () => openExternal(profile.bookingUrl),
          },
        ]
      : [
          {
            id: "call",
            label: "Call",
            hint: profile.phoneDisplay,
            group: "Connect" as const,
            keywords: "call phone dial number contact hire",
            icon: PhoneIcon,
            run: () => {
              setOpen(false);
              window.location.assign(`tel:${profile.phone}`);
            },
          },
        ]),
    ...(whatsappUrl !== "#"
      ? [
          {
            id: "whatsapp",
            label: "Chat on WhatsApp",
            hint: "Quick message",
            group: "Connect" as const,
            keywords: "whatsapp chat message quick hire freelance contact",
            icon: WhatsAppIcon,
            run: () => openExternal(whatsappUrl),
          },
        ]
      : []),
    {
      id: "email",
      label: "Send email",
      hint: profile.email,
      group: "Connect",
      keywords: "mail email message contact hire",
      icon: MailIcon,
      run: () => {
        setOpen(false);
        window.location.assign(`mailto:${profile.email}`);
      },
    },
    ...(profile.resumeUrl !== "#"
      ? [
          {
            id: "resume",
            label: "Download résumé",
            hint: "PDF résumé",
            group: "Actions" as const,
            keywords: "resume résumé cv download pdf hire",
            icon: DownloadIcon,
            run: () => openExternal(profile.resumeUrl),
          },
        ]
      : []),
    {
      id: "theme",
      label: "Toggle light / dark theme",
      hint: "Switch appearance",
      group: "Actions",
      keywords: "theme dark light mode appearance color switch",
      icon: SunIcon,
      run: () => {
        setOpen(false);
        toggleTheme();
      },
    },
    {
      id: "design-mode",
      label: "Design mode",
      hint: "Frames, layout grid & handoff labels",
      group: "Actions",
      keywords:
        "design mode figma inspect frames grid labels handoff shift+d",
      icon: LayersIcon,
      run: () => {
        setOpen(false);
        setInspectMode("design");
        setToast("Design mode on — Shift+D cycles modes");
      },
    },
    {
      id: "dev-mode",
      label: "Dev mode",
      hint: "Read the page like the DOM",
      group: "Actions",
      keywords: "dev mode inspect markup code dom labels shift+d",
      icon: CodeIcon,
      run: () => {
        setOpen(false);
        setInspectMode("dev");
        setToast("Dev mode on — Shift+D cycles modes");
      },
    },
    {
      id: "exit-inspect",
      label: "Exit inspect mode",
      hint: "Back to the normal site",
      group: "Actions",
      keywords: "exit inspect mode site normal design dev off",
      icon: HomeIcon,
      run: () => {
        setOpen(false);
        setInspectMode("site");
        setToast("Inspect mode off");
      },
    },
    {
      id: "terminal",
      label: "Open terminal",
      hint: "Interactive shell easter egg",
      group: "Actions",
      keywords:
        "terminal shell console cli command line easter egg hack sudo hire-me",
      icon: TerminalIcon,
      run: () => {
        setOpen(false);
        window.dispatchEvent(new Event("open-terminal"));
      },
    },
    {
      id: "copy-email",
      label: "Copy email address",
      hint: profile.email,
      group: "Actions",
      keywords: "copy clipboard email address",
      icon: CopyIcon,
      run: copyEmail,
    },
    {
      id: "back-to-top",
      label: "Back to top",
      hint: "Scroll to the top",
      group: "Actions",
      keywords: "top scroll up start",
      icon: ArrowUpRightIcon,
      run: () => goTo("#home"),
    },
  ];

  const normalizedQuery = query.trim().toLowerCase();
  const filtered = normalizedQuery
    ? actions.filter((action) =>
        `${action.label} ${action.hint} ${action.keywords}`
          .toLowerCase()
          .includes(normalizedQuery)
      )
    : actions;

  const safeActiveIndex =
    filtered.length > 0 ? Math.min(activeIndex, filtered.length - 1) : 0;

  const execute = (action: PaletteAction) => {
    action.run();
  };

  const runActive = () => {
    const action = filtered[safeActiveIndex];
    if (action) execute(action);
  };

  return (
    <>
      {open ? (
        <div
          className="fixed inset-0 z-[90] flex items-start justify-center px-4 pt-[12vh]"
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
        >
          <button
            type="button"
            aria-label="Close command palette"
            tabIndex={-1}
            onClick={() => setOpen(false)}
            className="absolute inset-0 cursor-default bg-black/65 backdrop-blur-sm"
          />

          <div className="animate-palette-in relative w-full max-w-lg overflow-hidden rounded-2xl border border-white/10 bg-[#0c0e12]/95 shadow-[0_30px_100px_-20px_rgba(0,0,0,0.9)] backdrop-blur-xl">
            {/* Search */}
            <div className="flex items-center gap-3 border-b border-white/[0.07] px-4">
              <SearchIcon className="h-4 w-4 shrink-0 text-neutral-500" />
              <input
                ref={inputRef}
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setActiveIndex(0);
                }}
                onKeyDown={(event) => {
                  if (event.key === "ArrowDown") {
                    event.preventDefault();
                    if (filtered.length > 0) {
                      setActiveIndex((index) => (index + 1) % filtered.length);
                    }
                  } else if (event.key === "ArrowUp") {
                    event.preventDefault();
                    if (filtered.length > 0) {
                      setActiveIndex(
                        (index) =>
                          (index - 1 + filtered.length) % filtered.length
                      );
                    }
                  } else if (event.key === "Enter") {
                    event.preventDefault();
                    runActive();
                  }
                }}
                placeholder="Jump to a section or run a command…"
                aria-label="Search commands"
                role="combobox"
                aria-expanded="true"
                aria-controls="command-palette-list"
                aria-activedescendant={
                  filtered[safeActiveIndex]
                    ? `command-${filtered[safeActiveIndex].id}`
                    : undefined
                }
                autoComplete="off"
                spellCheck={false}
                className="w-full bg-transparent py-4 text-sm text-white placeholder:text-neutral-500 focus:outline-none"
              />
              <kbd className={`${KBD_CLASS} shrink-0`}>esc</kbd>
            </div>

            {/* Results */}
            <div
              id="command-palette-list"
              role="listbox"
              aria-label="Commands"
              className="max-h-[340px] overflow-y-auto p-2"
            >
              {filtered.length === 0 ? (
                <div className="px-4 py-10 text-center">
                  <p className="text-sm text-neutral-300">
                    No results for &ldquo;{query.trim()}&rdquo;
                  </p>
                  <p className="mt-1.5 text-xs text-neutral-500">
                    Try &ldquo;projects&rdquo;, &ldquo;packages&rdquo;, or
                    &ldquo;email&rdquo;
                  </p>
                </div>
              ) : (
                filtered.map((action, index) => {
                  const showGroup =
                    index === 0 || filtered[index - 1].group !== action.group;
                  const isActive = index === safeActiveIndex;
                  const Icon = action.icon;

                  return (
                    <div key={action.id}>
                      {showGroup ? (
                        <p className="px-3 pb-1.5 pt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500">
                          {action.group}
                        </p>
                      ) : null}

                      <button
                        id={`command-${action.id}`}
                        type="button"
                        role="option"
                        aria-selected={isActive}
                        onMouseMove={() => setActiveIndex(index)}
                        onClick={() => execute(action)}
                        className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-colors ${
                          isActive
                            ? "bg-white/[0.07] text-white"
                            : "text-neutral-300"
                        }`}
                      >
                        <Icon
                          className={`h-4 w-4 shrink-0 ${
                            isActive ? "text-accent" : "text-neutral-500"
                          }`}
                        />
                        <span className="flex-1 truncate">{action.label}</span>
                        <span className="hidden max-w-[45%] truncate text-xs text-neutral-500 sm:block">
                          {action.hint}
                        </span>
                        {isActive ? (
                          <ArrowRightIcon className="h-3.5 w-3.5 shrink-0 text-neutral-400" />
                        ) : null}
                      </button>
                    </div>
                  );
                })
              )}
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between gap-3 border-t border-white/[0.07] px-4 py-2.5 text-[11px] text-neutral-500">
              <div className="flex items-center gap-3">
                <span className="flex items-center gap-1">
                  <kbd className={KBD_CLASS}>↑</kbd>
                  <kbd className={KBD_CLASS}>↓</kbd>
                  <span className="ml-1 hidden sm:inline">navigate</span>
                </span>
                <span className="flex items-center gap-1">
                  <kbd className={KBD_CLASS}>↵</kbd>
                  <span className="ml-1 hidden sm:inline">select</span>
                </span>
              </div>
              <span className="font-mono text-[10px] uppercase tracking-[0.16em]">
                Quick nav
              </span>
            </div>
          </div>
        </div>
      ) : null}

      {/* Toast */}
      {toast ? (
        <div
          role="status"
          aria-live="polite"
          className="animate-toast fixed bottom-6 left-1/2 z-[100] flex -translate-x-1/2 items-center gap-2.5 rounded-full border border-accent/25 bg-[#0e1116]/95 px-4 py-2.5 text-sm text-white shadow-2xl backdrop-blur"
        >
          <span className="grid h-5 w-5 place-items-center rounded-full bg-accent text-black">
            <CheckIcon className="h-3 w-3" />
          </span>
          {toast}
        </div>
      ) : null}
    </>
  );
}
