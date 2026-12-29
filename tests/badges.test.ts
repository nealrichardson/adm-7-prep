import { describe, expect, it } from "vitest";
import { BADGES } from "../src/content/badges";
import { UNIT_META } from "../src/content/units";
import { awardBadges, badgeNames, listedBadges, unawardedBadges } from "../src/engine/badges";
import { finishCheck, recordAnswer, unitProgress } from "../src/engine/progress";
import { defaultState, type State } from "../src/storage/schema";
import { mkProblem } from "./fixtures";

const today = "2026-12-28";
const met = (s: State) => unawardedBadges(s, BADGES).map((b) => b.id);
const answer = (s: State, correct: boolean, mode: "practice" | "check" | "review" = "review") =>
  recordAnswer(s, mkProblem("NC.7.EE.1", 1, 2), correct, { mode, unitId: 4, today });

describe("badge requirements", () => {
  it("a new student has none, and ids are unique", () => {
    expect(met(defaultState())).toEqual([]);
    expect(new Set(BADGES.map((b) => b.id)).size).toBe(BADGES.length);
  });

  it("unit: mastered, or mastered before it slipped", () => {
    const s = defaultState();
    unitProgress(s, 4).status = "open";
    expect(met(s)).toEqual([]);
    s.units[4]!.status = "mastered";
    expect(met(s)).toEqual(["unit-4"]);
    s.units[4]!.status = "review";
    expect(met(s)).toEqual(["unit-4"]);
  });

  it("part: every unit in it", () => {
    const s = defaultState();
    for (const id of [4, 5]) unitProgress(s, id).status = "mastered";
    expect(met(s)).not.toContain("part-B");
    unitProgress(s, 6).status = "mastered";
    expect(met(s)).toEqual(["part-B", "unit-4", "unit-5", "unit-6"]);
  });

  it("streaks: 3, 7 and 30 days, by the longest streak", () => {
    const at = (longest: number) => {
      const s = defaultState();
      s.streak.longest = longest;
      return met(s);
    };
    expect(at(2)).toEqual([]);
    expect(at(3)).toEqual(["streak-3"]);
    expect(at(7)).toEqual(["streak-3", "streak-7"]);
    expect(at(29)).toEqual(["streak-3", "streak-7"]);
    expect(at(30)).toEqual(["streak-3", "streak-7", "streak-30"]);
  });

  it("perfect run: 10 right in a row, in any kind of quiz but not lessons", () => {
    const s = defaultState();
    for (let i = 0; i < 9; i++) answer(s, true);
    recordAnswer(s, null, true, { mode: "lesson", today });
    expect(met(s)).toEqual([]);
    answer(s, false);
    for (let i = 0; i < 9; i++) answer(s, true, "check");
    expect(met(s)).toEqual([]);
    recordAnswer(s, null, false, { mode: "lesson", today }); // a lesson miss doesn't end it either
    answer(s, true, "practice");
    expect(met(s)).toEqual(["perfect-run"]);
    answer(s, false);
    expect(met(s)).toEqual(["perfect-run"]);
  });

  it("comeback: practicing a unit out of review", () => {
    const s = defaultState();
    unitProgress(s, 4).status = "review";
    for (let i = 0; i < 9; i++) answer(s, true, "practice");
    expect(s.comebacks).toBe(0);
    answer(s, true, "practice");
    expect(s.units[4]!.status).toBe("mastered");
    expect(s.comebacks).toBe(1);
    expect(met(s)).toContain("comeback");
  });

  it("comeback: passing the unit check again, but not a first pass or a repeat", () => {
    const s = defaultState();
    finishCheck(s, 4, 9, [4], today);
    finishCheck(s, 4, 10, [4], today);
    expect(s.comebacks).toBe(0);
    s.units[4]!.status = "review";
    finishCheck(s, 4, 8, [4], today);
    expect(s.comebacks).toBe(0);
    finishCheck(s, 4, 9, [4], today);
    expect(s.comebacks).toBe(1);
  });

  it("exam: 90% or better, whatever the scale of the score", () => {
    const exam = (right: number, asked: number, score: number) => {
      const s = defaultState();
      s.exams = [{ date: today, score, byStandard: { "NC.7.EE.1": [right - 1, asked - 2], "NC.7.EE.2": [1, 2] } }];
      return met(s);
    };
    for (const score of [41, 91, 0.91]) expect(exam(41, 45, score)).toEqual(["exam-80"]);
    for (const score of [40, 89, 0.89]) expect(exam(40, 45, score)).toEqual([]);
    const s = defaultState();
    s.exams = [{ date: today, score: 100, byStandard: {} }];
    expect(met(s)).toEqual([]);
  });

  it("exam: one good one is enough", () => {
    const s = defaultState();
    s.exams = [
      { date: today, score: 9, byStandard: { "NC.7.EE.1": [9, 10] } },
      { date: today, score: 1, byStandard: { "NC.7.EE.1": [1, 10] } },
    ];
    expect(met(s)).toEqual(["exam-80"]);
  });
});

describe("awarding", () => {
  it("records the day and queues the news once, and never takes a badge away", () => {
    const s = defaultState();
    unitProgress(s, 4).status = "mastered";
    awardBadges(s, BADGES, today);
    expect(s.badges).toEqual({ "unit-4": today });
    expect(s.news.badges).toEqual(["unit-4"]);

    s.news.badges = [];
    s.units[4]!.status = "open";
    awardBadges(s, BADGES, "2026-12-29");
    expect(s.badges).toEqual({ "unit-4": today });
    expect(s.news.badges).toEqual([]);
  });
});

describe("badge list", () => {
  it("leaves out units that aren't available and their parts, unless already earned", () => {
    const ids = (s: State) => listedBadges(s, BADGES, UNIT_META, [4, 5, 6, 7]).map((b) => b.id);
    const s = defaultState();
    expect(ids(s)).toEqual([
      "streak-3",
      "streak-7",
      "streak-30",
      "perfect-run",
      "comeback",
      "exam-80",
      "part-B",
      "unit-4",
      "unit-5",
      "unit-6",
      "unit-7",
    ]);
    s.badges = { "unit-9": today };
    expect(ids(s)).toContain("unit-9");
  });

  it("joins names, shortening a long list", () => {
    expect(badgeNames(["A"])).toBe("A");
    expect(badgeNames(["A", "B"])).toBe("A and B");
    expect(badgeNames(["A", "B", "C"])).toBe("A, B and C");
    expect(badgeNames(["A", "B", "C", "D", "E"])).toBe("A, B, C and 2 more");
    expect(badgeNames([])).toBe("");
  });
});
