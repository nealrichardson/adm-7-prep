import { describe, expect, it } from "vitest";
import { combinedSolids, coneVolume, cylinderVolume, missingDimension, sphereVolume } from "../src/content/u25-round-volumes/generators";
import { checkAnswer } from "../src/engine/checker";
import { makeGenerated } from "../src/engine/scheduler";
import { LETTERS, type Generator, type Problem } from "../src/engine/types";
import type { FigureSpec } from "../src/visuals/types";
import { replaceFigures } from "../src/visuals/figure";

const SEEDS = 1000;

/** "\(\tfrac{32}{3}\pi\)" or "\(1{,}152\pi\)" → 10.67, 1152. */
function coefficient(text: string): number {
  const t = text.replace(/\{,\}/g, "");
  const frac = /\\tfrac\{(\d+)\}\{(\d+)\}\\pi/.exec(t);
  if (frac) return Number(frac[1]) / Number(frac[2]);
  const whole = /(\d+)\\pi/.exec(t);
  if (!whole) throw new Error(`no volume in ${text}`);
  return Number(whole[1]);
}

const number = (text: string, re: RegExp): number | undefined => {
  const m = re.exec(text);
  return m ? Number(m[1]) : undefined;
};

/** The prompt without its figure, and the figure. */
function split(prompt: string): { text: string; figure?: FigureSpec } {
  let figure: FigureSpec | undefined;
  const text = replaceFigures(prompt, (s) => ((figure = s), ""));
  return { text, figure };
}

function radius(text: string): number {
  const d = number(text, /a diameter of ([\d.]+)/);
  return d === undefined ? number(text, /a radius of ([\d.]+)/)! : d / 2;
}

/** Labels on a solid agree with the numbers in the prompt. */
function checkSolid(text: string, figure: FigureSpec | undefined) {
  if (figure?.kind !== "solid" || !("r" in figure)) throw new Error("expected a round solid");
  const labels = figure.labels as { r?: string; diameter?: string; h?: string };
  expect(figure.r).toBe(radius(text));
  if (labels.diameter) expect(parseFloat(labels.diameter)).toBe(number(text, /a diameter of ([\d.]+)/));
  else expect(parseFloat(labels.r!)).toBe(number(text, /a radius of ([\d.]+)/));
  if (figure.shape !== "sphere") {
    const h = number(text, /a height of ([\d.]+)/);
    expect((figure as { h: number }).h).toBe(h);
    expect(parseFloat(labels.h!)).toBe(h);
  }
}

/** Checks each seed's answer against a volume (as a multiple of π) worked out from the prompt. */
function checkVolumes(g: Generator, solve: (text: string, figure: FigureSpec | undefined) => number) {
  const places: Record<string, number> = { A: 0, B: 0, C: 0, D: 0 };
  let mc = 0;
  let numeric = 0;
  for (let seed = 1; seed <= SEEDS; seed++) {
    const p = makeGenerated(g, seed);
    const { text, figure } = split(p.prompt);
    const v = solve(text, figure);
    const where = `seed ${seed}: ${text}`;
    if (p.type === "mc") {
      mc++;
      const values = p.choices!.map(coefficient);
      expect(values.filter((x) => Math.abs(x - v) < 1e-6).length, where).toBe(1);
      expect(values[LETTERS.indexOf(p.answer as "A")], where).toBeCloseTo(v, 6);
      expect([...values].sort((a, b) => a - b), where).toEqual(values);
      expect(Object.keys(p.distractorNotes!).length, where).toBe(3);
      places[p.answer]!++;
    } else {
      numeric++;
      checkRounded(p, v, where);
    }
  }
  if (mc) for (const l of LETTERS) {
    expect(places[l]! / mc, `answer ${l}`).toBeGreaterThan(0.1);
    expect(places[l]! / mc, `answer ${l}`).toBeLessThan(0.45);
  }
  return { mc, numeric };
}

function checkRounded(p: Problem, v: number, where: string) {
  const says = (n: number) => checkAnswer(p, n.toFixed(6).replace(/\.?0+$/, "")).status;
  expect(Number(p.answer), where).toBe(Math.round(Number((3.14 * v).toFixed(6))));
  for (const ok of [3.14 * v, Math.round(Math.PI * v), Math.PI * v]) expect(says(ok), `${where} ${ok}`).toBe("correct");
  // Common mistakes are never close enough.
  for (const wrong of [3 * v, v / 3, 4 * v, 8 * v, 2 * v, v / 2]) expect(says(3.14 * wrong), where).toBe("incorrect");
}

