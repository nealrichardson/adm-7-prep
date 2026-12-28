import { describe, expect, it } from "vitest";
import { generators } from "../src/content/u07-exponents/generators";
import { makeGenerated } from "../src/engine/scheduler";
import { LETTERS, type Problem } from "../src/engine/types";

const SEEDS = 2000;

/** Evaluate the LaTeX these generators emit, independently of how they built it. */
function evaluate(tex: string): number {
  const js = tex
    .replace(/\\dfrac\{((?:[^{}]|\{[^{}]*\})*)\}\{((?:[^{}]|\{[^{}]*\})*)\}/g, "(($1)/($2))")
    .replace(/\\ng\s*/g, "-")
    .replace(/\\cdot/g, "*")
    .replace(/\^\{([^{}]*)\}/g, "**($1)");
  if (!/^[\d\s\-*/()]+$/.test(js)) throw new Error(`cannot evaluate ${tex}`);
  return new Function(`return ${js}`)() as number;
}

const math = (text: string) => [...text.matchAll(/\\\((.*?)\\\)/g)].map((m) => m[1]!);
/** Equal up to rounding, however large or small the numbers are. */
const same = (a: number, b: number) => Math.abs(a - b) <= 1e-9 * Math.max(Math.abs(a), Math.abs(b));

function fraction(answer: string): number {
  const [top, bottom = "1"] = answer.split("/");
  return Number(top) / Number(bottom);
}

function checkNumeric(p: Problem, where: string) {
  const [expr, form] = math(p.prompt);
  if (p.prompt.startsWith("What is the value of")) {
    expect(same(evaluate(expr!), fraction(p.answer)), where).toBe(true);
    return;
  }
  // "… can be written in the form a^n": only one n works, since a > 1.
  const base = Number(/^(\d+)\^n$/.exec(form!)![1]);
  expect(base, where).toBeGreaterThan(1);
  expect(Number.isInteger(Number(p.answer)), where).toBe(true);
  expect(same(evaluate(expr!), base ** Number(p.answer)), where).toBe(true);
}

describe("unit 7 generators", () => {
  it("evaluates the LaTeX correctly", () => {
    expect(evaluate(String.raw`\dfrac{2^{\ng 3} \cdot 2}{2^{\ng 5}}`)).toBe(8);
    expect(evaluate(String.raw`(\ng 5)^{3}`)).toBe(-125);
    expect(evaluate(String.raw`(3^{\ng 1})^{\ng 2}`)).toBeCloseTo(9, 9);
    expect(evaluate(String.raw`\dfrac{1}{7^{2}}`)).toBe(1 / 49);
  });

  it.each(generators.map((g) => [g.id, g] as const))("%s has the right answer", (_, g) => {
    for (let seed = 1; seed <= SEEDS; seed++) {
      const p = makeGenerated(g, seed);
      const where = `seed ${seed}: ${p.prompt}`;
      if (p.type === "numeric") {
        checkNumeric(p, where);
        continue;
      }
      const target = evaluate(math(p.prompt)[0]!);
      const values = p.choices!.map((c) => evaluate(math(c)[0]!));
      expect(LETTERS.filter((_, i) => same(values[i]!, target)), where).toEqual([p.answer]);
      // No two choices are equal, so a student can't rule out a matching pair.
      expect(values.every((v, i) => values.every((w, j) => i === j || !same(v, w))), where).toBe(true);
      expect(Object.keys(p.distractorNotes!), where).toHaveLength(3);
    }
  });

  // mixed-rules has no multiple-choice questions.
  it.each(generators.slice(0, 4).map((g) => [g.id, g] as const))(
    "%s puts the answer in each position about equally often",
    (_, g) => {
      const answers = Array.from({ length: SEEDS }, (_, i) => makeGenerated(g, i + 1))
        .filter((p) => p.type === "mc")
        .map((p) => p.answer);
      expect(answers.length).toBeGreaterThan(SEEDS / 3);
      for (const l of LETTERS) {
        const share = answers.filter((a) => a === l).length / answers.length;
        expect(share, l).toBeGreaterThan(0.19);
        expect(share, l).toBeLessThan(0.31);
      }
    },
  );
});
