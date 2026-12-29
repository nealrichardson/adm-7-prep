/**
 * Content validator: run by `npm run validate`, by vitest, and in CI (blocks deploy).
 * Returns a list of human-readable errors; empty means the content is valid.
 */
import { parseRational } from "../engine/rational";
import { checkAnswer } from "../engine/checker";
import { LETTERS, type Generator, type LessonCard, type Problem } from "../engine/types";
import { makeGenerated } from "../engine/scheduler";
import { renderTex, splitMath } from "../render/math";
import { checkFigure, replaceFigures } from "../visuals/figure";
import type { UnitMeta } from "./units";
import type { UnitContent } from "../engine/types";

export const AUTHORED_PER_STANDARD = 20;
export const GENERATOR_SEEDS = 1000;
/** Authored questions a lesson needs (including `check`): fewer if a generator can supply more. */
export const LESSON_QUESTIONS = { withGenerator: 4, withoutGenerator: 10 } as const;
const NO_CALC_SHARE = [0.15, 0.85] as const;

type Text = { where: string; text: string };

function problemTexts(p: Pick<Problem, "prompt" | "explanation" | "choices" | "distractorNotes">, where: string): Text[] {
  return [
    { where: `${where} prompt`, text: p.prompt },
    { where: `${where} explanation`, text: p.explanation },
    ...(p.choices ?? []).map((c, i) => ({ where: `${where} choice ${LETTERS[i]}`, text: c })),
    ...Object.entries(p.distractorNotes ?? {}).map(([k, v]) => ({ where: `${where} note ${k}`, text: v })),
  ];
}

/**
 * KaTeX's error message for each snippet checked so far, or null if it renders. Generators repeat
 * the same snippets thousands of times, and a snippet always renders the same way.
 */
const texErrors = new Map<string, string | null>();

function texError(tex: string, display: boolean): string | null {
  const key = `${display ? "display" : "inline"} ${tex}`;
  let error = texErrors.get(key);
  if (error === undefined) {
    try {
      renderTex(tex, display, true);
      error = null;
    } catch (e) {
      error = (e as Error).message;
    }
    texErrors.set(key, error);
  }
  return error;
}

