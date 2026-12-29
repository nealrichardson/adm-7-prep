import { describe, expect, it } from "vitest";
import { associationType, fitEquation, interpretModel, missingCount, percentOfGroup, predictWithModel } from "../src/content/u30-bivariate-data/generators";
import { makeGenerated } from "../src/engine/scheduler";
import { LETTERS, type Generator, type Problem } from "../src/engine/types";
import { replaceFigures } from "../src/visuals/figure";
import type { XY } from "../src/visuals/types";

const SEEDS = 1000;
const problems = (g: Generator) => Array.from({ length: SEEDS }, (_, i) => makeGenerated(g, i + 1));
const chosen = (p: Problem) => p.choices![LETTERS.indexOf(p.answer as "A")]!;

/** The points drawn in a prompt's scatter plot. */
function points(p: Problem): XY[] {
  let out: XY[] = [];
  replaceFigures(p.prompt, (s) => {
    if (s.kind === "plane") out = s.points!.map((q) => q.at);
    return "";
  });
  expect(out.length, p.id).toBeGreaterThan(5);
  return out;
}

const sum = (ns: number[]) => ns.reduce((a, b) => a + b, 0);

/** Least-squares line, and the share of the variation in y it explains. */
function regression(pts: XY[]) {
  const [mx, my] = [sum(pts.map((p) => p[0])) / pts.length, sum(pts.map((p) => p[1])) / pts.length];
  const slope = sum(pts.map(([x, y]) => (x - mx) * (y - my))) / sum(pts.map(([x]) => (x - mx) ** 2));
  const left = sum(pts.map(([x, y]) => (y - my - slope * (x - mx)) ** 2));
  return { slope, r2: 1 - left / sum(pts.map(([, y]) => (y - my) ** 2)) };
}

/** Best share explained by y = a + c(x − h)² over many h. */
const curveR2 = (pts: XY[]) => Math.max(...Array.from({ length: 41 }, (_, i) => 3 + i / 10).map((h) => regression(pts.map(([x, y]) => [(x - h) ** 2, y])).r2));

/** "\ng 3x + 4" → [-3, 4]. */
function parseLine(tex: string): [number, number] {
  const m = /y = (\\ng )?(\d*)x ([+-]) (\d+)/.exec(tex)!;
  return [(m[1] ? -1 : 1) * Number(m[2] || 1), (m[3] === "-" ? -1 : 1) * Number(m[4])];
}

/** The body rows of a prompt's table: [label, a, b, total]. */
const table = (p: Problem) =>
  p.prompt.split("\n").filter((l) => l.startsWith("|")).map((l) => l.split("|").slice(1, -1).map((c) => c.trim().replace(/^\*\*(.*)\*\*$/, "$1")));

function answersSpread(ps: Problem[]) {
  for (const l of LETTERS) {
    const share = ps.filter((p) => p.answer === l).length / ps.length;
    expect(share, l).toBeGreaterThan(0.18);
    expect(share, l).toBeLessThan(0.32);
  }
}

