import { describe, expect, it } from "vitest";
import { defaultState } from "../src/storage/schema";
import {
  addXp,
  displayStreak,
  ensureUnits,
  finishCheck,
  finishReview,
  isReady,
  recordAnswer,
  targetDifficulty,
  unitProgress,
} from "../src/engine/progress";
import { mkProblem } from "./fixtures";

const today = "2026-12-13";

describe("readiness", () => {
  it("needs 9 of the last 10 correct including a DOK 2+ problem", () => {
    const s = defaultState();
    ensureUnits(s, [4, 5]);
    for (let i = 0; i < 9; i++) recordAnswer(s, mkProblem("NC.7.EE.1", i, 1), true, { mode: "practice", unitId: 4, today });
    expect(isReady(unitProgress(s, 4))).toBe(false); // only 9 attempts
    recordAnswer(s, mkProblem("NC.7.EE.1", 9, 1), false, { mode: "practice", unitId: 4, today });
    expect(isReady(unitProgress(s, 4))).toBe(false); // 9/10 but no DOK 2
    recordAnswer(s, mkProblem("NC.7.EE.1", 10, 2), true, { mode: "practice", unitId: 4, today });
    expect(isReady(unitProgress(s, 4))).toBe(true);
    recordAnswer(s, mkProblem("NC.7.EE.1", 11, 1), false, { mode: "practice", unitId: 4, today });
    expect(isReady(unitProgress(s, 4))).toBe(false); // 8/10
  });

  it("only practice answers count toward readiness", () => {
    const s = defaultState();
    for (let i = 0; i < 10; i++) recordAnswer(s, mkProblem("NC.7.EE.1", i, 2), true, { mode: "review", unitId: 4, today });
    expect(unitProgress(s, 4).recent).toHaveLength(0);
    expect(s.standards["NC.7.EE.1"]!.attempts).toBe(10);
  });
});

describe("lesson checks", () => {
  const lesson = { mode: "lesson", today } as const;

  it("earn XP toward the daily goal and streak, without touching mastery", () => {
    const s = defaultState();
    ensureUnits(s, [4, 5]);
    const { units, standards, problems } = structuredClone(s);
    for (let i = 0; i < 4; i++) expect(recordAnswer(s, null, true, lesson)).toBe(10);
    expect(s.streak.current).toBe(0);
    recordAnswer(s, null, true, lesson);
    expect(s.xp).toEqual({ total: 50, byDay: { [today]: 50 } });
    expect(s.streak.current).toBe(1);
    expect({ units: s.units, standards: s.standards, problems: s.problems }).toEqual({ units, standards, problems });
  });

  it("earn nothing for a wrong answer", () => {
    const s = defaultState();
    expect(recordAnswer(s, null, false, lesson)).toBe(0);
    expect(s).toEqual(defaultState());
  });
});

describe("mastery ewma", () => {
  it("moves toward 1 with correct answers and toward 0 with misses", () => {
    const s = defaultState();
    recordAnswer(s, mkProblem("NC.7.EE.1", 1), true, { mode: "practice", unitId: 4, today });
    expect(s.standards["NC.7.EE.1"]!.ewma).toBeCloseTo(0.65);
    recordAnswer(s, mkProblem("NC.7.EE.1", 2), false, { mode: "practice", unitId: 4, today });
    expect(s.standards["NC.7.EE.1"]!.ewma).toBeCloseTo(0.455);
  });
});

describe("target difficulty", () => {
  it("climbs after two right in a row and drops after a miss", () => {
    const s = defaultState();
    const up = unitProgress(s, 4);
    expect(targetDifficulty(up)).toBe(1);
    const push = (correct: boolean) =>
      up.recent.push({ pid: "x", standard: "NC.7.EE.1", correct, difficulty: 1 });
    push(true);
    push(true);
    expect(targetDifficulty(up)).toBe(2);
    push(true);
    push(true);
    expect(targetDifficulty(up)).toBe(3);
    push(false);
    expect(targetDifficulty(up)).toBe(2);
  });
});

