import { describe, expect, it } from "vitest";
import {
  compareBoxPlots,
  compareMeasures,
  dotPlotMedians,
  findIqr,
  findMad,
  gapInMads,
} from "../src/content/u18-comparing-populations/generators";
import { dotPlot } from "../src/content/u18-comparing-populations/plots";
import { makeGenerated } from "../src/engine/scheduler";
import type { Generator, Problem } from "../src/engine/types";
import type { BoxPlotSpec, DotPlotSpec, FigureSpec } from "../src/visuals/types";
import { replaceFigures } from "../src/visuals/figure";

const SEEDS = 1000;

const total = (xs: number[]) => xs.reduce((a, b) => a + b, 0);
const mean = (xs: number[]) => total(xs) / xs.length;
const mad = (xs: number[]) => mean(xs.map((x) => Math.abs(x - mean(xs))));
const range = (xs: number[]) => Math.max(...xs) - Math.min(...xs);

/** Median by crossing off the least and greatest until one or two values are left. */
function median(xs: number[]): number {
  let left = [...xs].sort((a, b) => a - b);
  while (left.length > 2) left = left.slice(1, -1);
  return mean(left);
}

/** Quartiles by two textbook rules: leave the median out of both halves, or put it in both. */
function iqrs(xs: number[]): [number, number] {
  const s = [...xs].sort((a, b) => a - b);
  const [out, put] = [Math.floor(s.length / 2), Math.ceil(s.length / 2)];
  return [median(s.slice(-out)) - median(s.slice(0, out)), median(s.slice(-put)) - median(s.slice(0, put))];
}

function each(g: Generator, check: (p: Problem, where: string) => void) {
  for (let seed = 1; seed <= SEEDS; seed++) {
    const p = makeGenerated(g, seed);
    check(p, `seed ${seed}: ${p.prompt.slice(0, 300)}`);
  }
}

const list = (prompt: string) => prompt.split("\n").find((l) => /^\d+(, \d+)+$/.test(l))!.split(", ").map(Number);

/** Table rows as [name, numbers]. */
const rows = (prompt: string) =>
  prompt
    .split("\n")
    .filter((l) => /^\| [^|]+ \| \d/.test(l))
    .map((l): [string, number[]] => {
      const [name, ...cells] = l.slice(2, -2).split(" | ");
      return [name!, cells.map((c) => parseFloat(c))];
    });

function figure<T extends FigureSpec>(prompt: string): T {
  const found: FigureSpec[] = [];
  replaceFigures(prompt, (s) => (found.push(s), ""));
  expect(found).toHaveLength(1);
  return found[0] as T;
}

describe("unit 18 dot plot alt text", () => {
  it("agrees with the first count in the list", () => {
    const alt = (values: number[]) => figure<DotPlotSpec>(dotPlot({ min: 0, max: 5, rows: [{ values }] })).alt;
    expect(alt([1, 2, 2])).toBe("Dot plot. There is 1 dot at 1, 2 dots at 2.");
    expect(alt([1, 1, 2])).toBe("Dot plot. There are 2 dots at 1, 1 dot at 2.");
    expect(alt([4])).toBe("Dot plot. There is 1 dot at 4.");
  });
});

