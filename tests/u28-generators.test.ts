import { describe, expect, it } from "vitest";
import {
  feeFromTable, functionFromStory, generators, matchStoryGraph, meaningInModel, readGraphPieces, tableSlopeOrIntercept,
} from "../src/content/u28-modeling/generators";
import { describePath } from "../src/content/u28-modeling/graphs";
import { makeGenerated } from "../src/engine/scheduler";
import { LETTERS, type Generator, type Problem } from "../src/engine/types";
import { replaceFigures } from "../src/visuals/figure";
import type { PlaneSpec, XY } from "../src/visuals/types";

const SEEDS = 1000;
const each = (g: Generator, f: (p: Problem) => void) => {
  for (let seed = 1; seed <= SEEDS; seed++) f(makeGenerated(g, seed));
};

/** The one choice that passes the test must be the keyed answer. */
function onlyAnswer(p: Problem, isRight: (choice: string) => boolean) {
  const right = p.choices!.flatMap((c, i) => (isRight(c) ? [LETTERS[i]] : []));
  expect(right, p.prompt).toEqual([p.answer]);
  expect(Object.keys(p.distractorNotes!).sort(), p.prompt).toEqual(LETTERS.filter((l) => l !== p.answer));
}

const minus = (s: string) => s.replace(/⁻|\\ng\s*/g, "-");

/** Value of "y = 4x + 10"'s right side at x = n. */
function valueAt(equation: string, n: number): number {
  const right = /= (.*?)\\\)/.exec(equation)![1]!;
  const js = minus(right).replace(/(\d*)([a-z])/g, (_, k: string) => `${k || 1}*${n}`);
  if (!/^[\d\s+\-*]+$/.test(js)) throw new Error(`cannot evaluate ${equation}`);
  return new Function(`return ${js}`)() as number;
}

function planeIn(text: string): PlaneSpec {
  let found: PlaneSpec | undefined;
  replaceFigures(text, (s) => ((found = s as PlaneSpec), ""));
  return found!;
}
const pointsIn = (text: string) => planeIn(text).paths![0]!.points as XY[];
const slopes = (pts: readonly XY[]) => pts.slice(1).map((p, i) => (p[1] - pts[i]![1]) / (p[0] - pts[i]![0]));

/** Starting value, rate and direction, read from the first paragraph of a story. */
function readStory(prompt: string) {
  const [start, rate] = prompt.split("\n")[0]!.match(/\d+/g)!.map(Number) as [number, number];
  return { start, rate: /burns down|takes \$|eats/.test(prompt) ? -rate : rate };
}

const tableRows = (prompt: string) =>
  [...prompt.matchAll(/^\| ([⁻\d]+) \| \$?([⁻\d.]+) \|$/gm)].map((m) => [Number(minus(m[1]!)), Number(minus(m[2]!))] as const);

