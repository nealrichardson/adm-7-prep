import { describe, expect, it } from "vitest";
import { unit04 } from "../src/content/u04-linear-expressions";
import { UNIT_META } from "../src/content/units";
import { unit05 } from "../src/content/u05-multi-step-rational";
import {
  checkAccess,
  finishQuiz,
  LESSON_CAP,
  lessonOpen,
  lessonsPassed,
  lessonUnitStep,
  pickLessonQuestion,
  quizCards,
  recordLessonAnswer,
} from "../src/engine/lessons";
import { ensureUnits, finishCheck, finishReview, recordAnswer } from "../src/engine/progress";
import { makeRng } from "../src/engine/rng";
import { pickCheck, pickQuiz } from "../src/engine/scheduler";
import { defaultState } from "../src/storage/schema";
import type { StandardCode } from "../src/engine/types";
import { mkProblem, mkUnit } from "./fixtures";

const today = "2026-12-28";
const standards: StandardCode[] = ["NC.7.EE.1", "NC.7.EE.2"];
const unit = { id: 4, standards, content: unit04 };
const cards = unit04.cards;

function setup() {
  const s = defaultState();
  ensureUnits(s, [4, 5]);
  const answer = (i: number, ...results: boolean[]) =>
    results.map((r) => recordLessonAnswer(s, 4, cards[i]!.id, r, today));
  return { s, up: () => s.units[4]!, answer };
}

describe("passing a lesson", () => {
  it("takes three right in a row; a miss starts the run over", () => {
    const { up, answer } = setup();
    expect(answer(0, true, true, false, true, true)).toEqual([10, 10, 0, 10, 10]);
    expect(up().lessons[cards[0]!.id]).toEqual({ asked: 5, run: 2, passed: false });
    expect(lessonOpen(up(), cards, 1)).toBe(false);
    answer(0, true);
    expect(up().lessons[cards[0]!.id]!.passed).toBe(true);
    expect(lessonOpen(up(), cards, 1)).toBe(true);
    expect(lessonOpen(up(), cards, 2)).toBe(false);
    expect(lessonUnitStep(up(), cards)).toEqual({ kind: "lesson", index: 1 });
  });

  it("repeating a passed lesson earns XP but can't unpass it or use up the cap", () => {
    const { s, up, answer } = setup();
    answer(0, true, true, true);
    answer(0, false, true);
    expect(up().lessons[cards[0]!.id]).toMatchObject({ asked: 5, passed: true });
    expect(up().sinceQuiz).toBe(3);
    expect(s.xp.total).toBe(40);
  });
});

