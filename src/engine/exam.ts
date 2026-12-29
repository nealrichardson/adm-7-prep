/**
 * The mock exam: 15 questions without a calculator, then 30 with one, spread
 * evenly over the standards that have content. The exam in progress lives in
 * State, so a page reload doesn't lose it. Nothing is graded, and no XP is
 * earned, until the student finishes; then every question counts toward its
 * standard's mastery score. The exam never changes a unit's status, readiness,
 * lessons or unit-check score.
 */
import type { ExamRecord, ExamSession, State } from "../storage/schema";
import type { Difficulty, Generator, Problem, Rng, StandardCode } from "./types";
import { checkAnswer } from "./checker";
import type { Day } from "./dates";
import { addXp, recordAnswer, XP } from "./progress";
import { freshGenerated, PRACTICE_GENERATOR_SHARE, problemById, rankAuthored, type SchedUnit } from "./scheduler";

export const EXAM_NO_CALC = 15;
export const EXAM_CALC = 30;
export const EXAM_LENGTH = EXAM_NO_CALC + EXAM_CALC;
/** Time allowed when the optional timer is on. */
export const EXAM_MINUTES = 120;

export type ExamPart = 1 | 2;

/** DOK mix, repeated through each part: 30% DOK 1, 60% DOK 2, 10% DOK 3. */
const EXAM_DOK: Difficulty[] = [1, 2, 2, 1, 2, 3, 2, 2, 1, 2];

/** Same wording and choices means the same question to a student, whatever its id. */
const questionKey = (p: Problem) => [p.prompt, ...[...(p.choices ?? [])].sort()].join("\n");

const generatorId = (p: Problem) => (p.id.startsWith("gen:") ? p.id.slice(4, p.id.lastIndexOf(":")) : null);

/**
 * Choose the questions. The no-calculator part only uses problems meant to be
 * done without one. The calculator part prefers calculator problems but, as on
 * the real test, may include some that don't need it, since a standard may have
 * only a few. Shorter than 45 only if the content runs out.
 */
export function pickExam(state: State, units: SchedUnit[], rng: Rng): Record<ExamPart, Problem[]> {
  const exam: Record<ExamPart, Problem[]> = { 1: [], 2: [] };
  const pools = new Map<StandardCode, { problems: Problem[]; generators: Generator[] }>();
  // A standard can be split over two units (8.G.3), so pool by standard.
  for (const s of new Set(units.flatMap((u) => u.standards))) {
    pools.set(s, {
      problems: units.flatMap((u) => u.content.problems.filter((p) => p.standard === s)),
      generators: units.flatMap((u) => u.content.generators.filter((g) => g.standard === s)),
    });
  }
  if (pools.size === 0) return exam;

  const used = new Set<string>();
  const usedGenerators = new Set<string>();

  function pickFor(standard: StandardCode, part: ExamPart, difficulty: Difficulty): Problem | null {
    const { problems, generators } = pools.get(standard)!;
    const kinds = part === 1 ? [false] : [true, false];
    const authored = (calculator: boolean) => problems.filter((p) => p.calculator === calculator && !used.has(questionKey(p)));
    const generated = (calculator: boolean, gens: Generator[]) => {
      for (let tries = 0; tries < 20; tries++) {
        const p = freshGenerated(rng, gens, difficulty);
        if (p && p.calculator === calculator && !used.has(questionKey(p))) return p;
      }
      return null;
    };
    // First, questions the student hasn't seen, using each generator only once.
    for (const calculator of kinds) {
      const unseen = authored(calculator).filter((p) => !state.problems[p.id]?.seen);
      const newGens = generators.filter((g) => !usedGenerators.has(g.id));
      const preferGenerated = unseen.length === 0 || rng.next() < PRACTICE_GENERATOR_SHARE;
      const p = (preferGenerated ? generated(calculator, newGens) : null) ?? rankAuthored(state, rng, unseen, difficulty)[0];
      if (p) return p;
    }
    // Then anything that isn't already in this exam.
    for (const calculator of kinds) {
      const p = rankAuthored(state, rng, authored(calculator), difficulty)[0] ?? generated(calculator, generators);
      if (p) return p;
    }
    return null;
  }

  // Standards with no calculator problems come first, so they land in the no-calculator part.
  const hasCalculator = (s: StandardCode) => pools.get(s)!.problems.some((p) => p.calculator);
  const order = rng.shuffle([...pools.keys()]).sort((a, b) => Number(hasCalculator(a)) - Number(hasCalculator(b)));
  for (let i = 0; i < EXAM_LENGTH; i++) {
    const part: ExamPart = i < EXAM_NO_CALC ? 1 : 2;
    const difficulty = EXAM_DOK[i % EXAM_DOK.length]!;
    // If this standard has nothing left, the next one takes its place.
    for (let k = 0; k < order.length; k++) {
      const p = pickFor(order[(i + k) % order.length]!, part, difficulty);
      if (!p) continue;
      used.add(questionKey(p));
      const gen = generatorId(p);
      if (gen) usedGenerators.add(gen);
      exam[part].push(p);
      break;
    }
  }
  return { 1: rng.shuffle(exam[1]), 2: rng.shuffle(exam[2]) };
}

