import { describe, expect, it } from "vitest";
import {
  bothSides,
  countSolutions,
  distributeThenSolve,
  fractionsAndDecimals,
  inequalityBothSides,
} from "../src/content/u11-linear-equations/generators";
import { makeGenerated } from "../src/engine/scheduler";
import { LETTERS, type Generator, type Problem } from "../src/engine/types";

const SEEDS = 1000;

/** Evaluate one side of an equation in x, from the TeX alone. */
function evaluate(tex: string, x: number): number {
  const js = tex
    .replace(/\\tfrac\{(\d+)\}\{(\d+)\}/g, "($1/$2)")
    .replace(/\\ng\s*(?=x)/g, "~1")
    .replace(/\\ng\s*/g, "~")
    .replace(/(\d|\))(?=[x(])/g, "$1*")
    .replace(/~/g, "-");
  if (!/^[\d\s+\-*/().x]+$/.test(js)) throw new Error(`cannot evaluate ${tex}`);
  return new Function("x", `return ${js}`)(x) as number;
}

const RELATION = /=|<|>|\\le|\\ge/;

/** Split the displayed equation or inequality into its sides and symbol. */
function read(prompt: string) {
  const tex = /\\\[(.*?)\\\]/s.exec(prompt)![1]!;
  const [left, right, ...rest] = tex.split(RELATION);
  if (rest.length) throw new Error(`more than two sides: ${tex}`);
  const gap = (x: number) => evaluate(left!, x) - evaluate(right!, x);
  return { gap, slope: gap(1) - gap(0), rel: RELATION.exec(tex)![0] };
}

function holds(gap: number, rel: string): boolean {
  if (rel === "<") return gap < 0;
  if (rel === ">") return gap > 0;
  return rel === "\\le" ? gap <= 0 : gap >= 0;
}

function eachSeed(g: Generator, test: (p: Problem, seed: number) => void) {
  for (let seed = 1; seed <= SEEDS; seed++) test(makeGenerated(g, seed), seed);
}

const matching = (p: Problem, ok: (choice: string) => boolean) => LETTERS.filter((_, i) => ok(p.choices![i]!));

describe("unit 11 generators", () => {
  it.each([bothSides, distributeThenSolve, fractionsAndDecimals].map((g) => [g.id, g] as const))(
    "%s: the answer is the one solution",
    (_, g) => {
      eachSeed(g, (p, seed) => {
        const { gap, slope } = read(p.prompt);
        expect(Math.abs(slope), `seed ${seed}: ${p.prompt}`).toBeGreaterThan(0.01);
        expect(Number(p.answer), `seed ${seed}: ${p.prompt}`).toBeCloseTo(-gap(0) / slope, 6);
      });
    },
  );

  it("count-solutions: exactly one choice describes the solutions", () => {
    const kinds = new Set<string>();
    eachSeed(countSolutions, (p, seed) => {
      const { gap, slope } = read(p.prompt);
      const kind = slope !== 0 ? "one" : gap(0) === 0 ? "all" : "none";
      kinds.add(kind);
      const right = matching(p, (c) => {
        if (c === "no solutions") return kind === "none";
        if (c === "infinitely many solutions") return kind === "all";
        const x = Number(/^exactly one solution, \\\(x = (.*)\\\)$/.exec(c)![1]!.replace(/\\ng\s*/, "-"));
        return kind === "one" && gap(x) === 0;
      });
      expect(right, `seed ${seed}: ${p.prompt}`).toEqual([p.answer]);
    });
    expect([...kinds].sort()).toEqual(["all", "none", "one"]);
  });

  it("inequality-both-sides: exactly one choice has the right solutions", () => {
    eachSeed(inequalityBothSides, (p, seed) => {
      const { gap, rel } = read(p.prompt);
      const right = matching(p, (c) => {
        const [, choiceRel, n] = /^\\\(x (<|>|\\le|\\ge) (.*)\\\)$/.exec(c)!;
        const v = Number(n!.replace(/\\ng\s*/, "-"));
        // Half steps from -15 to 15 cover both sides of every boundary and the boundaries themselves.
        return Array.from({ length: 61 }, (_, i) => i / 2 - 15).every(
          (x) => holds(gap(x), rel) === holds(x - v, choiceRel!),
        );
      });
      expect(right, `seed ${seed}: ${p.prompt}`).toEqual([p.answer]);
    });
  });

  it.each([countSolutions, inequalityBothSides].map((g) => [g.id, g] as const))(
    "%s puts the answer in each position about equally often",
    (_, g) => {
      const answers = Array.from({ length: SEEDS }, (_, i) => makeGenerated(g, i + 1).answer);
      for (const l of LETTERS) {
        const share = answers.filter((a) => a === l).length / answers.length;
        expect(share, l).toBeGreaterThan(0.18);
        expect(share, l).toBeLessThan(0.32);
      }
    },
  );
});
