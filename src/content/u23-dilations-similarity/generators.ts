import type { Generator, Problem, Rng } from "../../engine/types";
import type { Dir, XY } from "../../visuals/types";
import { checkFigure, replaceFigures } from "../../visuals/figure";
import { mcFields, md, num } from "../helpers";
import { beforeAndAfter, dilate, grid, shapePair, triangle } from "./figures";

/** A scale factor n/d in simplest form. */
type Factor = readonly [n: number, d: number];
const tex = ([n, d]: Factor) => (d === 1 ? `${n}` : `\\tfrac{${n}}{${d}}`);
const value = ([n, d]: Factor) => n / d;
/** x · n/d, exact whenever the result is a whole number. */
const times = (x: number, [n, d]: Factor) => (x * n) / d;
const answer = ([n, d]: Factor) => (d === 1 ? `${n}` : `${n}/${d}`);

const plain = (n: number) => (n < 0 ? `⁻${-n}` : `${n}`);
const at = ([x, y]: XY) => `(${plain(x)}, ${plain(y)})`;
const list = (points: readonly XY[]) => `${points.slice(0, -1).map(at).join(", ")} and ${at(points.at(-1)!)}`;
const paren = (n: number) => (n < 0 ? `(${num(n)})` : `${n}`);
const sign = (rng: Rng) => rng.pick([-1, 1]);

type Wrong = { point: XY; note: string };

/** Multiple choice with points as the choices, in a random order. Null if there aren't enough different wrong points. */
function pointChoices(rng: Rng, right: XY, wrong: Wrong[]): Pick<Problem, "choices" | "answer" | "distractorNotes"> | null {
  const seen = new Set([at(right)]);
  const usable = wrong.filter(({ point }) => {
    if (seen.has(at(point)) || !point.every(Number.isInteger)) return false;
    seen.add(at(point));
    return true;
  });
  if (usable.length < 3) return null;
  return mcFields(
    { text: at(right), key: rng.next() },
    rng.shuffle(usable).slice(0, 3).map((w) => ({ text: at(w.point), note: w.note, key: rng.next() })),
  );
}

/** Keep trying until the numbers work. */
function until<T>(make: () => T | null): T {
  for (let i = 0; i < 1000; i++) {
    const made = make();
    if (made !== null) return made;
  }
  throw new Error("no numbers fit");
}

const letters = ["A", "B", "F", "G", "K", "M", "P", "Q", "R", "T", "V", "W"] as const;

