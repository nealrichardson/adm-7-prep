import { describe, expect, it } from "vitest";
import {
  constantFromTable,
  equationFromTable,
  pointOnLine,
  unitRate,
  useUnitRate,
  whichIsProportional,
} from "../src/content/u02-ratios-proportions/generators";
import { makeGenerated } from "../src/engine/scheduler";
import { LETTERS, type Generator, type Problem } from "../src/engine/types";
import { replaceFigures } from "../src/visuals/figure";
import type { FigureSpec } from "../src/visuals/types";

const SEEDS = 2000;

function forSeeds(g: Generator, check: (p: Problem, where: string) => void) {
  for (let seed = 1; seed <= SEEDS; seed++) {
    const p = makeGenerated(g, seed);
    check(p, `seed ${seed}: ${p.prompt}`);
  }
}

/** "1\tfrac{3}{4}", "\tfrac{3}{4}" or "2.5" as a number. */
function value(tex: string): number {
  const m = /^(\d*)\\tfrac\{(\d+)\}\{(\d+)\}$/.exec(tex);
  if (m) return Number(m[1] || 0) + Number(m[2]) / Number(m[3]);
  if (!/^[\d.]+$/.test(tex)) throw new Error(`cannot read ${tex}`);
  return Number(tex);
}

/** A numeric answer such as "7/2" or "12". */
function answer(p: Problem): number {
  const [n, d = "1"] = p.answer.split("/");
  return Number(n) / Number(d);
}

/** The one point labeled on the graph in a prompt. The dot, its label, the line and the alt text must agree. */
function labeledPoint(p: Problem, where: string): [number, number] {
  const specs: FigureSpec[] = [];
  replaceFigures(p.prompt, (s) => (specs.push(s), ""));
  expect(specs.length, where).toBe(1);
  const s = specs[0]!;
  if (s.kind !== "plane") throw new Error(`not a graph: ${where}`);
  expect([s.lines!.length, s.points!.length], where).toEqual([1, 1]);
  const { at, label } = s.points![0]!;
  const [a, b] = /^\((\d+), ([\d.]+)\)$/.exec(label!)!.slice(1).map(Number) as [number, number];
  expect(at[0], where).toBe(a);
  expect(at[1], where).toBeCloseTo(b, 9);
  expect(s.alt, where).toContain(`(0, 0) and goes through ${label}`);
  // The line starts at the origin and passes through the dot, which is on the grid.
  const [[x0, y0], [x1, y1]] = s.lines![0]!.through;
  expect([x0, y0], where).toEqual([0, 0]);
  expect(x1 * at[1], where).toBeCloseTo(y1 * at[0], 9);
  expect(at[0] > 0 && at[0] <= s.x[1] && at[1] > 0 && at[1] <= s.y[1], where).toBe(true);
  return [a, b];
}

const math = (text: string) => [...text.matchAll(/\\\((.*?)\\\)/g)].map((m) => m[1]!);

/** The number cells of each table row, without the label column. */
const rows = (prompt: string) =>
  prompt
    .split("\n")
    .filter((l) => l.startsWith("|") && !l.startsWith("|---"))
    .map((l) => l.split("|").slice(2, -1).map(Number));

const isProportional = (xs: number[], ys: number[]) => xs.every((x, i) => Math.abs(ys[i]! * xs[0]! - ys[0]! * x) < 1e-9);

/** Value of the right side of "y = 3x", "y = \tfrac{1}{2}x", "y = x + 4" or "y = x - 4". */
function evaluate(equation: string, x: number): number {
  const times = /^y = (.+)x$/.exec(equation);
  if (times) return value(times[1]!) * x;
  const plus = /^y = x ([+-]) (\d+)$/.exec(equation);
  if (!plus) throw new Error(`cannot read ${equation}`);
  return plus[1] === "+" ? x + Number(plus[2]) : x - Number(plus[2]);
}

describe("unit 2 generators", () => {
  it("unit-rate", () => {
    forSeeds(unitRate, (p, where) => {
      const [amount, time] = math(p.prompt).map(value);
      expect(answer(p), where).toBeCloseTo(amount! / time!, 9);
    });
  });

  it("use-unit-rate", () => {
    forSeeds(useUnitRate, (p, where) => {
      const [amount, time] = math(p.prompt).map(value);
      // The question repeats the story's verb: "A drill digs … how many feet will it dig in 8 minutes?"
      const [, verb, n] = /will it (\w+) in (\d+) (?:minute|hour)s\?$/.exec(p.prompt)!;
      expect(p.prompt, where).toMatch(new RegExp(String.raw`^A [a-z ]+ ${verb}s \\\(`));
      expect(answer(p), where).toBeCloseTo((amount! / time!) * Number(n), 9);
    });
  });

  it("constant-from-table", () => {
    forSeeds(constantFromTable, (p, where) => {
      const [xs, ys] = rows(p.prompt);
      expect(isProportional(xs!, ys!), where).toBe(true);
      expect(answer(p), where).toBeCloseTo(ys![0]! / xs![0]!, 9);
    });
  });

  it("which-is-proportional has exactly one proportional row", () => {
    forSeeds(whichIsProportional, (p, where) => {
      const [xs, ...ys] = rows(p.prompt);
      expect(ys, where).toHaveLength(4);
      expect(ys.flat().every((y) => y > 0), where).toBe(true);
      expect(p.choices, where).toEqual(["Row P", "Row Q", "Row R", "Row S"]);
      expect(LETTERS.filter((_, i) => isProportional(xs!, ys[i]!)), where).toEqual([p.answer]);
    });
  });

  it("equation-from-table has exactly one equation that fits every column", () => {
    forSeeds(equationFromTable, (p, where) => {
      const [xs, ys] = rows(p.prompt);
      const fits = LETTERS.filter((_, i) => {
        const equation = math(p.choices![i]!)[0]!;
        return xs!.every((x, j) => Math.abs(evaluate(equation, x) - ys![j]!) < 1e-9);
      });
      expect(fits, where).toEqual([p.answer]);
    });
  });

  it("point-on-line", () => {
    const asked = new Set<string>();
    forSeeds(pointOnLine, (p, where) => {
      const [a, b] = labeledPoint(p, where);
      const [, given, n] = /when \\\(([xy]) = ([\d.]+)\\\)\?$/.exec(p.prompt)!;
      asked.add(given!);
      const expected = given === "x" ? (Number(n) * b) / a : (Number(n) * a) / b;
      expect(answer(p), where).toBeCloseTo(expected, 9);
    });
    expect([...asked].sort()).toEqual(["x", "y"]);
  });

  it.each([whichIsProportional, equationFromTable].map((g) => [g.id, g] as const))(
    "%s puts the answer in each position about equally often",
    (_, g) => {
      const answers = Array.from({ length: SEEDS }, (_, i) => makeGenerated(g, i + 1).answer);
      for (const l of LETTERS) {
        const share = answers.filter((a) => a === l).length / SEEDS;
        expect(share, l).toBeGreaterThan(0.2);
        expect(share, l).toBeLessThan(0.3);
      }
    },
  );
});
