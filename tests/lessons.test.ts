import { describe, expect, it } from "vitest";
import { unit04 } from "../src/content/u04-linear-expressions";
import { unit05 } from "../src/content/u05-multi-step-rational";
import {
  checkReady,
  finishQuiz,
  LESSON_CAP,
  lessonOpen,
  lessonsPassed,
  lessonUnitStep,
  pickLessonQuestion,
  quizCards,
  recordLessonAnswer,
} from "../src/engine/lessons";
import { ensureUnits, finishCheck, unitProgress } from "../src/engine/progress";
import { makeRng } from "../src/engine/rng";
import { pickCheck, pickQuiz } from "../src/engine/scheduler";
import { defaultState } from "../src/storage/schema";
import type { StandardCode } from "../src/engine/types";
import { mkUnit } from "./fixtures";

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
    expect(checkReady(up(), unit04)).toBe(false);
    expect(lessonUnitStep(up(), cards)).toEqual({ kind: "quiz" });
    finishQuiz(s, unit, 9);
    expect(checkReady(up(), unit04)).toBe(true);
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

  it("units without lesson practice still use the readiness rule", () => {
    const { s } = setup();
    const { content } = mkUnit(5, ["NC.7.EE.3"]);
    const up = unitProgress(s, 5);
    up.quizPassed = true;
    expect(checkReady(up, content)).toBe(false);
    up.recent = Array.from({ length: 10 }, () => ({ pid: "x", standard: "NC.7.EE.3", correct: true, difficulty: 2 }));
    expect(checkReady(up, content)).toBe(true);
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
              (p) => c.practice!.quiz.includes(p.id) || c.practice!.generators.some((g) => p.id.startsWith(`gen:${g.id}:`)),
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