/** Multiply both coordinates by the scale factor. A bare point, or a corner of a triangle on a grid. DOK 1. */
export const dilatePoint: Generator = {
  id: "8.G.3:dilate-point",
  standard: "NC.8.G.3",
  make(rng) {
    const name = rng.pick(letters);
    return until(() => {
      const graph = rng.next() < 0.4;
      const k: Factor = graph
        ? rng.pick([[2, 1], [3, 1], [4, 1], [1, 2]] as const)
        : rng.pick([[2, 1], [3, 1], [4, 1], [5, 1], [1, 2], [1, 3], [1, 4], [3, 2], [2, 3]] as const);
      const [n, d] = k;
      let x: number;
      let y: number;
      let setup: string;
      if (graph) {
        // A right triangle in one quadrant, kept away from the axes' numbers.
        const [sx, sy] = [sign(rng), sign(rng)];
        const side = () => (d === 2 ? { near: 4, leg: rng.pick([2, 4]) } : { near: rng.int(3, 5), leg: rng.int(2, 4) });
        const [h, v] = [side(), side()];
        const points: XY[] = [
          [sx * h.near, sy * v.near],
          [sx * (h.near + h.leg), sy * v.near],
          [sx * h.near, sy * (v.near + v.leg)],
        ];
        const which = rng.int(0, 2);
        const inward = `${sy > 0 ? "s" : "n"}${sx > 0 ? "w" : "e"}` as Dir;
        const dirs: Dir[] = [inward, sx > 0 ? "e" : "w", sy > 0 ? "n" : "s"];
        [x, y] = points[which]! as [number, number];
        const picture = grid(`A coordinate grid with a triangle. Its corners are ${list(points)}. Point ${name} is the corner at ${at([x, y])}.`, 9, [{ points }], {
          points: [{ at: [x, y], label: name, dir: dirs[which] }],
        });
        setup = `Point ${name} is a corner of the triangle.\n\n${picture}\n\nThe triangle is`;
      } else {
        const most = d === 1 ? 9 : Math.floor(16 / d);
        [x, y] = [sign(rng) * d * rng.int(1, most), sign(rng) * d * rng.int(1, most)];
        setup = `Point ${name} is at ${at([x, y])}. The point is`;
      }
      const go = (p: XY): XY => [times(p[0], k), times(p[1], k)];
      const right = go([x, y]);
      const wrong: Wrong[] = [
        { point: [right[0], y], note: md`This multiplies only the \(x\)-coordinate. A dilation multiplies **both** coordinates.` },
        { point: [x, right[1]], note: md`This multiplies only the \(y\)-coordinate. A dilation multiplies **both** coordinates.` },
        d === 1
          ? { point: [x + n, y + n], note: md`This **adds** ${n} to each coordinate. A dilation multiplies.` }
          : { point: [x * n, y * n], note: md`This multiplies by ${n}, not by \(${tex(k)}\).` },
        { point: [(x * d) / n, (y * d) / n], note: md`This **divides** by the scale factor. The image comes from multiplying.` },
      ];
      if (n === 1) wrong[2] = { point: [x * d, y * d], note: md`This multiplies by ${d}, not by \(${tex(k)}\). The image should be closer to the origin.` };
      const mc = pointChoices(rng, right, wrong);
      if (!mc) return null;
      return {
        standard: "NC.8.G.3",
        type: "mc",
        calculator: false,
        difficulty: 1,
        prompt: md`${setup} dilated with respect to the origin by a scale factor of \(${tex(k)}\). What are the coordinates of ${name}′?`,
        ...mc,
        explanation: md`Multiply both coordinates of ${name}${at([x, y])} by \(${tex(k)}\). \(${tex(k)} \times ${paren(x)} = ${num(right[0])}\) and \(${tex(k)} \times ${paren(y)} = ${num(right[1])}\). So ${name}′ is at ${at(right)}.`,
      };
    });
  },
};

