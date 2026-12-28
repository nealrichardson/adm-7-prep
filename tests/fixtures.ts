import type { Generator, Problem, StandardCode, UnitContent } from "../src/engine/types";
import type { SchedUnit } from "../src/engine/scheduler";

export function mkProblem(standard: StandardCode, i: number, difficulty: 1 | 2 | 3 = 1): Problem {
  return {
    id: `${standard.slice(3)}-${String(i).padStart(2, "0")}`,
    standard,
    type: "numeric",
    calculator: false,
    difficulty,
    prompt: "p",
    answer: "1",
    explanation: "e",
  };
}

export function mkUnit(id: number, standards: StandardCode[], perStandard = 20): SchedUnit {
  const problems = standards.flatMap((s) =>
    Array.from({ length: perStandard }, (_, i) => mkProblem(s, i + 1, ((i % 3) + 1) as 1 | 2 | 3)),
  );
  const generators: Generator[] = standards.map((s) => ({
    id: `${s}:test-gen`,
    standard: s,
    make: (rng) => {
      const { id: _id, ...rest } = mkProblem(s, 0, rng.pick([1, 2] as const));
      return rest;
    },
  }));
  const question = { type: "numeric", prompt: "p", answer: "1", explanation: "e" } as const;
  // One lesson per standard.
  const cards = standards.map((s, i) => ({
    id: `lesson-${i + 1}`,
    title: s,
    body: "b",
    check: question,
    practice: {
      questions: [question, question, question],
      generators: [generators[i]!],
      quiz: problems.filter((p) => p.standard === s).map((p) => p.id),
    },
  }));
  const content: UnitContent = { cards, problems, generators, reviewed: true };
  return { id, standards, content };
}
