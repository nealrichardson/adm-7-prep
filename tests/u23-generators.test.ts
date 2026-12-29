import { describe, expect, it } from "vitest";
import {
  dilatePoint,
  dilationMeasures,
  findScaleFactor,
  missingSide,
  sequenceWithDilation,
  similarRectangle,
} from "../src/content/u23-dilations-similarity/generators";
import { parseRational } from "../src/engine/rational";
import { makeGenerated } from "../src/engine/scheduler";
import { LETTERS, type Generator, type Problem } from "../src/engine/types";
import { figuresAsText, replaceFigures } from "../src/visuals/figure";
import type { FigureSpec, GeometrySpec, PlaneSpec, XY } from "../src/visuals/types";

const SEEDS = 1000;

const int = (s: string) => Number(s.replace("⁻", "-"));
const points = (s: string): XY[] => [...s.matchAll(/\((⁻?\d+), (⁻?\d+)\)/g)].map((m) => [int(m[1]!), int(m[2]!)]);
/** "\tfrac{3}{2}" or "4" as [3, 2] or [4, 1]. */
function ratio(s: string): [number, number] {
  const f = /^\\tfrac\{(\d+)\}\{(\d+)\}$/.exec(s);
  return f ? [Number(f[1]), Number(f[2])] : [Number(s), 1];
}
const factorIn = (text: string) => ratio(/scale factor of \\\((.*?)\\\)/.exec(text)![1]!);
const figures = (text: string) => {
  const found: FigureSpec[] = [];
  replaceFigures(text, (s) => (found.push(s), ""));
  return found;
};
const numeric = (p: Problem) => {
  const r = parseRational(p.answer)!;
  return Number(r.n) / Number(r.d);
};

function each(g: Generator, check: (p: Problem, text: string) => void) {
  for (let seed = 1; seed <= SEEDS; seed++) {
    const p = makeGenerated(g, seed);
    const all = figuresAsText([p.prompt, p.explanation, ...(p.choices ?? []), ...Object.values(p.distractorNotes ?? {})].join("\n"));
    expect(all, `seed ${seed}`).not.toMatch(/\b1 units|\b1 square units|NaN|undefined|⁻0\b|\\ng 0\b/);
    check(p, figuresAsText(p.prompt));
  }
}

/** Exactly one choice passes, it's the answer, and the answer isn't usually the same letter. */
function multipleChoice(g: Generator, solve: (p: Problem, text: string) => (choice: string) => boolean) {
  const letters = new Map<string, number>();
  each(g, (p, text) => {
    const right = p.choices!.map(solve(p, text)).flatMap((ok, i) => (ok ? [LETTERS[i]!] : []));
    expect(right, text).toEqual([p.answer]);
    expect(Object.keys(p.distractorNotes!)).toHaveLength(3);
    letters.set(p.answer, (letters.get(p.answer) ?? 0) + 1);
  });
  for (const l of LETTERS) {
    expect(letters.get(l)! / SEEDS, `answer ${l}`).toBeGreaterThan(0.18);
    expect(letters.get(l)! / SEEDS, `answer ${l}`).toBeLessThan(0.32);
  }
}

const isPoint = ([x, y]: XY) => (choice: string) => {
  const [p] = points(choice);
  return p![0] === x && p![1] === y;
};

