/**
 * Badges. Each one is worked out from the saved state, so a student with
 * progress from before badges existed gets the ones they've already earned,
 * and nothing needs to be called when a check, quiz or exam finishes.
 * A badge is never taken away.
 */
import type { State } from "../storage/schema";
import type { Day } from "./dates";

/** Right answers in a row for the perfect-run badge. */
export const PERFECT_RUN = 10;
export const EXAM_BADGE_PERCENT = 80;
export const STREAK_BADGES = [3, 7, 30];

export type BadgeUnit = { id: number; part: string; title: string };
export type Badge = {
  id: string;
  group: "skill" | "part" | "unit";
  icon: string;
  name: string;
  /** How to earn it. */
  how: string;
  /** Whether the state meets the requirement right now. */
  met: (state: State) => boolean;
};

/** A unit "in review" was mastered before it slipped. */
const wasMastered = (state: State, unitId: number) => ["mastered", "review"].includes(state.units[unitId]?.status ?? "");

/** Every badge. `units` must be all the units in the course: a part with units still to come isn't complete. */
export function allBadges(units: BadgeUnit[], partNames: Record<string, string>): Badge[] {
  const parts = [...new Set(units.map((u) => u.part))];
  return [
    ...STREAK_BADGES.map(
      (n): Badge => ({
        id: `streak-${n}`,
        group: "skill",
        icon: "🔥",
        name: `${n}-day streak`,
        how: `Meet your daily goal and build a ${n}-day streak`,
        met: (s) => s.streak.longest >= n,
      }),
    ),
    {
      id: "perfect-run",
      group: "skill",
      icon: "🎯",
      name: "Perfect run",
      how: `Get ${PERFECT_RUN} questions right in a row (lesson questions don't count)`,
      met: (s) => s.answerRun.best >= PERFECT_RUN,
    },
    {
      id: "comeback",
      group: "skill",
      icon: "💪",
      name: "Comeback",
      how: `Master a unit again after it says "Needs review"`,
      met: (s) => s.comebacks > 0,
    },
    {
      id: "exam-80",
      group: "skill",
      icon: "🏆",
      name: "Exam ace",
      how: `Score ${EXAM_BADGE_PERCENT}% or better on a mock exam`,
      met: (s) => s.exams.some(examPassed),
    },
    ...parts.map(
      (part): Badge => ({
        id: `part-${part}`,
        group: "part",
        icon: "⭐",
        name: `Part ${part} complete`,
        how: `Master every unit in ${partNames[part] ?? `Part ${part}`}`,
        met: (s) => units.every((u) => u.part !== part || wasMastered(s, u.id)),
      }),
    ),
    ...units.map(
      (u): Badge => ({
        id: `unit-${u.id}`,
        group: "unit",
        icon: "🏅",
        name: `Unit ${u.id} mastered`,
        how: u.title,
        met: (s) => wasMastered(s, u.id),
      }),
    ),
  ];
}

/** From the [right, asked] counts, so it doesn't depend on how `score` is scaled or rounded. */
function examPassed(exam: State["exams"][number]): boolean {
  const counts = Object.values(exam.byStandard).filter((c) => c !== undefined);
  const right = counts.reduce((n, [r]) => n + r, 0);
  const asked = counts.reduce((n, [, a]) => n + a, 0);
  return asked > 0 && right * 100 >= EXAM_BADGE_PERCENT * asked;
}

/** Badges earned but not recorded yet. */
export function unawardedBadges(state: State, badges: Badge[]): Badge[] {
  return badges.filter((b) => !(b.id in state.badges) && b.met(state));
}

/** Record newly earned badges, and queue them to be shown to the student. */
export function awardBadges(state: State, badges: Badge[], today: Day): void {
  for (const b of unawardedBadges(state, badges)) {
    state.badges[b.id] = today;
    state.news.badges.push(b.id);
  }
}

/** Badges to list on the Badges screen: ones already earned, and ones that can be earned with the units available. */
export function listedBadges(state: State, badges: Badge[], units: BadgeUnit[], availableIds: number[]): Badge[] {
  const missing = units.filter((u) => !availableIds.includes(u.id));
  const unavailable = new Set(missing.flatMap((u) => [`unit-${u.id}`, `part-${u.part}`]));
  return badges.filter((b) => b.id in state.badges || !unavailable.has(b.id));
}

/** Track right answers in a row. */
export function countRun(state: State, correct: boolean): void {
  const run = state.answerRun;
  run.current = correct ? run.current + 1 : 0;
  run.best = Math.max(run.best, run.current);
}

/** "Unit 4 mastered, 3-day streak and 5 more". */
export function badgeNames(names: string[], max = 3): string {
  if (names.length > max) return `${names.slice(0, max).join(", ")} and ${names.length - max} more`;
  return names.length < 2 ? names.join("") : `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]!}`;
}
