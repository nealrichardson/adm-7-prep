/** Used by the proofread-unit skill: list a unit's questions without the key, and compare answers with it. */
import { checkAnswer } from "../src/engine/checker";
import { makeGenerated } from "../src/engine/scheduler";
import { LETTERS, type LessonQuestion, type Problem, type UnitContent } from "../src/engine/types";

export const GENERATOR_SAMPLES = 8;

export type Item = { id: string; calculator?: boolean; question: LessonQuestion };
export type Answers = Record<string, string | { answer: string; note?: string }>;

/** Every question a student could see: lesson questions, authored problems, and generator samples. */
export function unitItems(content: UnitContent): Item[] {
  const ofProblem = (p: Problem): Item => ({ id: p.id, calculator: p.calculator, question: p });
  return [
    ...content.cards.flatMap((c) =>
      [...(c.check ? [c.check] : []), ...(c.practice?.questions ?? [])].map((question, i) => ({ id: `${c.id}/${i + 1}`, question })),
    ),
    ...content.problems.map(ofProblem),
    ...content.generators.flatMap((g) =>
      Array.from({ length: GENERATOR_SAMPLES }, (_, i) => ofProblem(makeGenerated(g, 7919 * (i + 1)))),
    ),
  ];
}

/** Markdown with no answers, explanations or distractor notes. */
export function questionSheet(items: Item[]): string {
  return items
    .map(({ id, calculator, question: q }) =>
      [
        `## ${id}${calculator === undefined ? "" : calculator ? " (calculator)" : " (no calculator)"}`,
        q.prompt.trim(),
        ...(q.type === "mc"
          ? [q.choices!.map((c, i) => `${LETTERS[i]}. ${c}`).join("\n")]
          : [`Numeric answer${q.unit ? ` in ${q.unit}` : ""}${q.tolerance === undefined ? "" : ` (within ${q.tolerance})`}`]),
      ].join("\n\n"),
    )
    .join("\n\n");
}

export type Comparison = { solved: number; mismatches: string[]; missing: string[]; unknown: string[]; notes: string[] };

export function compareAnswers(items: Item[], answers: Answers): Comparison {
  const out: Comparison = { solved: 0, mismatches: [], missing: [], unknown: [], notes: [] };
  const ids = new Set(items.map((i) => i.id));
  out.unknown = Object.keys(answers).filter((id) => !ids.has(id));
  for (const { id, question } of items) {
    const given = answers[id];
    const answer = (typeof given === "string" ? given : (given?.answer ?? "")).trim();
    if (!answer) {
      out.missing.push(id);
      continue;
    }
    out.solved += 1;
    if (typeof given === "object" && given.note) out.notes.push(`${id}: ${given.note}`);
    const p: Problem = { standard: "NC.7.EE.1", calculator: false, difficulty: 1, ...question, id };
    if (checkAnswer(p, answer).status !== "correct") out.mismatches.push(`${id}: you said ${answer}, the key says ${question.answer}`);
  }
  return out;
}
