import type { StaticImageData } from "next/image";

import meowfi from "@/assets/meowfi.webp";
import sysmon from "@/assets/sysmon.webp";

type Project = {
  name: string;
  description: string;
  tech: string[];
  /** The GitHub repository. */
  code: string;
  /** An extra link, such as a demo or download. */
  link?: { label: string; href: string };
};

export type FeaturedProject = Project & {
  colour: "yellow" | "orange" | "blue" | "red";
  inProgress?: boolean;
  /** What to show at the top of the card: a screenshot or terminal text. */
  preview:
    | { image: StaticImageData; alt: string }
    | {
        terminal: {
          type: "comment" | "command" | "text" | "error";
          text: string;
        }[];
      };
};

export const featuredProjects: FeaturedProject[] = [
  {
    name: "Kivo",
    description:
      "An API client for the terminal. Requests are saved as YAML files inside your project, so they're versioned and shared along with the code.",
    tech: ["Rust", "Tokio", "clap"],
    code: "https://github.com/ajaythxkur/kivo-cli",
    link: {
      label: "Download",
      href: "https://github.com/ajaythxkur/kivo-cli/releases/latest",
    },
    colour: "yellow",
    preview: {
      terminal: [
        { type: "comment", text: "# collections/objects.yaml" },
        {
          type: "text",
          text: "name: objects\ncommands:\n  get:\n    method: GET\n    path: /objects/{id}",
        },
        { type: "command", text: "kivo objects get --id 7" },
      ],
    },
  },
  {
    name: "Mini Router",
    description:
      "An API gateway where AI agents find and call tools. Each tool is one small config file, so adding another takes no new code.",
    tech: ["Rust", "Axum", "Tokio"],
    code: "https://github.com/ajaythxkur/mini-router",
    colour: "orange",
    inProgress: true,
    preview: {
      terminal: [
        { type: "comment", text: "# bad input is caught before any API call" },
        {
          type: "command",
          text: `cargo run -- run open-meteo#forecast '{"latitude":500,"longitude":77.2}'`,
        },
        {
          type: "error",
          text: "error: invalid input: /latitude: 500 is greater than the maximum of 90",
        },
      ],
    },
  },
  {
    name: "Sysmon",
    description:
      "A live system monitor for the terminal that shows CPU, memory, network and processes. Runs on Linux, macOS and Windows.",
    tech: ["Rust", "Ratatui"],
    code: "https://github.com/ajaythxkur/sysmon",
    link: {
      label: "Download",
      href: "https://github.com/ajaythxkur/sysmon/releases/latest",
    },
    colour: "blue",
    preview: {
      image: sysmon,
      alt: "Sysmon in a terminal, with bars for each CPU core and a list of processes",
    },
  },
  {
    name: "MeowFi",
    description:
      "A lending marketplace for NFTs. Borrowers use an NFT as collateral for a loan, and lenders earn interest.",
    tech: ["Move", "Next.js", "TypeScript"],
    code: "https://github.com/ajaythxkur/nft-lending-marketplace",
    link: { label: "Watch demo", href: "https://youtu.be/n_O28LvNU1I" },
    colour: "red",
    preview: {
      image: meowfi,
      alt: "MeowFi home page with buttons to get a loan or to lend",
    },
  },
];

export const otherProjects: Project[] = [
  {
    name: "Supra Indexer SDK",
    description:
      "A Rust SDK for building blockchain indexers. It fetches events in batches, passes them to your code and can save its progress.",
    tech: ["Rust", "Tokio"],
    code: "https://github.com/ajaythxkur/supra-indexer-processor-sdk",
  },
  {
    name: "Move CLI API",
    description:
      "A REST API that makes command-line tools for the Move language available over HTTP.",
    tech: ["TypeScript", "Node.js", "Express"],
    code: "https://github.com/ajaythxkur/move-cli-utils-api",
  },
];
