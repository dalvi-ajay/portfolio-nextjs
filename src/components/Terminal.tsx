"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent as ReactKeyboardEvent,
  type MouseEvent as ReactMouseEvent,
} from "react";
import {
  formatContentDate,
  readingMinutes,
} from "@/data/content";
import {
  certifications,
  faqs,
  packages,
  processSteps,
  profile,
  projects,
  services,
  skillGroups,
  testimonials,
  whatsappPlainUrl,
} from "@/data/portfolio";
import { articles } from "@/data/writing";
import { getTheme, toggleTheme } from "@/lib/theme";

type LineType = "command" | "output" | "muted" | "error" | "success" | "accent";

type Line = { id: number; type: LineType; text: string };

type CommandResult = {
  lines: { type: Exclude<LineType, "command">; text: string }[];
  clear?: boolean;
  exit?: boolean;
  goTo?: string;
  delayedGoTo?: { hash: string; delay: number };
  openUrl?: string;
};

const SECTIONS = [
  "home",
  "work",
  "services",
  "packages",
  "process",
  "about",
  "experience",
  "certifications",
  "github",
  ...(testimonials.length > 0 ? ["testimonials"] : []),
  "writing",
  "contact",
];

const COMMAND_NAMES = [
  "help",
  "whoami",
  "skills",
  "projects",
  "services",
  "packages",
  "process",
  "faq",
  "writing",
  "certifications",
  "socials",
  "contact",
  "resume",
  "book",
  "ls",
  "open",
  "theme",
  "date",
  "echo",
  "clear",
  "sudo",
  "exit",
];

const LINE_CLASS: Record<Exclude<LineType, "command">, string> = {
  output: "text-neutral-300",
  muted: "text-neutral-500",
  error: "text-rose-400",
  success: "text-emerald-300",
  accent: "text-[#c8f56a]",
};

const WELCOME: { type: Exclude<LineType, "command">; text: string }[] = [
  { type: "accent", text: `${profile.name} — ${profile.role}` },
  {
    type: "muted",
    text: 'Welcome to my terminal. Type "help" to get started — or "sudo hire-me" if you are in a hurry.',
  },
];