describe("xp and streak", () => {
  it("extends the streak once per day when the daily goal is met", () => {
    const s = defaultState();
    addXp(s, 40, "2026-12-10");
    expect(s.streak.current).toBe(0);
    addXp(s, 10, "2026-12-10");
    expect(s.streak.current).toBe(1);
    addXp(s, 100, "2026-12-10");
    expect(s.streak.current).toBe(1);
    addXp(s, 50, "2026-12-11");
    expect(s.streak.current).toBe(2);
    expect(displayStreak(s, "2026-12-12")).toBe(2); // still alive until the day ends
    expect(displayStreak(s, "2026-12-13")).toBe(0); // missed the 12th
    addXp(s, 50, "2026-12-13");
    expect(s.streak.current).toBe(1);
    expect(s.streak.longest).toBe(2);
  });

  it("handles month boundaries", () => {
    const s = defaultState();
    addXp(s, 50, "2026-11-30");
    addXp(s, 50, "2026-12-01");
    expect(s.streak.current).toBe(2);
  });
});

describe("unit lifecycle", () => {
  it("opens units released behind the student without moving them or touching their progress", () => {
    const s = defaultState();
    ensureUnits(s, [4, 9]);
    finishCheck(s, 4, 10, [4, 9], today);
    unitProgress(s, 9).sinceQuiz = 6;
    ensureUnits(s, [1, 4, 5, 9, 11]);
    expect([1, 4, 5, 9, 11].map((id) => s.units[id]!.status)).toEqual(["open", "mastered", "open", "open", "locked"]);
    expect(s.currentUnit).toBe(9);
    expect(s.units[9]!.sinceQuiz).toBe(6);
  });

  it("a new student starts with only the first unit open", () => {
    const s = defaultState();
    ensureUnits(s, [1, 2, 4]);
    expect([1, 2, 4].map((id) => s.units[id]!.status)).toEqual(["open", "locked", "locked"]);
    expect(s.currentUnit).toBe(1);
  });

  it("opens the first unit and advances on a passed check", () => {
    const s = defaultState();
    ensureUnits(s, [4, 5]);
    expect(s.units[4]!.status).toBe("open");
    expect(s.units[5]!.status).toBe("locked");
    expect(s.currentUnit).toBe(4);

    expect(finishCheck(s, 4, 8, [4, 5], today).passed).toBe(false);
    expect(s.units[4]!.status).toBe("open");
    expect(s.units[4]!.bestCheck).toBe(8);

    const r = finishCheck(s, 4, 9, [4, 5], today);
    expect(r).toEqual({ passed: true, nextUnit: 5 });
    expect(s.units[4]!.status).toBe("mastered");
    expect(s.units[5]!.status).toBe("open");
    expect(s.currentUnit).toBe(5);
    expect(s.pendingReview).toBe(4);
  });

  it("flags an earlier unit for review when its standard is weak, and restores it on readiness", () => {
    const s = defaultState();
    ensureUnits(s, [4, 5]);
    finishCheck(s, 4, 10, [4, 5], today);
    for (let i = 0; i < 3; i++) recordAnswer(s, mkProblem("NC.7.EE.1", i), false, { mode: "review", today });
    const flagged = finishReview(
      s,
      [{ id: 4, standards: ["NC.7.EE.1", "NC.7.EE.2"] }, { id: 5, standards: ["NC.7.EE.3"] }],
      ["NC.7.EE.1", "NC.7.EE.3"],
      5,
      today,
    );
    expect(flagged).toEqual([4]);
    expect(s.units[4]!.status).toBe("review");

    for (let i = 0; i < 10; i++)
      recordAnswer(s, mkProblem("NC.7.EE.1", i, 2), true, { mode: "practice", unitId: 4, today });
    expect(s.units[4]!.status).toBe("mastered");
  });
});