/** Start a new exam, replacing any other. Returns false if there are no questions to ask. */
export function startExam(state: State, units: SchedUnit[], rng: Rng, today: Day): boolean {
  const picked = pickExam(state, units, rng);
  const all = [...picked[1], ...picked[2]];
  if (all.length === 0) return false;
  state.exam = {
    started: today,
    finished: null,
    parts: { 1: picked[1].map((p) => p.id), 2: picked[2].map((p) => p.id) },
    part: picked[1].length > 0 ? 1 : 2,
    at: 0,
    answers: {},
    seconds: 0,
  };
  // Count these as seen from the start, so a unit check taken before the exam is finished won't use them.
  for (const p of all) {
    const pp = (state.problems[p.id] ??= { seen: 0, correct: 0, lastSeen: today });
    pp.seen += 1;
    pp.lastSeen = today;
  }
  return true;
}

/** The exam being taken, or null if there is none or the last one is finished. */
export function activeExam(state: State): ExamSession | null {
  return state.exam && state.exam.finished === null ? state.exam : null;
}

/**
 * One part's questions. Pass every unit that has content, not just the released
 * ones. A question that has since been removed from the app is left out.
 */
export function examProblems(exam: ExamSession, units: SchedUnit[], part: ExamPart): Problem[] {
  return exam.parts[part].flatMap((id) => problemById(units, id) ?? []);
}

/** Go to question `at` (0-based) of the current part; the number of questions means its overview page. */
export function goToQuestion(state: State, at: number): void {
  const exam = activeExam(state);
  if (exam) exam.at = Math.min(Math.max(0, at), exam.parts[exam.part].length);
}

/**
 * Save what the student has entered so far. It can be changed until the part
 * ends. Nothing, or something that isn't a number yet ("3/"), leaves the question blank.
 */
export function answerExam(state: State, problem: Problem, input: string): void {
  const exam = activeExam(state);
  if (!exam || !exam.parts[exam.part].includes(problem.id)) return;
  if (input.trim() === "" || checkAnswer(problem, input).status === "invalid") delete exam.answers[problem.id];
  else exam.answers[problem.id] = input;
}

/** Leave the no-calculator part for good. */
export function startCalculatorPart(state: State): void {
  const exam = activeExam(state);
  if (!exam || exam.part === 2) return;
  exam.part = 2;
  exam.at = 0;
}

export function addExamTime(state: State, seconds: number): void {
  const exam = activeExam(state);
  if (exam) exam.seconds += seconds;
}

/** Whole minutes left on the timer, rounded up; 0 once time is up. */
export function minutesLeft(exam: ExamSession): number {
  return Math.max(0, Math.ceil(EXAM_MINUTES - exam.seconds / 60));
}

export function isExamAnswerRight(exam: ExamSession, problem: Problem): boolean {
  const input = exam.answers[problem.id];
  return input !== undefined && checkAnswer(problem, input).status === "correct";
}