describe("the cap and the quiz", () => {
  it("goes to the quiz when question 10 is a miss", () => {
    const { up, answer } = setup();
    for (let i = 0; i < 3; i++) answer(i, true, true, true);
    answer(3, false);
    expect(up().sinceQuiz).toBe(LESSON_CAP);
    expect(lessonUnitStep(up(), cards)).toEqual({ kind: "quiz" });
  });

  it("goes to the quiz when question 10 passes the lesson", () => {
    const { up, answer } = setup();
    for (let i = 0; i < 2; i++) answer(i, true, true, true);
    answer(2, false, true, true);
    expect(lessonUnitStep(up(), cards)).toEqual({ kind: "lesson", index: 2 });
    answer(2, true);
    expect(up().sinceQuiz).toBe(LESSON_CAP);
    expect(lessonUnitStep(up(), cards)).toEqual({ kind: "quiz" });
  });

  it("lets a run that is alive at question 10 end in a pass or a miss first", () => {
    for (const [results, passed] of [[[true, true], true], [[false], false], [[true, false], false]] as const) {
      const { s, up, answer } = setup();
      for (let i = 0; i < 3; i++) answer(i, true, true, true);
      answer(3, true); // question 10
      for (const r of results) {
        expect(lessonUnitStep(up(), cards)).toEqual({ kind: "lesson", index: 3 });
        answer(3, r);
      }
      expect(lessonUnitStep(up(), cards)).toEqual({ kind: "quiz" });
      finishQuiz(s, unit, 10);
      expect(lessonUnitStep(up(), cards)).toEqual({ kind: "lesson", index: passed ? 4 : 3 });
      expect(up().lessons[cards[3]!.id]).toMatchObject({ passed, run: passed ? 3 : 0 });
    }
  });

  it("quizzes the lessons seen, and a perfect score doesn't skip the rest", () => {
    const { s, up, answer } = setup();
    for (let i = 0; i < 3; i++) answer(i, true, true, true);
    expect(lessonUnitStep(up(), cards)).toEqual({ kind: "lesson", index: 3 });
    answer(3, false);
    expect(quizCards(up(), cards)).toEqual(cards.slice(0, 4));

    finishQuiz(s, unit, 10);
    expect(up().quizPassed).toBe(false); // lessons left
    expect(lessonUnitStep(up(), cards)).toEqual({ kind: "lesson", index: 3 });
  });

  it("unlocks the unit check with 9 of 10 once every lesson is passed", () => {
    const { s, up, answer } = setup();
    cards.forEach((_, i) => answer(i, true, true, true));
    expect(lessonsPassed(up(), cards)).toBe(5);
    expect(lessonUnitStep(up(), cards)).toEqual({ kind: "quiz" });
    finishQuiz(s, unit, 8);
    expect(checkAccess(up(), unit)).toBe("locked");
    expect(lessonUnitStep(up(), cards)).toEqual({ kind: "quiz" });
    finishQuiz(s, unit, 9);
    expect(checkAccess(up(), unit)).toBe("ready");
    expect(lessonUnitStep(up(), cards)).toEqual({ kind: "check" });
    finishCheck(s, 4, 9, [4, 5], today);
    expect(lessonUnitStep(up(), cards)).toEqual({ kind: "practice" });
  });

  it("a unit mastered before lessons were tracked has everything open", () => {
    const { up } = setup();
    up().status = "mastered";
    expect(cards.every((_, i) => lessonOpen(up(), cards, i))).toBe(true);
    expect(quizCards(up(), cards)).toEqual(cards);
  });

});

describe("who may take the unit check", () => {
  const reviewUnit = { ...mkUnit(4, standards), reviewUnit: true };
  const [first, second] = reviewUnit.content.cards;

  function start() {
    const s = defaultState();
    ensureUnits(s, [4, 5]);
    return { s, up: () => s.units[4]! };
  }

  it("lets a student test out of a review unit at any point before passing it", () => {
    const { s, up } = start();
    expect(checkAccess(up(), reviewUnit)).toBe("testOut");
    for (const card of [first!, second!]) {
      for (let i = 0; i < 3; i++) recordLessonAnswer(s, 4, card.id, true, today);
      expect(checkAccess(up(), reviewUnit)).toBe("testOut");
    }
    finishQuiz(s, reviewUnit, 9);
    expect(checkAccess(up(), reviewUnit)).toBe("ready"); // earned the usual way
  });

  it("keeps the check locked in other units until a quiz is passed", () => {
    const { s, up } = start();
    expect(checkAccess(up(), unit)).toBe("locked");
    expect(checkAccess(up(), { ...unit, reviewUnit: false })).toBe("locked");
    for (let i = 0; i < 10; i++) recordAnswer(s, mkProblem("NC.7.EE.1", i, 2), true, { mode: "practice", unitId: 4, today });
    expect(checkAccess(up(), unit)).toBe("locked"); // practice alone doesn't unlock it
  });

  it("doesn't open a review unit the student hasn't reached", () => {
    const { s } = start();
    expect(checkAccess(s.units[5], reviewUnit)).toBe("locked");
    expect(checkAccess(undefined, reviewUnit)).toBe("locked");
  });

  it("passing masters the unit without any lessons and opens the next", () => {
    const { s, up } = start();
    expect(finishCheck(s, 4, 9, [4, 5], today)).toEqual({ passed: true, nextUnit: 5 });
    expect(up().status).toBe("mastered");
    expect(s.currentUnit).toBe(5);
    expect(checkAccess(up(), reviewUnit)).toBe("retake");
    expect(lessonUnitStep(up(), reviewUnit.content.cards)).toEqual({ kind: "practice" });
    expect(quizCards(up(), reviewUnit.content.cards)).toEqual(reviewUnit.content.cards);
  });

  it("failing leads to the lessons, with progress intact", () => {
    const { s, up } = start();
    expect(finishCheck(s, 4, 8, [4, 5], today).passed).toBe(false);
    expect(lessonUnitStep(up(), reviewUnit.content.cards)).toEqual({ kind: "lesson", index: 0 });

    for (let i = 0; i < 3; i++) recordLessonAnswer(s, 4, first!.id, true, today);
    recordLessonAnswer(s, 4, second!.id, true, today);
    const before = structuredClone(s);
    finishCheck(s, 4, 2, [4, 5], today);
    expect(s).toEqual({ ...before, units: { ...before.units, 4: { ...before.units[4]!, bestCheck: 8 } } });
    expect(lessonUnitStep(up(), reviewUnit.content.cards)).toEqual({ kind: "lesson", index: 1 });
    expect(checkAccess(up(), reviewUnit)).toBe("testOut");
  });

  it("a unit that was tested out of and then slipped can be restored by the check or by practice", () => {
    const { s, up } = start();
    finishCheck(s, 4, 10, [4, 5], today);
    for (let i = 0; i < 5; i++) recordAnswer(s, mkProblem("NC.7.EE.1", i), false, { mode: "review", today });
    expect(finishReview(s, [reviewUnit], standards, 5, today)).toEqual([4]);
    expect(checkAccess(up(), reviewUnit)).toBe("ready");

    const byPractice = structuredClone(s);
    for (let i = 0; i < 10; i++) recordAnswer(byPractice, mkProblem("NC.7.EE.1", i, 2), true, { mode: "practice", unitId: 4, today });
    expect(byPractice.units[4]!.status).toBe("mastered");
    finishCheck(s, 4, 9, [4, 5], today);
    expect(up().status).toBe("mastered");
  });

  it("is offered in Units 1, 2, 3 and 15 only", () => {
    const up = start().up();
    expect(UNIT_META.filter((m) => checkAccess(up, m) === "testOut").map((m) => m.id)).toEqual([1, 2, 3, 15]);
  });
});

