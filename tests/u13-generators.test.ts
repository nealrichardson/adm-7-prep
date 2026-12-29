import { describe, expect, it } from "vitest";
import {
  howManyTriangles,
  sidesFormTriangle,
  swingingSide,
  thirdAngle,
  thirdSide,
} from "../src/content/u13-building-triangles/generators";
import { gap, withArticle } from "../src/content/u13-building-triangles/figures";
import { makeGenerated } from "../src/engine/scheduler";
import { LETTERS, type Generator, type Problem } from "../src/engine/types";
import { figuresAsText, replaceFigures } from "../src/visuals/figure";
import type { GeometrySpec } from "../src/visuals/types";

const SEEDS = 1500;
const sample = (g: Generator) => Array.from({ length: SEEDS }, (_, i) => makeGenerated(g, i + 1));
const numbers = (text: string) => [...text.matchAll(/\d+(?:\.\d+)?/g)].map((m) => Number(m[0]));

/** Every side is shorter than the other two together. */
const closes = ([a, b, c]: number[]) => a! < b! + c! && b! < a! + c! && c! < a! + b!;

/** Triangles with angle `deg` at A, side `b` = AC and side `a` = BC: count the possible lengths of AB. */
function countSwings(deg: number, b: number, a: number): number {
  // Law of cosines: x² − 2b·cos(A)·x + (b² − a²) = 0
  const half = b * Math.cos((deg * Math.PI) / 180);
  const inside = half ** 2 - (b ** 2 - a ** 2);
  if (Math.abs(inside) < 1e-9) return half > 0 ? 1 : 0;
  if (inside < 0) return 0;
  return [half - Math.sqrt(inside), half + Math.sqrt(inside)].filter((x) => x > 1e-9).length;
}

function expectOneRight(p: Problem, works: (choice: string) => boolean) {
  expect(LETTERS.filter((_, i) => works(p.choices![i]!)), `${figuresAsText(p.prompt)} ${p.choices!.join(" | ")}`).toEqual([p.answer]);
  expect(Object.keys(p.distractorNotes!)).toHaveLength(3);
}

function expectSpreadAnswers(problems: Problem[]) {
  for (const l of LETTERS) {
    const share = problems.filter((p) => p.answer === l).length / problems.length;
    expect(share, l).toBeGreaterThan(0.19);
    expect(share, l).toBeLessThan(0.31);
  }
}

