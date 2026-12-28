import { PERFECT_RUN } from "../engine/badges";
import { daysBetween, localDay, type Day } from "../engine/dates";
import { FREEZE_EVERY, MAX_FREEZES } from "../engine/streak";
import { defaultState, SCHEMA_VERSION, type State, type UnitProgress } from "./schema";

/**
 * Turn whatever is in localStorage into a valid current-schema State.
 * Unknown/corrupt data yields a fresh state. Missing fields (added in later
 * versions of the same schema) are filled from defaults.
 * When the schema changes, bump SCHEMA_VERSION and add a step here: v1 → v2 → …
 */
export function migrate(raw: unknown, today: Day = localDay()): State {
  if (!raw || typeof raw !== "object") return defaultState();
  const data = raw as Record<string, unknown>;
  if (data.schema !== SCHEMA_VERSION) return defaultState();

  const base = defaultState();
  const s = data as Partial<State>;
  return {
    ...base,
    ...s,
    xp: { ...base.xp, ...s.xp },
    streak: { ...base.streak, freezes: pastFreezes(s, today), ...s.streak },
    answerRun: s.answerRun ?? { current: 0, best: pastPerfectRun(s) ? PERFECT_RUN : 0 },
    news: { ...base.news, ...s.news },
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

/** Saves from before freezes get the ones their streak has already earned, unless that streak had ended by then. */
function pastFreezes({ streak }: Partial<State>, today: Day): number {
  if (!streak?.lastDay || daysBetween(streak.lastDay, today) > 1) return 0;
  return Math.min(MAX_FREEZES, Math.floor(streak.current / FREEZE_EVERY));
}

/** Saves from before runs were counted: a perfect unit check, or 10 right in a row in a unit's practice. */
function pastPerfectRun(s: Partial<State>): boolean {
  return Object.values(s.units ?? {}).some(
    (u) => (u.bestCheck ?? 0) >= PERFECT_RUN || ((u.recent?.length ?? 0) >= PERFECT_RUN && u.recent.every((a) => a.correct)),
  );
}
