/** How Ajay works. The hero covers what Ajay builds, so don't repeat it here. */
export const about = {
  statement: "From an empty folder to a live deployment.",
  strengths: [
    {
      title: "Full stack, start to finish",
      text: "I build complete applications from scratch: the database, the API, the frontend and the deployment.",
    },
    {
      title: "At home in large codebases",
      text: "I'm just as comfortable joining a big existing project, finding my way around it and adding to it.",
    },
    {
      title: "AI development",
      text: "I code with AI tools, and I build software for AI too. One example is mini-router, a gateway where AI agents find and call tools.",
    },
  ],
};

/** Each group is one coloured block. */
export const skillGroups = [
  {
    name: "Languages",
    colour: "yellow",
    skills: ["Rust", "Move", "Solidity", "TypeScript", "SQL"],
  },
  {
    name: "Backend",
    colour: "orange",
    skills: [
      "Tokio",
      "Axum",
      "Node.js",
      "Hono",
      "GraphQL",
      "gRPC",
      "Redis",
    ],
  },
  { name: "Frontend", colour: "blue", skills: ["React", "Next.js"] },
  {
    name: "Tools",
    colour: "red",
    skills: ["Docker", "Linux", "CI/CD", "Anchor"],
  },
] as const;

/**
 * The open source list loads from GitHub by itself, so new pull requests need
 * no edit here. Add one only to replace its GitHub title with a clearer summary.
 * Entries with "mergedAt" are also shown if GitHub can't be reached.
 */
export const savedPullRequests: {
  url: string;
  summary: string;
  mergedAt?: string;
}[] = [
  {
    url: "https://github.com/reifydb/reifydb/pull/326",
    summary: "Fix database hooks that were being silently skipped",
  },
  {
    url: "https://github.com/rl-lang/rl-lang/pull/413",
    summary: "Build a website generator for the language's documentation",
    mergedAt: "2026-08-06T10:20:04Z",
  },
  {
    url: "https://github.com/rl-lang/rl-lang/pull/405",
    summary: "Share one test dependency across the workspace",
    mergedAt: "2026-08-05T13:29:08Z",
  },
  {
    url: "https://github.com/rl-lang/rl-lang/pull/404",
    summary: "Add tests for the developer tooling",
    mergedAt: "2026-08-05T13:14:19Z",
  },
  {
    url: "https://github.com/rl-lang/rl-lang/pull/392",
    summary: "Reorganise the test suite into smaller modules",
    mergedAt: "2026-08-04T16:09:41Z",
  },
  {
    url: "https://github.com/aptos-labs/move-by-examples/pull/17",
    summary: "Fix a page rendering error",
    mergedAt: "2024-07-05T19:41:08Z",
  },
  {
    url: "https://github.com/aptos-labs/developer-docs/pull/491",
    summary: "Correct a code example in the developer docs",
    mergedAt: "2024-07-03T06:40:18Z",
  },
];