describe("unit 25 generators", () => {
  it("cylinder-volume", () => {
    const n = checkVolumes(cylinderVolume, (text, figure) => {
      checkSolid(text, figure);
      return radius(text) ** 2 * number(text, /a height of ([\d.]+)/)!;
    });
    expect(Math.min(n.mc, n.numeric)).toBeGreaterThan(200);
  });

  it("cone-volume", () => {
    const n = checkVolumes(coneVolume, (text, figure) => {
      checkSolid(text, figure);
      // Taller cups can end up with a released item's numbers.
      if (text.includes("centimeters")) expect(number(text, /a height of ([\d.]+)/)).toBeLessThan(12);
      return (radius(text) ** 2 * number(text, /a height of ([\d.]+)/)!) / 3;
    });
    expect(Math.min(n.mc, n.numeric)).toBeGreaterThan(200);
  });

  it("sphere-volume", () => {
    let halves = 0;
    const n = checkVolumes(sphereVolume, (text, figure) => {
      const half = text.includes("half of a sphere");
      if (half) halves++;
      else checkSolid(text, figure);
      return ((half ? 2 : 4) / 3) * radius(text) ** 3;
    });
    expect(Math.min(n.mc, n.numeric)).toBeGreaterThan(200);
    expect(halves).toBeGreaterThan(100);
  });

  it("combined-solids", () => {
    const kinds = new Set<string>();
    checkVolumes(combinedSolids, (text, figure) => {
      const r = number(text, /a diameter of (\d+)/)! / 2;
      const h = number(text, /and a height of (\d+)/)!;
      const k = number(text, /cylinder and is (\d+) \w+ (?:tall|deep)/);
      if (figure?.kind !== "geometry") throw new Error("expected a side view");
      const { A, B, D, M, T } = figure.points as Record<"A" | "B" | "D" | "M" | "T", [number, number]>;
      const labels = figure.segments!.flatMap((s) => (s.label ? [parseFloat(s.label)] : []));
      expect(B[0] - A[0]).toBe(2 * r);
      expect(D[1] - A[1]).toBe(h);
      expect(labels).toEqual(k === undefined ? [2 * r, h] : [2 * r, h, k]);
      if (text.includes("half of a sphere on top")) {
        kinds.add("dome");
        expect(figure.sectors![0]!.r).toBe(r);
        return r * r * h + (2 / 3) * r ** 3;
      }
      const cut = text.includes("cut out");
      kinds.add(cut ? "hole" : "cone");
      expect(T[1] - M[1]).toBe(cut ? -k! : k!);
      expect(figure.points.F![1] - figure.points.E![1]).toBe(cut ? -k! : k!);
      if (cut) expect(k!).toBeLessThan(h);
      return r * r * h + ((cut ? -1 : 1) * r * r * k!) / 3;
    });
    expect(kinds.size).toBe(3);
  });

  it("missing-dimension", () => {
    const asked = new Set<string>();
    for (let seed = 1; seed <= SEEDS; seed++) {
      const { prompt, answer, tolerance } = makeGenerated(missingDimension, seed);
      const v = coefficient(prompt);
      const [, want, shape] = /What is the (\w+) of the (\w+), in/.exec(prompt)!;
      asked.add(`${shape} ${want}`);
      const third = shape === "cone" ? 3 : 1;
      let expected: number;
      if (shape === "sphere") expected = Math.cbrt((v * 3) / 4);
      else if (want === "height") expected = (v * third) / number(prompt, /a radius of (\d+)/)! ** 2;
      else expected = Math.sqrt((v * third) / number(prompt, /a height of (\d+)/)!);
      if (want === "diameter") expected *= 2;
      expect(tolerance).toBeUndefined();
      expect(Number.isInteger(Number(answer)), prompt).toBe(true);
      expect(Number(answer), `seed ${seed}: ${prompt}`).toBeCloseTo(expected, 6);
    }
    expect(asked.size).toBe(8);
  });
});
