/**
 * Units are taught lesson by lesson. The student passes
 * each lesson with LESSON_PASS_RUN right answers in a row. After LESSON_CAP
 * lesson questions, or once every lesson is passed, comes a quiz on the lessons
 * seen so far. Like bowling's 10th frame, a run that's alive at the cap gets to
 * finish: the quiz waits for a miss or a pass. Passing all lessons and then a quiz unlocks the unit check.
 *
 * Pure like the rest of the engine: functions mutate only the State they get.
 */
import type { State, UnitProgress } from "../storage/schema";
import type { Day } from "./dates";
import { recordAnswer, unitProgress } from "./progress";
import { makeGenerated } from "./scheduler";
import type { LessonCard, LessonQuestion, Rng, UnitContent } from "./types";

/** Right answers in a row needed to pass a lesson. */
export const LESSON_PASS_RUN = 3;
/** Lesson questions before a quiz (up to 2 more to finish a run of right answers). */
export const LESSON_CAP = 10;
/** Quiz score (out of PRACTICE_LENGTH) that unlocks the unit check. */
export const QUIZ_PASS = 9;

type LessonUnit = { id: number; content: UnitContent };

const finished = (up: UnitProgress) => up.status === "mastered" || up.status === "review";

export function lessonPassed(up: UnitProgress | undefined, cardId: string): boolean {
  return up?.lessons[cardId]?.passed ?? false;
}

export function lessonsPassed(up: UnitProgress | undefined, cards: LessonCard[]): number {
  return cards.filter((c) => lessonPassed(up, c.id)).length;
}

/** A lesson opens once the one before it is passed. Everything is open in a finished unit. */
export function lessonOpen(up: UnitProgress, cards: LessonCard[], index: number): boolean {
  return index === 0 || finished(up) || lessonPassed(up, cards[index]!.id) || lessonPassed(up, cards[index - 1]!.id);
}

/** Lessons the quiz draws from: every one the student has worked on (all, in a finished unit). */
export function quizCards(up: UnitProgress, cards: LessonCard[]): LessonCard[] {
  return finished(up) ? cards : cards.filter((c) => up.lessons[c.id]);
}

/** Record one lesson answer. Returns XP earned. Repeating a passed lesson earns XP but changes nothing else. */
export function recordLessonAnswer(state: State, unitId: number, cardId: string, correct: boolean, today: Day): number {
  const up = unitProgress(state, unitId);
  const lesson = (up.lessons[cardId] ??= { asked: 0, run: 0, passed: false });
  lesson.asked += 1;
  if (!lesson.passed) {
    lesson.run = correct ? lesson.run + 1 : 0;
    lesson.passed = lesson.run >= LESSON_PASS_RUN;
    if (!finished(up)) up.sinceQuiz += 1;
  }
  return recordAnswer(state, null, correct, { mode: "lesson", today });
}

/** Record a finished quiz (not focused practice). */
export function finishQuiz(state: State, unit: LessonUnit, score: number): void {
  const up = unitProgress(state, unit.id);
  up.sinceQuiz = 0;
  if (score >= QUIZ_PASS && lessonsPassed(up, unit.content.cards) === unit.content.cards.length) up.quizPassed = true;
}

/**
 * Whether the student may take the unit check, and why:
 * - "retake": the unit is mastered already;
 * - "ready": they passed every lesson and a quiz, or a review unit they had mastered needs a refresher;
 * - "testOut": a review unit they haven't passed yet, whose check is open from the start.
 */
export type CheckAccess = "locked" | "testOut" | "ready" | "retake";

export function checkAccess(up: UnitProgress | undefined, unit: { id: number; reviewUnit?: boolean }): CheckAccess {
  if (!up || up.status === "locked") return "locked";
  if (up.status === "mastered") return "retake";
  if (up.quizPassed) return "ready";
  if (!unit.reviewUnit) return "locked";
  return up.status === "review" ? "ready" : "testOut";
}

/** Time for a quiz: the cap is reached and no run of right answers is still going. */
export function quizDue(up: UnitProgress, cards: LessonCard[]): boolean {
  const running = cards.some((c) => !lessonPassed(up, c.id) && (up.lessons[c.id]?.run ?? 0) > 0);
  return !finished(up) && up.sinceQuiz >= LESSON_CAP && !running;
}

export type UnitStep = { kind: "lesson"; index: number } | { kind: "quiz" } | { kind: "check" } | { kind: "practice" };

/** What the student should do next in a unit. */
export function lessonUnitStep(up: UnitProgress | undefined, cards: LessonCard[]): UnitStep {
  if (!up) return { kind: "lesson", index: 0 };
  if (finished(up)) return { kind: "practice" };
  if (quizDue(up, cards)) return { kind: "quiz" };
  const index = cards.findIndex((c) => !lessonPassed(up, c.id));
  if (index >= 0) return { kind: "lesson", index };
  return up.quizPassed ? { kind: "check" } : { kind: "quiz" };
}

/** A lesson's authored questions in order, `check` first. Their ids (`<lesson id>/<n>`) name them in problem reports. */
export function lessonQuestions(card: LessonCard): (LessonQuestion & { id: string })[] {
  return [card.check, ...card.practice.questions].map((q, i) => ({ ...q, id: `${card.id}/${i + 1}` }));
}

/**
 * The next question in a lesson, given how many the student has already
 * answered there. Authored questions come in order, alternating with generated
 * ones; then it's all generated, or the authored ones again.
 */
export function pickLessonQuestion(card: LessonCard, asked: number, rng: Rng): LessonQuestion & { id: string } {
  const authored = lessonQuestions(card);
  const { generators } = card.practice;
  if (generators.length === 0) return authored[asked % authored.length]!;
  if (asked % 2 === 0 && asked / 2 < authored.length) return authored[asked / 2]!;
  return makeGenerated(rng.pick(generators), rng.int(1, 2 ** 31 - 1));
}
