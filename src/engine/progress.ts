/**
 * Pure state transitions for the learning loop: mastery, readiness, XP, streak,
 * and unit status. Every function mutates the State it is given (call inside
 * store.update) and takes `today` explicitly so it is testable.
 */
import type { State, UnitProgress, PracticeAttempt } from "../storage/schema";
import type { Problem, StandardCode } from "./types";
import { addDays, type Day } from "./dates";

export const EWMA_ALPHA = 0.3;
export const EWMA_PRIOR = 0.5;
export const READY_WINDOW = 10;
export const READY_MIN_CORRECT = 9;
/** Questions in one practice session. */
export const PRACTICE_LENGTH = 10;
export const CHECK_LENGTH = 10;
export const CHECK_PASS = 9;
export const REVIEW_LENGTH = 10;
/** An earlier unit drops to "review" if any of its standards falls below this after a review quiz. */
export const REVIEW_THRESHOLD = 0.6;
export const MAX_PROBLEM_RECORDS = 3000;

export const XP = {
  correct: 10,
  checkPassed: 50,
  reviewFinished: 20,
} as const;

export type Mode = "practice" | "check" | "review" | "lesson";

export function unitProgress(state: State, unitId: number): UnitProgress {
  return (state.units[unitId] ??= {
    status: "locked",
    lessonSeen: false,
    recent: [],
    lessons: {},
    sinceQuiz: 0,
    quizPassed: false,
  });
}

/**
 * Make sure every available unit has progress; open the first one if nothing is
 * open yet, open any locked unit the student is already past, and point currentUnit at a real unit.
 */
export function ensureUnits(state: State, unitIds: number[]): void {
  if (unitIds.length === 0) return;
  for (const id of unitIds) unitProgress(state, id);
  const anyUnlocked = unitIds.some((id) => state.units[id]!.status !== "locked");
  if (!anyUnlocked) state.units[unitIds[0]!]!.status = "open";
  // A unit released after the student moved past its place would otherwise stay locked for good.
  const furthest = unitIds.findLastIndex((id) => state.units[id]!.status !== "locked");
  for (const id of unitIds.slice(0, furthest)) if (state.units[id]!.status === "locked") state.units[id]!.status = "open";
  if (!unitIds.includes(state.currentUnit)) {
    state.currentUnit =
      unitIds.find((id) => state.units[id]!.status === "open" || state.units[id]!.status === "review") ??
      unitIds.find((id) => state.units[id]!.status !== "mastered") ??
      unitIds[unitIds.length - 1]!;
  }
}

/**
 * Record one answered problem. Returns XP earned. Lesson checks have no id or
 * standard, so they pass `null`: they earn XP but never affect mastery.
 */
export function recordAnswer(state: State, problem: null, correct: boolean, opts: { mode: "lesson"; today: Day }): number;
export function recordAnswer(
  state: State,
  problem: Problem,
  correct: boolean,
  opts: { mode: Exclude<Mode, "lesson">; unitId?: number; today: Day },
): number;
export function recordAnswer(
  state: State,
  problem: Problem | null,
  correct: boolean,
  opts: { mode: Mode; unitId?: number; today: Day },
): number {
  const { today } = opts;
  if (problem) {
    const sp = (state.standards[problem.standard] ??= {
      ewma: EWMA_PRIOR,
      attempts: 0,
      correct: 0,
      lastSeen: today,
    });
    sp.ewma = EWMA_ALPHA * (correct ? 1 : 0) + (1 - EWMA_ALPHA) * sp.ewma;
    sp.attempts += 1;
    sp.correct += correct ? 1 : 0;
    sp.lastSeen = today;

    const pp = (state.problems[problem.id] ??= { seen: 0, correct: 0, lastSeen: today });
    pp.seen += 1;
    pp.correct += correct ? 1 : 0;
    pp.lastSeen = today;
    pruneProblems(state);
  }

  if (problem && opts.mode === "practice" && opts.unitId !== undefined) {
    const up = unitProgress(state, opts.unitId);
    const attempt: PracticeAttempt = {
      pid: problem.id,
      standard: problem.standard,
      correct,
      difficulty: problem.difficulty,
    };
    up.recent = [...up.recent, attempt].slice(-READY_WINDOW);
    // Comeback: a unit flagged for review is restored once the student is ready again.
    if (up.status === "review" && isReady(up)) up.status = "mastered";
  }

  const earned = correct ? XP.correct : 0;
  addXp(state, earned, today);
  return earned;
}

