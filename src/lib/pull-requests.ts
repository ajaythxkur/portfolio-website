import { cacheLife } from "next/cache";

import { savedPullRequests } from "@/content/about";
import { site } from "@/content/site";

export type PullRequest = {
  url: string;
  repo: string;
  summary: string;
  status: "merged" | "open";
  /** When it was merged, or when it was opened if it is still open. */
  date: string;
};

type SearchResult = {
  items: {
    html_url: string;
    title: string;
    state: "open" | "closed";
    created_at: string;
    pull_request: { merged_at: string | null };
  }[];
};

const savedSummaries = new Map(
  savedPullRequests.map((saved) => [saved.url, saved.summary]),
);

/**
 * A GitHub page listing at least the given pull requests. GitHub can't search
 * for "open or merged", so the full list, which also has closed ones, is used
 * only when one of them is still open.
 */
export function gitHubListUrl(pullRequests: PullRequest[]) {
  const allMerged = pullRequests.every(({ status }) => status === "merged");
  const query = new URLSearchParams({
    q: `is:pr ${allMerged ? "is:merged " : ""}author:${site.githubUsername} -user:${site.githubUsername}`,
    type: "pullrequests",
  });
  return `https://github.com/search?${query}`;
}

/**
 * Loads open and merged pull requests from GitHub, refreshed about once an hour.
 * Closed ones that were never merged are left out.
 */
export async function getPullRequests(): Promise<PullRequest[]> {
  "use cache";

  const result = await searchGitHub();
  if (!result) {
    // Retry soon. Merged pull requests stay merged, so the saved list is safe.
    cacheLife("minutes");
    return savedPullRequests.flatMap(({ url, summary, mergedAt }) =>
      mergedAt
        ? [{ url, summary, repo: repoName(url), status: "merged", date: mergedAt }]
        : [],
    );
  }

  // Visitors get the saved page at once while a new one is made behind it.
  cacheLife({ stale: 300, revalidate: 3600, expire: 60 * 60 * 24 * 30 });
  return result.items
    .flatMap((item): PullRequest[] => {
      const mergedAt = item.pull_request.merged_at;
      if (!mergedAt && item.state === "closed") return [];
      return [
        {
          url: item.html_url,
          repo: repoName(item.html_url),
          summary: savedSummaries.get(item.html_url) ?? cleanTitle(item.title),
          status: mergedAt ? "merged" : "open",
          date: mergedAt ?? item.created_at,
        },
      ];
    })
    .sort((a, b) => b.date.localeCompare(a.date));
}

async function searchGitHub(): Promise<SearchResult | null> {
  const query = new URLSearchParams({
    // "is:public" keeps private work out even if a token is set.
    q: `is:pr is:public author:${site.githubUsername} -user:${site.githubUsername}`,
    sort: "created",
    per_page: "100",
  });
  // Optional: a token raises GitHub's rate limit. The site works without one.
  const token = process.env.GITHUB_TOKEN;

  try {
    const response = await fetch(
      `https://api.github.com/search/issues?${query}`,
      {
        headers: {
          Accept: "application/vnd.github+json",
          "User-Agent": "portfolio-site",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        signal: AbortSignal.timeout(8000),
      },
    );
    if (!response.ok) throw new Error(`GitHub replied ${response.status}`);
    return await response.json();
  } catch (error) {
    console.warn("Could not load pull requests from GitHub.", error);
    return null;
  }
}

/** "https://github.com/owner/repo/pull/1" becomes "owner/repo". */
function repoName(url: string) {
  return new URL(url).pathname.split("/").slice(1, 3).join("/");
}

/** Turns "feat(docs): add search" into "Add search". */
function cleanTitle(title: string) {
  const text = title.replace(/^[a-z]+(\([^)]*\))?!?:\s+/, "").trim();
  return text.charAt(0).toUpperCase() + text.slice(1);
}
