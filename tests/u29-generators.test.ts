import { describe, expect, it } from "vitest";
import { checkBoth, countCrossings, equalCosts, graphToSolve, readCrossing } from "../src/content/u29-systems/generators";
import { makeGenerated } from "../src/engine/scheduler";
import { LETTERS, type Generator, type Problem } from "../src/engine/types";
import { replaceFigures } from "../src/visuals/figure";
import type { FigureSpec, PlaneSpec, XY } from "../src/visuals/types";

const SEEDS = 1000;
type Pair = [number, number];

function each(g: Generator, f: (p: Problem) => void) {
  for (let seed = 1; seed <= SEEDS; seed++) f(makeGenerated(g, seed));
}

function figures(text: string): PlaneSpec[] {
  const found: FigureSpec[] = [];
  replaceFigures(text, (s) => (found.push(s), ""));
  return found as PlaneSpec[];
}

/** "\ng 3" → -3. */
const value = (tex: string) => Number(tex.replace(/\\ng\s*/g, "-"));
const pairIn = (text: string): Pair => {
  const m = /\\\(\(([^,]*), ([^)]*)\)\\\)/.exec(text);
  if (!m) throw new Error(`no ordered pair in ${text}`);
  return [value(m[1]!), value(m[2]!)];
};

/** The value of a side such as "\ng \tfrac{1}{2}x + 3" at x. */
function evaluate(tex: string, x: number): number {
  const js = tex
    .replace(/\\ng\s*/g, "-1*")
    .replace(/\\tfrac\{(\d+)\}\{(\d+)\}/g, "($1/$2)")
    .replace(/([\d)])x/g, "$1*x")
    .replace(/x/g, `(${x})`);
  if (!/^[\d\s+\-*/().]+$/.test(js)) throw new Error(`cannot evaluate ${tex}`);
  return new Function(`return ${js}`)() as number;
}

type Equation = { times: number; right: string };
function equations(prompt: string): [Equation, Equation] {
  const found = [...prompt.matchAll(/(\d*)y &= (.*?) (?:\\\\|\\end)/g)].map((m) => ({ times: Number(m[1] || 1), right: m[2]! }));
  if (found.length !== 2) throw new Error(`expected 2 equations in ${prompt}`);
  return found as [Equation, Equation];
}
const holds = ({ times, right }: Equation, [x, y]: Pair) => Math.abs(times * y - evaluate(right, x)) < 1e-9;
/** Slope and y-intercept, from the values at 0 and 1. */
const slopeAndIntercept = ({ times, right }: Equation): Pair => {
  const b = evaluate(right, 0) / times;
  return [evaluate(right, 1) / times - b, b];
};

const onLine = ([a, b]: readonly [XY, XY], [x, y]: Pair) => Math.abs((b[0] - a[0]) * (y - a[1]) - (b[1] - a[1]) * (x - a[0])) < 1e-9;
const plainPairs = (alt: string) => [...alt.matchAll(/\((⁻?\d+), (⁻?\d+)\)/g)].map((m): Pair => [Number(m[1]!.replace("⁻", "-")), Number(m[2]!.replace("⁻", "-"))]);

/** Exactly one choice is right, and it is the keyed one. */
function onlyRight(p: Problem, isRight: (choice: string) => boolean) {
  expect(p.choices!.flatMap((c, i) => (isRight(c) ? [LETTERS[i]] : [])), p.prompt).toEqual([p.answer]);
  for (const l of LETTERS) if (l !== p.answer) expect(p.distractorNotes?.[l], p.prompt).toBeTruthy();
}

function noDominantPosition(g: Generator, limit = 0.4) {
  const count: Record<string, number> = { A: 0, B: 0, C: 0, D: 0 };
  each(g, (p) => count[p.answer]!++);
  for (const l of LETTERS) {
    expect(count[l], `${g.id} ${l}`).toBeGreaterThan(SEEDS * 0.1);
    expect(count[l], `${g.id} ${l}`).toBeLessThan(SEEDS * limit);
  }
}

