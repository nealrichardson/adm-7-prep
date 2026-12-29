import { describe, expect, it } from "vitest";
import { availableUnits, UNIT_META } from "../src/content/units";
import {
  activeExam,
  addExamTime,
  answerExam,
  EXAM_CALC,
  EXAM_NO_CALC,
  examBonus,
  examCoverage,
  examMessage,
  examPassed,
  examPercent,
  examProblems,
  examTotal,
  finishExam,
  goToQuestion,
  isExamAnswerRight,
  minutesLeft,
  pickExam,
  startCalculatorPart,
  startExam,
  unitsToWorkOn,
} from "../src/engine/exam";
import { ensureUnits, XP } from "../src/engine/progress";
import { makeRng } from "../src/engine/rng";
import { pickCheck, type SchedUnit } from "../src/engine/scheduler";
import type { Problem, StandardCode } from "../src/engine/types";
import { migrate } from "../src/storage/migrations";
import { defaultState, type ExamRecord, type State } from "../src/storage/schema";
import { mkProblem } from "./fixtures";

const today = "2026-12-28";
const units = availableUnits(true);

/** 20 distinct problems per standard, the last `calc` of them calculator problems. No generators. */
function plainUnit(id: number, standards: StandardCode[], calc = 5, perStandard = 20): SchedUnit {
  const problems = standards.flatMap((s) =>
    Array.from({ length: perStandard }, (_, i) => ({
      ...mkProblem(s, i + 1, ((i % 3) + 1) as 1 | 2 | 3),
      prompt: `${s} question ${i + 1}`,
      calculator: i >= perStandard - calc,
    })),
  );
  return { id, standards, content: { cards: [], problems, generators: [], reviewed: true } };
}

const three = [plainUnit(4, ["NC.7.EE.1", "NC.7.EE.2"]), plainUnit(5, ["NC.7.EE.3"])];

const both = (exam: Record<1 | 2, Problem[]>) => [...exam[1], ...exam[2]];
const text = (p: Problem) => [p.prompt, ...[...(p.choices ?? [])].sort()].join("|");

function countBy(problems: Problem[]): Map<string, number> {
  const counts = new Map<string, number>();
  for (const p of problems) counts.set(p.standard, (counts.get(p.standard) ?? 0) + 1);
  return counts;
}

function started(us: SchedUnit[] = three, seed = 1): State {
  const s = defaultState();
  ensureUnits(s, us.map((u) => u.id));
  expect(startExam(s, us, makeRng(seed), today)).toBe(true);
  return s;
}

/** Answer the whole exam, getting the first `wrong` questions wrong. */
function answerAll(s: State, us: SchedUnit[], wrong = 0) {
  let n = 0;
  for (const part of [1, 2] as const) {
    if (part === 2) startCalculatorPart(s);
    for (const p of examProblems(s.exam!, us, part)) {
      const miss = p.type === "mc" ? (p.answer === "A" ? "B" : "A") : "987654";
      answerExam(s, p, n++ < wrong ? miss : p.answer);
    }
  }
}

describe("pickExam with the real content", () => {
  it("has 15 + 30 different questions spread evenly over every standard", () => {
    const standards = new Set(units.flatMap((u) => u.standards));
    for (let seed = 1; seed <= 60; seed++) {
      const exam = pickExam(defaultState(), units, makeRng(seed));
      expect(exam[1]).toHaveLength(EXAM_NO_CALC);
      expect(exam[2]).toHaveLength(EXAM_CALC);
      expect(exam[1].every((p) => !p.calculator)).toBe(true);
      const all = both(exam);
      expect(new Set(all.map((p) => p.id)).size).toBe(45);
      expect(new Set(all.map(text)).size).toBe(45);
      const counts = [...standards].map((s) => countBy(all).get(s) ?? 0);
      expect(Math.max(...counts) - Math.min(...counts)).toBeLessThanOrEqual(1);
    }
  });

  it("still works after several exams, when many problems have been seen", () => {
    const s = defaultState();
    for (let seed = 1; seed <= 12; seed++) {
      startExam(s, units, makeRng(seed), today);
      const all = ([1, 2] as const).flatMap((part) => examProblems(s.exam!, units, part));
      expect(all).toHaveLength(45);
      expect(new Set(all.map(text)).size).toBe(45);
    }
  });
});

