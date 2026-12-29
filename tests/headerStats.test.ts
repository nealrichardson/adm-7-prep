import { describe, expect, it } from "vitest";
import { headerStats } from "../src/engine/headerStats";
import { addXp, recordAnswer } from "../src/engine/progress";
import { defaultState, type State } from "../src/storage/schema";
import { mkProblem } from "./fixtures";

const today = "2026-12-13";

function stateWith(xp: number): State {
  const s = defaultState();
  s.units[4] = { status: "open", recent: [], lessons: {}, sinceQuiz: 0, quizPassed: true };
  addXp(s, xp, today);
  return s;
}

describe("headerStats", () => {
  it("shows today's XP against the goal", () => {
    expect(headerStats(stateWith(20), null, today)).toEqual({ streak: 0, xp: 20, goal: 50, percent: 40, goalMet: false, newBadges: 0 });
  });

  it("stops the bar at 100% and counts the day once the goal is met", () => {
    expect(headerStats(stateWith(80), null, today)).toMatchObject({ streak: 1, xp: 80, percent: 100, goalMet: true });
  });

  it("starts from zero on a new day", () => {
    expect(headerStats(stateWith(20), null, "2026-12-14")).toMatchObject({ xp: 0, percent: 0, goalMet: false });
  });

  it("gives nothing away during a unit check, even when an answer meets the goal or earns a badge", () => {
    const start = stateWith(40);
    const before = headerStats(start, null, today);
    const live = structuredClone(start);
    recordAnswer(live, mkProblem("NC.7.EE.1", 1), true, { mode: "check", unitId: 4, today });
    live.news.badges.push("some-badge");

    expect(headerStats(live, start, today)).toEqual(before);
    // Once the results are up, everything earned shows.
    expect(headerStats(live, null, today)).toMatchObject({ streak: 1, xp: 50, goalMet: true, newBadges: 1 });
  });
});