describe("choosing questions", () => {
  it("starts with the authored questions and has at least 10 different ones per lesson", () => {
    for (const card of [...cards, ...unit05.cards]) {
      const rng = makeRng(1);
      const qs = Array.from({ length: 10 }, (_, n) => pickLessonQuestion(card, n, rng));
      expect(qs[0]).toEqual({ ...card.check, id: `${card.id}/1` });
      expect(new Set(qs.map((q) => q.prompt)).size, card.id).toBeGreaterThanOrEqual(9);
    }
  });

  it.each([
    ["unit 4", unit],
    ["unit 5", { id: 5, standards: ["NC.7.EE.3"] as StandardCode[], content: unit05 }],
  ])("%s quizzes only the lessons seen, evenly, without repeats", (_, unit) => {
    const { s } = setup();
    const { cards } = unit.content;
    for (let seed = 1; seed <= 200; seed++) {
      for (let n = 1; n <= cards.length; n++) {
        const seen = cards.slice(0, n);
        const quiz = pickQuiz(s, unit, seen, makeRng(seed));
        expect(quiz).toHaveLength(10);
        expect(new Set(quiz.map((p) => p.prompt)).size).toBe(10);
        const per = seen.map(
          (c) =>
            quiz.filter(
              (p) => c.practice.quiz.includes(p.id) || c.practice.generators.some((g) => p.id.startsWith(`gen:${g.id}:`)),
            ).length,
        );
        expect(per.reduce((a, b) => a + b, 0)).toBe(10);
        expect(Math.max(...per) - Math.min(...per)).toBeLessThanOrEqual(1);
      }
    }
  });

  it("leaves unseen problems for the unit check after several quizzes", () => {
    const { s } = setup();
    for (let seed = 1; seed <= 4; seed++)
      for (const p of pickQuiz(s, unit, cards, makeRng(seed))) s.problems[p.id] = { seen: 1, correct: 1, lastSeen: today };
    for (const p of pickCheck(s, unit, makeRng(9))) expect(s.problems[p.id]).toBeUndefined();
  });
});