describe("pickExam", () => {
  it("doesn't reuse a question from the last exam while there are unseen ones", () => {
    const s = started();
    const first = new Set([...s.exam!.parts[1], ...s.exam!.parts[2]]);
    // 60 problems: 45 are used, so the next exam must take the 15 left before repeating any.
    startExam(s, three, makeRng(2), today);
    const second = [...s.exam!.parts[1], ...s.exam!.parts[2]];
    expect(second.filter((id) => !first.has(id))).toHaveLength(15);
  });

  it("prefers calculator problems in the calculator part and fills in with others", () => {
    const exam = pickExam(defaultState(), three, makeRng(3));
    expect(exam[1].every((p) => !p.calculator)).toBe(true);
    expect(exam[2]).toHaveLength(30);
    expect(exam[2].filter((p) => p.calculator)).toHaveLength(15); // every one there is
  });

  it("puts standards that have no calculator problems in the no-calculator part", () => {
    const codes = Array.from({ length: 30 }, (_, i) => `NC.8.X.${i}` as StandardCode);
    const us = codes.map((s, i) => plainUnit(i + 1, [s], i < 8 ? 0 : 5));
    const exam = pickExam(defaultState(), us, makeRng(4));
    for (const s of codes.slice(0, 8)) expect(countBy(exam[1]).get(s)).toBe(1);
  });

  it("pools a standard taught in two units, and doesn't count it twice", () => {
    const us = [plainUnit(22, ["NC.8.G.2", "NC.8.G.3"]), { ...plainUnit(23, ["NC.8.G.4"]), standards: ["NC.8.G.3", "NC.8.G.4"] as StandardCode[] }];
    const counts = countBy(both(pickExam(defaultState(), us, makeRng(5))));
    expect([...counts.values()]).toEqual([15, 15, 15]);
  });

  it("draws a shared standard's questions from both of its units", () => {
    const shared = plainUnit(23, ["NC.8.G.3"], 1, 4);
    shared.content.problems.forEach((p) => ((p.id = `u23-${p.id}`), (p.prompt = `unit 23: ${p.prompt}`)));
    const all = both(pickExam(defaultState(), [plainUnit(22, ["NC.8.G.3"], 1, 4), shared], makeRng(9)));
    expect(all).toHaveLength(8);
    expect(all.filter((p) => p.id.startsWith("u23-"))).toHaveLength(4);
  });

  it("asks at most one question per standard when there are more standards than questions", () => {
    const codes = Array.from({ length: 47 }, (_, i) => `NC.8.X.${i}` as StandardCode);
    const all = both(pickExam(defaultState(), codes.map((s, i) => plainUnit(i + 1, [s])), makeRng(8)));
    expect(all).toHaveLength(45);
    expect(countBy(all).size).toBe(45);
  });

  it("treats the same wording and choices as a repeat even under another id", () => {
    const u = plainUnit(4, ["NC.7.EE.1"]);
    u.content.problems.forEach((p, i) => (p.prompt = `question ${i % 10}`));
    const all = both(pickExam(defaultState(), [u], makeRng(6)));
    expect(new Set(all.map((p) => p.prompt)).size).toBe(all.length);
  });

  it("is shorter, not repetitive, when the content runs out, and empty with no units", () => {
    const all = both(pickExam(defaultState(), [plainUnit(4, ["NC.7.EE.1"])], makeRng(7)));
    expect(all).toHaveLength(20);
    expect(new Set(all.map((p) => p.id)).size).toBe(20);
    expect(both(pickExam(defaultState(), [], makeRng(7)))).toEqual([]);
    const s = defaultState();
    expect(startExam(s, [], makeRng(7), today)).toBe(false);
    expect(s.exam).toBeNull();
  });
});