function runCommand(raw: string): CommandResult {
  const input = raw.trim();
  if (!input) return { lines: [] };

  const [first, ...rest] = input.split(/\s+/);
  const name = first.toLowerCase();
  const arg = rest.join(" ");
  const argLower = arg.toLowerCase();

  switch (name) {
    case "help":
    case "?":
      return {
        lines: [
          { type: "output", text: "Available commands" },
          { type: "muted", text: "  whoami            quick intro" },
          { type: "muted", text: "  skills            tools & technologies" },
          { type: "muted", text: "  projects          selected work" },
          { type: "muted", text: "  services          what I can build for you" },
          { type: "muted", text: "  packages          freelance scopes & starting points" },
          { type: "muted", text: "  process           how I work, from brief to launch (alias: faq)" },
          { type: "muted", text: "  writing           notes & articles" },
          { type: "muted", text: "  certifications    licenses & certifications" },
          { type: "muted", text: "  socials           social profiles & email" },
          { type: "muted", text: "  contact           how to reach me" },
          {
            type: "muted",
            text: "  resume            open my résumé (PDF)",
          },
          ...(profile.bookingUrl !== "#"
            ? [{ type: "muted" as const, text: "  book              schedule a call" }]
            : []),
          { type: "muted", text: "  ls                list the sections of this site" },
          { type: "muted", text: "  open <section>    jump to a section (e.g. open work)" },
          { type: "muted", text: "  theme             toggle light / dark mode" },
          { type: "muted", text: "  date              current date & time" },
          { type: "muted", text: "  echo <text>       repeat text back" },
          { type: "muted", text: "  clear             clear the terminal" },
          { type: "muted", text: "  sudo hire-me      let's work together" },
          { type: "muted", text: "  exit              close the terminal" },
        ],
      };

    case "whoami":
      return {
        lines: [
          { type: "accent", text: `${profile.name} — ${profile.role}` },
          { type: "output", text: `Location : ${profile.location}` },
          { type: "output", text: `Status   : ${profile.availability}` },
          { type: "output", text: `Motto    : "${profile.headline}"` },
        ],
      };

    case "skills":
    case "stack":
      return {
        lines: skillGroups.map((group) => ({
          type: "output" as const,
          text: `${group.title.padEnd(14)} ${group.items.join(" · ")}`,
        })),
      };

    case "projects":
    case "work":
      return {
        lines: [
          {
            type: "muted" as const,
            text: `${projects.length} featured projects — scroll to #work for the full cards.`,
          },
          ...projects.map((project, index) => ({
            type: "output" as const,
            text: `${String(index + 1).padStart(2, "0")}  ${project.title} — ${project.category}\n    ${project.liveUrl !== "#" ? project.liveUrl : project.tags.join(" · ")}${project.caseStudy ? `\n    Case study: /work/${project.caseStudy}` : ""}`,
          })),
        ],
      };

    case "services":
      return {
        lines: services.map((service) => ({
          type: "output" as const,
          text: `• ${service.title} — ${service.description}`,
        })),
      };

    case "packages":
      return {
        lines: [
          {
            type: "muted" as const,
            text: `${packages.length} ways to work together — every quote is scoped per project.`,
          },
          ...packages.map((item, index) => ({
            type: "output" as const,
            text: `${String(index + 1).padStart(2, "0")}  ${item.name} — ${item.tagline}\n    ${item.price} · ${item.billing}\n    ${item.features.slice(0, 3).join(" · ")}`,
          })),
          {
            type: "muted" as const,
            text: 'Scroll to #packages or run "open contact" to request a quote.',
          },
        ],
      };

    case "process":
    case "faq":
      return {
        lines: [
          { type: "muted" as const, text: "How I work — from first message to launch:" },
          ...processSteps.map((step, index) => ({
            type: "output" as const,
            text: `${index + 1}. ${step.title} — ${step.description}\n   You get: ${step.deliverables.join(" · ")}`,
          })),
          { type: "muted" as const, text: `${faqs.length} frequently asked questions:` },
          ...faqs.map((faq) => ({
            type: "output" as const,
            text: `? ${faq.question}`,
          })),
          {
            type: "muted" as const,
            text: 'Scroll to #process for the answers, or run "contact".',
          },
        ],
      };

    case "writing":
      return {
        lines: [
          {
            type: "muted" as const,
            text: `${articles.length} notes on building for the web — read them at /writing.`,
          },
          ...articles.map((article, index) => ({
            type: "output" as const,
            text: `${String(index + 1).padStart(2, "0")}  ${article.title}\n    ${formatContentDate(article.date)} · ${readingMinutes(article.sections)} min read · /writing/${article.slug}`,
          })),
        ],
      };

    case "certifications":
    case "certs":
      return {
        lines: [
          {
            type: "muted" as const,
            text: `${certifications.length} licenses & certifications — verify links below.`,
          },
          ...certifications.map((cert, index) => ({
            type: "output" as const,
            text: `${String(index + 1).padStart(2, "0")}  ${cert.title} — ${cert.issuer}\n    Issued ${cert.issued}${cert.expires ? ` · Expires ${cert.expires}` : ""}\n    ${cert.url}`,
          })),
        ],
      };

    case "socials":
      return {
        lines: profile.socials.map((social) => ({
          type: "output" as const,
          text: `${social.label.padEnd(10)} ${social.url}`,
        })),
      };

    case "contact":
      return {
        lines: [
          { type: "output", text: `Email     ${profile.email}` },
          { type: "output", text: `Phone     ${profile.phoneDisplay}` },
          { type: "output", text: `Phone 2   ${profile.phoneAltDisplay}` },
          ...(whatsappPlainUrl !== "#"
            ? [{ type: "output" as const, text: `WhatsApp  ${whatsappPlainUrl}` }]
            : []),
          ...(profile.bookingUrl !== "#"
            ? [{ type: "output" as const, text: `Booking   ${profile.bookingUrl}` }]
            : []),
          { type: "output", text: `Location  ${profile.location}` },
          {
            type: "muted",
            text: 'Prefer a form? Run "open contact" or scroll to #contact.',
          },
        ],
      };

    case "resume":
      if (profile.resumeUrl === "#") {
        return {
          lines: [
            {
              type: "error",
              text: 'No résumé on file yet — try "contact" instead.',
            },
          ],
        };
      }
      return {
        lines: [{ type: "success", text: "Opening résumé (PDF)…" }],
        openUrl: profile.resumeUrl,
      };

    case "book":
      if (profile.bookingUrl === "#") {
        return {
          lines: [
            {
              type: "error",
              text: 'No booking link set up yet — try "contact" instead.',
            },
          ],
        };
      }
      return {
        lines: [{ type: "success", text: "Opening booking page…" }],
        openUrl: profile.bookingUrl,
      };

    case "ls":
      return {
        lines: [
          {
            type: "output",
            text: SECTIONS.map((section) => `${section}/`).join("  "),
          },
        ],
      };

    case "open":
      if (!argLower) {
        return {
          lines: [
            {
              type: "error",
              text: `usage: open <section> — try: ${SECTIONS.join(", ")}`,
            },
          ],
        };
      }
      if (!SECTIONS.includes(argLower)) {
        return {
          lines: [
            {
              type: "error",
              text: `open: no such section "${arg}". Try: ${SECTIONS.join(", ")}`,
            },
          ],
        };
      }
      return {
        lines: [{ type: "success", text: `Opening ${argLower}…` }],
        goTo: argLower,
      };

    case "theme": {
      const next = getTheme() === "light" ? "dark" : "light";
      toggleTheme();
      return {
        lines: [{ type: "success", text: `Theme switched to ${next} mode.` }],
      };
    }

    case "date":
      return { lines: [{ type: "output", text: new Date().toString() }] };

    case "echo":
      return { lines: [{ type: "output", text: arg }] };

    case "clear":
    case "cls":
      return { lines: [], clear: true };

    case "exit":
    case "quit":
      return { lines: [], exit: true };

    case "sudo":
      if (argLower === "hire-me" || argLower === "hire me") {
        return {
          lines: [
            { type: "muted", text: "[sudo] password for guest: ********" },
            {
              type: "success",
              text: "Permission granted. Let's build something great together.",
            },
            { type: "output", text: `Email: ${profile.email}` },
            { type: "muted", text: "Opening the contact form…" },
          ],
          delayedGoTo: { hash: "#contact", delay: 1500 },
        };
      }
      return {
        lines: [
          {
            type: "error",
            text: 'sudo: what are we trying to do? Try "sudo hire-me".',
          },
        ],
      };

    case "hire-me":
      return {
        lines: [
          {
            type: "accent",
            text: 'Nice try — root access required. Run "sudo hire-me".',
          },
        ],
      };

    default:
      return {
        lines: [
          {
            type: "error",
            text: `command not found: ${first}. Type "help" to see what I can do.`,
          },
        ],
      };
  }
}

