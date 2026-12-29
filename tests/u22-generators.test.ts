import { describe, expect, it } from "vitest";
import {
  flipOrTurnThenSlide,
  generators,
  matchingParts,
  nameTheMove,
  reflectPoint,
  rotatePoint,
  translatePoint,
} from "../src/content/u22-rigid-transformations/generators";
import { makeGenerated } from "../src/engine/scheduler";
import { LETTERS, type Generator, type Problem } from "../src/engine/types";
import { replaceFigures } from "../src/visuals/figure";
import type { FigureSpec, PlaneSpec } from "../src/visuals/types";

/**
 * Everything here is read back from the prompt. Points are rotated with sines
 * and cosines, not with the coordinate rules the generators use.
 */
type P = [number, number];
const SEEDS = 1000;
const each = (g: Generator, f: (p: Problem, seed: number) => void) => {
  for (let seed = 1; seed <= SEEDS; seed++) f(makeGenerated(g, seed), seed);
};
const value = (s: string) => Number(s.replace(/\\ng\s*|⁻/g, "-").replace(/\s/g, ""));
const NUM = String.raw`(?:\\ng )?\d+`;
const points = (s: string): P[] => [...s.matchAll(new RegExp(String.raw`\((${NUM}), (${NUM})\)`, "g"))].map((m) => [value(m[1]!), value(m[2]!)]);
const same = (a: P, b: P) => a[0] === b[0] && a[1] === b[1];

function turn([x, y]: P, degrees: number): P {
  const t = (degrees * Math.PI) / 180;
  return [Math.round(x * Math.cos(t) - y * Math.sin(t)) + 0, Math.round(x * Math.sin(t) + y * Math.cos(t)) + 0];
}

/** Carry out the moves a sentence names, in order. */
function follow(words: string, start: P): P {
  let p = start;
  let moves = 0;
  const pattern = /reflect\w* across the (?:\*\*\*)?(x|y)|(\d+)°( clockwise| counterclockwise)?|(\d+) units? (left|right|up|down)/g;
  for (const [, axis, deg, way, n, dir] of words.matchAll(pattern)) {
    moves++;
    if (axis) p = axis === "x" ? [p[0], 0 - p[1]] : [0 - p[0], p[1]];
    else if (deg) p = turn(p, Number(deg) * (way === " clockwise" ? -1 : 1));
    else {
      const k = Number(n) * (dir === "left" || dir === "down" ? -1 : 1);
      p = dir === "left" || dir === "right" ? [p[0] + k, p[1]] : [p[0], p[1] + k];
    }
  }
  if (moves === 0) throw new Error(`no moves in "${words}"`);
  return p;
}

/** The figures in a text, and the text without them. */
function split(text: string): { words: string; plane?: PlaneSpec } {
  const found: FigureSpec[] = [];
  const words = replaceFigures(text, (s) => (found.push(s), ""));
  return { words, plane: found[0] as PlaneSpec | undefined };
}

const onlyChoice = (p: Problem, right: (choice: string) => boolean) => LETTERS.filter((_, i) => right(p.choices![i]!));

