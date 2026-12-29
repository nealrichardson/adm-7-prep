import { describe, expect, it } from "vitest";
import {
  approximateDistance,
  boxDiagonal,
  missingSide,
  missingSideRounded,
  squareAreas,
  triangleStory,
  whichIsRight,
  wholeDistance,
} from "../src/content/u24-pythagorean/generators";
import { checkAnswer } from "../src/engine/checker";
import { makeGenerated } from "../src/engine/scheduler";
import { LETTERS, type Generator, type Letter, type Problem } from "../src/engine/types";
import { figuresAsText, replaceFigures } from "../src/visuals/figure";
import type { FigureSpec } from "../src/visuals/types";

const SEEDS = 1000;

function each(g: Generator, check: (p: Problem, where: string) => void) {
  for (let seed = 1; seed <= SEEDS; seed++) {
    const p = makeGenerated(g, seed);
    check(p, `seed ${seed}: ${figuresAsText(p.prompt)}`);
  }
}

/** The one figure in a prompt. */
function figure(p: Problem): FigureSpec {
  const found: FigureSpec[] = [];
  replaceFigures(p.prompt, (s) => (found.push(s), ""));
  expect(found).toHaveLength(1);
  return found[0]!;
}

const numbers = (s: string) => [...s.replace(/(\d),(\d)/g, "$1$2").matchAll(/⁻?\d+(?:\.\d+)?/g)].map((m) => Number(m[0].replace("⁻", "-")));

/** A numeric answer is right to the nearest tenth, and the tolerance takes the unrounded value but not the next tenth. */
function checkRounded(p: Problem, exact: number, where: string) {
  expect(p.answer, where).toBe(exact.toFixed(1));
  expect(p.prompt, where).toContain("nearest tenth");
  expect(checkAnswer(p, exact.toFixed(4)).status, where).toBe("correct");
  expect(checkAnswer(p, (Number(p.answer) + 0.1).toFixed(1)).status, where).toBe("incorrect");
  expect(checkAnswer(p, (Number(p.answer) - 0.1).toFixed(1)).status, where).toBe("incorrect");
}

/** Exactly one choice is the exact value rounded to a tenth, the choices are in order, and each wrong one has a note. */
function checkRoundedChoices(p: Problem, exact: number, where: string) {
  const values = p.choices!.map((c) => numbers(c)[0]!);
  const right = LETTERS.filter((_, i) => values[i]!.toFixed(1) === exact.toFixed(1));
  expect(right, where).toEqual([p.answer]);
  const up = [...values].sort((a, b) => a - b);
  expect([up.join(), [...up].reverse().join()], where).toContain(values.join());
  for (let i = 1; i < 4; i++) expect(up[i]! - up[i - 1]!, where).toBeGreaterThan(0.2);
  expect(Object.keys(p.distractorNotes!).length, where).toBe(3);
}

/** Every position is the answer at least 10% of the time, and none more than 45%. */
function checkPositions(counts: Record<Letter, number>) {
  for (const l of LETTERS) {
    expect(counts[l], l).toBeGreaterThan(SEEDS * 0.1);
    expect(counts[l], l).toBeLessThan(SEEDS * 0.45);
  }
}
const noCounts = (): Record<Letter, number> => ({ A: 0, B: 0, C: 0, D: 0 });

/** Points from a list such as "(⁻4, 6) … (8, 1)". */
const points = (s: string) => [...s.matchAll(/\((⁻?\d+), (⁻?\d+)\)/g)].map((m) => [numbers(m[1]!)[0]!, numbers(m[2]!)[0]!] as const);

