import { describe, expect, it } from "vitest";
import {
  actualArea,
  fractionScale,
  newScale,
  scaledArea,
  scaleFactor,
  scaleLength,
  whichScaleDrawing,
} from "../src/content/u12-scale-drawings/generators";
import { parseRational, toNumber } from "../src/engine/rational";
import { makeGenerated } from "../src/engine/scheduler";
import { LETTERS, type Generator } from "../src/engine/types";
import { replaceFigures } from "../src/visuals/figure";
import type { FigureSpec, GeometrySpec } from "../src/visuals/types";

const SEEDS = 2000;
const sample = (g: Generator) => Array.from({ length: SEEDS }, (_, i) => makeGenerated(g, i + 1));

/** Check every seed against an answer worked out from the prompt alone, with figures left out. */
function recompute(g: Generator, solve: (prompt: string, figures: GeometrySpec[]) => number) {
  for (const p of sample(g)) {
    const figures: FigureSpec[] = [];
    const prompt = replaceFigures(p.prompt, (s) => (figures.push(s), ""));
    expect(toNumber(parseRational(p.answer)!), p.prompt).toBeCloseTo(solve(prompt, figures as GeometrySpec[]), 9);
  }
}

/** "2.5", "\(\tfrac{3}{4}\)" or "\(1\tfrac{1}{2}\)" as a number. */
function value(text: string): number {
  const m = /^(?:\\\()?(\d+(?:\.\d+)?)?(?:\\tfrac\{(\d+)\}\{(\d+)\})?(?:\\\))?$/.exec(text.trim());
  if (!m || (!m[1] && !m[2])) throw new Error(`cannot read ${text}`);
  return Number(m[1] ?? 0) + (m[2] ? Number(m[2]) / Number(m[3]) : 0);
}

/** Drawing unit and actual unit in a "scale of … inch = … feet". */
function readScale(prompt: string): [number, number] {
  const m = /scale (?:of|is) (.+?) (?:inch|centimeter) = (\d+) /.exec(prompt)!;
  return [value(m[1]!), Number(m[2])];
}

/** Labeled lengths, after checking that each one matches the length that is drawn. */
function labeledSides(spec: GeometrySpec): number[] {
  return spec.segments!.map((s) => {
    const [a, b] = [spec.points[s.from]!, spec.points[s.to]!];
    const said = Number(/^(\d+) /.exec(s.label!)![1]);
    expect(Math.hypot(a[0] - b[0], a[1] - b[1]), spec.alt).toBeCloseTo(said, 9);
    return said;
  });
}
const numbers = (text: string) => (text.match(/\d+/g) ?? []).map(Number);

describe("unit 12 generators", () => {
  for (const g of [scaleLength, fractionScale])
    it(`${g.id} goes both ways between the drawing and the real length`, () => {
      const ways = new Set<string>();
      recompute(g, (prompt) => {
        const [drawn, real] = readScale(prompt);
        const toActual = / is (\S+) (?:inch|inches|centimeters) long\. What is its actual length/.exec(prompt);
        ways.add(toActual ? "actual" : "drawing");
        if (toActual) return (value(toActual[1]!) / drawn) * real;
        return (Number(/actual length of .*? is ([\d.]+) /.exec(prompt)![1]) / real) * drawn;
      });
      expect(ways.size).toBe(2);
    });

  it("scale-factor is the copy divided by the original, and the picture agrees", () => {
    let bigger = 0;
    recompute(scaleFactor, (_, [figure]) => {
      const [pw, ph, qw, qh] = labeledSides(figure!) as [number, number, number, number];
      expect(numbers(figure!.alt)).toEqual([pw, ph, qw, qh]);
      expect(qw / pw).toBeCloseTo(qh / ph, 9);
      expect(qw).not.toBe(pw);
      if (qw > pw) bigger++;
      return qw / pw;
    });
    expect(bigger / SEEDS).toBeGreaterThan(0.4);
    expect(bigger / SEEDS).toBeLessThan(0.6);
  });

  it("which-scale-drawing has exactly one choice with the same shape", () => {
    const problems = sample(whichScaleDrawing);
    for (const p of problems) {
      const [w, h] = numbers(p.prompt) as [number, number];
      const right = LETTERS.filter((_, i) => {
        const [x, y] = numbers(p.choices![i]!) as [number, number];
        expect(Math.min(x, y), p.prompt).toBeGreaterThan(0);
        return x * h === y * w || x * w === y * h;
      });
      expect(right, p.prompt).toEqual([p.answer]);
      for (const [letter, note] of Object.entries(p.distractorNotes!)) {
        const size = numbers(p.choices![LETTERS.indexOf(letter as "A")]!);
        const n = numbers(note)[0]!;
        const made = note.startsWith("This takes") ? [w - n, h - n] : note.includes("only the length") ? [w / n, h] : [w, h / n];
        expect(size, note).toEqual(made);
      }
      // Three different mistakes, each using the number that both sides should be divided by.
      const notes = Object.values(p.distractorNotes!);
      const by = w / numbers(p.choices![LETTERS.indexOf(p.answer as "A")]!)[0]!;
      expect(notes.map((n) => numbers(n)[0]), p.prompt).toEqual([by, by, by]);
      for (const start of ["This takes", "This divides only the length", "This divides only the width"])
        expect(notes.filter((n) => n.startsWith(start)), p.prompt).toHaveLength(1);
    }
    for (const l of LETTERS) {
      const share = problems.filter((p) => p.answer === l).length / SEEDS;
      expect(share, l).toBeGreaterThan(0.2);
      expect(share, l).toBeLessThan(0.3);
    }
  });

  it("actual-area scales both sides, and the picture agrees", () => {
    recompute(actualArea, (prompt, [figure]) => {
      const sides = labeledSides(figure!);
      expect(numbers(figure!.alt)).toEqual(sides);
      const [one, feet] = readScale(prompt);
      expect(one).toBe(1);
      return sides[0]! * feet * sides[1]! * feet;
    });
  });

  it("scaled-area multiplies by the square of the scale factor, and stays whole", () => {
    recompute(scaledArea, (prompt) => {
      const area = Number(/area of (\d+) /.exec(prompt)![1]);
      const factor = value(/scale factor of (\\\(.*?\\\))\./.exec(prompt)![1]!);
      const copy = area * factor ** 2;
      expect(Math.abs(copy - Math.round(copy)), prompt).toBeLessThan(1e-9);
      return copy;
    });
  });

  it("new-scale keeps the actual length the same", () => {
    recompute(newScale, (prompt) => {
      const [old, , from, , to] = numbers(prompt) as [number, number, number, number, number];
      expect(from, prompt).not.toBe(to);
      expect(old * from, prompt).toBeGreaterThanOrEqual(20);
      expect(old * from, prompt).toBeLessThanOrEqual(150);
      return (old * from) / to;
    });
  });
});