/** Image ÷ original, from lengths, points or a graph; or divide to get back to the original. DOK 1–2. */
export const findScaleFactor: Generator = {
  id: "8.G.3:find-scale-factor",
  standard: "NC.8.G.3",
  make(rng) {
    const base = { standard: "NC.8.G.3", type: "numeric", calculator: false } as const;
    const kind = rng.pick(["lengths", "points", "graph", "undo"] as const);
    if (kind === "graph") {
      const big = rng.pick([2, 3]);
      const [sx, sy] = [sign(rng), sign(rng)];
      const near = () => rng.int(1, 2);
      const far = big === 2 ? 4 : 3;
      const [x0, y0] = [near(), near()];
      const [x1, y1] = [rng.int(x0 + 1, far), rng.int(y0 + 1, far)];
      const small: XY[] = ([[x0, y0], [x1, y0], [x0, y1]] as const).map(([x, y]): XY => [sx * x, sy * y]);
      const large = dilate(small, big);
      const grows = rng.next() < 0.5;
      const [before, after] = grows ? [small, large] : [large, small];
      const k: Factor = grows ? [big, 1] : [1, big];
      const [p, q] = [before[0]!, after[0]!];
      return {
        ...base,
        difficulty: 2,
        prompt: md`The solid triangle is dilated with respect to the origin. The dashed triangle is its image.

${grid(`A coordinate grid with two triangles. The solid triangle has corners ${list(before)}. The dashed triangle has corners ${list(after)}.`, 9, beforeAndAfter(before, after), { labelEvery: [5, 5] })}

What is the scale factor of the dilation?`,
        answer: answer(k),
        explanation: md`Compare one corner with its image. The corner at ${at(p)} goes to ${at(q)}. Divide the image by the original: \(${num(q[0])} \div ${paren(p[0])} = ${tex(k)}\). The \(y\)-coordinates agree: \(${num(q[1])} \div ${paren(p[1])} = ${tex(k)}\). The scale factor is \(${tex(k)}\).`,
      };
    }
    const k = rng.pick([[2, 1], [3, 1], [4, 1], [5, 1], [1, 2], [1, 3], [1, 4], [3, 2], [2, 3], [3, 4], [5, 2]] as const) as Factor;
    const [n, d] = k;
    if (kind === "lengths") {
      const m = rng.int(2, n === 1 || d === 1 ? 9 : 6);
      const [before, after] = [d * m, n * m];
      const [p, q] = rng.pick([["A", "B"], ["C", "D"], ["J", "K"], ["R", "S"], ["X", "Y"]] as const);
      const shape = rng.pick(["triangle", "quadrilateral", "pentagon", "hexagon"]);
      return {
        ...base,
        difficulty: 1,
        prompt: md`A ${shape} is dilated with respect to the origin.

- Side ${p}${q} is ${before} units long.
- Its image, side ${p}′${q}′, is ${after} units long.

What is the scale factor of the dilation?`,
        answer: answer(k),
        explanation: md`Divide the image length by the original length: \(\tfrac{${after}}{${before}} = ${tex(k)}\).`,
      };
    }
    const spread = d === 1 ? 6 : 4;
    const [mx, my] = [sign(rng) * rng.int(1, spread), sign(rng) * rng.int(1, spread)];
    const [p, q]: [XY, XY] = [[d * mx, d * my], [n * mx, n * my]];
    const name = rng.pick(letters);
    if (kind === "points")
      return {
        ...base,
        difficulty: 1,
        prompt: md`A dilation with respect to the origin takes ${name}${at(p)} to ${name}′${at(q)}. What is the scale factor?`,
        answer: answer(k),
        explanation: md`Divide a coordinate of the image by the same coordinate of the original. \(${num(q[0])} \div ${paren(p[0])} = ${tex(k)}\), and \(${num(q[1])} \div ${paren(p[1])} = ${tex(k)}\). The scale factor is \(${tex(k)}\).`,
      };
    const i = rng.int(0, 1);
    const axis = i === 0 ? "x" : "y";
    return {
      ...base,
      difficulty: 2,
      prompt: md`Point ${name} is dilated with respect to the origin by a scale factor of \(${tex(k)}\). Its image is ${name}′${at(q)}. What is the \(${axis}\)-coordinate of point ${name}?`,
      answer: String(p[i]),
      explanation: md`The dilation multiplied by \(${tex(k)}\), so divide to go back: \(${num(q[i]!)} \div ${tex(k)} = ${num(p[i]!)}\). Check: \(${tex(k)} \times ${paren(p[i]!)} = ${num(q[i]!)}\).`,
    };
  },
};

/** What a dilation does to a side, a perimeter, an area or an angle. DOK 1–2. */
export const dilationMeasures: Generator = {
  id: "8.G.3:dilation-measures",
  standard: "NC.8.G.3",
  make(rng) {
    const k = rng.pick([[2, 1], [3, 1], [4, 1], [5, 1], [1, 2], [1, 3], [3, 2], [2, 3]] as const) as Factor;
    const [n, d] = k;
    const shape = rng.pick(["triangle", "quadrilateral", "pentagon", "hexagon"]);
    const kind = rng.pick(["side", "perimeter", "area", "area", "angle"] as const);
    const base = { standard: "NC.8.G.3", type: "numeric", calculator: false, difficulty: kind === "area" ? 2 : 1 } as const;
    const then = md`The ${shape} is dilated with respect to the origin by a scale factor of \(${tex(k)}\).`;
    if (kind === "angle") {
      const degrees = rng.int(shape === "hexagon" ? 95 : 35, shape === "triangle" ? 95 : 125);
      return {
        ...base,
        prompt: md`One angle of a ${shape} measures ${degrees}°. ${then} What is the measure, in degrees, of the matching angle in the image?`,
        unit: "degrees",
        answer: String(degrees),
        explanation: md`A dilation changes lengths, but it doesn't change angles. The matching angle is still ${degrees}°.`,
      };
    }
    if (kind === "area") {
      const before = d * d * rng.int(Math.max(2, Math.ceil(6 / (d * d))), Math.floor(d === 1 ? 20 : 72 / (d * d)));
      const after = (before * n * n) / (d * d);
      return {
        ...base,
        prompt: md`The area of a ${shape} is ${before} square units. ${then} What is the area, in square units, of the image?`,
        unit: "square units",
        answer: String(after),
        explanation: md`Area is multiplied by the scale factor ***squared***. \(${tex(k)} \times ${tex(k)} = ${tex([n * n, d * d])}\), and \(${tex([n * n, d * d])} \times ${before} = ${after}\) square units.`,
      };
    }
    const [lo, hi] = kind === "side" ? [3, 24] : [14, 60];
    const before = d * rng.int(Math.max(2, Math.ceil(lo / d)), Math.floor(hi / d));
    const after = times(before, k);
    const what = kind === "side" ? `One side of a ${shape} is ${before} units long.` : `The perimeter of a ${shape} is ${before} units.`;
    const ask = kind === "side" ? "How long, in units, is the matching side of the image?" : "What is the perimeter, in units, of the image?";
    return {
      ...base,
      prompt: md`${what} ${then} ${ask}`,
      unit: "units",
      answer: String(after),
      explanation: md`${kind === "side" ? "Every length is" : "Every side is multiplied by the scale factor, so the perimeter is"} multiplied by the scale factor${kind === "side" ? "" : ", too"}: \(${tex(k)} \times ${before} = ${after}\) units.`,
    };
  },
};

