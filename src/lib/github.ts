import { cacheLife } from "next/cache";
import {
  parseGitHubPayload,
  type GitHubContributionsPayload,
  type GitHubData,
  type GitHubRepo,
  type GitHubUser,
} from "./github-shared";

export {
  getNotableRepos,
  parseGitHubPayload,
  type ContributionDay,
  type GitHubContributionsPayload,
  type GitHubData,
  type GitHubRepo,
  type GitHubUser,
} from "./github-shared";

const USER_AGENT = "ajay-portfolio";

/**
 * Fetch the public GitHub profile, contribution calendar and repositories on
 * the server and cache the result for an hour. Because the data is fetched
 * once per cache window (instead of once per visitor), the page renders fully
 * without a loading skeleton and never runs into GitHub's per-visitor rate
 * limit.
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
    const encoded = encodeURIComponent(username);
    const [userResponse, contributionsResponse, reposResponse] =
      await Promise.all([
        fetch(`https://api.github.com/users/${encoded}`, {
          headers: {
            Accept: "application/vnd.github+json",
            "User-Agent": USER_AGENT,
          },
          signal: AbortSignal.timeout(8000),
        }),
        fetch(
          `https://github-contributions-api.jogruber.de/v4/${encoded}?y=last`,
          {
            headers: { "User-Agent": USER_AGENT },
            signal: AbortSignal.timeout(8000),
          }
        ),
        fetch(
          `https://api.github.com/users/${encoded}/repos?per_page=100&sort=pushed`,
          {
            headers: {
              Accept: "application/vnd.github+json",
              "User-Agent": USER_AGENT,
            },
            signal: AbortSignal.timeout(8000),
          }
        ),
      ]);

    if (!userResponse.ok || !contributionsResponse.ok) return null;

    const user = (await userResponse.json()) as GitHubUser;
    const contributionsPayload =
      (await contributionsResponse.json()) as GitHubContributionsPayload;
    // Repositories are a nice-to-have: keep the stats even if this call fails.
    const reposPayload = reposResponse.ok
      ? ((await reposResponse.json()) as GitHubRepo[])
      : [];

    return parseGitHubPayload(user, contributionsPayload, reposPayload);
  } catch {
    return null;
  }
}
