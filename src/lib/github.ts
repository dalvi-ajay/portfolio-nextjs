import { cacheLife } from "next/cache";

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

export type GitHubData = {
  user: GitHubUser;
  contributions: ContributionDay[];
  total: number;
};

const USER_AGENT = "ajay-portfolio";

/**
 * Fetch the public GitHub profile and contribution calendar on the server and
 * cache the result for an hour. Because the data is fetched once per cache
 * window (instead of once per visitor), the page renders fully without a
 * loading skeleton and never runs into GitHub's per-visitor rate limit.
 *
 * Returns null on any failure so the page can still build/render and the
 * client component can fall back to fetching + retrying in the browser.
 */
export async function getGitHubData(
  username: string
): Promise<GitHubData | null> {
  "use cache";
  cacheLife("hours");

  try {
    const [userResponse, contributionsResponse] = await Promise.all([
      fetch(`https://api.github.com/users/${encodeURIComponent(username)}`, {
        headers: {
          Accept: "application/vnd.github+json",
          "User-Agent": USER_AGENT,
        },
        signal: AbortSignal.timeout(8000),
      }),
      fetch(
        `https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(
          username
        )}?y=last`,
        {
          headers: { "User-Agent": USER_AGENT },
          signal: AbortSignal.timeout(8000),
        }
      ),
    ]);

    if (!userResponse.ok || !contributionsResponse.ok) return null;

    const user = (await userResponse.json()) as GitHubUser;
    const contributionsPayload = (await contributionsResponse.json()) as {
      total?: { lastYear?: number };
      contributions?: ContributionDay[];
    };

    if (!Array.isArray(contributionsPayload.contributions)) return null;

    return {
      user,
      contributions: contributionsPayload.contributions,
      total: contributionsPayload.total?.lastYear ?? 0,
    };
  } catch {
    return null;
  }
}