function pruneProblems(state: State): void {
  const ids = Object.keys(state.problems);
  if (ids.length <= MAX_PROBLEM_RECORDS) return;
  ids
    .sort((a, b) => state.problems[a]!.lastSeen.localeCompare(state.problems[b]!.lastSeen))
    .slice(0, ids.length - MAX_PROBLEM_RECORDS)
    .forEach((id) => delete state.problems[id]);
}

/** Ready for the unit check: ≥9 of the last 10 practice answers right, at least one DOK ≥ 2. */
export function isReady(up: UnitProgress): boolean {
  const r = up.recent.slice(-READY_WINDOW);
  return (
    r.length >= READY_WINDOW &&
    r.filter((a) => a.correct).length >= READY_MIN_CORRECT &&
    r.some((a) => a.difficulty >= 2)
  );
}

/** Target DOK for the next practice problem: climb after 2 right in a row, drop after a miss. */
export function targetDifficulty(up: UnitProgress): 1 | 2 | 3 {
  let level = 1;
  let run = 0;
  for (const a of up.recent) {
    if (a.correct) {
      run += 1;
      if (run >= 2) {
        level = Math.min(3, level + 1);
        run = 0;
      }
    } else {
      level = Math.max(1, level - 1);
      run = 0;
    }
  }
  return level as 1 | 2 | 3;
}

export function addXp(state: State, amount: number, today: Day): void {
  if (amount <= 0) return;
  state.xp.total += amount;
  state.xp.byDay[today] = (state.xp.byDay[today] ?? 0) + amount;
  // Keep ~2 months of daily history.
  const cutoff = addDays(today, -60);
  for (const day of Object.keys(state.xp.byDay)) if (day < cutoff) delete state.xp.byDay[day];

  const s = state.streak;
  if (state.xp.byDay[today]! >= state.settings.dailyGoal && s.lastDay !== today) {
    s.current = s.lastDay === addDays(today, -1) ? s.current + 1 : 1;
    s.longest = Math.max(s.longest, s.current);
    s.lastDay = today;
  }
}

/** Streak as the student should see it today (0 if a day was missed). */
export function displayStreak(state: State, today: Day): number {
  const { lastDay, current } = state.streak;
  return lastDay === today || lastDay === addDays(today, -1) ? current : 0;
}

export function xpToday(state: State, today: Day): number {
  return state.xp.byDay[today] ?? 0;
}

/**
 * Record a finished unit check. On a pass: mark mastered, open the next unit,
 * advance currentUnit, and queue the review quiz.
 */
export function finishCheck(
  state: State,
  unitId: number,
  score: number,
  orderedUnitIds: number[],
  today: Day,
): { passed: boolean; nextUnit: number | null } {
  const up = unitProgress(state, unitId);
  up.bestCheck = Math.max(up.bestCheck ?? 0, score);
  const passed = score >= CHECK_PASS;
  if (!passed) return { passed, nextUnit: null };

  up.status = "mastered";
  addXp(state, XP.checkPassed, today);
  const idx = orderedUnitIds.indexOf(unitId);
  const nextUnit = orderedUnitIds[idx + 1] ?? null;
  if (nextUnit !== null) {
    const np = unitProgress(state, nextUnit);
    if (np.status === "locked") np.status = "open";
    if (state.currentUnit === unitId) state.currentUnit = nextUnit;
  }
  state.pendingReview = unitId;
  return { passed, nextUnit };
}

/**
 * After a mixed review quiz: any earlier mastered unit with a standard now below
 * REVIEW_THRESHOLD goes back to "review". Returns the unit ids that were flagged.
 */
export function finishReview(
  state: State,
  units: { id: number; standards: StandardCode[] }[],
  quizStandards: StandardCode[],
  justFinishedUnit: number | null,
  today: Day,
): number[] {
  addXp(state, XP.reviewFinished, today);
  if (state.pendingReview === justFinishedUnit) state.pendingReview = null;
  const flagged: number[] = [];
  for (const u of units) {
    if (u.id === justFinishedUnit) continue;
    const up = state.units[u.id];
    if (!up || up.status !== "mastered") continue;
    const weak = u.standards.some(
      (s) => quizStandards.includes(s) && (state.standards[s]?.ewma ?? 1) < REVIEW_THRESHOLD,
    );
    if (weak) {
      up.status = "review";
      // Require fresh evidence before restoring "mastered".
      up.recent = [];
      flagged.push(u.id);
    }
  }
  return flagged;
}