describe("taking an exam", () => {
  it("survives being saved and loaded in the middle", () => {
    const s = started(units);
    const [a, b] = examProblems(s.exam!, units, 1);
    answerExam(s, a!, a!.answer);
    goToQuestion(s, 1);
    const loaded = migrate(JSON.parse(JSON.stringify(s)));
    expect(loaded).toEqual(s);
    expect(activeExam(loaded)!.at).toBe(1);
    expect(examProblems(loaded.exam!, units, 1)[1]).toEqual(b);
    expect(isExamAnswerRight(loaded.exam!, a!)).toBe(true);
  });

  it("lets an answer be changed or cleared, and ignores a half-typed number", () => {
    const s = started();
    const p = examProblems(s.exam!, three, 1)[0]!;
    answerExam(s, p, "7");
    answerExam(s, p, "3/4");
    expect(s.exam!.answers[p.id]).toBe("3/4");
    answerExam(s, p, "3/");
    expect(s.exam!.answers).toEqual({});
    answerExam(s, p, "5");
    answerExam(s, p, " ");
    expect(s.exam!.answers).toEqual({});
  });

  it("closes part 1 once part 2 starts", () => {
    const s = started();
    const p = examProblems(s.exam!, three, 1)[0]!;
    goToQuestion(s, 4);
    startCalculatorPart(s);
    expect(s.exam).toMatchObject({ part: 2, at: 0 });
    answerExam(s, p, "1");
    expect(s.exam!.answers).toEqual({});
    goToQuestion(s, 3);
    startCalculatorPart(s); // again: must not send the student back to question 1
    expect(s.exam!.at).toBe(3);
  });

  it("keeps the question number in range", () => {
    const s = started();
    goToQuestion(s, -1);
    expect(s.exam!.at).toBe(0);
    goToQuestion(s, 99);
    expect(s.exam!.at).toBe(15);
  });

  it("gives away nothing before the end: no XP and no mastery change", () => {
    const s = started();
    answerAll(s, three);
    expect(s.xp.total).toBe(0);
    expect(s.standards).toEqual({});
    expect(s.exams).toEqual([]);
  });

  it("counts time down from 120 minutes and stops at 0", () => {
    const s = started();
    expect(minutesLeft(s.exam!)).toBe(120);
    addExamTime(s, 61);
    expect(minutesLeft(s.exam!)).toBe(119);
    addExamTime(s, 119 * 60 - 2);
    expect(minutesLeft(s.exam!)).toBe(1);
    addExamTime(s, 500);
    expect(minutesLeft(s.exam!)).toBe(0);
  });

  it("does nothing when there is no exam in progress", () => {
    const s = defaultState();
    goToQuestion(s, 1);
    answerExam(s, mkProblem("NC.7.EE.1", 1), "1");
    startCalculatorPart(s);
    addExamTime(s, 10);
    expect(finishExam(s, three, today)).toBeNull();
    expect(s).toEqual(defaultState());
  });
});

