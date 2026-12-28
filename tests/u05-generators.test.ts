import { describe, expect, it } from "vitest";
import { discountThenTax, evaluateExpression, partOfNumber } from "../src/content/u05-multi-step-rational/generators";
import { makeGenerated } from "../src/engine/scheduler";
import type { Generator } from "../src/engine/types";

/** Check 2,000 seeds against an answer worked out from the prompt alone. */
function recompute(g: Generator, solve: (prompt: string) => number) {
  for (let seed = 1; seed <= 2000; seed++) {
    const p = makeGenerated(g, seed);
    expect(Number(p.answer), `seed ${seed}: ${p.prompt}`).toBeCloseTo(solve(p.prompt), 9);
  }
}

/** Evaluate the TeX in a prompt after substituting the given values. */
function evaluate(tex: string, values: Record<string, number>): number {
  const js = tex
    .replace(/\\dfrac\{(.*)\}\{(.*)\}/, "(($1)/($2))")
    .replace(/\\ng\s*/g, "~")
    .replace(/(\d)(?=[a-z(])/g, "$1*")
    .replace(/~(?=[a-z])/g, "~1*")
    .replace(/~/g, "-")
    .replace(/[a-z]/g, (v) => `(${values[v]})`);
  if (!/^[\d\s+\-*/().]+$/.test(js)) throw new Error(`cannot evaluate ${tex}`);
  return new Function(`return ${js}`)() as number;
}

describe("unit 5 generators", () => {
  it("evaluate-expression", () => {
    recompute(evaluateExpression, (prompt) => {
      const [expr, ...given] = [...prompt.matchAll(/\\\((.*?)\\\)/g)].map((m) => m[1]!);
      const values = Object.fromEntries(
        given.map((g) => {
          const [v, n] = g.split(" = ");
          return [v!, Number(n!.replace(/\\ng\s*/, "-"))];
        }),
      );
      return evaluate(expr!, values);
    });
  });

  it("evaluate-expression skips the step for the top when there is no added number", () => {
    let seen = 0;
    for (let seed = 1; seed <= 2000; seed++) {
      const p = makeGenerated(evaluateExpression, seed);
      if (!/\\dfrac\{[^}]*x \}/.test(p.prompt)) continue;
      seen++;
      expect(p.explanation, p.prompt).not.toContain("The top is");
    }
    expect(seen).toBeGreaterThan(0);
  });

  it("part-of-number", () => {
    recompute(partOfNumber, (prompt) => {
      const pct = /What is (\d+)% of (\d+)\?/.exec(prompt);
      if (pct) return (Number(pct[1]) / 100) * Number(pct[2]);
      const frac = /\\tfrac\{(\d+)\}\{(\d+)\}\\\) of (\d+)\?/.exec(prompt)!;
      return (Number(frac[1]) * Number(frac[3])) / Number(frac[2]);
    });
  });

  it("discount-then-tax comes out to whole cents", () => {
    recompute(discountThenTax, (prompt) => {
      const [, price, off, tax] = /costs \$(\d+)\..* for (\d+)% off\..* tax of (\d+)%/.exec(prompt)!.map(Number);
      return price! * (1 - off! / 100) * (1 + tax! / 100);
    });
  });

  it("discount-then-tax uses realistic prices", () => {
    const range: Record<string, [number, number]> = {
      "pair of skates": [40, 160],
      tent: [60, 200],
      desk: [80, 200],
      coat: [40, 160],
      backpack: [40, 80],
      lamp: [40, 80],
    };
    for (let seed = 1; seed <= 2000; seed++) {
      const { prompt } = makeGenerated(discountThenTax, seed);
      const [, item, price] = /^A (.*?) costs \$(\d+)\./.exec(prompt)!;
      const [lo, hi] = range[item!]!;
      expect(Number(price), prompt).toBeGreaterThanOrEqual(lo);
      expect(Number(price), prompt).toBeLessThanOrEqual(hi);
    }
  });
});
