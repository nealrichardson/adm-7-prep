import { describe, expect, it } from "vitest";
import { compositeArea, missingHeight, prismVolume, pyramidVolume, surfaceArea } from "../src/content/u16-area-volume/generators";
import { makeGenerated } from "../src/engine/scheduler";
import { LETTERS, type Generator, type Problem } from "../src/engine/types";
import { replaceFigures } from "../src/visuals/figure";
import type { FigureSpec, GeometrySpec, SolidSpec, XY } from "../src/visuals/types";

const SEEDS = 1000;

/** The words of a prompt and its one figure. */
function read(p: Problem): { text: string; figure: FigureSpec } {
  const figures: FigureSpec[] = [];
  const text = replaceFigures(p.prompt, (s) => (figures.push(s), ""));
  expect(figures, p.id).toHaveLength(1);
  return { text, figure: figures[0]! };
}

function each(g: Generator, f: (p: Problem, text: string, figure: FigureSpec) => void) {
  for (let seed = 1; seed <= SEEDS; seed++) {
    const p = makeGenerated(g, seed);
    const { text, figure } = read(p);
    f(p, text, figure);
  }
}

/** Labels of a solid as numbers, after checking that they match the drawing and are all in one unit. */
function sizes(figure: FigureSpec): Record<string, number> & { slant: number } {
  const s = figure as SolidSpec & Record<string, unknown>;
  expect(s.kind).toBe("solid");
  const out: Record<string, number> = {};
  const units = new Set<string>();
  for (const [name, label] of Object.entries(s.labels as Record<string, string>)) {
    if (label === "h") continue;
    const m = /^(\d+) (cm|in\.|ft|m)$/.exec(label)!;
    expect(m, label).not.toBeNull();
    out[name] = Number(m[1]);
    units.add(m[2]!);
    if (name !== "slant") expect(s[name], s.alt).toBe(out[name]);
    // A student who can't see the figure gets every number from the alt text.
    expect(s.alt).toContain(label);
  }
  expect(units.size).toBe(1);
  return out as Record<string, number> & { slant: number };
}

const dist = (a: XY, b: XY) => Math.hypot(a[0] - b[0], a[1] - b[1]);
function shoelace(pts: XY[]): number {
  return Math.abs(pts.reduce((sum, [x, y], i) => {
    const [x2, y2] = pts[(i + 1) % pts.length]!;
    return sum + x * y2 - x2 * y;
  }, 0)) / 2;
}