describe("finishExam", () => {
  it("saves the score, XP and each standard's results", () => {
    const s = started();
    answerAll(s, three, 5);
    const xp = finishExam(s, three, today);
    expect(xp).toBe(40 * XP.correct + XP.examFinished);
    expect(s.xp.total).toBe(xp);
    const record = s.exams[0]!;
    expect(record).toMatchObject({ date: today, score: 40 });
    expect(examTotal(record)).toBe(45);
    expect(Object.values(record.byStandard).reduce((n, t) => n + t![0], 0)).toBe(40);
    for (const code of ["NC.7.EE.1", "NC.7.EE.2", "NC.7.EE.3"] as const) {
      expect(s.standards[code]).toMatchObject({ correct: record.byStandard[code]![0], attempts: 15 });
    }
    expect(activeExam(s)).toBeNull();
  });

  it("counts each question as seen once, whether the exam is finished or thrown away", () => {
    const s = started();
    const ids = [...s.exam!.parts[1], ...s.exam!.parts[2]];
    const seen = () => new Set(ids.map((id) => s.problems[id]!.seen));
    expect(seen()).toEqual(new Set([1]));
    finishExam(s, three, today);
    expect(seen()).toEqual(new Set([1]));
  });

  it("can't be finished twice, or answered afterward", () => {
    const s = started();
    answerAll(s, three);
    finishExam(s, three, today);
    const after = structuredClone(s);
    expect(finishExam(s, three, today)).toBeNull();
    answerExam(s, examProblems(s.exam!, three, 2)[0]!, "9");
    expect(s).toEqual(after);
  });

  it("counts skipped questions as wrong and gives no bonus for skipping most of them", () => {
    const s = started();
    expect(finishExam(s, three, today)).toBe(0);
    expect(s.exams[0]!.score).toBe(0);
    expect(examTotal(s.exams[0]!)).toBe(45);
    expect(examBonus(22, 45)).toBe(0);
    expect(examBonus(23, 45)).toBe(XP.examFinished);
    expect(examBonus(0, 0)).toBe(0);
  });

  it("never changes a unit's status, readiness, lessons or check score", () => {
    for (const wrong of [0, 45]) {
      const s = started();
      s.units[4]!.status = "mastered";
      s.units[4]!.bestCheck = 9;
      s.units[5]!.status = "review";
      s.units[5]!.recent = Array(9).fill({ pid: "x", standard: "NC.7.EE.3", correct: true, difficulty: 2 });
      const before = structuredClone({ units: s.units, currentUnit: s.currentUnit, pendingReview: s.pendingReview });
      answerAll(s, three, wrong);
      finishExam(s, three, today);
      expect({ units: s.units, currentUnit: s.currentUnit, pendingReview: s.pendingReview }).toEqual(before);
    }
  });

  it("keeps exam questions out of a later unit check, even before the exam is finished", () => {
    const u = units.find((x) => x.id === 4)!;
    for (let seed = 1; seed <= 20; seed++) {
      const s = started(units, seed);
      const inExam = new Set([...s.exam!.parts[1], ...s.exam!.parts[2]]);
      expect(pickCheck(s, u, makeRng(seed)).filter((p) => inExam.has(p.id))).toEqual([]);
    }
  });

  it("leaves out a question that was removed from the app mid-exam", () => {
    const s = started();
    answerAll(s, three);
    s.exam!.parts[1][0] = "7.EE.1-99";
    expect(examProblems(s.exam!, three, 1)).toHaveLength(14);
    finishExam(s, three, today);
    expect(s.exams[0]!.score).toBe(44);
    expect(examTotal(s.exams[0]!)).toBe(44);
  });

  it("drops an exam whose questions are all gone instead of saving an empty score", () => {
    const s = started();
    expect(finishExam(s, [], today)).toBeNull();
    expect(s.exam).toBeNull();
    expect(s.exams).toEqual([]);
  });
});

describe("score report", () => {
  const record: ExamRecord = {
    date: today,
    score: 5,
    byStandard: { "NC.7.EE.1": [2, 2], "NC.7.EE.2": [1, 2], "NC.7.EE.3": [0, 2], "NC.7.EE.4": [2, 2] },
  };
  const meta = UNIT_META;

  it("lists units with a miss, weakest first, and leaves out the rest", () => {
    const work = unitsToWorkOn(record, meta);
    expect(work.map((w) => [w.unit.id, w.right, w.total])).toEqual([
      [5, 0, 2],
      [4, 3, 4],
    ]);
  });

  it("works out percents, including for an empty record", () => {
    expect(examPercent(record)).toBe(63);
    expect(examPercent({ date: today, score: 0, byStandard: {} })).toBe(0);
  });

  it("only calls a full score perfect", () => {
    const rec = (right: number): ExamRecord => ({ date: today, score: right, byStandard: { "NC.7.EE.1": [right, 45] } });
    expect(examMessage(rec(45))).toContain("perfect");
    expect(examMessage(rec(44))).toContain("Great score");
    expect(examMessage(rec(41))).toContain("Great score"); // 91%
    expect(examMessage(rec(40))).toContain("Good work"); // 89%
    expect(examMessage(rec(0))).toContain("where to start");
  });

  it("passes at 90%, as the student sees it", () => {
    const passed = (right: number, asked: number) => examPassed({ date: today, score: right, byStandard: { "NC.7.EE.1": [right, asked] } });
    expect(passed(41, 45)).toBe(true);
    expect(passed(40, 45)).toBe(false);
    expect(passed(9, 10)).toBe(true);
    expect(passed(34, 38)).toBe(false); // 89.47%, shown as 89%
    expect(passed(43, 48)).toBe(true); // 89.58%, shown as 90%
    expect(examPassed({ date: today, score: 0, byStandard: {} })).toBe(false);
  });

  it("counts covered standards out of the whole unit map, each once", () => {
    expect(examCoverage(["NC.8.G.3", "NC.8.G.3", "NC.7.EE.1"], meta)).toEqual({ covered: 2, total: 47 });
    expect(examCoverage(meta.flatMap((u) => u.standards), meta)).toEqual({ covered: 47, total: 47 });
  });
});
