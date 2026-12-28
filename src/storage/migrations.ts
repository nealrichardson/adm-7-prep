import { defaultState, SCHEMA_VERSION, type State, type UnitProgress } from "./schema";

/**
 * Turn whatever is in localStorage into a valid current-schema State.
 * Unknown/corrupt data yields a fresh state. Missing fields (added in later
 * versions of the same schema) are filled from defaults.
 * When the schema changes, bump SCHEMA_VERSION and add a step here: v1 → v2 → …
 */
export function migrate(raw: unknown): State {
  if (!raw || typeof raw !== "object") return defaultState();
  const data = raw as Record<string, unknown>;
  if (data.schema !== SCHEMA_VERSION) return defaultState();

  const base = defaultState();
  const s = data as Partial<State>;
  return {
    ...base,
    ...s,
    xp: { ...base.xp, ...s.xp },
    streak: { ...base.streak, ...s.streak },
    settings: { ...base.settings, ...s.settings },
    reports: s.reports ?? [],
    units: Object.fromEntries(
      // `lessonSeen` belonged to the first lesson flow. Drop it from older saves.
      Object.entries(s.units ?? {}).map(([k, { lessonSeen: _, ...u }]: [string, UnitProgress & { lessonSeen?: boolean }]) => [
        k,
        {
          ...u,
          recent: u.recent ?? [],
          lessons: u.lessons ?? {},
          sinceQuiz: u.sinceQuiz ?? 0,
          quizPassed: u.quizPassed ?? false,
        },
      ]),
    ),
  };
}
