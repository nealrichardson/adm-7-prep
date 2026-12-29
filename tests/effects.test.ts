import { describe, expect, it } from "vitest";
import { answerEffects, resultEffects } from "../src/engine/effects";
import { addXp, finishCheck, finishReview, recordAnswer, type Mode } from "../src/engine/progress";
import { defaultState, type State, type UnitStatus } from "../src/storage/schema";
import { mkProblem } from "./fixtures";

const today = "2026-12-13";
const NONE = { sound: null, confetti: false, flame: false };

function stateWith(xp: number, status: UnitStatus = "open"): State {
  const s = defaultState();
  s.units[4] = { status, recent: [], lessons: {}, sinceQuiz: 0, quizPassed: true };
  addXp(s, xp, today);
  return s;
}

/** Run `fn` on a copy, as the store does. */
function after(before: State, fn: (s: State) => void): State {
  const s = structuredClone(before);
  fn(s);
  return s;
}

function answer(before: State, correct: boolean, mode: Exclude<Mode, "lesson">) {
  const s = after(before, (d) => void recordAnswer(d, mkProblem("NC.7.EE.1", 1), correct, { mode, unitId: 4, today }));
  return answerEffects(before, s, correct, mode, today);
}

describe("answerEffects", () => {
  it("plays a sound for right and wrong answers", () => {
    expect(answer(stateWith(0), true, "practice")).toEqual({ ...NONE, sound: "correct" });
    expect(answer(stateWith(0), false, "review")).toEqual({ ...NONE, sound: "incorrect" });
    const s = stateWith(0);
    expect(answerEffects(s, s, true, "lesson", today).sound).toBe("correct");
  });

  it("gives nothing away in a unit check or mock exam, even when the answer meets the goal", () => {
    for (const mode of ["check", "exam"] as const) {
      expect(answer(stateWith(40), true, mode)).toEqual(NONE);
      expect(answer(stateWith(40), false, mode)).toEqual(NONE);
    }
  });

  it("makes no sound when muted, but still animates", () => {
    const s = stateWith(40);
    s.settings.sound = false;
    expect(answer(s, true, "practice")).toEqual({ ...NONE, flame: true });
    expect(answer(s, false, "practice")).toEqual(NONE);
  });

  it("animates the flame only for the answer that meets today's goal", () => {
    expect(answer(stateWith(30), true, "practice").flame).toBe(false); // 40 of 50
    expect(answer(stateWith(40), true, "practice").flame).toBe(true); // 50 of 50
    expect(answer(stateWith(40), false, "practice").flame).toBe(false);
    expect(answer(stateWith(50), true, "practice").flame).toBe(false); // met already
  });

  it("doesn't animate the flame again if the goal is raised and met a second time", () => {
    const s = stateWith(50);
    s.settings.dailyGoal = 60;
    expect(answer(s, true, "practice").flame).toBe(false);
  });

  it("animates the flame again the next day", () => {
    const before = stateWith(50);
    const next = "2026-12-14";
    const s = after(before, (d) => addXp(d, 50, next));
    expect(answerEffects(before, s, true, "practice", next).flame).toBe(true);
  });
});

describe("resultEffects", () => {
  const check = (before: State, score: number) => {
    const s = after(before, (d) => void finishCheck(d, 4, score, [4, 5], today));
    return { s, fx: resultEffects(before, s, { id: 4, startStatus: before.units[4]!.status }, today) };
  };

  it("celebrates a newly mastered unit", () => {
    expect(check(stateWith(50), 9).fx).toEqual({ sound: "mastered", confetti: true, flame: false });
  });

  it("celebrates a unit mastered again after it needed review", () => {
    expect(check(stateWith(50, "review"), 10).fx.confetti).toBe(true);
  });

  it("doesn't celebrate a failed check, or passing one for a unit that's mastered already", () => {
    expect(check(stateWith(0), 8).fx).toEqual(NONE);
    const { s, fx } = check(stateWith(50), 9);
    expect(fx.confetti).toBe(true);
    expect(check(s, 10).fx).toEqual(NONE);
  });

  it("keeps the confetti but not the sound when muted", () => {
    const s = stateWith(50);
    s.settings.sound = false;
    expect(check(s, 9).fx).toEqual({ ...NONE, confetti: true });
  });

  it("saves the flame for the results when the goal was met during a check", () => {
    const before = stateWith(40);
    const s = after(before, (d) => {
      recordAnswer(d, mkProblem("NC.7.EE.1", 1), true, { mode: "check", today });
      finishCheck(d, 4, 1, [4, 5], today);
    });
    expect(resultEffects(before, s, { id: 4, startStatus: "open" }, today)).toEqual({ ...NONE, flame: true });
  });

  it("celebrates once when practice brings a unit back from review", () => {
    const start = stateWith(50, "review");
    const s = after(start, (d) => {
      for (let i = 1; i <= 10; i++) recordAnswer(d, mkProblem("NC.7.EE.1", i, 2), true, { mode: "practice", unitId: 4, today });
    });
    expect(s.units[4]!.status).toBe("mastered");
    expect(resultEffects(s, s, { id: 4, startStatus: "review" }, today)).toEqual({ ...NONE, sound: "mastered", confetti: true });
    // The next session starts mastered.
    expect(resultEffects(s, s, { id: 4, startStatus: "mastered" }, today)).toEqual(NONE);
  });

  it("doesn't celebrate practice in a unit that isn't mastered, or has no progress", () => {
    const s = stateWith(0);
    expect(resultEffects(s, s, { id: 4, startStatus: "open" }, today)).toEqual(NONE);
    expect(resultEffects(s, s, { id: 9, startStatus: undefined }, today)).toEqual(NONE);
  });

  it("animates the flame when a bonus for finishing meets the goal", () => {
    const before = stateWith(30, "mastered");
    const s = after(before, (d) => void finishReview(d, [], [], 4, today));
    expect(resultEffects(before, s, null, today)).toEqual({ ...NONE, flame: true });
  });
});
