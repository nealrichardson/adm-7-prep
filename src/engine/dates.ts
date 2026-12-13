/** Calendar days in the browser's LOCAL time zone, as "YYYY-MM-DD". Never UTC. */
export type Day = string;

export function localDay(date: Date = new Date()): Day {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

/** Shift a day by n calendar days (DST-safe: works at local noon). */
export function addDays(day: Day, n: number): Day {
  const [y, m, d] = day.split("-").map(Number) as [number, number, number];
  return localDay(new Date(y, m - 1, d + n, 12));
}

/** Whole days from a to b (b − a). */
export function daysBetween(a: Day, b: Day): number {
  const [ay, am, ad] = a.split("-").map(Number) as [number, number, number];
  const [by, bm, bd] = b.split("-").map(Number) as [number, number, number];
  return Math.round((Date.UTC(by, bm - 1, bd) - Date.UTC(ay, am - 1, ad)) / 86_400_000);
}
