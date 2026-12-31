// Types and pure helpers shared by the server fetch (src/lib/github.ts) and the
// client component (src/components/GitHubStats.tsx). This file has no
// server-only imports so it is safe to bundle in the browser.

export type GitHubUser = {
  login: string;
  name: string | null;
  avatar_url: string;
  bio: string | null;
  public_repos: number;
  followers: number;
  following: number;
  html_url: string;
};

export type ContributionDay = {
  date: string;
  count: number;
  level: number;
};

export type GitHubRepo = {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  fork: boolean;
  archived: boolean;
  pushed_at: string;
};

export type GitHubData = {
  user: GitHubUser;
  contributions: ContributionDay[];
  total: number;
  repos: GitHubRepo[];
};

export type GitHubContributionsPayload = {
  total?: { lastYear?: number };
  contributions?: ContributionDay[];
};

/**
 * Pick the most recently updated original repositories (forks and archived
 * repos are skipped).
 */
export function getNotableRepos(
  repos: GitHubRepo[],
  limit = 4
): GitHubRepo[] {
  return repos
    .filter((repo) => !repo.fork && !repo.archived)
    .sort(
      (a, b) =>
        new Date(b.pushed_at).getTime() - new Date(a.pushed_at).getTime()
    )
    .slice(0, limit);
}

/**
 * Parse the GitHub responses into the typed payload used by the UI. Shared by
 * the server fetch and the browser fallback so both agree.
 */
export function parseGitHubPayload(
  user: GitHubUser,
  contributionsPayload: GitHubContributionsPayload,
  reposPayload: GitHubRepo[]
): GitHubData | null {
  if (!Array.isArray(contributionsPayload.contributions)) return null;

  return {
    user,
    contributions: contributionsPayload.contributions,
    total: contributionsPayload.total?.lastYear ?? 0,
    repos: Array.isArray(reposPayload) ? reposPayload : [],
  };
}
