export type Role = {
  company: string;
  title: string;
  /** Year and month, such as "2025-05". */
  start: string;
  /** Leave out for a current role; it then shows "Present". */
  end?: string;
  /** A short remark shown after the dates. */
  note?: string;
  points: string[];
};

/** Newest first. */
export const roles: Role[] = [
  {
    company: "Metanect",
    title: "Co-founder and software engineer",
    start: "2025-05",
    note: "On pause",
    points: [
      "Co-founded an early-stage startup and shipped a full-stack product with around 500 users.",
      "Worked with two clients, and built and maintained the backend systems, APIs and frontends.",
    ],
  },
  {
    company: "Independent",
    title: "Blockchain engineer",
    start: "2024-06",
    end: "2025-04",
    points: [
      "Wrote smart contracts in Move, Solidity and Rust with Anchor.",
      "Built an indexer SDK in async Rust that turns blockchain events into usable data.",
      "Built REST APIs for blockchain data with Node.js and TypeScript.",
    ],
  },
  {
    company: "Eminence Technology",
    title: "Full-stack developer",
    start: "2023-07",
    end: "2024-05",
    points: [
      "Developed a production web application with Next.js, React and TypeScript.",
      "Built reusable frontend components and connected them to REST APIs.",
    ],
  },
  {
    company: "LBM Solutions",
    title: "Full-stack developer",
    start: "2022-08",
    end: "2023-06",
    points: [
      "Worked on three web projects with React, Node.js and TypeScript.",
      "Developed REST APIs and connected the frontends to them.",
    ],
  },
  {
    company: "Kynet Web Solutions",
    title: "Web developer",
    start: "2021-10",
    end: "2022-07",
    points: [
      "Built two responsive web projects for clients, handling the frontend and the interface.",
    ],
  },
];

export const awards = [
  { title: "Runner-up", detail: "Supra Movers Hackathon, 2024" },
  { title: "5th place", detail: "Aptos Code Collision Hackathon, 2024" },
];

export const education = [
  {
    title: "Master of Computer Applications",
    detail: "Chandigarh University, 2024 to 2026",
  },
  {
    title: "Bachelor of Computer Applications",
    detail: "Vallabh Government College Mandi, 2018 to 2021",
  },
];
