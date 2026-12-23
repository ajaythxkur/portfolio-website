"use client";

import { useSyncExternalStore } from "react";

function subscribe(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  window.addEventListener("resize", onChange);
  return () => {
    window.removeEventListener("scroll", onChange);
    window.removeEventListener("resize", onChange);
  };
}

function findActiveSection(ids: string[]) {
  const sections = ids
    .map((id) => document.getElementById(id))
    .filter((element) => element !== null);

  // The last section can be too short to reach the reading line.
  const atPageEnd =
    window.scrollY > 0 &&
    window.innerHeight + window.scrollY >=
      document.documentElement.scrollHeight - 2;
  if (atPageEnd) return sections.at(-1)?.id ?? null;

  const readingLine = window.innerHeight * 0.4;
  return (
    sections.findLast(
      (section) => section.getBoundingClientRect().top <= readingLine,
    )?.id ?? null
  );
}

/** Returns the id of the section being read, or null if the page has none. */
export function useActiveSection(ids: string[]) {
  return useSyncExternalStore(
    subscribe,
    () => findActiveSection(ids),
    () => null,
  );
}
