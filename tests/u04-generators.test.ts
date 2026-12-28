import { describe, expect, it } from "vitest";
import { distribute, factorGcf, generators, subtractExpressions } from "../src/content/u04-linear-expressions/generators";
import { makeGenerated } from "../src/engine/scheduler";
import { LETTERS } from "../src/engine/types";

/** Evaluate the LaTeX these generators emit, independently of how they built it. */
function evaluate(tex: string, x: number): number {
  const js = tex
    .replace(/\\ng\s*/g, "~")
    .replace(/(\d)x/g, "$1*x")
    .replace(/(\d|\))\(/g, "$1*(")
    .replace(/~/g, "-");
  if (!/^[\d\s+\-*()x]+$/.test(js)) throw new Error(`cannot evaluate ${tex}`);
  return new Function("x", `return ${js}`)(x) as number;
}

const math = (text: string) => /\\\((.*?)\\\)/.exec(text)![1]!;
const equivalent = (a: string, b: string) => [-3, 0, 2, 7].every((x) => evaluate(a, x) === evaluate(b, x));

/** Greatest common factor of the terms left inside f(px + q). */
function innerGcf(tex: string): number {
  const inside = /\((.*)\)/.exec(tex)![1]!;
  const q = evaluate(inside, 0);
  const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b));
  return gcd(evaluate(inside, 1) - q, q);
}

describe("unit 4 generators", () => {
  it.each(generators.map((g) => [g.id, g] as const))("%s has exactly one correct choice", (_, g) => {
    for (let seed = 1; seed <= 2000; seed++) {
      const p = makeGenerated(g, seed);
      const target = math(p.prompt);
      let matches = LETTERS.filter((_, i) => equivalent(math(p.choices![i]!), target));
      if (p.prompt.includes("***greatest***")) {
        expect(matches, `seed ${seed}`).toHaveLength(2);
        matches = matches.filter((l) => innerGcf(math(p.choices![LETTERS.indexOf(l)]!)) === 1);
      }
      expect(matches, `seed ${seed}: ${p.prompt}`).toEqual([p.answer]);
    }
  });

  it.each([distribute, subtractExpressions, factorGcf].map((g) => [g.id, g] as const))(
    "%s doesn't favor one answer position",
    (_, g) => {
      const answers = Array.from({ length: 2000 }, (_, i) => makeGenerated(g, i + 1).answer);
      for (const l of LETTERS) {
        const share = answers.filter((a) => a === l).length / answers.length;
        expect(share, l).toBeGreaterThan(0);
        expect(share, l).toBeLessThan(0.5);
      }
    },
  );
});
