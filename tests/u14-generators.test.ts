import { describe, expect, it } from "vitest";
import {
  adjacentAngles,
  chooseEquation,
  complementOrSupplement,
  crossingLines,
  findTheMeasure,
  generators,
  solveForX,
} from "../src/content/u14-angle-relationships/generators";
import { problems } from "../src/content/u14-angle-relationships/problems";
import { cards } from "../src/content/u14-angle-relationships/lesson";
import { makeGenerated } from "../src/engine/scheduler";
import { LETTERS, type Generator, type Problem } from "../src/engine/types";
import { replaceFigures } from "../src/visuals/figure";
import { angleBetween } from "../src/visuals/geometry";
import type { GeometrySpec } from "../src/visuals/types";

const SEEDS = 1000;
const each = (g: Generator, f: (p: Problem, seed: number) => void) => {
  for (let seed = 1; seed <= SEEDS; seed++) f(makeGenerated(g, seed), seed);
};

function split(text: string): { words: string; figures: GeometrySpec[] } {
  const figures: GeometrySpec[] = [];
  const words = replaceFigures(text, (s) => (figures.push(s as GeometrySpec), ""));
  return { words: words.replace(/\\\(|\\\)/g, "").replace(/\\angle /g, "∠"), figures };
}

type Line = { a: number; b: number };
/** "(3x − 5)°", "x°", "50°" or "3x - 5" as ax + b. */
function parseLine(s: string): Line {
  const t = s.replace(/[()°\s]/g, "").replace(/−/g, "-").replace(/\\ng/g, "-");
  const m = /^(?:(-?\d*)x)?([+-]?\d+)?$/.exec(t);
  if (!m || t === "") throw new Error(`cannot read "${s}"`);
  return { a: m[1] === undefined ? 0 : m[1] === "" ? 1 : Number(m[1]), b: Number(m[2] ?? 0) };
}
const at = ({ a, b }: Line, x: number) => a * x + b;
const solve = (l: Line, r: Line) => (r.b - l.b) / (l.a - r.a);

/** The marked angles: the names of the rays, the label, and the size as drawn. */
const marks = (f: GeometrySpec) =>
  (f.angles ?? []).map((m) => ({ ...m, drawn: angleBetween(f.points[m.at]!, f.points[m.from]!, f.points[m.to]!) }));

/** x and the two angles, from the picture's labels and the sentence before it. */
function readPair(prompt: string) {
  const { words, figures } = split(prompt);
  const [m1, m2] = marks(figures[0]!).filter((m) => m.label);
  const [one, two] = [parseLine(m1!.label!), parseLine(m2!.label!)];
  const kind = /intersect/.test(words) ? "vertical" : /right angle/.test(words) ? 90 : 180;
  const x = kind === "vertical" ? solve(one, two) : solve({ a: one.a + two.a, b: one.b + two.b }, { a: 0, b: kind });
  return { words, one, two, kind, x, m1: m1!, m2: m2! };
}