describe("unit 13 generators", () => {
  it("sides-form-triangle has exactly one set that does (or doesn't) close up", () => {
    const problems = sample(sidesFormTriangle);
    for (const p of problems) {
      const wanted = !p.prompt.includes("***not***");
      expectOneRight(p, (c) => {
        const sides = numbers(c);
        expect(sides).toHaveLength(3);
        return closes(sides) === wanted;
      });
    }
    expect(problems.filter((p) => p.prompt.includes("***not***")).length).toBeGreaterThan(SEEDS / 3);
    // The "equal" trap shows up when the question asks which set works.
    expect(problems.filter((p) => !p.prompt.includes("***not***")).every((p) =>
      p.choices!.some((c) => numbers(c)[0]! + numbers(c)[1]! === numbers(c)[2]!))).toBe(true);
    expectSpreadAnswers(problems);
  });

  it("third-side matches trying every whole number", () => {
    const seen = new Set<string>();
    for (const p of sample(thirdSide)) {
      const [a, b] = numbers(p.prompt);
      const possible = Array.from({ length: 100 }, (_, i) => i + 1).filter((c) => closes([a!, b!, c]));
      const ask = /least|greatest|How many/.exec(p.prompt)![0];
      seen.add(ask);
      const expected = { least: possible[0], greatest: possible.at(-1), "How many": possible.length }[ask];
      expect(Number(p.answer), p.prompt).toBe(expected);
    }
    expect(seen.size).toBe(3);
  });

  it("third-angle brings the sum to 180° and matches the figure", () => {
    for (const p of sample(thirdAngle)) {
      const text = replaceFigures(p.prompt, () => "");
      const [l, r] = numbers(text);
      expect(l! + r! + Number(p.answer), text).toBe(180);
      expect(Number(p.answer)).toBeGreaterThanOrEqual(30);
      let drawn = 0;
      replaceFigures(p.prompt, (s) => {
        drawn++;
        expect((s as GeometrySpec).angles!.map((a) => a.label)).toEqual([`${l}°`, `${r}°`]);
        expect(numbers(s.alt)).toEqual([l, r]);
        return "";
      });
      expect(drawn).toBe(1);
    }
  });

  it("how-many-triangles has exactly one set of the kind asked for", () => {
    const kind = (text: string): string => {
      const n = numbers(text);
      if (/^Sides of .* angle between them$/.test(text)) return n[2]! < 180 ? "exactly one triangle" : "no triangle";
      if (/^Angles of .* side of .* between them$/.test(text)) return n[0]! + n[1]! < 180 ? "exactly one triangle" : "no triangle";
      expect(n, text).toHaveLength(3);
      if (text.startsWith("Sides")) return closes(n) ? "exactly one triangle" : "no triangle";
      return n[0]! + n[1]! + n[2]! === 180 ? "more than one triangle" : "no triangle";
    };
    const problems = sample(howManyTriangles);
    const asked = new Set<string>();
    for (const p of problems) {
      const sets = Object.fromEntries([...p.prompt.matchAll(/^\| (\d) \| (.*) \|$/gm)].map((m) => [`Set ${m[1]}`, m[2]!]));
      const ask = /makes \*\*\*(.*)\*\*\*\?/.exec(p.prompt)![1]!;
      asked.add(ask);
      expect(Object.keys(sets)).toEqual(p.choices);
      for (const s of Object.values(sets)) expect(numbers(s).every((n) => n > 0), s).toBe(true);
      expectOneRight(p, (c) => kind(sets[c]!) === ask);
    }
    expect(asked.size).toBe(3);
    expectSpreadAnswers(problems);
  });

  it("how-many-triangles writes an 80° angle, not a 80° angle", () => {
    const seen = new Set<number>();
    for (const p of sample(howManyTriangles))
      for (const [, article, n] of p.prompt.matchAll(/with (an?) (\d+)° angle/g)) {
        seen.add(Number(n));
        expect(article, `${n}°`).toBe(n!.startsWith("8") ? "an" : "a");
      }
    expect(seen).toContain(80);
    expect(seen).toContain(85);
    expect(seen).toContain(110);
  });

  it("swinging-side has exactly one length that makes the number of triangles asked for", () => {
    const problems = sample(swingingSide);
    const howBC = new Set<string>();
    for (const p of problems) {
      const text = replaceFigures(p.prompt, () => "");
      const [angle, side, shown] = numbers(text) as [number, number, number];
      const reach = side * Math.sin((angle * Math.PI) / 180);
      expect(Math.abs(reach - shown), text).toBeLessThan(0.051);
      expect(text.includes("is about"), text).toBe(Math.abs(reach - shown) > 1e-9);
      const want = text.includes("two different triangles") ? 2 : 1;
      const lengths = p.choices!.map((c) => numbers(c)[0]!);
      expect(lengths).toEqual([...lengths].sort((x, y) => x - y));
      expectOneRight(p, (c) => countSwings(angle, side, numbers(c)[0]!) === want);
      const right = lengths[LETTERS.indexOf(p.answer as "A")]!;
      howBC.add(want === 2 ? "two" : right < side ? "closest" : "long");
      p.choices!.forEach((c, i) => {
        const note = p.distractorNotes![LETTERS[i]!];
        const said = note && ["no", "one", "two"].findIndex((w) => note.includes(`***${w}***`));
        if (note) expect(said, note).toBe(countSwings(angle, side, numbers(c)[0]!));
      });
      replaceFigures(p.prompt, (s) => (expect(numbers(s.alt)).toEqual([angle, side, shown]), ""));
    }
    expect(howBC.size).toBe(3);
    expectSpreadAnswers(problems);
  });
});

describe("unit 13 figure text", () => {
  it("picks a or an by how the number is read", () => {
    const an = Array.from({ length: 180 }, (_, i) => i + 1).filter((n) => withArticle(n) === `an ${n}`);
    expect(an).toEqual([8, 11, 18, 80, 81, 82, 83, 84, 85, 86, 87, 88, 89]);
    expect(withArticle(7)).toBe("a 7");
  });

  it("uses it for every side in the alt text of a gap figure", () => {
    const alts: string[] = [];
    const read = (text: string) => replaceFigures(text, (s) => (alts.push(s.alt), ""));
    read(gap(15, 5, 8, "in."));
    read(gap(18, 8, 4, "in."));
    expect(alts[0]).toMatch(/^A 15 in\. side .* A 5 in\. side .* and an 8 in\. side/);
    expect(alts[1]).toMatch(/^An 18 in\. side .* An 8 in\. side .* and a 4 in\. side/);
  });
});
