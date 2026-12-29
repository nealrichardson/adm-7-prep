import { describe, expect, it } from "vitest";
import { findArea, findCircumference, partOfCircle, workBackward } from "../src/content/u15-circles/generators";
import { checkAnswer } from "../src/engine/checker";
import { makeGenerated } from "../src/engine/scheduler";
import { LETTERS, type Generator, type Problem } from "../src/engine/types";
import { figuresAsText, replaceFigures } from "../src/visuals/figure";
import type { GeometrySpec } from "../src/visuals/types";

const SEEDS = 2000;
const each = (g: Generator, f: (p: Problem, seed: number) => void) => {
  for (let seed = 1; seed <= SEEDS; seed++) f(makeGenerated(g, seed), seed);
};

/** n from "nπ unit" in a choice. */
const piValue = (choice: string) => {
  const m = /^\\\(([\d.]*)\\pi\\\) /.exec(choice);
  if (!m) throw new Error(`not a multiple of π: ${choice}`);
  return m[1] === "" ? 1 : Number(m[1]);
};

/** The keyed choice has the right value, no other choice does, and the choices run up or down. */
function checkChoices(p: Problem, n: number, unit: string) {
  const values = p.choices!.map(piValue);
  expect(values.flatMap((v, i) => (Math.abs(v - n) < 1e-9 ? [LETTERS[i]] : [])), p.prompt).toEqual([p.answer]);
  const up = [...values].sort((a, b) => a - b);
  expect([up, [...up].reverse()]).toContainEqual(values);
  for (const c of p.choices!) expect(c.endsWith(`\\) ${unit}`), `${c} in ${unit}`).toBe(true);
  for (const l of LETTERS) expect(Boolean(p.distractorNotes![l]), `${l}: ${p.prompt}`).toBe(l !== p.answer);
}

/** Rounded answers must be right, and good with any usual value of π. */
function checkRounded(p: Problem, answer: (pi: number) => number) {
  expect(Math.abs(Number(p.answer) - answer(Math.PI)), p.prompt).toBeLessThanOrEqual(0.05 + 1e-9);
  for (const pi of [3.14, 22 / 7, 3.1416, Math.PI]) {
    expect(checkAnswer(p, answer(pi).toFixed(1)).status, `${pi}: ${p.prompt}`).toBe("correct");
    expect(checkAnswer(p, answer(pi).toFixed(4)).status, `${pi}: ${p.prompt}`).toBe("correct");
  }
  // …and no looser than that takes.
  expect(p.tolerance!, p.prompt).toBeLessThan(0.12 + 0.0006 * answer(Math.PI));
}

/** No answer letter is rare or dominates. */
function spread(g: Generator) {
  const count: Record<string, number> = { A: 0, B: 0, C: 0, D: 0 };
  let total = 0;
  each(g, (p) => {
    if (p.type !== "mc") return;
    count[p.answer]!++;
    total++;
  });
  for (const l of LETTERS) {
    expect(count[l]! / total, `${g.id} ${l}`).toBeGreaterThan(0.1);
    expect(count[l]! / total, `${g.id} ${l}`).toBeLessThan(0.4);
  }
}

/** Radius from "radius of 7.5" or "diameter of 15". */
function radius(prompt: string): number {
  const [, part, n] = /a (radius|diameter) of ([\d.]+) /.exec(prompt)!;
  return part === "radius" ? Number(n) : Number(n) / 2;
}
const unitOf = (prompt: string) => /(?:radius|diameter) (?:of|of the circle is) [\d.]+ (\w+)/.exec(prompt)![1]!;

const figureOf = (text: string): GeometrySpec => {
  const found: GeometrySpec[] = [];
  replaceFigures(text, (s) => (found.push(s as GeometrySpec), ""));
  expect(found).toHaveLength(1);
  return found[0]!;
};
const SHORT: Record<string, string> = { inches: "in", feet: "ft", centimeters: "cm", meters: "m" };

describe("unit 15 generators", () => {
  for (const [g, exact, rounded] of [
    [findCircumference, (r: number) => 2 * r, (r: number, pi: number) => 2 * pi * r],
    [findArea, (r: number) => r * r, (r: number, pi: number) => pi * r * r],
  ] as const) {
    const square = g === findArea ? "square " : "";
    it(`${g.id} matches the formula`, () => {
      each(g, (p) => {
        const r = radius(p.prompt);
        expect(p.prompt).toContain(g === findArea ? "the area" : "the circumference");
        if (p.type === "mc") checkChoices(p, exact(r), square + unitOf(p.prompt));
        else {
          expect(p.unit).toBe(square + unitOf(p.prompt));
          checkRounded(p, (pi) => rounded(r, pi));
        }
      });
    });
    it(`${g.id} draws what the text says`, () => {
      each(g, (p) => {
        if (p.type !== "mc") return;
        const [, part, n, unit] = /a (radius|diameter) of (\d+) (\w+)/.exec(p.prompt)!;
        const s = figureOf(p.prompt);
        expect(s.segments).toHaveLength(1);
        const { from, to, label } = s.segments![0]!;
        expect(label).toBe(`${n} ${SHORT[unit!]}`);
        expect(s.alt).toContain(label!);
        const [a, b] = [s.points[from]!, s.points[to]!];
        expect(Math.hypot(a[0] - b[0], a[1] - b[1])).toBeCloseTo((part === "radius" ? 1 : 2) * s.circles![0]!.r, 9);
      });
    });
    it(`${g.id} spreads the answers`, () => spread(g));
  }

  it("work-backward", () => {
    each(workBackward, (p) => {
      const [, given, n] = /an? (circumference|area) of \\\((\d+)\\pi\\\)/.exec(p.prompt)!;
      const r = given === "area" ? Math.sqrt(Number(n)) : Number(n) / 2;
      const ask = /What is the (radius|diameter) of/.exec(p.prompt)?.[1] ?? /The (circumference|area) of the circle is \\\(n\\pi/.exec(p.prompt)![1]!;
      expect(ask).not.toBe(given);
      expect(Number(p.answer), p.prompt).toBe({ radius: r, diameter: 2 * r, circumference: 2 * r, area: r * r }[ask]);
      expect(Number.isInteger(r)).toBe(true);
    });
  });

  it("part-of-circle", () => {
    each(partOfCircle, (p) => {
      const r = Number(/radius of the circle is (\d+)/.exec(p.prompt)![1]);
      const deg = /Half of the circle/.test(p.prompt) ? 180 : Number(/shaded slice is (\d+)°/.exec(p.prompt)![1]);
      // The givens need a sentence before them, not a bare list.
      expect(p.prompt).toMatch(/^Use the information below about the circle shown\.\n\n- /);
      const area = /area of the shaded part/.test(p.prompt);
      expect(area).toBe(!/curved edge/.test(p.prompt));
      const n = (deg / 360) * (area ? r * r : 2 * r);
      if (p.type === "mc") checkChoices(p, n, (area ? "square " : "") + unitOf(p.prompt));
      else expect(Number(p.answer), p.prompt).toBeCloseTo(n, 9);

      const s = figureOf(p.prompt);
      const [from, to] = [s.points[s.sectors![0]!.from]!, s.points[s.sectors![0]!.to]!];
      const drawn = ((Math.atan2(to[1], to[0]) - Math.atan2(from[1], from[0])) * 180) / Math.PI;
      expect((drawn + 360) % 360, p.prompt).toBeCloseTo(deg, 6);
      expect(figuresAsText(p.prompt)).toContain(`labeled ${r} `);
    });
  });
  it("part-of-circle spreads the answers", () => spread(partOfCircle));
});