type Move = { text: string; go: (p: XY) => XY; how: string };

/** A dilation and one rigid motion, in either order. DOK 2. */
export const sequenceWithDilation: Generator = {
  id: "8.G.3:sequence-with-dilation",
  standard: "NC.8.G.3",
  make(rng) {
    const name = rng.pick(letters);
    return until(() => {
      const k: Factor = rng.pick([[2, 1], [3, 1], [1, 2]] as const);
      const step = k[1]; // even numbers keep halves whole
      const p: XY = [sign(rng) * step * rng.int(1, 5), sign(rng) * step * rng.int(1, 5)];
      const dilation: Move = {
        text: md`a dilation with respect to the origin by a scale factor of \(${tex(k)}\)`,
        go: ([x, y]) => [times(x, k), times(y, k)],
        how: md`multiply both coordinates by \(${tex(k)}\)`,
      };
      const flipX: Move = { text: md`a reflection across the \(x\)-axis`, go: ([x, y]) => [x, 0 - y], how: md`change the sign of \(y\)` };
      const flipY: Move = { text: md`a reflection across the \(y\)-axis`, go: ([x, y]) => [0 - x, y], how: md`change the sign of \(x\)` };
      const half: Move = { text: "a 180° rotation about the origin", go: ([x, y]) => [0 - x, 0 - y], how: "change both signs" };
      const right: Move = { text: "a 90° clockwise rotation about the origin", go: ([x, y]) => [y, 0 - x], how: md`\((x, y)\) goes to \((y, \ng x)\)` };
      const left: Move = { text: "a 90° counterclockwise rotation about the origin", go: ([x, y]) => [0 - y, x], how: md`\((x, y)\) goes to \((\ng y, x)\)` };
      const [a, b] = [sign(rng) * step * rng.int(1, 4), sign(rng) * step * rng.int(1, 4)];
      const units = (n: number) => `${Math.abs(n)} unit${Math.abs(n) === 1 ? "" : "s"}`;
      const slide: Move = {
        text: `a translation ${units(a)} ${a > 0 ? "right" : "left"} and ${units(b)} ${b > 0 ? "up" : "down"}`,
        go: ([x, y]) => [x + a, y + b],
        how: md`${a > 0 ? "add" : "subtract"} ${Math.abs(a)} ${a > 0 ? "to" : "from"} \(x\), and ${b > 0 ? "add" : "subtract"} ${Math.abs(b)} ${b > 0 ? "to" : "from"} \(y\)`,
      };
      const move = rng.pick([slide, slide, flipX, flipY, half, right, left]);
      const steps = rng.next() < 0.5 ? [dilation, move] : [move, dilation];
      const run = (moves: Move[], from = p) => moves.reduce((q, m) => m.go(q), from);
      const middle = steps[0]!.go(p);
      const end = steps[1]!.go(middle);
      const swap = (other: Move) => run(steps.map((m) => (m === move ? other : m)));
      const wrong: Wrong[] = [
        { point: move.go(p), note: "This leaves out the dilation." },
        { point: dilation.go(p), note: `This leaves out the ${move === slide ? "translation" : move === flipX || move === flipY ? "reflection" : "rotation"}.` },
      ];
      if (move === slide) {
        wrong.push({ point: run([...steps].reverse()), note: "This does the two steps in the wrong order. Here the order changes the answer." });
        wrong.push({ point: swap({ ...slide, go: ([x, y]) => [x - a, y - b] }), note: "This slides in the opposite direction." });
      } else if (move === flipX) wrong.push({ point: swap(flipY), note: md`This reflects across the \(y\)-axis. A reflection across the \(x\)-axis changes the sign of \(y\).` });
      else if (move === flipY) wrong.push({ point: swap(flipX), note: md`This reflects across the \(x\)-axis. A reflection across the \(y\)-axis changes the sign of \(x\).` });
      else if (move === half) {
        wrong.push({ point: swap(flipX), note: md`This changes only the sign of \(y\). A 180° rotation changes both signs.` });
        wrong.push({ point: swap(flipY), note: md`This changes only the sign of \(x\). A 180° rotation changes both signs.` });
      } else {
        wrong.push({ point: swap(move === right ? left : right), note: `This turns ${move === right ? "counterclockwise" : "clockwise"}, the wrong way.` });
        wrong.push({ point: swap(half), note: "This is a 180° rotation, not 90°." });
      }
      const mc = pointChoices(rng, end, wrong);
      if (!mc) return null;
      return {
        standard: "NC.8.G.3",
        type: "mc",
        calculator: false,
        difficulty: 2,
        prompt: md`Two transformations are done to point ${name}${at(p)}, in this order.

- First: ${steps[0]!.text}
- Second: ${steps[1]!.text}

What are the coordinates of the final image?`,
        ...mc,
        explanation: md`First, ${steps[0]!.how}: ${at(p)} → ${at(middle)}. Second, ${steps[1]!.how}: ${at(middle)} → ${at(end)}.`,
      };
    });
  },
};