/** The bonus for finishing takes answers to at least half the questions, so skipping everything earns nothing. */
export function examBonus(answered: number, total: number): number {
  return total > 0 && answered * 2 >= total ? XP.examFinished : 0;
}

/**
 * Grade the exam and save its score. A skipped question counts as wrong.
 * Returns the XP earned, or null if there was nothing to finish.
 */
export function finishExam(state: State, units: SchedUnit[], today: Day): number | null {
  const exam = activeExam(state);
  if (!exam) return null;
  const problems = [...examProblems(exam, units, 1), ...examProblems(exam, units, 2)];
  if (problems.length === 0) {
    state.exam = null;
    return null;
  }
  const record: ExamRecord = { date: today, score: 0, byStandard: {} };
  let xp = 0;
  for (const p of problems) {
    const right = isExamAnswerRight(exam, p);
    // startExam counted it as seen already, and recordAnswer is about to count it again.
    const pp = state.problems[p.id];
    if (pp && pp.seen > 0) pp.seen -= 1;
    xp += recordAnswer(state, p, right, { mode: "exam", today });
    const tally = (record.byStandard[p.standard] ??= [0, 0]);
    tally[1] += 1;
    if (right) {
      tally[0] += 1;
      record.score += 1;
    }
  }
  const bonus = examBonus(problems.filter((p) => exam.answers[p.id] !== undefined).length, problems.length);
  addXp(state, bonus, today);
  exam.finished = today;
  state.exams.push(record);
  return xp + bonus;
}

/* ---------- score report ---------- */

export function examTotal(record: ExamRecord): number {
  return Object.values(record.byStandard).reduce((sum, tally) => sum + (tally?.[1] ?? 0), 0);
}

export function examPercent(record: ExamRecord): number {
  const total = examTotal(record);
  return total ? Math.round((record.score / total) * 100) : 0;
}

/** A passing score, like 9 out of 10 on a quiz or unit check. */
export const EXAM_PASS_PERCENT = 90;

/**
 * Judged on the rounded percent the student sees. Uses the [right, asked] counts,
 * so it doesn't depend on how `score` is scaled.
 */
export function examPassed(record: ExamRecord): boolean {
  const right = Object.values(record.byStandard).reduce((sum, tally) => sum + (tally?.[0] ?? 0), 0);
  const asked = examTotal(record);
  return asked > 0 && Math.round((right / asked) * 100) >= EXAM_PASS_PERCENT;
}

/** Units with a missed question, weakest first (teaching order for ties), with [right, total] over their standards. */
export function unitsToWorkOn<U extends { standards: StandardCode[] }>(
  record: ExamRecord,
  units: U[],
): { unit: U; right: number; total: number }[] {
  return units
    .map((unit) => {
      let right = 0;
      let total = 0;
      for (const s of unit.standards) {
        right += record.byStandard[s]?.[0] ?? 0;
        total += record.byStandard[s]?.[1] ?? 0;
      }
      return { unit, right, total };
    })
    .filter((u) => u.right < u.total)
    .sort((a, b) => a.right / a.total - b.right / b.total);
}

/** How many of the test's standards `covered` includes. `allUnits` is every unit in the plan, written or not. */
export function examCoverage(
  covered: Iterable<StandardCode>,
  allUnits: { standards: StandardCode[] }[],
): { covered: number; total: number } {
  const all = new Set(allUnits.flatMap((u) => u.standards));
  return { covered: [...new Set(covered)].filter((s) => all.has(s)).length, total: all.size };
}

export function examMessage(record: ExamRecord): string {
  const pct = examPercent(record);
  if (pct === 100) return "A perfect exam! You got every single question.";
  if (pct >= EXAM_PASS_PERCENT) return "Great score! Fix up the few things you missed and you'll be in great shape.";
  if (pct >= 50) return "Good work! You know a lot of this already. The list below shows what to work on next.";
  return "Now you know where to start. Every unit you finish will push this score up.";
}