describe("unit 30 generators", () => {
  it("association-type matches the points", () => {
    const ps = problems(associationType);
    for (const p of ps) {
      const pts = points(p);
      const { slope, r2 } = regression(pts);
      const curve = curveR2(pts);
      const kind =
        r2 > 0.8 ? (slope > 0 ? "Positive linear association" : "Negative linear association") : r2 < 0.35 && curve > 0.75 ? "Nonlinear association" : r2 < 0.1 && curve < 0.55 ? "No association" : "unclear";
      expect(chosen(p), `${p.id} r2 ${r2} curve ${curve}`).toBe(kind);
    }
    answersSpread(ps);
  });

  it("fit-equation: the answer is much closer to the points than any other choice", () => {
    const ps = problems(fitEquation);
    for (const p of ps) {
      const pts = points(p);
      const error = p.choices!.map((c) => {
        const [m, b] = parseLine(c);
        return sum(pts.map(([x, y]) => Math.abs(y - (m * x + b)))) / pts.length;
      });
      const best = error.indexOf(Math.min(...error));
      expect(LETTERS[best], p.id).toBe(p.answer);
      expect(error[best]!, p.id).toBeLessThanOrEqual(1);
      error.forEach((e, i) => i === best || expect(e, `${p.id} ${p.choices![i]}`).toBeGreaterThan(2));
    }
    answersSpread(ps);
  });

  it("interpret-model: only the answer has the right number and the right meaning", () => {
    const ps = problems(interpretModel);
    const change = /each (week|hour|guest)/;
    for (const p of ps) {
      const [m, b] = parseLine(p.prompt);
      const asksSlope = p.prompt.includes("meaning of the slope");
      const want = asksSlope ? Math.abs(m) : b;
      const right = p.choices!.filter((c) => Number(/\d+/.exec(c)![0]) === want && change.test(c) === asksSlope);
      expect(right, p.id).toEqual([chosen(p)]);
      const down = /goes down|drops/.test(p.choices!.find((c) => change.test(c))!);
      expect(down, p.id).toBe(m < 0);
    }
    answersSpread(ps);
  });

  it("the model stories are never about test scores, which is too close to a released item", () => {
    for (const p of [...problems(interpretModel), ...problems(predictWithModel)]) expect(p.prompt, p.id).not.toMatch(/\b(score|exam|test)\b/i);
  });

  it("predict-with-model solves the equation, and stays realistic", () => {
    let backwards = 0;
    for (const p of problems(predictWithModel)) {
      const [m, b] = parseLine(p.prompt);
      const question = p.prompt.slice(p.prompt.lastIndexOf(". ") + 2);
      const n = Number(/\d+/.exec(question)![0]);
      const givesY = /predict (a|that)\b/.test(question);
      if (givesY) backwards++;
      expect(Number(p.answer), p.prompt).toBeCloseTo(givesY ? (n - b) / m : m * n + b, 9);
      const y = givesY ? n : m * n + b;
      expect(y, p.prompt).toBeGreaterThan(0);
      if (/percent of charge/.test(p.prompt)) expect(y, p.prompt).toBeLessThanOrEqual(100);
    }
    expect(backwards).toBeGreaterThan(SEEDS / 5);
  });

  it("missing-count: the answer makes the rows and columns add up", () => {
    let blanks = 0;
    for (const p of problems(missingCount)) {
      const cells = table(p).slice(2).map((r) => r.slice(1));
      if (cells.flat().includes("")) blanks++;
      // Fill in every cell that a row or column forces, until nothing changes.
      const v = cells.map((r) => r.map((c) => (/^\d+$/.test(c) ? Number(c) : NaN)));
      for (let pass = 0; pass < 9; pass++)
        for (let i = 0; i < 3; i++)
          for (const get of [(k: number) => [i, k] as const, (k: number) => [k, i] as const]) {
            const [x, y, t] = [0, 1, 2].map((k) => v[get(k)[0]]![get(k)[1]]!) as [number, number, number];
            const set = (k: number, n: number) => (v[get(k)[0]]![get(k)[1]] = n);
            if (Number.isNaN(x)) set(0, t - y);
            else if (Number.isNaN(y)) set(1, t - x);
            else if (Number.isNaN(t)) set(2, x + y);
            else expect(x + y, p.id).toBe(t);
          }
      const at = cells.flat().indexOf("?");
      expect(Number(p.answer), p.prompt).toBe(v.flat()[at]);
      expect(v.flat().every((n) => n > 0), p.id).toBe(true);
    }
    expect(blanks).toBeGreaterThan(SEEDS / 3);
  });

  it("percent-of-group divides by the group named in the question", () => {
    const word: [RegExp, string][] = [[/bus/, "Bus"], [/a car/, "Car"], [/popcorn/, "Popcorn"], [/pretzel/, "Pretzel"], [/swimming/, "Swimming"], [/cycling/, "Cycling"], [/hike/, "Hike"], [/canoe/, "Canoe"]];
    for (const p of problems(percentOfGroup)) {
      const rows = table(p);
      const [, group, verb] = /What percent of the \*\*\*(.*?)\*\*\* (.*)\?/.exec(p.prompt)!;
      const option = word.find(([re]) => re.test(verb!))![1];
      const col = (name: string) => rows[0]!.findIndex((c) => c.toLowerCase() === name.toLowerCase());
      const row = (name: string) => rows.findIndex((r) => r[0]!.toLowerCase() === name.toLowerCase());
      const byRow = row(group!) > 0;
      const [r, c] = byRow ? [row(group!), col(option)] : [row(option), col(group!)];
      expect(r > 1 && c > 0, p.prompt).toBe(true);
      const inGroup = byRow ? [rows[r]![1]!, rows[r]![2]!] : [rows[2]![c]!, rows[3]![c]!];
      const total = sum(inGroup.map(Number));
      expect(Number(byRow ? rows[r]![3] : rows[4]![c]), p.id).toBe(total);
      expect(Number(p.answer), p.prompt).toBeCloseTo((100 * Number(rows[r]![c])) / total, 9);
    }
  });
});