export function checkText({ where, text: withFigures }: Text): string[] {
  const errors: string[] = [];
  const text = replaceFigures(withFigures, (spec) => {
    errors.push(...checkFigure(spec).map((m) => `${where}: ${m}`));
    return "";
  });
  if (/@@/.test(text)) errors.push(`${where}: stray @@, or a broken figure`);
  if (/\\\(|\\\)|\\\[|\\\]/.test(splitMath(text).filter((s) => s.kind === "text").map((s) => s.value).join("")))
    errors.push(`${where}: unbalanced math delimiters`);
  for (const seg of splitMath(text)) {
    if (seg.kind === "math") {
      const error = texError(seg.value, seg.display);
      if (error !== null) errors.push(`${where}: KaTeX error in "${seg.value}": ${error}`);
      if (/(^|[(=,]\s*)-\s*\d/.test(seg.value))
        errors.push(`${where}: negative number in math "${seg.value}" should use \\ng (raised minus)`);
    } else if (/\\[a-zA-Z]/.test(seg.value)) {
      errors.push(`${where}: TeX command outside math delimiters: "${seg.value.trim().slice(0, 60)}"`);
    } else if (/(^|[\s(])-\d/.test(seg.value)) {
      errors.push(`${where}: negative number in text should use the raised minus ⁻`);
    }
  }
  return errors;
}

export function checkProblem(p: Problem | Omit<Problem, "id">, where: string, quick = false): string[] {
  const errors: string[] = [];
  const e = (msg: string) => errors.push(`${where}: ${msg}`);
  if (!p.prompt.trim()) e("empty prompt");
  if (!p.explanation.trim()) e("empty explanation");
  if (!quick && ![1, 2, 3].includes(p.difficulty)) e(`bad difficulty ${p.difficulty}`);
  if (p.type === "mc") {
    if (p.choices?.length !== 4) e("mc needs exactly 4 choices");
    else if (new Set(p.choices.map((c) => c.trim())).size !== 4) e("mc choices must be distinct");
    if (!(LETTERS as readonly string[]).includes(p.answer)) e(`mc answer "${p.answer}" is not A–D`);
    if (p.distractorNotes?.[p.answer as "A"]) e("distractorNotes has a note on the correct answer");
    if (p.tolerance !== undefined || p.unit !== undefined) e("tolerance/unit are for numeric problems");
  } else {
    if (p.choices) e("numeric problem has choices");
    if (p.distractorNotes) e("numeric problem has distractorNotes");
    if (!parseRational(p.answer)) e(`numeric answer "${p.answer}" does not parse`);
    else if (checkAnswer({ ...p, id: "x" } as Problem, p.answer).status !== "correct")
      e("numeric answer does not check against itself");
    if (p.answer.replace(/\s/g, "").length > 10) e("numeric answer longer than the 10-box grid");
  }
  for (const t of problemTexts(p, where)) errors.push(...checkText(t));
  return errors;
}

function checkGenerator(g: Generator, unit: UnitMeta): string[] {
  const errors: string[] = [];
  if (!unit.standards.includes(g.standard)) errors.push(`${g.id}: standard ${g.standard} is not in unit ${unit.id}`);
  if (!g.id.startsWith(g.standard.slice(3) + ":")) errors.push(`${g.id}: id should start with "${g.standard.slice(3)}:"`);
  const prompts = new Set<string>();
  for (let seed = 1; seed <= GENERATOR_SEEDS; seed++) {
    let p: Problem;
    try {
      p = makeGenerated(g, seed);
    } catch (err) {
      errors.push(`${g.id} seed ${seed}: threw ${(err as Error).message}`);
      break;
    }
    prompts.add(p.prompt);
    const errs = [
      ...(p.standard !== g.standard ? [`${g.id} seed ${seed}: wrong standard`] : []),
      ...checkProblem(p, `${g.id} seed ${seed}`),
    ];
    if (errs.length) {
      errors.push(...errs.slice(0, 5));
      break; // one bad seed is enough to report
    }
  }
  if (prompts.size < GENERATOR_SEEDS / 10) errors.push(`${g.id}: only ${prompts.size} distinct prompts in ${GENERATOR_SEEDS} seeds`);
  return errors;
}

/** Every lesson has a check and enough questions, and every unit problem belongs to exactly one lesson. */
export function checkLessonPractice(content: UnitContent, unit: UnitMeta): string[] {
  const { cards, problems, generators } = content;
  const errors: string[] = [];
  const e = (msg: string) => errors.push(`unit ${unit.id}: ${msg}`);
  const quizCount = new Map<string, number>(problems.map((p) => [p.id, 0]));
  for (const c of cards) {
    if (!c.practice || !c.check) {
      e(`lesson "${c.id}" needs check and practice`);
      continue;
    }
    const { questions, generators: gens, quiz } = c.practice;
    const all = [c.check, ...questions];
    const want = gens.length ? LESSON_QUESTIONS.withGenerator : LESSON_QUESTIONS.withoutGenerator;
    if (all.length < want) e(`lesson "${c.id}" has ${all.length} questions (want at least ${want})`);
    if (new Set(all.map((q) => q.prompt)).size !== all.length) e(`lesson "${c.id}" repeats a question`);
    if (all.some((q) => problems.some((p) => p.prompt === q.prompt))) e(`lesson "${c.id}" reuses a unit problem`);
    questions.forEach((q, i) =>
      errors.push(
        ...checkProblem(
          { ...q, standard: unit.standards[0]!, calculator: false, difficulty: 1 },
          `unit ${unit.id} lesson "${c.id}" question ${i + 2}`,
          true,
        ),
      ),
    );
    for (const g of gens) if (!generators.includes(g)) e(`lesson "${c.id}" generator ${g.id} is not in the unit's generators`);
    if (quiz.length === 0 && gens.length === 0) e(`lesson "${c.id}" has nothing to quiz`);
    for (const id of quiz) {
      if (!quizCount.has(id)) e(`lesson "${c.id}" quiz lists unknown problem ${id}`);
      else quizCount.set(id, quizCount.get(id)! + 1);
    }
  }
  for (const [id, n] of quizCount) if (n !== 1) e(`${id} is in ${n} lesson quizzes (want exactly 1)`);
  return errors;
}

export function checkCards(cards: LessonCard[], unit: UnitMeta): string[] {
  const errors: string[] = [];
  if (new Set(cards.map((c) => c.id)).size !== cards.length) errors.push(`unit ${unit.id}: duplicate lesson card ids`);
  const [lo, hi] = unit.reviewUnit ? [1, 3] : [2, 5];
  if (cards.length < lo || cards.length > hi) errors.push(`unit ${unit.id}: ${cards.length} lesson cards (want ${lo}–${hi})`);
  cards.forEach((c, i) => {
    const where = `unit ${unit.id} card ${i + 1}`;
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(c.id)) errors.push(`${where}: id "${c.id}" should be kebab-case`);
    if (!c.title.trim()) errors.push(`${where}: empty title`);
    errors.push(...checkText({ where, text: c.body }));
    if (c.check)
      errors.push(
        ...checkProblem({ ...c.check, standard: unit.standards[0]!, calculator: false, difficulty: 1 }, `${where} check`, true),
      );
  });
  return errors;
}

/** Problem and lesson ids name one question in saved progress and problem reports, so no two units may share one. */
export function checkUniqueIds(units: { content: Pick<UnitContent, "cards" | "problems"> }[]): string[] {
  const repeats = (ids: string[]) => [...new Set(ids.filter((id, i) => ids.indexOf(id) !== i))];
  return [
    ...repeats(units.flatMap((u) => u.content.problems.map((p) => p.id))).map((id) => `duplicate problem id ${id}`),
    ...repeats(units.flatMap((u) => [...new Set(u.content.cards.map((c) => c.id))])).map((id) => `lesson id "${id}" is in two units`),
  ];
}

export function validateContent(units: { meta: UnitMeta; content: UnitContent }[]): string[] {
  const errors = checkUniqueIds(units);
  for (const { meta, content } of units) {
    errors.push(...checkCards(content.cards, meta), ...checkLessonPractice(content, meta));
    for (const p of content.problems) {
      if (!meta.standards.includes(p.standard)) errors.push(`${p.id}: standard ${p.standard} is not in unit ${meta.id}`);
      if (!new RegExp(`^${p.standard.slice(3).replace(/\./g, "\\.")}-\\d{2}$`).test(p.id))
        errors.push(`${p.id}: id should look like "${p.standard.slice(3)}-NN"`);
      errors.push(...checkProblem(p, p.id));
    }
    for (const s of meta.standards) {
      const mine = content.problems.filter((p) => p.standard === s);
      if (mine.length !== AUTHORED_PER_STANDARD)
        errors.push(`unit ${meta.id}: ${s} has ${mine.length} authored problems (want ${AUTHORED_PER_STANDARD})`);
      const dok = (d: number) => mine.filter((p) => p.difficulty === d).length;
      if (mine.length && (dok(1) < 3 || dok(2) < 6 || dok(3) < 1))
        errors.push(`unit ${meta.id}: ${s} DOK mix ${dok(1)}/${dok(2)}/${dok(3)} (want ≥3 / ≥6 / ≥1)`);
    }
    const noCalc = content.problems.filter((p) => !p.calculator).length / Math.max(1, content.problems.length);
    if (content.problems.length && (noCalc < NO_CALC_SHARE[0] || noCalc > NO_CALC_SHARE[1]))
      errors.push(`unit ${meta.id}: ${Math.round(noCalc * 100)}% calculator-inactive (want ${NO_CALC_SHARE.join("–")})`);
    for (const g of content.generators) errors.push(...checkGenerator(g, meta));
  }
  return errors;
}