describe("unit 18 generators", () => {
  it("compare-measures subtracts the smaller measure from the greater one", () => {
    const seen = new Set<string>();
    each(compareMeasures, (p, where) => {
      const [, measure, hi, lo] = /the \*\*\*(\w+)\*\*\* of the [\w ]+ for (.+) than for (.+)\?$/.exec(p.prompt)!;
      seen.add(measure!);
      const data = Object.fromEntries(rows(p.prompt).slice(1));
      const f = { mean, median, range }[measure!]!;
      expect(data[hi!], where).toHaveLength(5);
      expect(data[lo!], where).toHaveLength(5);
      const want = f(data[hi!]!) - f(data[lo!]!);
      expect(want, where).toBeGreaterThan(0);
      expect(Number(p.answer), where).toBe(want);
    });
    expect(seen.size).toBe(3);
  });

  it("find-iqr agrees with both common rules for quartiles", () => {
    each(findIqr, (p, where) => {
      const xs = list(p.prompt);
      expect(p.prompt, where).toMatch(new RegExp(`\\b${xs.length}\\b`));
      expect(xs, where).not.toEqual([...xs].sort((a, b) => a - b));
      expect(Math.min(...xs), where).toBeGreaterThan(0);
      const [a, b] = iqrs(xs);
      expect(a, where).toBeGreaterThan(0);
      expect(Number(p.answer), where).toBe(a);
      expect(Number(p.answer), where).toBe(b);
    });
  });

  it("find-mad", () => {
    each(findMad, (p, where) => {
      const xs = list(p.prompt);
      expect(p.prompt, where).toMatch(new RegExp(`\\b${xs.length}\\b`));
      expect(Math.min(...xs), where).toBeGreaterThan(0);
      expect(Number(p.answer), where).toBeCloseTo(mad(xs), 9);
      expect(Number(p.answer), where).toBeGreaterThan(0);
      expect(p.answer.length, where).toBeLessThanOrEqual(5);
    });
  });

  it("dot-plot-medians matches the figure, and so does the alt text", () => {
    each(dotPlotMedians, (p, where) => {
      const f = figure<DotPlotSpec>(p.prompt);
      const [, hi, lo] = /for (.+) than for (.+)\?$/.exec(p.prompt)!;
      const values = (name: string) => [...f.rows.find((r) => r.name === name)!.values];
      const want = median(values(hi!)) - median(values(lo!));
      expect(want, where).toBeGreaterThan(0);
      expect(Number(p.answer), where).toBe(want);
      for (const r of f.rows) {
        const words = new RegExp(`${r.name}: ([^.]+)\\.`).exec(f.alt)![1]!;
        const fromAlt = [...words.matchAll(/(\d+) dots? at (\d+)/g)].flatMap((m) => Array<number>(Number(m[1])).fill(Number(m[2])));
        expect(fromAlt, where).toEqual([...r.values].sort((a, b) => a - b));
      }
    });
  });

  it("compare-box-plots has exactly one true statement, spread over A–D", () => {
    const letters: Record<string, number> = { A: 0, B: 0, C: 0, D: 0 };
    const spreads = new Set<string>();
    each(compareBoxPlots, (p, where) => {
      const f = figure<BoxPlotSpec>(p.prompt);
      const [one, two] = f.rows.map((r) => r.five);
      const isTrue = (text: string) => {
        const m = /^(.+) has a (greater|smaller) median (?:and|but) a (greater|smaller) (interquartile range|range) than (.+)\.$/.exec(text)!;
        expect([m[1], m[5]], where).toEqual(f.rows.map((r) => r.name));
        spreads.add(m[4]!);
        const [lo, hi] = m[4] === "range" ? [0, 4] : [1, 3];
        const gap = one![hi!]! - one![lo!]! - (two![hi!]! - two![lo!]!);
        const medianGap = one![2] - two![2];
        expect(gap !== 0 && medianGap !== 0, where).toBe(true);
        return medianGap > 0 === (m[2] === "greater") && gap > 0 === (m[3] === "greater");
      };
      const right = p.choices!.flatMap((c, i) => (isTrue(c) ? ["ABCD"[i]!] : []));
      expect(right, where).toEqual([p.answer]);
      expect(Object.keys(p.distractorNotes!), where).toHaveLength(3);
      letters[p.answer]!++;
      for (const r of f.rows) {
        const [a, q1, m, q3, b] = r.five;
        expect(f.alt, where).toContain(`${r.name}: the whiskers end at ${a} and ${b}, and the box goes from ${q1} to ${q3} with a line inside at ${m}.`);
      }
    });
    expect(spreads.size).toBe(2);
    for (const n of Object.values(letters)) {
      expect(n).toBeGreaterThan(SEEDS * 0.18);
      expect(n).toBeLessThan(SEEDS * 0.32);
    }
  });

  it("gap-in-mads, with test scores that stay under 100", () => {
    each(gapInMads, (p, where) => {
      const [[, a], [, b]] = rows(p.prompt) as [[string, number[]], [string, number[]]];
      expect(a[1], where).toBe(b[1]);
      const gap = Math.abs(a[0]! - b[0]!);
      expect(gap, where).toBeGreaterThan(0);
      expect(Number(p.answer), where).toBeCloseTo(gap / a[1]!, 9);
      if (p.prompt.includes("100-point")) expect(Math.max(a[0]!, b[0]!), where).toBeLessThan(100);
      const says = p.explanation.includes("clearly separated") ? "far" : p.explanation.includes("overlap a lot") ? "near" : "between";
      expect(says, where).toBe(gap >= 2 * a[1]! ? "far" : gap <= a[1]! ? "near" : "between");
    });
  });
});
