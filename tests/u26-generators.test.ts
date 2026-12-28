import { describe, expect, it } from "vitest";
import { addAPair, addAPoint, missingInput, readAGraph, removeAnArrow, useARule } from "../src/content/u26-functions/generators";
import { makeGenerated } from "../src/engine/scheduler";
import { LETTERS, type Generator, type Problem } from "../src/engine/types";
import { replaceFigures } from "../src/visuals/figure";
import type { FigureSpec, GeometrySpec, PlaneSpec } from "../src/visuals/types";

const SEEDS = 1000;
type Pair = [number, number];

/** "\ng 5", "⁻5" or "5" as a number. */
function value(s: string): number {
  const v = Number(s.replace(/\\ng\s*|⁻/g, "-").trim());
  if (s.trim() === "" || Number.isNaN(v)) throw new Error(`cannot read ${s}`);
  return v;
}

/** All the "(a, b)" pairs in a text, with the letter k replaced. */
const pairs = (text: string, k?: number): Pair[] =>
  [...text.matchAll(/\(([^(),\\]*(?:\\ng \d+)?), ([^(),]*)\)/g)].map((m) => [m[1] === "k" ? k! : value(m[1]!), value(m[2]!)]);

const isFunction = (ps: Pair[]) => ps.every(([x, y]) => ps.every(([a, b]) => a !== x || b === y));

function figure(text: string): FigureSpec {
  const found: FigureSpec[] = [];
  replaceFigures(text, (s) => (found.push(s), ""));
  expect(found).toHaveLength(1);
  return found[0]!;
}

/** Checks every seed; for multiple choice, exactly one choice is right and no position is favored. */
function check(g: Generator, solve: (p: Problem, choice: string) => boolean) {
  const positions = { A: 0, B: 0, C: 0, D: 0 };
  for (let seed = 1; seed <= SEEDS; seed++) {
    const p = makeGenerated(g, seed);
    const right = LETTERS.filter((_, i) => solve(p, p.choices![i]!));
    expect(right, `seed ${seed}: ${p.prompt}`).toEqual([p.answer]);
    expect(Object.keys(p.distractorNotes!)).toHaveLength(3);
    positions[p.answer as "A"]++;
  }
  for (const n of Object.values(positions)) {
    expect(n).toBeGreaterThan(SEEDS * 0.1);
    expect(n).toBeLessThan(SEEDS * 0.45);
  }
}

/** Choices given by a number go up from A to D. */
function expectAscending(g: Generator, key: (choice: string) => number) {
  for (let seed = 1; seed <= SEEDS; seed++) {
    const keys = makeGenerated(g, seed).choices!.map(key);
    expect(keys).toEqual([...keys].sort((a, b) => a - b));
    expect(new Set(keys).size).toBe(4);
  }
}

