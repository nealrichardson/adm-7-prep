import { describe, expect, it } from "vitest";
import {
  equationStory,
  generators,
  graphInequality,
  inequalityStory,
  parenthesesEquation,
  solveInequality,
  twoStepEquation,
  writeEquation,
} from "../src/content/u06-equations-inequalities/generators";
import { makeGenerated } from "../src/engine/scheduler";
import { LETTERS, type Generator, type Problem } from "../src/engine/types";
import { replaceFigures } from "../src/visuals/figure";
import type { FigureSpec } from "../src/visuals/types";

const SEEDS = 2000;

/** Run a check on every seed's problem. */
function eachSeed(g: Generator, check: (p: Problem, label: string) => void) {
  for (let seed = 1; seed <= SEEDS; seed++) {
    const p = makeGenerated(g, seed);
    check(p, `seed ${seed}: ${p.prompt}`);
  }
}

/** Evaluate the LaTeX these generators emit, independently of how they built it. */
function evaluate(tex: string, v: number): number {
  const js = tex
    .replace(/\\tfrac\{(\d+)\}\{(\d+)\}/g, "($1/$2)")
    .replace(/\\ng\s*/g, "~")
    .replace(/(\d|\))(?=[xn(])/g, "$1*")
    .replace(/~(?=[xn])/g, "~1*")
    .replace(/~/g, "-")
    .replace(/[xn]/g, `(${v})`);
  if (!/^[\d\s+\-*/().]+$/.test(js)) throw new Error(`cannot evaluate ${tex}`);
  return new Function(`return ${js}`)() as number;
}

const math = (text: string) => [...text.matchAll(/\\\((.*?)\\\)/g)].map((m) => m[1]!);
/** Every number in a story, in order. */
const numbers = (text: string) => (text.match(/\d+/g) ?? []).map(Number);

const holdsAt = (equation: string, v: number) => {
  const [left, right] = equation.split(" = ");
  return Math.abs(evaluate(left!, v) - evaluate(right!, v)) < 1e-9;
};

/** The solution of a linear equation, from its values at 0 and 1. */
const solve = (equation: string) => {
  const [left, right] = equation.split(" = ");
  const at0 = evaluate(left!, 0) - evaluate(right!, 0);
  const at1 = evaluate(left!, 1) - evaluate(right!, 1);
  return at0 / (at0 - at1);
};

/** Which points from −200 to 200, by halves, satisfy a linear inequality. */
const solutionSet = (tex: string) => {
  const [, left, op, right] = /^(.*) (<|>|\\le|\\ge) (.*)$/.exec(tex)!;
  // Both sides are linear, so their values at 0 and 1 give the rest.
  const at0 = evaluate(left!, 0) - evaluate(right!, 0);
  const slope = evaluate(left!, 1) - evaluate(right!, 1) - at0;
  let s = "";
  for (let i = -400; i <= 400; i++) {
    const d = at0 + (slope * i) / 2;
    s += (op === "<" ? d < 0 : op === ">" ? d > 0 : op === "\\le" ? d <= 0 : d >= 0) ? "1" : "0";
  }
  return s;
};

/** Read the number line in a text back into an inequality. Its alt text must describe the same graph. */
const readGraph = (text: string) => {
  const specs: FigureSpec[] = [];
  replaceFigures(text, (f) => (specs.push(f), ""));
  expect(specs.length).toBe(1);
  const s = specs[0]!;
  if (s.kind !== "numberLine") throw new Error(`not a number line: ${s.kind}`);
  expect(s.points ?? []).toEqual([]);
  expect(s.ranges!.length).toBe(1);
  const { from, to, openFrom, openTo } = s.ranges![0]!;
  // A ray has exactly one end, and it's inside the part of the line that's drawn.
  expect((from === undefined) !== (to === undefined)).toBe(true);
  const right = from !== undefined;
  const end = (right ? from : to)!;
  const open = Boolean(right ? openFrom : openTo);
  expect(end > s.min && end < s.max && Number.isInteger(end)).toBe(true);
  const [, circle, sign, n, side] = /^An? (open|closed) circle at (⁻?)(\d+) with an arrow to the (left|right)\.$/.exec(s.alt)!;
  expect([circle, Number(n) * (sign ? -1 : 1), side]).toEqual([open ? "open" : "closed", end, right ? "right" : "left"]);
  const op = right ? (open ? ">" : "\\ge") : open ? "<" : "\\le";
  return `x ${op} ${end < 0 ? "\\ng " : ""}${Math.abs(end)}`;
};