function figureProblems(text: string): string[] {
  const found: string[] = [];
  replaceFigures(text, (spec) => (found.push(...checkFigure(spec)), ""));
  return found;
}

const TRIANGLES = [[4, 5, 6], [5, 6, 7], [6, 7, 9], [5, 7, 8], [6, 8, 9], [7, 8, 10], [8, 9, 12], [6, 9, 10], [8, 10, 12], [10, 12, 15]] as const;
const NAMES = [["A", "B", "C", "D", "E", "F"], ["J", "K", "L", "P", "Q", "R"], ["R", "S", "T", "X", "Y", "Z"], ["F", "G", "H", "K", "L", "M"]] as const;

/** Two similar triangles with one side missing. The figure is to scale. DOK 1–2. */
export const missingSide: Generator = {
  id: "8.G.4:missing-side",
  standard: "NC.8.G.4",
  make(rng) {
    const k = rng.pick([[2, 1], [3, 2], [5, 2], [1, 2], [2, 3], [4, 3], [3, 4]] as const) as Factor;
    return until(() => {
      const first = rng.shuffle(rng.pick(TRIANGLES));
      const second = first.map((s) => times(s, k));
      const [known, ask] = rng.shuffle([0, 1, 2]) as [number, number, number];
      const inSecond = rng.next() < 0.7;
      // Every printed number is whole or ends in .5.
      if (![second[known]!, second[ask]!].every((x) => Number.isInteger(2 * x))) return null;
      const names = rng.pick(NAMES);
      const [one, two] = [names.slice(0, 3), names.slice(3)];
      const unit = rng.pick(["cm", "in", "ft", "m"]);
      const side = (t: readonly string[], i: number) => `${t[i]}${t[(i + 1) % 3]}`;
      const turn = rng.pick([0, 0, 180]);
      const labels = (sides: readonly number[], blank: boolean) => sides.map((s, i) => (i === known ? `${s} ${unit}` : i === ask ? (blank ? "?" : `${s} ${unit}`) : ""));
      const [l1, l2] = [labels(first, !inSecond), labels(second, inSecond)];
      const facts = (t: readonly string[], l: string[]) => [known, ask].map((i) => (l[i] === "?" ? `${side(t, i)} is marked with a question mark` : `${side(t, i)} is ${l[i]}`)).join(", and ");
      const [t1, t2] = [one.join(""), two.join("")];
      const picture = shapePair(
        `Triangles ${t1} and ${t2}. In triangle ${t1}, ${facts(one, l1)}. In triangle ${t2}, ${facts(two, l2)}.`,
        { names: one, points: triangle(first[0]!, first[1]!, first[2]!), sides: l1 },
        { names: two, points: triangle(second[0]!, second[1]!, second[2]!, turn), sides: l2 },
      );
      if (figureProblems(picture).length) return null; // labels too close together, or too wide for a phone
      const [a1, a2] = [first[ask]!, second[ask]!];
      const how = inSecond
        ? md`The scale factor from triangle ${t1} to triangle ${t2} is \(${second[known]} \div ${first[known]} = ${tex(k)}\). So ${side(two, ask)} is \(${tex(k)} \times ${a1} = ${a2}\) ${unit}.`
        : md`The scale factor from triangle ${t2} to triangle ${t1} is \(${first[known]} \div ${second[known]} = ${tex([k[1], k[0]])}\). So ${side(one, ask)} is \(${tex([k[1], k[0]])} \times ${a2} = ${a1}\) ${unit}.`;
      return {
        standard: "NC.8.G.4",
        type: "numeric",
        calculator: false,
        difficulty: value(k) === 2 && inSecond ? 1 : 2,
        prompt: md`Triangle ${t1} is similar to triangle ${t2}.

${picture}

What is the length, in ${{ cm: "centimeters", in: "inches", ft: "feet", m: "meters" }[unit]}, of side ${inSecond ? side(two, ask) : side(one, ask)}?`,
        unit: { cm: "centimeters", in: "inches", ft: "feet", m: "meters" }[unit],
        answer: String(inSecond ? a2 : a1),
        explanation: md`Side ${side(one, known)} matches side ${side(two, known)}, and side ${side(one, ask)} matches side ${side(two, ask)}. ${how}`,
      };
    });
  },
};