describe("unit 26 generators", () => {
  it("missing-input", () => {
    const seen = new Set<boolean>();
    check(missingInput, (p, choice) => {
      const wantFunction = !p.prompt.includes("***not***");
      seen.add(wantFunction);
      const set = /\\\[(.*)\\\]/.exec(p.prompt)![1]!;
      const ps = pairs(set, value(choice.slice(2, -2)));
      expect(ps).toHaveLength(5);
      return isFunction(ps) === wantFunction;
    });
    expect(seen.size).toBe(2);
    expectAscending(missingInput, (c) => value(c.slice(2, -2)));
  });

  it("add-a-pair", () => {
    const seen = new Set<boolean>();
    check(addAPair, (p, choice) => {
      const row = (name: string) =>
        new RegExp(`^\\| \\\\\\(${name}\\\\\\) \\| (.*) \\|$`, "m").exec(p.prompt)![1]!.split(" | ").map(value);
      const [xs, ys] = [row("x"), row("y")];
      const table = xs.map((x, i): Pair => [x, ys[i]!]);
      expect(table).toHaveLength(5);
      expect(isFunction(table)).toBe(true);
      const wantFunction = p.prompt.includes("***still***");
      seen.add(wantFunction);
      return isFunction([...table, ...pairs(choice)]) === wantFunction;
    });
    expect(seen.size).toBe(2);
    expectAscending(addAPair, (c) => pairs(c)[0]![0]);
  });

  it("add-a-point", () => {
    const seen = new Set<boolean>();
    check(addAPoint, (p, choice) => {
      const s = figure(p.prompt) as PlaneSpec;
      const known = s.points!.map((q): Pair => [...q.at]);
      expect(known).toHaveLength(5);
      expect(isFunction(known)).toBe(true);
      expect(pairs(s.alt)).toEqual(known);
      const [added] = pairs(choice);
      expect(known).not.toContainEqual(added);
      const wantFunction = p.prompt.includes("***still***");
      seen.add(wantFunction);
      return isFunction([...known, added!]) === wantFunction;
    });
    expect(seen.size).toBe(2);
    expectAscending(addAPoint, (c) => pairs(c)[0]![0]);
  });

  it("remove-an-arrow", () => {
    check(removeAnArrow, (p, choice) => {
      const s = figure(p.prompt) as GeometrySpec;
      // Read each arrow off the drawing: the numbers in the boxes level with its two ends.
      const near = (name: string) => {
        const [x, y] = s.points[name]!;
        const label = s.labels!.find((l) => l.at[1] === y && Math.abs(l.at[0] - x) < 30);
        return value(label!.text);
      };
      const arrows = s.segments!.map((g): Pair => [near(g.from), near(g.to)]);
      expect(isFunction(arrows)).toBe(false);
      const [, from, to] = /from \\\((.*?)\\\) to \\\((.*?)\\\)/.exec(choice)!;
      const [a, b] = [value(from!), value(to!)];
      expect(arrows).toContainEqual([a, b]);
      expect(s.alt).toContain(arrows.map((q) => q.map((n) => String(n).replace("-", "⁻")).join(" to ")).join(", "));
      const left = arrows.filter(([x, y]) => !(x === a && y === b));
      const inputs = new Set(arrows.map((q) => q[0]));
      const outputs = new Set(arrows.map((q) => q[1]));
      if (!isFunction(left)) return false;
      // Every input and output is still used.
      expect(new Set(left.map((q) => q[0]))).toEqual(inputs);
      expect(new Set(left.map((q) => q[1]))).toEqual(outputs);
      return true;
    });
    expectAscending(removeAnArrow, (c) => value(/from \\\((.*?)\\\)/.exec(c)![1]!));
  });

  it("read-a-graph", () => {
    let zeros = 0;
    for (let seed = 1; seed <= SEEDS; seed++) {
      const p = makeGenerated(readAGraph, seed);
      const s = figure(p.prompt) as PlaneSpec;
      const points = s.paths![0]!.points;
      expect(pairs(s.alt)).toEqual(points);
      const x = value(/input is \\\((.*?)\\\)\?$/.exec(p.prompt)![1]!);
      const i = points.findIndex((q, n) => n > 0 && q[0] >= x);
      const [[x0, y0], [x1, y1]] = [points[i - 1]!, points[i]!];
      const y = y0 + ((x - x0) * (y1 - y0)) / (x1 - x0);
      expect(Number(p.answer), `seed ${seed}: ${s.alt} at ${x}`).toBe(y);
      expect(y).not.toBe(x); // so mixing up the input and output is caught
      const direction = y > 0 ? "straight up" : y < 0 ? "straight down" : "on the axis";
      expect(p.explanation).toContain(direction);
      if (y === 0) zeros++;
    }
    expect(zeros).toBeGreaterThan(0);
  });

  it("use-a-rule", () => {
    const kinds = new Set<string>();
    for (let seed = 1; seed <= SEEDS; seed++) {
      const { prompt, answer } = makeGenerated(useARule, seed);
      const words = /multiply the input by (\d+), then (add|subtract) (\d+)\./.exec(prompt);
      const square = /y = x\^2 ([+-]) (\d+)\\\)/.exec(prompt);
      const line = /y = (\d+)x ([+-]) (\d+)\\\)/.exec(prompt);
      const rule = (x: number) => {
        if (words) return Number(words[1]) * x + (words[2] === "add" ? 1 : -1) * Number(words[3]);
        if (square) return x * x + (square[1] === "+" ? 1 : -1) * Number(square[2]);
        return Number(line![1]) * x + (line![2] === "+" ? 1 : -1) * Number(line![3]);
      };
      const given = value(/put(?: is)? \\\(([^=]*?)\\\)\?$/.exec(prompt)![1]!);
      if (prompt.includes("For what input")) {
        expect(rule(Number(answer)), prompt).toBe(given);
        kinds.add("backward");
      } else {
        expect(Number(answer), prompt).toBe(rule(given));
        kinds.add(words ? "words" : square ? "square" : "line");
      }
    }
    expect(kinds.size).toBe(4);
  });
});
