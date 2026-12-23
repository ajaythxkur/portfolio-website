const monthAndYear = new Intl.DateTimeFormat("en-GB", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

/** "2025-05" or a full ISO date becomes "May 2025". */
export function formatMonth(date: string) {
  return monthAndYear.format(new Date(date));
}