describe("unit 14 generators", () => {
  it("adjacent-angles", () => {
    each(adjacentAngles, (p, seed) => {
      const { words, figures } = split(p.prompt);
      const [m1, m2] = marks(figures[0]!);
      const whole = /measure of ∠\w+ is (\d+)°/.exec(words);
      const n = whole ? Number(whole[1]) - parseInt(m1!.label!) : parseInt(m1!.label!) + parseInt(m2!.label!);
      expect(Number(p.answer), `seed ${seed}`).toBe(n);
      expect(n).toBeLessThan(180);
    });
  });

  it("complement-or-supplement", () => {
    each(complementOrSupplement, (p, seed) => {
      const { words, figures } = split(p.prompt);
      const total = /complementary|right angle/.test(words) ? 90 : /supplementary|same line/.test(words) ? 180 : NaN;
      const known = figures[0] ? parseInt(marks(figures[0]).find((m) => m.label)!.label!) : Number(/is (\d+)°/.exec(words)![1]);
      expect(Number(p.answer), `seed ${seed}: ${words}`).toBe(total - known);
    });
  });

  it("crossing-lines", () => {
    const seen = new Set<boolean>();
    each(crossingLines, (p, seed) => {
      const [m1, m2] = marks(split(p.prompt).figures[0]!);
      const shared = [m1!.from, m1!.to].some((n) => n === m2!.from || n === m2!.to);
      seen.add(shared);
      const known = parseInt(m1!.label!);
      expect(Number(p.answer), `seed ${seed}`).toBe(shared ? 180 - known : known);
    });
    expect(seen.size).toBe(2);
  });

  it("solve-for-x", () => {
    const kinds = new Set<unknown>();
    each(solveForX, (p, seed) => {
      const { x, one, two, kind } = readPair(p.prompt);
      kinds.add(kind);
      expect(Number(p.answer), `seed ${seed}`).toBeCloseTo(x, 9);
      for (const l of [one, two]) expect(at(l, x), `seed ${seed}`).toBeGreaterThan(0);
    });
    expect(kinds.size).toBe(3);
  });

  it("solve-for-x explanations are true at every step", () => {
    each(solveForX, (p, seed) => {
      const steps = /\\begin\{aligned\}(.*?)\\end\{aligned\}/.exec(p.explanation)![1]!.split(" \\\\ ");
      expect(steps.length).toBeGreaterThanOrEqual(2);
      const value = (side: string) => {
        const js = side.replace(/&/g, "").replace(/\\ng /g, "-").replace(/(\d)x/g, "$1*x").replace(/x/g, `(${p.answer})`);
        return new Function(`return ${js}`)() as number;
      };
      for (const s of steps) {
        const [l, r] = s.split(" &= ");
        expect(value(l!), `seed ${seed}: ${s}`).toBeCloseTo(value(r!), 9);
      }
      expect(steps.at(-1)).toBe(`x &= ${p.answer}`);
    });
  });

  it("choose-equation has one right choice, and the wrong ones give a different x", () => {
    const count: Record<string, number> = { A: 0, B: 0, C: 0, D: 0 };
    each(chooseEquation, (p, seed) => {
      const { one, two, kind, x } = readPair(p.prompt);
      const same = (l: Line, m: Line) => l.a === m.a && l.b === m.b;
      const read = p.choices!.map((c) => {
        const tex = c.replace(/^\\\(|\\\)$/g, "");
        const total = /^(.*?[x\d)]) \+ (\(.*\)|\d*x|\d+) = (90|180|360)$/.exec(tex);
        // Without a total, the equation says that the angles are equal.
        const [l, r] = total ? [total[1]!, total[2]!] : (tex.split(" = ") as [string, string]);
        expect(same(parseLine(l), one) && same(parseLine(r), two), `seed ${seed}: ${tex}`).toBe(true);
        const rule = total ? Number(total[3]) : "vertical";
        const root = total ? solve({ a: one.a + two.a, b: one.b + two.b }, { a: 0, b: Number(total[3]) }) : solve(one, two);
        return { rule, root };
      });
      const right = read.flatMap((r, i) => (r.rule === kind ? [LETTERS[i]] : []));
      expect(right, `seed ${seed}`).toEqual([p.answer]);
      read.forEach((r, i) => {
        if (LETTERS[i] !== p.answer) expect(Math.abs(r.root - x) < 1e-9, `seed ${seed} ${LETTERS[i]}`).toBe(false);
      });
      expect(Object.keys(p.distractorNotes!)).toHaveLength(3);
      count[p.answer]!++;
    });
    for (const n of Object.values(count)) {
      expect(n).toBeGreaterThan(SEEDS * 0.18);
      expect(n).toBeLessThan(SEEDS * 0.32);
    }
  });

  it("find-the-measure", () => {
    const kinds = new Set<string>();
    each(findTheMeasure, (p, seed) => {
      const { words, figures } = split(p.prompt);
      let want: number;
      if (figures.length) {
        const { one, x, m1 } = readPair(p.prompt);
        expect([m1.from, m1.to].sort().join(""), words).toBe("AC");
        expect(words).toContain("∠APC, in degrees");
        kinds.add("figure");
        want = at(one, x);
      } else {
        const total = /complement/.test(words) ? 90 : 180;
        const times = /is (\d+) times/.exec(words);
        const more = /is (\d+)° more/.exec(words);
        kinds.add(`${total} ${times ? "times" : "more"}`);
        // The other angle is total − angle.
        want = times ? (total * Number(times[1])) / (Number(times[1]) + 1) : (total + Number(more![1])) / 2;
      }
      expect(Number(p.answer), `seed ${seed}: ${words}`).toBeCloseTo(want, 9);
      expect(Number.isInteger(Number(p.answer))).toBe(true);
    });
    expect(kinds.size).toBe(5);
  });

  it("draws every labeled angle at its true size", () => {
    for (const g of generators)
      each(g, (p, seed) => {
        for (const f of split(p.prompt).figures) {
          const paired = g === solveForX || g === chooseEquation || g === findTheMeasure;
          const x = paired ? readPair(p.prompt).x : Number(p.answer);
          for (const m of marks(f)) {
            const size = m.right ? 90 : m.label === "?" ? Number(p.answer) : at(parseLine(m.label!.replace("y", "x")), x);
            expect(m.drawn, `${g.id} seed ${seed} ${m.label}`).toBeCloseTo(size, 1);
          }
        }
      });
  });
});

describe("unit 14 authored figures", () => {
  it("draws angles with a one-variable label at the size the answer gives", () => {
    const questions = [...problems, ...cards.flatMap((c) => [c.check, ...c.practice.questions])];
    let checked = 0;
    for (const q of questions.filter((q) => q.type === "numeric" && /value of \\\(\w\\\)/.test(q.prompt)))
      for (const m of split(q.prompt).figures.flatMap(marks)) {
        if (!m.label) continue;
        const v = Number(q.answer);
        const js = m.label.replace(/°/g, "").replace(/−/g, "-").replace("¾", "0.75*").replace(/(\d)(?=[a-z])/g, "$1*").replace(/[a-z]/g, `(${v})`);
        expect(m.drawn, `${q.prompt.slice(0, 80)} ${m.label}`).toBeCloseTo(new Function(`return ${js}`)() as number, 1);
        checked++;
      }
    expect(checked).toBeGreaterThan(20);
  });
});