describe("unit 16 generators", () => {
  it("write big numbers with commas, and only one period after in.", () => {
    for (const g of [compositeArea, prismVolume, pyramidVolume, surfaceArea, missingHeight])
      each(g, (p, text, figure) => {
        const all = [text, figure.alt, p.explanation, ...(p.choices ?? []), ...Object.values(p.distractorNotes ?? {})].join("\n");
        expect(all, p.id).not.toMatch(/\d{4}|in\.\.|in\.²\./);
      });
  });

  it("composite-area matches the area of the drawing, and its labels match its sides", () => {
    const kinds = new Set<string>();
    each(compositeArea, (p, text, figure) => {
      const g = figure as GeometrySpec;
      kinds.add(text.slice(0, 12));
      expect(Number(p.answer), p.id).toBeCloseTo(shoelace(g.polygons![0]!.points.map((n) => g.points[n]!)), 9);
      // The height of a cut-out triangle is printed next to its dashed line, MV.
      const labels = [...g.segments!.filter((s) => s.label), ...(g.labels ?? []).map((l) => ({ from: "M", to: "V", label: l.text }))];
      expect(labels).toHaveLength(text.includes("made of a rectangle and a triangle") ? 3 : 4);
      for (const s of labels) {
        expect(Number.parseFloat(s.label!), `${p.id} ${s.from}${s.to}`).toBeCloseTo(dist(g.points[s.from]!, g.points[s.to]!), 9);
        expect(g.alt).toContain(s.label!);
      }
    });
    expect(kinds.size).toBe(3);
  });

  it("prism-volume", () => {
    each(prismVolume, (p, _text, figure) => {
      const n = sizes(figure);
      const V = (figure as SolidSpec).shape === "prism" ? n.w! * n.d! * n.h! : 0.5 * n.base! * n.h! * n.length!;
      expect(Number(p.answer), p.id).toBeCloseTo(V, 9);
      expect(Number.isInteger(Number(p.answer))).toBe(true);
    });
  });

  it("pyramid-volume", () => {
    each(pyramidVolume, (p, text, figure) => {
      const n = sizes(figure);
      expect(Number(p.answer), p.id).toBeCloseTo((n.w! * n.d! * n.h!) / 3, 9);
      expect(Number.isInteger(Number(p.answer))).toBe(true);
      expect(text.includes("square pyramid")).toBe(n.w === n.d);
      // Not "a 8 in." or "a 11 in.", which a screen reader would read out.
      expect(figure.alt, p.id).not.toMatch(/\ba (8|11)\b/);
    });
  });

  it("surface-area always finds three wrong choices, even for a 6 by 6 by 3 prism", () => {
    // These seeds used to throw: too many of that prism's wrong answers are equal.
    for (const seed of [1064, 1403, 1808, 3541]) {
      const p = makeGenerated(surfaceArea, seed);
      expect(new Set(p.choices).size, p.id).toBe(4);
    }
  });

  it("surface-area has one right choice, in order, in every position", () => {
    const where: Record<string, number> = { A: 0, B: 0, C: 0, D: 0 };
    const shapes = new Set<string>();
    each(surfaceArea, (p, _text, figure) => {
      const s = figure as SolidSpec;
      const n = sizes(figure);
      shapes.add(s.shape);
      let area: number;
      if (s.shape === "prism") area = 2 * n.w! * n.d! + 2 * n.w! * n.h! + 2 * n.d! * n.h!;
      else if (s.shape === "triangularPrism") {
        // The slanted side really goes with this base and height.
        expect(n.slant).toBeCloseTo(Math.hypot(n.base! / 2, n.h!), 9);
        area = n.base! * n.h! + (n.base! + 2 * n.slant) * n.length!;
      } else {
        expect(n.w).toBe(n.d);
        expect(Math.hypot(n.w! / 2, (s as { h: number }).h)).toBeCloseTo(n.slant, 9);
        area = n.w! ** 2 + (4 * n.w! * n.slant) / 2;
      }
      const values = p.choices!.map((c) => Number(/^([\d,]+) (?:cm|in\.|ft|m)²$/.exec(c)![1]!.replace(",", "")));
      expect(values.filter((v) => v === area), p.id).toHaveLength(1);
      expect(LETTERS[values.indexOf(area)], p.id).toBe(p.answer);
      const up = [...values].sort((a, b) => a - b);
      expect([up.join(), up.reverse().join()]).toContain(values.join());
      expect(Object.keys(p.distractorNotes!)).toHaveLength(3);
      where[p.answer]!++;
    });
    expect(shapes.size).toBe(3);
    for (const n of Object.values(where)) {
      expect(n).toBeGreaterThan(SEEDS * 0.1);
      expect(n).toBeLessThan(SEEDS * 0.4);
    }
  });

  it("missing-height puts back the volume or surface area in the prompt", () => {
    const kinds = new Set<string>();
    each(missingHeight, (p, text, figure) => {
      const s = figure as SolidSpec;
      const n = sizes(figure);
      const h = Number(p.answer);
      expect((s as { h: number }).h).toBe(h);
      expect(n.h).toBeUndefined();
      const [, what, given] = /(volume|surface area) of (?:this|the) .*? is ([\d,]+) /.exec(text)!;
      kinds.add(`${s.shape} ${what}`);
      const [w, d] = [n.w!, n.d!];
      const back = what === "surface area" ? 2 * (w * d + w * h + d * h) : s.shape === "pyramid" ? (w * d * h) / 3 : w * d * h;
      expect(back, p.id).toBeCloseTo(Number(given!.replace(",", "")), 9);
    });
    expect([...kinds].sort()).toEqual(["prism surface area", "prism volume", "pyramid volume"]);
  });
});