const LENGTH = /^(\d+) (cm|in\.|ft|m|yd)$/;
/** The labels on a right triangle: the two legs and the hypotenuse, told apart by the drawing itself. */
function sides(p: Problem) {
  const f = figure(p);
  if (f.kind !== "geometry") throw new Error("not a triangle");
  const at = f.angles![0]!.at;
  expect(f.angles![0]!.right).toBe(true);
  const drawn = f.segments!.map((s) => {
    const [a, b] = [f.points[s.from]!, f.points[s.to]!];
    return { label: s.label!, leg: s.from === at || s.to === at, length: Math.hypot(a[0] - b[0], a[1] - b[1]) };
  });
  const legs = drawn.filter((s) => s.leg);
  const long = drawn.find((s) => !s.leg)!;
  expect(legs).toHaveLength(2);
  const value = (s: string) => (s === "x" ? undefined : Number(LENGTH.exec(s)![1]));
  const known = legs.map((l) => value(l.label)).filter((v) => v !== undefined);
  const hyp = value(long.label);
  const exact = hyp === undefined ? Math.hypot(known[0]!, known[1]!) : Math.sqrt(hyp ** 2 - known[0]! ** 2);
  // The picture is to scale, and its alt text gives the same labels.
  for (const s of drawn) {
    expect(s.length).toBeCloseTo(value(s.label) ?? exact, 6);
    expect(f.alt).toContain(s.label);
  }
  return exact;
}

