"use client";

import Image from "next/image";
import {
  useEffect,
  useRef,
  useState,
  type ComponentType,
  type SVGProps,
} from "react";
import { profile } from "@/data/portfolio";
import {
  getNotableRepos,
  parseGitHubPayload,
  type ContributionDay,
  type GitHubData,
  type GitHubUser,
} from "@/lib/github-shared";
import {
  ActivityIcon,
  ArrowUpRightIcon,
  BookIcon,
  GithubIcon,
  LinkedinIcon,
  StarIcon,
  UserIcon,
  UsersIcon,
} from "./icons";

type IconComponent = ComponentType<SVGProps<SVGSVGElement>>;

type CalendarDay = ContributionDay | null;

type LoadState =
  | { status: "loading" }
  | { status: "ready"; data: GitHubData }
  | { status: "error" };

async function fetchGitHub(username: string): Promise<GitHubData> {
  const encoded = encodeURIComponent(username);
  const [userResponse, contributionsResponse, reposResponse] =
    await Promise.all([
      fetch(`https://api.github.com/users/${encoded}`),
      fetch(
        `https://github-contributions-api.jogruber.de/v4/${encoded}?y=last`
      ),
      fetch(
        `https://api.github.com/users/${encoded}/repos?per_page=100&sort=pushed`
      ).catch(() => null),
    ]);

  if (!userResponse.ok || !contributionsResponse.ok) {
    throw new Error("GitHub request failed");
  }

  const user = (await userResponse.json()) as GitHubUser;
  const contributionsPayload = (await contributionsResponse.json()) as {
    total?: { lastYear?: number };
    contributions?: ContributionDay[];
  };
  const reposPayload =
    reposResponse && reposResponse.ok ? await reposResponse.json() : [];

  const data = parseGitHubPayload(user, contributionsPayload, reposPayload);
  if (!data) throw new Error("Unexpected contributions response");
  return data;
}

// Keep successful responses at module level so re-mounts don't re-hit the API
// (and concurrent mounts share one in-flight request).
const cache = new Map<string, GitHubData>();
let inflight: { username: string; promise: Promise<GitHubData> } | null = null;

function loadGitHub(username: string): Promise<GitHubData> {
  const cached = cache.get(username);
  if (cached) return Promise.resolve(cached);
  if (inflight && inflight.username === username) return inflight.promise;

  const promise = fetchGitHub(username)
    .then((data) => {
      cache.set(username, data);
      return data;
    })
    .finally(() => {
      if (inflight?.promise === promise) inflight = null;
    });

  inflight = { username, promise };
  return promise;
}

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

const WEEKDAYS = ["", "Mon", "", "Wed", "", "Fri", ""];

const HEAT_CLASS = [
  "bg-[var(--heat-0)]",
  "bg-[var(--heat-1)]",
  "bg-[var(--heat-2)]",
  "bg-[var(--heat-3)]",
  "bg-[var(--heat-4)]",
];

// Rough GitHub language colours for the small repository dots.
const LANGUAGE_COLORS: Record<string, string> = {
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
  HTML: "#e34c26",
  CSS: "#563d7c",
  Kotlin: "#a97bff",
  Java: "#b07219",
  Python: "#3572a5",
};

function buildCalendar(days: ContributionDay[]) {
  // Pad the start of the first week so columns always run Sunday → Saturday.
  const first = days[0] ? new Date(`${days[0].date}T00:00:00Z`) : null;
  const leading =
    first && !Number.isNaN(first.getTime()) ? first.getUTCDay() : 0;

  const cells: CalendarDay[] = [
    ...Array.from({ length: leading }, () => null),
    ...days,
  ];
  const weeks = Math.max(1, Math.ceil(cells.length / 7));
  const months: { col: number; label: string }[] = [];
  const seen = new Set<string>();

  cells.forEach((day, index) => {
    if (!day) return;
    const date = new Date(`${day.date}T00:00:00Z`);
    if (Number.isNaN(date.getTime())) return;
    const key = `${date.getUTCFullYear()}-${date.getUTCMonth()}`;
    if (date.getUTCDate() <= 7 && !seen.has(key)) {
      seen.add(key);
      months.push({
        col: Math.floor(index / 7),
        label: MONTHS[date.getUTCMonth()],
      });
    }
  });

  return { cells, weeks, months };
}

