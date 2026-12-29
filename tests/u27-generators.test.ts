import { describe, expect, it } from "vitest";
import {
  equationFromGraph,
  howMuchGreater,
  interceptFromTable,
  linearOrNot,
  missingValue,
  readEquation,
  slopeFromGraph,
  slopeFromPoints,
  tableWithGreaterSlope,
} from "../src/content/u27-linear-functions/generators";
import { makeGenerated } from "../src/engine/scheduler";
import { LETTERS, type Generator, type Problem } from "../src/engine/types";
import type { PlaneSpec, XY } from "../src/visuals/types";
import { replaceFigures } from "../src/visuals/figure";

const SEEDS = 1000;

const each = (g: Generator, f: (p: Problem) => void) => {
  for (let seed = 1; seed <= SEEDS; seed++) f(makeGenerated(g, seed));
};

/** "-3/2" → -1.5 */
const value = (s: string) => {
  const [n, d = 1] = s.split("/").map(Number);
  return n! / d;
};

/** Evaluate the right side of an equation in TeX at a value of x. */
function evaluate(tex: string, x: number): number {
  const js = tex
    .replace(/^y = /, "")
    .replace(/\\[dt]?frac\{([^{}]*)\}\{([^{}]*)\}/g, "(($1)/($2))")
    .replace(/\\ng\s*/g, "~")
    .replace(/(\d|\))\s*(?=[x(])/g, "$1*")
    .replace(/~(?=[x(])/g, "~1*")
    .replace(/~/g, "-")
    .replace(/x/g, `(${x})`);
  if (!/^[\d\s+\-*/().]+$/.test(js)) throw new Error(`cannot evaluate ${tex}: ${js}`);
  return new Function(`return ${js}`)() as number;
}

const slopeOf = ([x1, y1]: XY, [x2, y2]: XY) => (y2 - y1) / (x2 - x1);
const interceptOf = (p: XY, q: XY) => p[1] - slopeOf(p, q) * p[0];
const equationSlope = (tex: string) => evaluate(tex, 1) - evaluate(tex, 0);

/** Columns of the Markdown table in a prompt. A missing value is NaN. */
function columns(prompt: string): XY[] {
  const rows = prompt
    .split("\n")
    .filter((l) => l.startsWith("|") && !l.includes("---"))
    .map((l) => l.split("|").slice(2, -1).map((c) => Number(c.trim().replace("⁻", "-"))));
  expect(rows.length).toBe(2);
  expect(rows[0]!.length).toBe(rows[1]!.length);
  return rows[0]!.map((x, i): XY => [x, rows[1]![i]!]);
}

/** The two points of the line drawn in a prompt. They must be the dots, on grid corners, and in the alt text. */
function drawn(prompt: string): [XY, XY] {
  const specs: PlaneSpec[] = [];
  replaceFigures(prompt, (s) => (specs.push(s as PlaneSpec), ""));
  expect(specs.length).toBe(1);
  const s = specs[0]!;
  const [p, q] = s.lines![0]!.through;
  expect(s.points!.map((d) => d.at)).toEqual([p, q]);
  for (const [x, y] of [p, q]) {
    expect(Number.isInteger(x) && Number.isInteger(y)).toBe(true);
    expect(s.alt).toContain(`(${x}, ${y})`.replace(/-/g, "⁻"));
  }
  return [p, q];
}

/** Rates between neighboring columns. */
const rates = (pts: XY[]) => pts.slice(1).map((p, i) => slopeOf(pts[i]!, p));
const constant = (ns: number[]) => ns.every((n) => Math.abs(n - ns[0]!) < 1e-9);

/** No answer position holds more than 35% of the answers or fewer than 15%. */
function positionsBalanced(g: Generator) {
  const count: Record<string, number> = { A: 0, B: 0, C: 0, D: 0 };
  each(g, (p) => count[p.answer]!++);
  for (const l of LETTERS) {
    expect(count[l], `${g.id} ${l}`).toBeGreaterThan(SEEDS * 0.15);
    expect(count[l], `${g.id} ${l}`).toBeLessThan(SEEDS * 0.35);
  }
}

describe("unit 27 generators", () => {
  it("slope-from-points", () => {
    let tables = 0;
    each(slopeFromPoints, (p) => {
      let pts: XY[];
      if (p.prompt.includes("|")) {
        tables++;
        pts = columns(p.prompt);
        expect(constant(rates(pts)), p.prompt).toBe(true);
      } else {
        pts = [...p.prompt.replace(/\\ng /g, "-").matchAll(/\((-?\d+), (-?\d+)\)/g)].map((m): XY => [Number(m[1]), Number(m[2])]);
        expect(pts.length).toBe(2);
      }
      expect(value(p.answer), p.prompt).toBeCloseTo(slopeOf(pts[0]!, pts[1]!), 9);
    });
    expect(tables).toBeGreaterThan(SEEDS / 4);
    expect(tables).toBeLessThan((3 * SEEDS) / 4);
  });

  it("slope-from-graph", () => {
    each(slopeFromGraph, (p) => expect(value(p.answer), p.prompt).toBeCloseTo(slopeOf(...drawn(p.prompt)), 9));
  });

  it("equation-from-graph has exactly one equation that fits both points", () => {
    each(equationFromGraph, (p) => {
      const pts = drawn(p.prompt);
      const lines = p.choices!.map((c) => c.slice(2, -2));
      const fits = lines.filter((tex) => pts.every(([x, y]) => Math.abs(evaluate(tex, x) - y) < 1e-9));
      expect(fits, p.prompt).toEqual([lines[LETTERS.indexOf(p.answer as "A")]]);
      expect(new Set(lines.map((t) => `${evaluate(t, 0).toFixed(6)},${evaluate(t, 1).toFixed(6)}`)).size).toBe(4);
    });
    positionsBalanced(equationFromGraph);
  });

  it("read-equation", () => {
    const seen = { slope: 0, intercept: 0, fraction: 0, parentheses: 0 };
    each(readEquation, (p) => {
      const tex = /line \\\((.*)\\\)\?$/.exec(p.prompt)![1]!;
      const slope = p.prompt.startsWith("What is the slope");
      seen[slope ? "slope" : "intercept"]++;
      if (tex.includes("frac")) seen.fraction++;
      if (tex.includes("(")) seen.parentheses++;
      expect(value(p.answer), p.prompt).toBeCloseTo(slope ? equationSlope(tex) : evaluate(tex, 0), 9);
    });
    for (const n of Object.values(seen)) expect(n).toBeGreaterThan(SEEDS / 5);
  });

  it("intercept-from-table never shows x = 0", () => {
    each(interceptFromTable, (p) => {
      const pts = columns(p.prompt);
      expect(pts.some(([x]) => x === 0)).toBe(false);
      expect(constant(rates(pts)), p.prompt).toBe(true);
      expect(Number(p.answer), p.prompt).toBeCloseTo(interceptOf(pts[0]!, pts[1]!), 9);
    });
  });

  it("missing-value", () => {
    each(missingValue, (p) => {
      const pts = columns(p.prompt);
      const known = pts.filter(([, y]) => !Number.isNaN(y));
      expect(known.length).toBe(3);
      const [x] = pts.find(([, y]) => Number.isNaN(y))!;
      expect(constant(rates(known)), p.prompt).toBe(true);
      expect(Number(p.answer), p.prompt).toBeCloseTo(slopeOf(known[0]!, known[1]!) * x + interceptOf(known[0]!, known[1]!), 9);
    });
  });

  it("linear-or-not has exactly one true statement", () => {
    let linear = 0;
    each(linearOrNot, (p) => {
      const pts = columns(p.prompt);
      const isLinear = constant(rates(pts));
      const evenY = constant(pts.slice(1).map(([, y], i) => y - pts[i]![1]));
      expect(constant(pts.slice(1).map(([x], i) => x - pts[i]![0]))).toBe(false);
      if (isLinear) linear++;
      // A statement is true if both its conclusion and its reason are.
      const isTrue = (c: string) => {
        const conclusion = c.startsWith("It is not linear") ? !isLinear : isLinear;
        const reason = c.includes("rate of change is the same")
          ? isLinear
          : c.includes("rate of change is not the same")
            ? !isLinear
            : c.includes("by the same amount")
              ? evenY
              : c.includes("by different amounts") && !evenY;
        return conclusion && reason;
      };
      expect(p.choices!.flatMap((c, i) => (isTrue(c) ? [LETTERS[i]] : [])), p.prompt).toEqual([p.answer]);
    });
    expect(linear).toBeGreaterThan(SEEDS * 0.4);
    expect(linear).toBeLessThan(SEEDS * 0.6);
    positionsBalanced(linearOrNot);
  });

  it("how-much-greater", () => {
    const seen = new Set<string>();
    each(howMuchGreater, (p) => {
      const a = /\*\*Function A:\*\* \\\((.*?)\\\)/.exec(p.prompt)![1]!;
      const graph = p.prompt.includes("@@FIG");
      const [q, r] = graph ? drawn(p.prompt) : (columns(p.prompt) as [XY, XY]);
      if (!graph) expect(constant(rates(columns(p.prompt)))).toBe(true);
      const m = /How much greater is the (.*) of Function ([AB]) than the \1 of Function ([AB])\?/.exec(p.prompt)!;
      const slope = m[1] === "slope";
      const val = { A: slope ? equationSlope(a) : evaluate(a, 0), B: slope ? slopeOf(q, r) : interceptOf(q, r) };
      expect(m[2]).not.toBe(m[3]);
      expect(Number(p.answer)).toBeGreaterThan(0);
      expect(Number(p.answer), p.prompt).toBeCloseTo(val[m[2] as "A"] - val[m[3] as "A"], 9);
      seen.add(`${graph} ${slope} ${m[2]}`);
    });
    expect(seen.size).toBe(8);
  });

  it("table-with-greater-slope has exactly one greater slope and one equal slope", () => {
    each(tableWithGreaterSlope, (p) => {
      const m = equationSlope(/than the line \\\((.*)\\\)\?/.exec(p.prompt)![1]!);
      const slopes = p.choices!.map((c) => {
        const cells = [...c.matchAll(/([xy])((?: & (?:\\ng )?\d+)+)/g)].map((r) => r[2]!.split(" & ").slice(1).map((n) => Number(n.replace("\\ng ", "-"))));
        const pts = cells[0]!.map((x, i): XY => [x, cells[1]![i]!]);
        expect(pts.length).toBe(3);
        expect(constant(rates(pts)), c).toBe(true);
        return rates(pts)[0]!;
      });
      expect(slopes.flatMap((s, i) => (s > m + 1e-9 ? [LETTERS[i]] : [])), p.prompt).toEqual([p.answer]);
      expect(slopes.filter((s) => Math.abs(s - m) < 1e-9).length).toBe(1);
    });
    positionsBalanced(tableWithGreaterSlope);
  });
});
