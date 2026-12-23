import { ArrowUpRight, GitMerge, GitPullRequest } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatMonth } from "@/lib/format-date";
import {
  getPullRequests,
  gitHubListUrl,
  type PullRequest,
} from "@/lib/pull-requests";

/** The rest are counted on the button below the list. */
const maxShown = 5;

export async function OpenSource() {
  const pullRequests = await getPullRequests();
  const shown = pullRequests.slice(0, maxShown);
  const hidden = pullRequests.slice(maxShown);

  return (
    <>
      <ul className="border-t-2 border-border">
        {shown.map((pullRequest) => (
          <li key={pullRequest.url} className="border-b-2 border-border">
            <PullRequestLink {...pullRequest} />
          </li>
        ))}
      </ul>
      {hidden.length > 0 ? (
        <Button asChild variant="outline" className="mt-8">
          <a
            href={gitHubListUrl(hidden)}
            target="_blank"
            rel="noopener noreferrer"
          >
            See {hidden.length} more{" "}
            {hidden.length === 1 ? "contribution" : "contributions"} on GitHub
            <ArrowUpRight />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </Button>
      ) : null}
    </>
  );
}

function PullRequestLink({ url, repo, summary, status, date }: PullRequest) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="group grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-3 py-4 -outline-offset-3 transition-colors hover:bg-secondary sm:grid-cols-[6.5rem_1fr_auto_auto] sm:px-4"
    >
      <StatusBadge status={status} />
      <span className="col-start-1 row-start-2 min-w-0 sm:col-start-2 sm:row-start-1">
        <span className="block group-hover:underline">{summary}</span>
        <span className="mt-1 block font-mono text-xs wrap-anywhere text-muted-foreground">
          {repo}
        </span>
      </span>
      <time
        dateTime={date}
        className="col-start-2 row-start-1 font-mono text-xs text-muted-foreground sm:col-start-3"
      >
        {formatMonth(date)}
      </time>
      <ArrowUpRight
        className="col-start-2 row-start-2 size-5 justify-self-end sm:col-start-4 sm:row-start-1"
        aria-hidden
      />
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}

function StatusBadge({ status }: Pick<PullRequest, "status">) {
  return status === "merged" ? (
    <Badge variant="green">
      <GitMerge aria-hidden /> Merged
    </Badge>
  ) : (
    <Badge>
      <GitPullRequest aria-hidden /> Open
    </Badge>
  );
}
