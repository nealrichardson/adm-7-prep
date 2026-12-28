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
import { ensureUnits, finishCheck } from "../src/engine/progress";
import { makeRng } from "../src/engine/rng";
import { pickCheck, pickQuiz } from "../src/engine/scheduler";
import { defaultState } from "../src/storage/schema";
import type { StandardCode } from "../src/engine/types";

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
  it("sends the student to a quiz after 10 questions and keeps the run for afterwards", () => {
    const { s, up, answer } = setup();
    for (let i = 0; i < 3; i++) answer(i, true, true, true);
    expect(lessonUnitStep(up(), cards)).toEqual({ kind: "lesson", index: 3 });
    answer(3, true);
    expect(up().sinceQuiz).toBe(LESSON_CAP);
    expect(lessonUnitStep(up(), cards)).toEqual({ kind: "quiz" });
    expect(quizCards(up(), cards)).toEqual(cards.slice(0, 4));

    finishQuiz(s, unit, 10);
    expect(up().quizPassed).toBe(false); // lessons left
    expect(lessonUnitStep(up(), cards)).toEqual({ kind: "lesson", index: 3 });
    answer(3, true, true);
    expect(up().lessons[cards[3]!.id]!.passed).toBe(true);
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
    expect(checkReady(s.units[5], unit05)).toBe(false);
  });
});

describe("choosing questions", () => {
  it("starts with the authored questions and has at least 10 different ones per lesson", () => {
    for (const card of cards) {
      const rng = makeRng(1);
      const qs = Array.from({ length: 10 }, (_, n) => pickLessonQuestion(card, n, rng));
      expect(qs[0]).toBe(card.check);
      expect(new Set(qs.map((q) => q.prompt)).size, card.id).toBeGreaterThanOrEqual(9);
    }
  });

  it("quizzes only the lessons seen, evenly, without repeats", () => {
    const { s } = setup();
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