function commonPrefix(values: string[]) {
  let prefix = values[0] ?? "";
  for (const value of values) {
    while (!value.startsWith(prefix)) prefix = prefix.slice(0, -1);
  }
  return prefix;
}

/**
 * Interactive terminal easter egg.
 * Open it with the ` key (or the footer / command-palette launchers), then type
 * "help", "whoami", "projects", "theme", "sudo hire-me", and friends.
 */
export default function Terminal() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [lines, setLines] = useState<Line[]>(() =>
    WELCOME.map((line, index) => ({ ...line, id: index }))
  );
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);

  const idRef = useRef(WELCOME.length);
  const inputRef = useRef<HTMLInputElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const timersRef = useRef<number[]>([]);

  const close = useCallback(() => {
    timersRef.current.forEach((timer) => window.clearTimeout(timer));
    timersRef.current = [];
    setOpen(false);
  }, []);

  // Global launcher: the ` key, or the custom event from other components.
  useEffect(() => {
    const onOpenEvent = () => setOpen(true);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey) {
        return;
      }
      if (event.code !== "Backquote") return;

      const target = event.target;
      const editable =
        target instanceof HTMLElement &&
        (target.isContentEditable ||
          /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName));
      if (editable) return;

      event.preventDefault();
      setOpen(true);
    };

    window.addEventListener("open-terminal", onOpenEvent);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("open-terminal", onOpenEvent);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  // Focus the prompt when opened.
  useEffect(() => {
    if (!open) return;
    const frame = window.requestAnimationFrame(() => {
      inputRef.current?.focus({ preventScroll: true });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [open]);

  // Lock page scroll and close on Escape while open.
  useEffect(() => {
    if (!open) return;

    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, close]);

  // Keep the newest output in view.
  useEffect(() => {
    const el = bodyRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [lines, open]);

  // Clean up any pending "go to section" timers on unmount.
  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      timers.forEach((timer) => window.clearTimeout(timer));
    };
  }, []);

  const goToAfter = (hash: string, delay: number) => {
    const closeTimer = window.setTimeout(() => setOpen(false), delay);
    const scrollTimer = window.setTimeout(() => {
      window.history.replaceState(null, "", hash);
      const target = document.querySelector(hash);
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      target?.scrollIntoView({
        behavior: reduce ? "auto" : "smooth",
        block: "start",
      });
    }, delay + 120);
    timersRef.current.push(closeTimer, scrollTimer);
  };

  const submit = () => {
    const raw = input.trim();
    const nextId = () => idRef.current++;

    if (!raw) {
      setLines((previous) => [
        ...previous,
        { id: nextId(), type: "command", text: "" },
      ]);
      setInput("");
      return;
    }

    const result = runCommand(raw);

    setHistory((previous) =>
      previous[previous.length - 1] === raw ? previous : [...previous, raw]
    );
    setHistoryIndex(-1);
    setInput("");

    if (result.clear) {
      setLines([]);
      return;
    }
    if (result.exit) {
      close();
      return;
    }

    const appended: Line[] = [
      { id: nextId(), type: "command", text: raw },
      ...result.lines.map((line) => ({ ...line, id: nextId() })),
    ];
    setLines((previous) => [...previous, ...appended]);

    if (result.openUrl) {
      window.open(result.openUrl, "_blank", "noopener,noreferrer");
    }
    if (result.goTo) goToAfter(`#${result.goTo}`, 380);
    if (result.delayedGoTo) {
      goToAfter(result.delayedGoTo.hash, result.delayedGoTo.delay);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    submit();
  };

  const handleInputKeyDown = (event: ReactKeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowUp") {
      event.preventDefault();
      if (history.length === 0) return;
      const nextIndex =
        historyIndex === -1 ? history.length - 1 : Math.max(0, historyIndex - 1);
      setHistoryIndex(nextIndex);
      setInput(history[nextIndex]);
      return;
    }

    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (historyIndex === -1) return;
      if (historyIndex < history.length - 1) {
        const nextIndex = historyIndex + 1;
        setHistoryIndex(nextIndex);
        setInput(history[nextIndex]);
      } else {
        setHistoryIndex(-1);
        setInput("");
      }
      return;
    }

    if (event.key === "Tab") {
      event.preventDefault();
      const value = input.trimStart();
      if (!value || value.includes(" ")) return;
      const matches = COMMAND_NAMES.filter((command) =>
        command.startsWith(value.toLowerCase())
      );
      if (matches.length === 0) return;
      setInput(matches.length === 1 ? `${matches[0]} ` : commonPrefix(matches));
    }
  };

  const focusPrompt = (event: ReactMouseEvent<HTMLDivElement>) => {
    const selection = window.getSelection();
    if (selection && selection.toString().length > 0) return;
    if (event.target instanceof Element && event.target.closest("button, input, a")) {
      return;
    }
    inputRef.current?.focus({ preventScroll: true });
  };

  if (!open) return null;

  return (
    <>
      <button
        type="button"
        tabIndex={-1}
        aria-label="Close terminal"
        onClick={close}
        className="fixed inset-0 z-[94] cursor-default bg-black/55 backdrop-blur-sm"
      />

      <div className="pointer-events-none fixed inset-0 z-[95] flex items-end justify-center p-3 sm:justify-end sm:p-6">
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Interactive terminal"
          onClick={focusPrompt}
          className="animate-terminal-in pointer-events-auto flex max-h-[min(72dvh,540px)] w-full max-w-[600px] flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0a0c10]/95 font-mono text-[12.5px] text-neutral-300 shadow-[0_30px_100px_-20px_rgba(0,0,0,0.9)] backdrop-blur-xl"
        >
          {/* Title bar */}
          <div className="flex shrink-0 items-center justify-between gap-3 border-b border-white/[0.07] px-4 py-2.5">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
            </div>
            <span className="truncate text-[11px] text-neutral-500">
              {profile.shortName.toLowerCase()}@portfolio: ~ — zsh
            </span>
            <button
              type="button"
              onClick={close}
              aria-label="Close terminal"
              className="rounded-md p-1 text-neutral-500 transition-colors hover:bg-white/[0.06] hover:text-white"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-3.5 w-3.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>
          </div>

          {/* Output */}
          <div
            ref={bodyRef}
            id="terminal-body"
            className="min-h-0 flex-1 overflow-y-auto px-4 py-3 leading-6"
          >
            {lines.map((line) =>
              line.type === "command" ? (
                <p key={line.id} className="mt-2 break-words text-white first:mt-0">
                  <span className="text-[#c8f56a]">➜</span>{" "}
                  <span className="text-sky-300">~</span>{" "}
                  <span>{line.text}</span>
                </p>
              ) : (
                <p
                  key={line.id}
                  className={`whitespace-pre-wrap break-words ${
                    LINE_CLASS[line.type]
                  }`}
                >
                  {line.text || "\u00A0"}
                </p>
              )
            )}
          </div>

          {/* Prompt */}
          <form
            onSubmit={handleSubmit}
            className="flex shrink-0 items-center gap-2 border-t border-white/[0.07] px-4 py-3"
          >
            <span aria-hidden="true" className="shrink-0 text-[#c8f56a]">
              ➜
            </span>
            <span aria-hidden="true" className="shrink-0 text-sky-300">
              ~
            </span>
            <input
              ref={inputRef}
              value={input}
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={handleInputKeyDown}
              aria-label="Terminal command"
              placeholder='type "help"…'
              autoComplete="off"
              autoCapitalize="off"
              autoCorrect="off"
              spellCheck={false}
              enterKeyHint="send"
              className="min-w-0 flex-1 bg-transparent text-white caret-[#c8f56a] placeholder:text-neutral-600 focus:outline-none"
            />
            <kbd className="hidden shrink-0 rounded border border-white/10 bg-white/[0.05] px-1.5 py-0.5 text-[10px] leading-none text-neutral-500 sm:block">
              esc
            </kbd>
          </form>
        </div>
      </div>
    </>
  );
}