describe("unit 29 generators", () => {
  it("read-crossing: only the answer is on both drawn lines", () => {
    each(readCrossing, (p) => {
      const [f] = figures(p.prompt);
      onlyRight(p, (c) => f!.lines!.every((l) => onLine(l.through, pairIn(c))));
    });
    noDominantPosition(readCrossing);
  });

  it("read-crossing: the alt text gives points on each line and leaves out the answer", () => {
    each(readCrossing, (p) => {
      const [f] = figures(p.prompt);
      const points = plainPairs(f!.alt);
      expect(points).toHaveLength(4);
      points.forEach((pt, i) => expect(onLine(f!.lines![i < 2 ? 0 : 1]!.through, pt), f!.alt).toBe(true));
      const answer = pairIn(p.choices![LETTERS.indexOf(p.answer as "A")]!);
      expect(points).not.toContainEqual(answer);
    });
  });

  it("check-both-equations: only the answer makes both equations true", () => {
    each(checkBoth, (p) => {
      const [e, f] = equations(p.prompt);
      onlyRight(p, (c) => holds(e, pairIn(c)) && holds(f, pairIn(c)));
      // The other choices include a point on each single line.
      const pairs = p.choices!.map(pairIn);
      expect(pairs.some((c) => holds(e, c) && !holds(f, c))).toBe(true);
      expect(pairs.some((c) => holds(f, c) && !holds(e, c))).toBe(true);
    });
    noDominantPosition(checkBoth);
  });

  it("graph-to-solve", () => {
    each(graphToSolve, (p) => {
      const [[m, b], [k, c]] = equations(p.prompt).map(slopeAndIntercept) as [Pair, Pair];
      const x = (c - b) / (m - k);
      const want = p.prompt.includes("\\(x\\)-coordinate") ? x : m * x + b;
      expect(Number(p.answer), p.prompt).toBeCloseTo(want, 9);
      // The graph in the explanation shows the same two lines, crossing at the marked point.
      const [f] = figures(p.explanation);
      expect(f!.points![0]!.at[0]).toBeCloseTo(x, 9);
      equations(p.prompt).forEach((e, i) => f!.lines![i]!.through.forEach((pt) => expect(holds(e, [pt[0], pt[1]]), p.prompt).toBe(true)));
    });
  });

  it("count-crossings", () => {
    const kinds = { none: 0, one: 0, all: 0 };
    each(countCrossings, (p) => {
      const [[m, b], [k, c]] = equations(p.prompt).map(slopeAndIntercept) as [Pair, Pair];
      const same = (s: number, t: number) => Math.abs(s - t) < 1e-9;
      const kind = !same(m, k) ? "one" : same(b, c) ? "all" : "none";
      kinds[kind]++;
      onlyRight(p, (choice) => {
        if (choice === "no solutions") return kind === "none";
        if (choice === "infinitely many solutions") return kind === "all";
        expect(choice).toMatch(/^exactly one solution, /);
        return kind === "one" && equations(p.prompt).every((e) => holds(e, pairIn(choice)));
      });
    });
    for (const n of Object.values(kinds)) expect(n).toBeGreaterThan(SEEDS * 0.15);
    noDominantPosition(countCrossings);
  });

  it("equal-costs", () => {
    each(equalCosts, (p) => {
      const [[f1, r1], [f2, r2]] = [...p.prompt.matchAll(/charges an? \$(\d+) .*? plus \$(\d+) for each/g)].map((m) => [Number(m[1]), Number(m[2])]) as [Pair, Pair];
      for (const [, a, fee] of p.prompt.matchAll(/charges (an?) \$(\d+)/g)) expect(a, p.prompt).toBe(/^(8\d?|11|18)$/.test(fee!) ? "an" : "a");
      const n = (f2 - f1) / (r1 - r2);
      const cost = f1 + r1 * n;
      expect(n, p.prompt).toBeGreaterThan(0);
      expect(Number(p.answer), p.prompt).toBeCloseTo(p.prompt.includes("What is that cost") ? cost : n, 9);
      expect(p.unit === "dollars").toBe(p.prompt.includes("What is that cost"));
      expect(Math.max(f1, f2), p.prompt).toBeLessThanOrEqual(75);
    });
  });
});
