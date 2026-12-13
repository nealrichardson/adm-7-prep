import type { Problem, StandardCode, UnitContent } from "../src/engine/types";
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
  const content: UnitContent = {
    cards: [],
    problems,
    reviewed: true,
    generators: standards.map((s) => ({
      id: `${s}:test-gen`,
      standard: s,
      make: (rng) => {
        const { id: _id, ...rest } = mkProblem(s, 0, rng.pick([1, 2] as const));
        return rest;
      },
    })),
  };
  return { id, standards, content };
}