describe("unit 24 generators", () => {
  it("squares-on-sides: the two small areas add up to the big one", () => {
    const seen = new Set<string>();
    each(squareAreas, (p, where) => {
      const f = figure(p);
      if (f.kind !== "geometry") throw new Error("not a drawing");
      const [a, b, c] = f.labels!.map((l) => (l.text === "?" ? undefined : numbers(l.text)[0]!));
      const side = p.prompt.includes("length of the ***hypotenuse***");
      const want = c === undefined ? a! + b! : c - (a ?? b)!;
      expect(Number(p.answer), where).toBe(side ? Math.sqrt(want) : want);
      expect(Number.isInteger(Number(p.answer)), where).toBe(true);
      expect(p.unit!.startsWith("square "), where).toBe(!side);
      // The squares are drawn with the areas they're labeled with.
      const area = (u: string, v: string) => (f.points[u]![0] - f.points[v]![0]) ** 2 + (f.points[u]![1] - f.points[v]![1]) ** 2;
      expect(area("P", "Q"), where).toBeCloseTo(a ?? want, 6);
      expect(area("P", "R"), where).toBeCloseTo(b ?? want, 6);
      expect(area("Q", "R"), where).toBeCloseTo(c ?? want, 6);
      seen.add(side ? "side" : c === undefined ? "big" : "small");
    });
    expect(seen.size).toBe(3);
  });

  it("which-is-right: exactly one set fits the converse, and the notes are true", () => {
    const counts = noCounts();
    each(whichIsRight, (p, where) => {
      const sets = p.choices!.map((c) => numbers(c));
      const right = LETTERS.filter((_, i) => {
        const [a, b, c] = [...sets[i]!].sort((x, y) => x - y) as [number, number, number];
        return a * a + b * b === c * c;
      });
      expect(right, where).toEqual([p.answer]);
      counts[p.answer as Letter]++;
      sets.forEach(([a, b, c], i) => {
        const note = p.distractorNotes![LETTERS[i]!];
        if (!note) return;
        if (note.includes("without squaring")) expect(a! + b!, where).toBe(c);
        else {
          expect(a! + b!, where).toBeGreaterThan(c!);
          if (note.includes("equal steps")) expect(b! - a!, where).toBe(c! - b!);
          else expect([(c! - 1) ** 2, (c! + 1) ** 2], where).toContain(a! ** 2 + b! ** 2);
          expect(note.replace(/\{,\}/g, ""), where).toContain(`= ${a! ** 2 + b! ** 2}\\)`);
        }
      });
    });
    checkPositions(counts);
  });

  it("missing-side", () => {
    each(missingSide, (p, where) => {
      const exact = sides(p);
      expect(Number.isInteger(exact), where).toBe(true);
      expect(Number(p.answer), where).toBe(exact);
    });
  });

  it("missing-side-rounded", () => {
    each(missingSideRounded, (p, where) => {
      const exact = sides(p);
      expect(Number.isInteger(exact), where).toBe(false);
      checkRounded(p, exact, where);
    });
  });

  it("triangle-story: the right side is missing, sizes are realistic", () => {
    // Which numbers are given, and a sensible range for the answer.
    const stories: [RegExp, "long" | "leg", number, number][] = [
      [/^Zara rides/, "long", 4, 20],
      [/computer screen/, "long", 20, 42],
      [/shelf brace/, "long", 8, 23],
      [/gym floor/, "long", 20, 40],
      [/escalator/, "leg", 10, 40],
      [/kite string/, "leg", 14, 67],
      [/ramp/, "leg", 9, 24],
    ];
    const counts = noCounts();
    const seen = new Set<number>();
    each(triangleStory, (p, where) => {
      const kind = stories.findIndex(([re]) => re.test(p.prompt));
      expect(kind, where).toBeGreaterThanOrEqual(0);
      seen.add(kind);
      const [, find, lo, hi] = stories[kind]!;
      const [a, b, ...rest] = numbers(p.prompt);
      expect(rest, where).toEqual([]);
      if (find === "leg") expect(a!, where).toBeGreaterThan(b!);
      const exact = Math.sqrt(find === "long" ? a! ** 2 + b! ** 2 : a! ** 2 - b! ** 2);
      expect(exact, where).toBeGreaterThanOrEqual(lo);
      expect(exact, where).toBeLessThanOrEqual(hi);
      expect(p.prompt.toLowerCase(), where).toContain("***approximate");
      checkRoundedChoices(p, exact, where);
      counts[p.answer as Letter]++;
    });
    expect(seen.size).toBe(stories.length);
    checkPositions(counts);
  });

  it("box-diagonal", () => {
    each(boxDiagonal, (p, where) => {
      const f = figure(p);
      const size = numbers(f.alt);
      expect(size, where).toHaveLength(3);
      if (f.kind !== "geometry") throw new Error("not a drawing");
      expect(f.segments!.flatMap((s) => (s.label ? numbers(s.label) : [])), where).toEqual(size);
      checkRounded(p, Math.hypot(...size), where);
      // The diagonal must not be drawn on top of the hidden edge that starts at the same corner.
      const slope = (to: string) => Math.atan2(f.points[to]![1], f.points[to]![0]);
      expect(Math.abs(slope("G") - slope("E")), where).toBeGreaterThan(0.1);
    });
  });

  it("whole-distance, with and without a grid", () => {
    const seen = { grid: 0, plain: 0 };
    each(wholeDistance, (p, where) => {
      const grid = p.prompt.includes("coordinate plane");
      seen[grid ? "grid" : "plain"]++;
      let pair = points(p.prompt);
      if (grid) {
        const f = figure(p);
        if (f.kind !== "plane") throw new Error("not a plane");
        pair = f.points!.map((q) => [q.at[0], q.at[1]] as const);
        expect(points(f.alt), where).toEqual(pair);
        expect(f.paths![0]!.points, where).toEqual(pair);
      }
      const [[x1, y1], [x2, y2]] = pair as [readonly [number, number], readonly [number, number]];
      expect(Number(p.answer), where).toBe(Math.hypot(x1 - x2, y1 - y2));
    });
    expect(Math.min(seen.grid, seen.plain)).toBeGreaterThan(SEEDS * 0.2);
  });

  it("approximate-distance", () => {
    const counts = noCounts();
    each(approximateDistance, (p, where) => {
      const [[x1, y1], [x2, y2]] = points(p.prompt) as [readonly [number, number], readonly [number, number]];
      checkRoundedChoices(p, Math.hypot(x1 - x2, y1 - y2), where);
      counts[p.answer as Letter]++;
    });
    checkPositions(counts);
  });
});
