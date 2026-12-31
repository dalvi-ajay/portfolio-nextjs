import { profile } from "@/data/portfolio";
import { getGitHubData } from "@/lib/github";
import GitHubStats from "./GitHubStats";
import InspectFrame from "./InspectFrame";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default async function GitHubActivity() {
  // Fetched on the server and cached for an hour ("use cache" + cacheLife), so
  // the section ships with real data instead of a loading skeleton.
  const data = await getGitHubData(profile.githubUsername);

  return (
    <section id="github" className="inspect-frame relative py-28 sm:py-32">
      <InspectFrame
        name="GitHub"
        spec="live data · cached 1h"
        dev={`<section id="github" data-source="GitHub API">`}
      />
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Open source"
              title="Building in public."
              description="A live look at my GitHub activity — recent repositories, contributions, followers and the contribution calendar, pulled straight from the GitHub API."
            />
            <p className="hidden shrink-0 items-center gap-2 font-mono text-xs text-subtle md:flex">
              <span className="animate-pulse-dot h-1.5 w-1.5 rounded-full bg-accent" />
              Live from GitHub
            </p>
          </div>
        </Reveal>

        <Reveal delay={100} className="mt-12">
          <GitHubStats initialData={data} />
        </Reveal>
      </div>
    </section>
  );
}