describe("unit 6 generators", () => {
  it.each([twoStepEquation, parenthesesEquation].map((g) => [g.id, g] as const))("%s answer solves the equation", (_, g) => {
    eachSeed(g, (p, label) => {
      const equation = math(p.prompt)[1]!;
      expect(Number.isInteger(Number(p.answer)), label).toBe(true);
      expect(holdsAt(equation, Number(p.answer)), label).toBe(true);
      expect(holdsAt(equation, Number(p.answer) + 1), label).toBe(false);
    });
  });

  it("write-equation has one choice that matches the sentence", () => {
    const forms = new Set<string>();
    eachSeed(writeEquation, (p, label) => {
      const [a, b, r] = numbers(p.prompt) as [number, number, number];
      const form = /more than|less than|sum|subtracted from/.exec(p.prompt)![0];
      forms.add(form);
      // "The number that is 5 more than 3 times a number" said "number" twice.
      expect(p.prompt, label).not.toContain("number that is");
      const fits = (n: number) =>
        r === { "more than": b * n + a, "less than": b * n - a, sum: a * (n + b), "subtracted from": b * (n - a) }[form];
      const solution = Array.from({ length: 200 }, (_, n) => n).filter(fits);
      expect(solution, label).toHaveLength(1);
      const matches = LETTERS.filter((_, i) => Math.abs(solve(math(p.choices![i]!)[0]!) - solution[0]!) < 1e-9);
      expect(matches, label).toEqual([p.answer]);
    });
    expect(forms.size).toBe(4);
  });

  it("equation-story answer fits the story", () => {
    const kinds = new Set<string>();
    eachSeed(equationStory, (p, label) => {
      expect(p.prompt, label).not.toMatch(/\ba \$/); // "a $8 map" should be "an $8 map"
      const x = Number(p.answer);
      const [a, b, c] = numbers(p.prompt) as [number, number, number];
      if (/necklace|climbing class|jar/.test(p.prompt)) {
        kinds.add("once-plus-each");
        expect(a + b * x, label).toBe(c);
      } else if (/lunch card|flour|balloon/.test(p.prompt)) {
        kinds.add("going-down");
        expect(a - b * x, label).toBe(c);
      } else {
        expect(p.prompt).toMatch(/museum|art kits|baskets/);
        kinds.add("groups");
        expect(a * (x + b), label).toBe(c);
      }
    });
    expect(kinds.size).toBe(3);
  });

  it("graph-inequality has one choice that matches", () => {
    eachSeed(graphInequality, (p, label) => {
      const toGraph = p.prompt.startsWith("Which graph shows");
      const target = toGraph ? math(p.prompt)[0]! : readGraph(p.prompt);
      const matches = LETTERS.filter((_, i) => {
        const choice = p.choices![i]!;
        return (toGraph ? readGraph(choice) : math(choice)[0]!) === target;
      });
      expect(matches, label).toEqual([p.answer]);
    });
  });

  it("solve-inequality has one choice with the same solutions", () => {
    eachSeed(solveInequality, (p, label) => {
      const target = solutionSet(math(p.prompt)[0]!);
      const matches = LETTERS.filter((_, i) => solutionSet(math(p.choices![i]!)[0]!) === target);
      expect(matches, label).toEqual([p.answer]);
    });
  });

  it("inequality-story answer is the greatest or least number that works", () => {
    const seen = new Set<string>();
    // Stories that stay realistic at 3 to 15 dollars, feet, pounds or sheets for each one.
    const stories = /swim lessons|cart|party|save|puzzle|food drive|banner|train card|booklet/;
    eachSeed(inequalityStory, (p, label) => {
      const x = Number(p.answer);
      const nums = numbers(p.prompt) as [number, number, number];
      expect(p.prompt, label).toMatch(stories);
      if (p.prompt.includes("***greatest***")) {
        const [max, once, each] = nums;
        const works = (n: number) => once + each * n <= max;
        expect([works(x), works(x + 1)], label).toEqual([true, false]);
        seen.add(`limit ${once + each * x === max}`);
      } else if (/at least/.test(p.prompt)) {
        const [goal, now, each] = nums;
        const works = (n: number) => now + each * n >= goal;
        expect([works(x), works(x - 1)], label).toEqual([true, false]);
        seen.add(`goal ${now + each * x === goal}`);
      } else {
        const [start, each, limit] = nums;
        const works = (n: number) => start - each * n < limit;
        expect([works(x), works(x - 1)], label).toEqual([true, false]);
        expect(start - each * x, label).toBeGreaterThanOrEqual(0);
        seen.add(`down ${start - each * (x - 1) === limit}`);
      }
    });
    // Each kind came up both landing exactly on the limit and not.
    expect(seen.size).toBe(6);
  });

  const mc = generators.filter((g) => makeGenerated(g, 1).type === "mc");
  it.each(mc.map((g) => [g.id, g] as const))("%s puts the answer in each position about equally often", (_, g) => {
    const answers = Array.from({ length: SEEDS }, (_, i) => makeGenerated(g, i + 1).answer);
    for (const l of LETTERS) {
      const share = answers.filter((a) => a === l).length / answers.length;
      expect(share, l).toBeGreaterThan(0.2);
      expect(share, l).toBeLessThan(0.3);
    }
  });
});