function formatDay(date: string) {
  const parsed = new Date(`${date}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) return date;
  return parsed.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

function StatCell({
  icon: Icon,
  label,
  value,
}: {
  icon: IconComponent;
  label: string;
  value: number;
}) {
  return (
    <div className="rounded-2xl border border-line-soft bg-card px-4 py-3.5">
      <dt className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-subtle">
        <Icon className="h-3.5 w-3.5 shrink-0 text-accent" />
        {label}
      </dt>
      <dd className="mt-1.5 text-2xl font-semibold tabular-nums tracking-tight text-foreground">
        {value.toLocaleString("en-US")}
      </dd>
    </div>
  );
}

export default function GitHubStats({
  initialData = null,
}: {
  /** Pre-fetched on the server (cached for an hour). Null falls back to a client fetch. */
  initialData?: GitHubData | null;
}) {
  const username = profile.githubUsername;
  const [state, setState] = useState<LoadState>(() =>
    initialData ? { status: "ready", data: initialData } : { status: "loading" }
  );
  const [attempt, setAttempt] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);
  const hasInitialData = useRef(Boolean(initialData));

  useEffect(() => {
    // The server already supplied data — no browser request needed.
    if (hasInitialData.current && attempt === 0) return;

    let cancelled = false;

    loadGitHub(username)
      .then((data) => {
        if (!cancelled) setState({ status: "ready", data });
      })
      .catch(() => {
        if (!cancelled) setState({ status: "error" });
      });

    return () => {
      cancelled = true;
    };
  }, [username, attempt]);

  // On narrow screens, start with the most recent weeks in view.
  useEffect(() => {
    if (state.status !== "ready") return;
    const el = scrollRef.current;
    if (el) el.scrollLeft = el.scrollWidth;
  }, [state.status]);

  const retry = () => {
    setState({ status: "loading" });
    setAttempt((value) => value + 1);
  };

  if (state.status === "loading") {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-3xl border border-line bg-card p-6 sm:p-8"
      >
        <span className="sr-only">Loading live GitHub activity…</span>
        <div aria-hidden="true">
          <div className="flex items-center gap-4">
            <div className="h-14 w-14 animate-pulse rounded-2xl bg-card-hover" />
            <div className="space-y-2.5">
              <div className="h-4 w-40 animate-pulse rounded-full bg-card-hover" />
              <div className="h-3 w-28 animate-pulse rounded-full bg-card-hover" />
            </div>
          </div>
          <div className="mt-7 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, index) => (
              <div
                key={index}
                className="h-[86px] animate-pulse rounded-2xl border border-line-soft bg-card"
              />
            ))}
          </div>
          <div className="mt-7 h-32 animate-pulse rounded-2xl bg-card-hover" />
        </div>
      </div>
    );
  }

  if (state.status === "error") {
    return (
      <div className="glow-ring-hover rounded-3xl border border-line bg-gradient-to-b from-card-hover to-card p-8 sm:p-10">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-4">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-line bg-card text-muted">
              <GithubIcon className="h-5 w-5" />
            </span>
            <div>
              <h3 className="text-lg font-semibold tracking-tight text-foreground">
                GitHub activity is taking a breather
              </h3>
              <p className="mt-1 max-w-md text-sm leading-relaxed text-muted">
                Live stats couldn&apos;t be loaded right now — GitHub may be
                rate-limiting requests. You can still browse my repositories
                directly.
              </p>
            </div>
          </div>
          <div className="flex shrink-0 flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={retry}
              className="inline-flex items-center gap-2 rounded-full border border-line bg-card px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-line-strong hover:bg-card-hover"
            >
              Try again
            </button>
            <a
              href={`https://github.com/${username}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2.5 text-sm font-semibold text-accent-contrast"
            >
              Open GitHub
              <ArrowUpRightIcon className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    );
  }

  const { user, contributions, total, repos } = state.data;
  const { cells, weeks, months } = buildCalendar(contributions);
  const notable = getNotableRepos(repos ?? []);
  const linkedin = profile.socials.find(
    (social) => social.icon === "linkedin"
  );

  return (
    <div className="glow-ring glow-ring-subtle rounded-3xl border border-line bg-gradient-to-b from-card-hover to-card p-6 sm:p-8">
      {/* Profile header */}
      <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex min-w-0 items-center gap-4">
          <Image
            src={user.avatar_url}
            alt=""
            width={56}
            height={56}
            unoptimized
            loading="lazy"
            className="h-14 w-14 shrink-0 rounded-2xl border border-line bg-card object-cover"
          />
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <h3 className="text-lg font-semibold tracking-tight text-foreground">
                {user.name ?? user.login}
              </h3>
              <span className="font-mono text-xs text-subtle">
                @{user.login}
              </span>
            </div>
            <p className="mt-1 text-sm leading-relaxed text-muted">
              {user.bio ?? "Building things for the web, one commit at a time."}
            </p>
          </div>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-2 self-start">
          <a
            href={user.html_url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-line bg-card px-3.5 py-2 text-xs font-medium text-muted transition-colors hover:border-line-strong hover:bg-card-hover hover:text-foreground"
          >
            <GithubIcon className="h-3.5 w-3.5" />
            View profile
            <ArrowUpRightIcon className="h-3.5 w-3.5" />
          </a>
          {linkedin ? (
            <a
              href={linkedin.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-line bg-card px-3.5 py-2 text-xs font-medium text-muted transition-colors hover:border-accent/40 hover:bg-card-hover hover:text-accent"
            >
              <LinkedinIcon className="h-3.5 w-3.5" />
              LinkedIn
            </a>
          ) : null}
        </div>
      </div>

      {/* Stats */}
      <dl className="mt-7 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatCell icon={BookIcon} label="Public repos" value={user.public_repos} />
        <StatCell icon={ActivityIcon} label="Contributions" value={total} />
        <StatCell icon={UsersIcon} label="Followers" value={user.followers} />
        <StatCell icon={UserIcon} label="Following" value={user.following} />
      </dl>

      {/* Contribution heatmap */}
      <div className="mt-7 border-t border-line-soft pt-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-subtle">
            Contribution calendar
          </p>
          <p className="font-mono text-[11px] text-subtle">
            <span className="text-accent">{total.toLocaleString("en-US")}</span>{" "}
            in the last year
          </p>
        </div>

        <div ref={scrollRef} className="mt-4 overflow-x-auto pb-2">
          <div className="w-max">
            {/* Month labels */}
            <div
              className="ml-[34px] grid h-3 gap-x-[3px] text-[10px] leading-none text-subtle"
              style={{ gridTemplateColumns: `repeat(${weeks}, 11px)` }}
            >
              {months.map((month) => (
                <span
                  key={`${month.label}-${month.col}`}
                  className="whitespace-nowrap"
                  style={{ gridColumnStart: month.col + 1 }}
                >
                  {month.label}
                </span>
              ))}
            </div>

            <div className="mt-1.5 flex gap-2">
              {/* Weekday labels */}
              <div className="grid w-[26px] shrink-0 grid-rows-[repeat(7,11px)] gap-[3px] text-[9px] leading-[11px] text-subtle">
                {WEEKDAYS.map((day, index) => (
                  <span key={index}>{day}</span>
                ))}
              </div>

              {/* Day cells */}
              <div
                role="img"
                aria-label={`GitHub contribution heatmap for the last year: ${total.toLocaleString("en-US")} contributions`}
                className="grid grid-flow-col grid-rows-[repeat(7,11px)] gap-[3px]"
              >
                {cells.map((day, index) =>
                  day ? (
                    <span
                      key={day.date}
                      title={`${day.count} contribution${
                        day.count === 1 ? "" : "s"
                      } on ${formatDay(day.date)}`}
                      className={`h-[11px] w-[11px] rounded-[2px] ${
                        HEAT_CLASS[Math.max(0, Math.min(4, day.level))] ??
                        HEAT_CLASS[0]
                      }`}
                    />
                  ) : (
                    <span
                      key={`blank-${index}`}
                      aria-hidden="true"
                      className="h-[11px] w-[11px]"
                    />
                  )
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-2 flex flex-wrap items-center justify-between gap-3 text-[11px] text-subtle">
          <p className="font-mono">
            {total === 0
              ? "No public contributions in the last year yet — new commits loading."
              : "Every square is a day of commits, reviews, and side projects."}
          </p>
          <div className="flex items-center gap-1.5 font-mono">
            <span>Less</span>
            {HEAT_CLASS.map((heatClass) => (
              <span
                key={heatClass}
                className={`h-[11px] w-[11px] rounded-[2px] ${heatClass}`}
              />
            ))}
            <span>More</span>
          </div>
        </div>
      </div>

      {/* Recent repositories */}
      {notable.length > 0 ? (
        <div className="mt-7 border-t border-line-soft pt-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-subtle">
              Recent repositories
            </p>
            <a
              href={`https://github.com/${username}?tab=repositories`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-mono text-[11px] text-subtle transition-colors hover:text-accent"
            >
              All repositories
              <ArrowUpRightIcon className="h-3.5 w-3.5" />
            </a>
          </div>

          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {notable.map((repo) => (
              <li key={repo.id} className="h-full">
                <a
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full flex-col rounded-2xl border border-line-soft bg-card px-4 py-3.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/35 hover:bg-card-hover"
                >
                  <span className="flex items-start justify-between gap-3">
                    <span className="flex min-w-0 items-center gap-2 text-sm font-semibold text-foreground transition-colors group-hover:text-accent">
                      <BookIcon className="h-4 w-4 shrink-0 text-accent" />
                      <span className="truncate">{repo.name}</span>
                    </span>
                    <ArrowUpRightIcon className="h-4 w-4 shrink-0 text-subtle transition-colors group-hover:text-accent" />
                  </span>

                  <span className="mt-1.5 line-clamp-2 flex-1 text-xs leading-relaxed text-muted">
                    {repo.description ?? "No description yet."}
                  </span>

                  <span className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[11px] text-subtle">
                    {repo.language ? (
                      <span className="inline-flex items-center gap-1.5">
                        <span
                          aria-hidden="true"
                          className="h-2 w-2 rounded-full"
                          style={{
                            backgroundColor:
                              LANGUAGE_COLORS[repo.language] ?? "var(--accent)",
                          }}
                        />
                        {repo.language}
                      </span>
                    ) : null}
                    {repo.stargazers_count > 0 ? (
                      <span className="inline-flex items-center gap-1">
                        <StarIcon className="h-3 w-3 text-accent" />
                        {repo.stargazers_count}
                      </span>
                    ) : null}
                    {repo.forks_count > 0 ? (
                      <span>
                        {repo.forks_count} fork
                        {repo.forks_count === 1 ? "" : "s"}
                      </span>
                    ) : null}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