describe("unit 28 generators", () => {
  it("function-from-story: only the answer gives the right amount every time", () => {
    each(functionFromStory, (p) => {
      const { start, rate } = readStory(p.prompt);
      onlyAnswer(p, (c) => [0, 1, 2, 7].every((n) => valueAt(c, n) === start + rate * n));
      expect(start + 5 * rate, p.prompt).toBeGreaterThan(0);
      // The rate and the start are never the same number, so swapping them always matters.
      expect(Math.abs(rate), p.prompt).not.toBe(start);
    });
  });

  it("meaning-in-model: only the answer has the right idea with the right number", () => {
    const start = /before|at the start|when it is lit/;
    each(meaningInModel, (p) => {
      const b = valueAt(p.prompt, 0);
      const m = Math.abs(valueAt(p.prompt, 1) - b);
      const slope = /meaning of the slope/.test(p.prompt);
      expect(slope || /meaning of the y-intercept/.test(p.prompt)).toBe(true);
      expect(m).not.toBe(b);
      onlyAnswer(p, (c) => start.test(c) === !slope && Number(/\d+/.exec(c)![0]) === (slope ? m : b));
    });
  });

  it("table-slope-or-intercept: matches a line through every row, and x = 0 is never shown", () => {
    const asked = new Set<string>();
    each(tableSlopeOrIntercept, (p) => {
      const rows = tableRows(p.prompt);
      expect(rows.length).toBe(4);
      const [[x1, y1], [x2, y2]] = rows as [XY, XY];
      const m = (y2 - y1) / (x2 - x1);
      const b = y1 - m * x1;
      for (const [x, y] of rows) {
        expect(x).not.toBe(0);
        expect(Number.isInteger(y), p.prompt).toBe(true);
        expect(y).toBeCloseTo(m * x + b, 9);
      }
      const ask = /What is the (slope|y-intercept)/.exec(p.prompt)![1]!;
      asked.add(ask);
      expect(Number(p.answer), p.prompt).toBeCloseTo(ask === "slope" ? m : b, 9);
    });
    expect(asked.size).toBe(2);
  });

  it("fee-from-table: matches every row, with a realistic fee and price", () => {
    each(feeFromTable, (p) => {
      const rows = tableRows(p.prompt);
      expect(rows.length).toBe(3);
      const [[n1, t1], [n2, t2]] = rows as [XY, XY];
      const price = (t2 - t1) / (n2 - n1);
      const fee = t1 - price * n1;
      for (const [n, t] of rows) expect(t).toBeCloseTo(price * n + fee, 9);
      expect(Number(p.answer), p.prompt).toBeCloseTo(/does the shop charge/.test(p.prompt) ? price : fee, 9);
      expect(fee).toBeGreaterThanOrEqual(2);
      expect(fee).toBeLessThanOrEqual(10);
      expect(price).toBeGreaterThanOrEqual(4.5);
      expect(price).toBeLessThanOrEqual(18);
    });
  });

  it("read-graph-pieces: exactly one interval does what the question asks", () => {
    const asked = new Set<string>();
    each(readGraphPieces, (p) => {
      const pts = pointsIn(p.prompt);
      expect(pts.length).toBe(5);
      const s = slopes(pts);
      const ask = /\*\*\*(constant|decreasing|fastest)\*\*\*/.exec(p.prompt)![1]!;
      asked.add(ask);
      const max = Math.max(...s);
      if (ask === "fastest") expect(s.filter((m) => m > 0).length, "something to compare with").toBe(2);
      onlyAnswer(p, (c) => {
        const [from, to] = c.match(/\d+/g)!.map(Number);
        expect(c).toMatch(to === 1 ? /(hour|second)$/ : /(hours|seconds)$/);
        const i = pts.findIndex(([x]) => x === from);
        expect(pts[i + 1]![0], c).toBe(to);
        return ask === "constant" ? s[i] === 0 : ask === "decreasing" ? s[i]! < 0 : s[i] === max;
      });
      // The alt text gives the same points as the picture.
      expect(planeIn(p.prompt).alt).toContain(pts.map(([x, y]) => `(${x}, ${y})`).join(", "));
    });
    expect(asked.size).toBe(3);
  });

  it("match-story-graph: exactly one graph fits all three parts", () => {
    each(matchStoryGraph, (p) => {
      const parts = [...p.prompt.matchAll(/^- (?:First|Next|Then), (.*)\.$/gm)].map((m) => m[1]!);
      expect(parts.length).toBe(3);
      const kind = parts.map((t) => (/stops|turned off/.test(t) ? 0 : /back home|empties/.test(t) ? -1 : 1));
      const fast = parts.map((t) => /fast|quickly/.test(t));
      parts.forEach((t, i) => kind[i] !== 0 && expect(/slow/.test(t), t).toBe(!fast[i]));
      onlyAnswer(p, (c) => {
        const pts = pointsIn(c);
        const s = slopes(pts);
        if (pts[0]![1] !== 0 || s.length !== 3 || s.some((m, i) => Math.sign(m) !== kind[i])) return false;
        if (kind.includes(-1) && pts.at(-1)![1] !== 0) return false;
        const moving = [0, 1, 2].filter((i) => kind[i] !== 0) as [number, number];
        const quick = moving.find((i) => fast[i])!;
        const slow = moving.find((i) => !fast[i])!;
        return Math.abs(s[quick]!) > Math.abs(s[slow]!);
      });
      // Each picture's alt text matches what it draws.
      for (const c of p.choices!) expect(planeIn(c).alt).toContain(describePath(pointsIn(c)));
    });
  });

  it("no answer position dominates", () => {
    for (const g of generators.filter((x) => makeGenerated(x, 1).type === "mc")) {
      const count: Record<string, number> = { A: 0, B: 0, C: 0, D: 0 };
      each(g, (p) => count[p.answer]!++);
      for (const l of LETTERS) {
        expect(count[l], `${g.id} ${l}`).toBeGreaterThan(SEEDS * 0.18);
        expect(count[l], `${g.id} ${l}`).toBeLessThan(SEEDS * 0.32);
      }
    }
  });
});

describe("describePath", () => {
  it("tells the start, rises, falls, and level pieces", () => {
    expect(describePath([[0, 0], [1, 2], [3, 2], [4, 1]])).toBe(
      "starts at the bottom, at 0; then goes up 2 squares over the next 1 square, then level for 2 squares, then down 1 square over the next 1 square",
    );
    expect(describePath([[0, 3], [2, 0]])).toBe("starts 3 squares above 0; then goes down 3 squares over the next 2 squares");
  });
});