/** Pick the rectangle whose sides are both multiplied by the same number. DOK 2. */
export const similarRectangle: Generator = {
  id: "8.G.4:similar-rectangle",
  standard: "NC.8.G.4",
  make(rng) {
    const [unit, one] = rng.pick([["inches", "inch"], ["centimeters", "centimeter"], ["feet", "foot"]] as const);
    return until(() => {
      const w = rng.int(2, 10);
      const h = w + rng.int(1, 8);
      const k = rng.pick([[2, 1], [3, 1], [4, 1], [3, 2], [5, 2]] as const) as Factor;
      const [W, H] = [times(w, k), times(h, k)];
      if (!Number.isInteger(W) || !Number.isInteger(H)) return null;
      const add = rng.int(1, 6);
      const [m, n] = rng.pick([[2, 3], [3, 2], [3, 4], [4, 3], [2, 4]] as const);
      const wrong = [
        { size: [w + add, h + add], note: md`This **adds** ${add} to each side. Similar figures come from multiplying.` },
        { size: [w * m, h * n], note: md`One side is multiplied by ${m} and the other by ${n}. Both have to be multiplied by the same number.` },
        rng.next() < 0.5
          ? { size: [W, h], note: md`Only the ${w}-${one} side is multiplied by \(${tex(k)}\). The other side has to be, too.` }
          : { size: [w, H], note: md`Only the ${h}-${one} side is multiplied by \(${tex(k)}\). The other side has to be, too.` },
      ];
      const same = (a: number, b: number) => Math.max(a, b) * w === Math.min(a, b) * h;
      if (wrong.some(({ size }) => same(size[0]!, size[1]!))) return null;
      const text = (a: number, b: number) => `${a} ${unit} by ${b} ${unit}`;
      if (new Set([text(W, H), ...wrong.map(({ size }) => text(size[0]!, size[1]!))]).size < 4) return null;
      return {
        standard: "NC.8.G.4",
        type: "mc",
        calculator: false,
        difficulty: 2,
        prompt: md`A rectangle is ${w} ${unit} by ${h} ${unit}. Which rectangle is similar to it?`,
        ...mcFields(
          { text: text(W, H), key: rng.next() },
          wrong.map(({ size, note }) => ({ text: text(size[0]!, size[1]!), note, key: rng.next() })),
        ),
        explanation: md`Both sides must be multiplied by the same scale factor. \(${W} \div ${w} = ${tex(k)}\) and \(${H} \div ${h} = ${tex(k)}\), so the ${W}-by-${H} rectangle is similar. All the angles in a rectangle are 90°, so the angles match, too.`,
      };
    });
  },
};

export const generators: Generator[] = [dilatePoint, findScaleFactor, dilationMeasures, sequenceWithDilation, missingSide, similarRectangle];