describe("unit 22 generators", () => {
  it("translate-point: slides a point forward or backward", () => {
    const forms = new Set<string>();
    each(translatePoint, (p, seed) => {
      const at = `seed ${seed}: ${p.prompt}`;
      const [given] = points(p.prompt) as [P];
      const axis = /\*\*\*([xy])\*\*\*/.exec(p.prompt)?.[1];
      if (p.type === "mc") {
        forms.add("mc");
        expect(onlyChoice(p, (c) => same(points(c)[0]!, follow(p.prompt, given))), at).toEqual([p.answer]);
        return;
      }
      const i = axis === "x" ? 0 : 1;
      const rule = /\(x ([+-]) (\d+), y ([+-]) (\d+)\)/.exec(p.prompt);
      if (rule) {
        forms.add("rule");
        const shift = [value(rule[1]! + rule[2]!), value(rule[3]! + rule[4]!)];
        expect(Number(p.answer), at).toBe(given[i]! + shift[i]!);
      } else {
        forms.add("backward");
        // Slide the answer forward: it has to land on the image.
        const start: P = [0, 0];
        start[i] = Number(p.answer);
        expect(follow(p.prompt, start)[i], at).toBe(given[i]);
      }
    });
    expect([...forms].sort()).toEqual(["backward", "mc", "rule"]);
  });

  it("reflect-point: flips the named corner across the named axis", () => {
    let graphed = 0;
    each(reflectPoint, (p, seed) => {
      const { words, plane } = split(p.prompt);
      const name = /coordinates of \\\((\w)'/.exec(words)![1]!;
      let start = points(words)[0];
      if (plane) {
        graphed++;
        const tri = plane.polygons![0]!;
        start = tri.points[tri.labels!.indexOf(name)] as P;
        expect(plane.alt).toContain(`${name}(${start.map((n) => (n < 0 ? `⁻${-n}` : n)).join(", ")})`);
      }
      expect(onlyChoice(p, (c) => same(points(c)[0]!, follow(words, start!))), `seed ${seed}: ${words}`).toEqual([p.answer]);
    });
    expect(graphed).toBeGreaterThan(SEEDS / 3);
    expect(graphed).toBeLessThan((2 * SEEDS) / 3);
  });

  it.each([[rotatePoint], [flipOrTurnThenSlide]])("$id: carries out the moves in order", (g) => {
    each(g, (p, seed) => {
      const target = follow(p.prompt, points(p.prompt)[0]!);
      expect(onlyChoice(p, (c) => same(points(c)[0]!, target)), `seed ${seed}: ${p.prompt}`).toEqual([p.answer]);
    });
  });

  it("rotate-point: covers every turn and direction, always about the origin", () => {
    const seen = new Set<string>();
    each(rotatePoint, (p) => void seen.add(/rotated (.*) about the origin/.exec(p.prompt)![1]!));
    expect(seen.size).toBe(5);
  });

  it("name-the-move: one choice takes every corner onto its image", () => {
    const answers = new Set<string>();
    each(nameTheMove, (p, seed) => {
      const { plane } = split(p.prompt);
      const [before, after] = plane!.polygons! as [{ points: P[]; labels: string[] }, { points: P[]; labels: string[] }];
      expect(after.labels).toEqual(before.labels.map((l) => `${l}′`));
      const works = (choice: string) => before.points.every((pt, i) => same(follow(choice, pt), after.points[i]!));
      expect(onlyChoice(p, works), `seed ${seed}`).toEqual([p.answer]);
      answers.add(p.choices![LETTERS.indexOf(p.answer as "A")]!.replace(/ \d+ units.*/, ""));
      // Each note names a corner the wrong move misses, and where it would really go.
      for (const [letter, note] of Object.entries(p.distractorNotes!)) {
        const [from, to, wanted] = points(note.replace(/\\\((\w)?\(/g, "(")) as [P, P, P];
        const i = before.points.findIndex((pt) => same(pt, from));
        expect(same(follow(p.choices![LETTERS.indexOf(letter as "A")]!, from), to), note).toBe(true);
        expect(same(after.points[i]!, wanted), note).toBe(true);
        expect(same(to, wanted), note).toBe(false);
      }
    });
    expect(answers.size).toBe(6);
  });

  it.each(generators.map((g) => [g.id, g] as const))("%s writes 1 unit, not 1 units", (_, g) => {
    let singular = 0;
    each(g, (p, seed) => {
      const text = [p.prompt, ...(p.choices ?? []), p.explanation, ...Object.values(p.distractorNotes ?? {})].join("\n");
      expect(text, `seed ${seed}`).not.toMatch(/\b1 units\b/);
      if (/\b1 unit\b/.test(text)) singular++;
    });
    if (g === nameTheMove || g === translatePoint) expect(singular).toBeGreaterThan(0);
  });

  it("matching-parts: matches letters by position", () => {
    const forms = new Set<string>();
    each(matchingParts, (p, seed) => {
      const at = `seed ${seed}: ${p.prompt}`;
      const [, one, two] = /triangle (\w{3}) \\cong \\triangle (\w{3})/.exec(p.prompt)!;
      /** The matching name in the first triangle, with its letters in order. */
      const back = (name: string) => [...name].map((l) => (two!.includes(l) ? one![two!.indexOf(l)]! : l)).sort().join("");
      const answer = Number(p.answer);
      const side = /length of \\\(\\overline\{(\w\w)\}/.exec(p.prompt);
      const angle = /What is \\\(m\\angle (\w)\\\)/.exec(p.prompt);
      if (side) {
        forms.add("side");
        const lengths = new Map([...p.prompt.matchAll(/(\w\w) = (\d+)\\\) cm/g)].map((m) => [m[1]!, Number(m[2])]));
        const [a, b, c] = [...lengths.values()].sort((x, y) => x - y) as [number, number, number];
        expect(a + b, at).toBeGreaterThan(c);
        expect(new Set([a, b, c]).size, at).toBe(3);
        expect(answer, at).toBe(lengths.get(back(side[1]!)));
      } else if (angle) {
        forms.add("angle");
        const given = [...p.prompt.matchAll(/m\\angle (\w) = (\d+)/g)].map((m) => [back(m[1]!), Number(m[2])] as const);
        expect(new Set([back(angle[1]!), ...given.map((g) => g[0])]).size, at).toBe(3);
        expect(answer + given[0]![1] + given[1]![1], at).toBe(180);
        expect(answer, at).toBeGreaterThan(0);
      } else {
        forms.add("algebra");
        const [, s1, coef, sign, add, s2, total] = /(\w\w) = (\d+)x ([+-]) (\d+)\\\) and \\\((\w\w) = (\d+)/.exec(p.prompt)!;
        expect(back(s2!), at).toBe(back(s1!));
        expect(Number(coef) * answer + (sign === "-" ? -1 : 1) * Number(add), at).toBe(Number(total));
        expect(Number(total), at).toBeGreaterThan(0);
      }
    });
    expect([...forms].sort()).toEqual(["algebra", "angle", "side"]);
  });

  it.each(generators.filter((g) => g !== matchingParts).map((g) => [g.id, g] as const))("%s spreads its answers over A–D", (_, g) => {
    const answers = Array.from({ length: 3000 }, (_, i) => makeGenerated(g, i + 1)).filter((p) => p.type === "mc").map((p) => p.answer);
    for (const l of LETTERS) {
      const share = answers.filter((a) => a === l).length / answers.length;
      expect(share, l).toBeGreaterThan(0.2);
      expect(share, l).toBeLessThan(0.3);
    }
  });
});