describe("unit 23 generators", () => {
  it("dilate-point", () => {
    let graphs = 0;
    multipleChoice(dilatePoint, (p, text) => {
      const [n, d] = factorIn(text);
      const name = /coordinates of (\w)′/.exec(text)![1]!;
      const [figure] = figures(p.prompt) as PlaneSpec[];
      let at: XY;
      if (figure) {
        graphs++;
        const dot = figure.points![0]!;
        expect(dot.label).toBe(name);
        at = dot.at;
        expect(figure.polygons![0]!.points.map(String)).toContain(String(at));
        // The words say what the picture shows.
        expect(points(figure.alt).slice(0, 3)).toEqual(figure.polygons![0]!.points);
        expect(points(figure.alt)[3]).toEqual(at);
      } else at = points(text)[0]!;
      return isPoint([(at[0] * n) / d, (at[1] * n) / d]);
    });
    expect(graphs).toBeGreaterThan(SEEDS / 5);
  });

  it("find-scale-factor", () => {
    const kinds = new Set<string>();
    each(findScaleFactor, (p, text) => {
      const [figure] = figures(p.prompt) as PlaneSpec[];
      if (figure) {
        kinds.add("graph");
        const [before, after] = figure.polygons!.map((s) => s.points);
        expect(points(figure.alt)).toEqual([...before!, ...after!]);
        expect([figure.polygons![0]!.dashed ?? false, figure.polygons![1]!.dashed]).toEqual([false, true]);
        before!.forEach((q, i) => {
          expect(after![i]![0] / q[0]).toBeCloseTo(numeric(p), 9);
          expect(after![i]![1] / q[1]).toBeCloseTo(numeric(p), 9);
        });
      } else if (text.includes("units long")) {
        kinds.add("lengths");
        const [before, after] = [...text.matchAll(/is (\d+) units long/g)].map((m) => Number(m[1]));
        expect(numeric(p)).toBeCloseTo(after! / before!, 9);
      } else if (text.includes("What is the scale factor")) {
        kinds.add("points");
        const [before, after] = points(text);
        expect(numeric(p)).toBeCloseTo(after![0] / before![0], 9);
        expect(numeric(p)).toBeCloseTo(after![1] / before![1], 9);
      } else {
        kinds.add("undo");
        const [n, d] = factorIn(text);
        const axis = /What is the \\\((x|y)\\\)-coordinate/.exec(text)![1];
        expect((numeric(p) * n) / d).toBeCloseTo(points(text)[0]![axis === "x" ? 0 : 1], 9);
      }
    });
    expect([...kinds].sort()).toEqual(["graph", "lengths", "points", "undo"]);
  });

  it("dilation-measures", () => {
    const kinds = new Set<string>();
    each(dilationMeasures, (p, text) => {
      const [n, d] = factorIn(text);
      const m = /measures (\d+)°|area of a \w+ is (\d+) |a \w+ is (\d+) units long|perimeter of a \w+ is (\d+) /.exec(text)!;
      const kind = ["angle", "area", "side", "perimeter"][m.slice(1).findIndex(Boolean)]!;
      kinds.add(kind);
      expect(text.split("What").at(-1) + (kind === "side" ? "side" : "")).toContain(kind);
      const before = Number(m.slice(1).find(Boolean));
      const power = { angle: 0, area: 2, side: 1, perimeter: 1 }[kind]!;
      expect(numeric(p), text).toBeCloseTo(before * (n / d) ** power, 9);
      expect(Number.isInteger(numeric(p))).toBe(true);
    });
    expect(kinds.size).toBe(4);
  });

  it("sequence-with-dilation", () => {
    const orders = new Set<string>();
    multipleChoice(sequenceWithDilation, (_, text) => {
      const steps = [/^- First: (.*)$/m, /^- Second: (.*)$/m].map((r) => r.exec(text)![1]!);
      orders.add(steps[0]!.includes("dilation") ? "dilate first" : "dilate second");
      let [x, y] = points(text)[0]!;
      for (const s of steps) {
        const slide = /translation (\d+) units? (left|right) and (\d+) units? (up|down)/.exec(s);
        if (s.includes("dilation")) {
          const [n, d] = factorIn(s);
          [x, y] = [(x * n) / d, (y * n) / d];
        } else if (slide) {
          x += Number(slide[1]) * (slide[2] === "right" ? 1 : -1);
          y += Number(slide[3]) * (slide[4] === "up" ? 1 : -1);
        } else if (s.includes("reflection")) {
          if (s.includes("\\(x\\)-axis")) y = 0 - y;
          else x = 0 - x;
        } else {
          const quarterTurns = s.includes("180°") ? 2 : s.includes("counterclockwise") ? 1 : 3;
          for (let i = 0; i < quarterTurns; i++) [x, y] = [0 - y, x];
        }
      }
      return isPoint([x, y]);
    });
    expect(orders.size).toBe(2);
  });

  it("missing-side", () => {
    each(missingSide, (p, text) => {
      const [one, two] = [...text.matchAll(/^Triangle (\w{3}) is similar to triangle (\w{3})\./gm)][0]!.slice(1) as [string, string];
      const figure = figures(p.prompt)[0] as GeometrySpec;
      const labels = new Map(figure.segments!.map((s) => [s.from + s.to, s.label!]));
      const wanted = /of side (\w\w)\?/.exec(text)![1]!;
      expect(labels.get(wanted)).toBe("?");
      const partner = (side: string) => {
        const [from, to] = one.includes(side[0]!) && one.includes(side[1]!) ? [one, two] : [two, one];
        return [...side].map((c) => to[from.indexOf(c)]).join("");
      };
      const known = [...labels.keys()].filter((s) => s !== wanted && s !== partner(wanted));
      expect(known).toHaveLength(2);
      const mine = known.find((s) => partner(s) !== s && [...s].every((c) => (one.includes(wanted[0]!) ? one : two).includes(c)))!;
      const size = (s: string) => parseFloat(labels.get(s)!);
      expect(numeric(p), text).toBeCloseTo((size(partner(wanted)) * size(mine)) / size(partner(mine)), 9);
      // Drawn to scale, and the words match the labels.
      const drawn = (s: string) => Math.hypot(...([0, 1] as const).map((i) => figure.points[s[0]!]![i] - figure.points[s[1]!]![i]));
      for (const s of labels.keys()) {
        expect(drawn(s)).toBeCloseTo(s === wanted ? numeric(p) : size(s), 6);
        expect(figure.alt).toContain(s === wanted ? `${s} is marked with a question mark` : `${s} is ${labels.get(s)}`);
      }
    });
  });

  it("similar-rectangle", () => {
    multipleChoice(similarRectangle, (_, text) => {
      const sides = (s: string) => [...s.matchAll(/(\d+) (?:inches|centimeters|feet)/g)].map((m) => Number(m[1])).sort((a, b) => a - b);
      const [w, h] = sides(text);
      return (choice) => {
        const [a, b] = sides(choice);
        return a! * h! === b! * w!;
      };
    });
  });
});
