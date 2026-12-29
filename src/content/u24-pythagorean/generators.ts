import type { Generator, Problem, Rng } from "../../engine/types";
import { mcFields, md, type Option } from "../helpers";
import { fig } from "../../visuals/figure";
import { boxWithDiagonal, rightTriangle, squaresOnSides } from "./figures";

const tenth = (n: number) => (Math.round(n * 10) / 10).toFixed(1);
/** 1156 → "1{,}156" for math. */
const big = (n: number) => String(n).replace(/\B(?=(\d{3})+$)/g, "{,}");
const isSquare = (n: number) => Number.isInteger(Math.sqrt(n));
const raised = (n: number) => (n < 0 ? `⁻${-n}` : `${n}`);
const point = ([x, y]: readonly [number, number]) => `(${raised(x)}, ${raised(y)})`;

type Triple = readonly [number, number, number];
/** Whole-number right triangles, small sides first. */
const TRIPLES: readonly Triple[] = [
  [3, 4, 5], [6, 8, 10], [9, 12, 15], [12, 16, 20], [15, 20, 25], [18, 24, 30],
  [5, 12, 13], [10, 24, 26], [8, 15, 17], [16, 30, 34], [20, 21, 29], [7, 24, 25],
];

/** Squares built on the sides of a right triangle: two areas are given, find the third area or a side. DOK 1 or 2. */
export const squareAreas: Generator = {
  id: "8.G.6:squares-on-sides",
  standard: "NC.8.G.6",
  make(rng) {
    const unit = rng.pick(["cm", "in.", "ft"]);
    const area = (n: number) => `${n} ${unit}²`;
    const find = rng.pick(["big", "small", "side"] as const);
    let p: number;
    let q: number;
    do {
      [p, q] = [rng.int(15, 90), rng.int(15, 90)];
    } while (Math.max(p, q) / Math.min(p, q) > 3 || (find === "side" && !isSquare(p + q)));
    const total = p + q;
    const shown = { a: area(p), b: find === "small" ? "?" : area(q), c: find === "small" ? area(total) : "?" };
    const words =
      find === "small"
        ? `The square on one leg has an area of ${area(p)}. The square on the longest side has an area of ${area(total)}. The area of the square on the other leg is not given.`
        : `The squares on the two legs have areas of ${area(p)} and ${area(q)}. The area of the square on the longest side is not given.`;
    const picture = squaresOnSides(Math.sqrt(p), Math.sqrt(q), shown, `A right triangle with a square built on each side. ${words}`);
    const long = { cm: "centimeters", "in.": "inches", ft: "feet" }[unit]!;
    const base = { standard: "NC.8.G.6", type: "numeric", calculator: false } as const;
    const setup = md`A square is built on each side of a right triangle, as shown.

${picture}

`;
    if (find === "side")
      return {
        ...base,
        difficulty: 2,
        prompt: md`${setup}What is the length of the ***hypotenuse*** of the triangle, in ${long}?`,
        unit: long,
        answer: String(Math.sqrt(total)),
        explanation: md`The two smaller squares add up to the biggest square: \(${p} + ${q} = ${big(total)}\). That is the **area** of the square on the hypotenuse. Its side is \(\sqrt{${big(total)}} = ${Math.sqrt(total)}\).`,
      };
    if (find === "big")
      return {
        ...base,
        difficulty: 1,
        prompt: md`${setup}What is the area of the square on the ***hypotenuse***, in square ${long}?`,
        unit: `square ${long}`,
        answer: String(total),
        explanation: md`The areas of the squares on the legs add up to the area of the square on the hypotenuse: \(${p} + ${q} = ${big(total)}\). The numbers are already areas, so don't square them.`,
      };
    return {
      ...base,
      difficulty: 1,
      prompt: md`${setup}What is the area of the square marked with a question mark, in square ${long}?`,
      unit: `square ${long}`,
      answer: String(q),
      explanation: md`The squares on the two legs add up to the biggest square: \(${p} + \text{?} = ${big(total)}\). So the missing area is \(${big(total)} - ${p} = ${q}\).`,
    };
  },
};

/** Which set of side lengths makes a right triangle? DOK 2. */
export const whichIsRight: Generator = {
  id: "8.G.6:which-is-right",
  standard: "NC.8.G.6",
  make(rng) {
    const unit = rng.pick(["inches", "centimeters"]);
    const name = rng.pick(["Anya", "Ben", "Chloe", "Diego", "Esme", "Farid", "Gia", "Hugo", "Imani", "Jonah", "Keiko", "Leo", "Maya", "Nico"]);
    const thing = rng.pick(["straws", "craft sticks", "wood strips", "metal rods", "paper strips", "pieces of wire", "bamboo sticks", "plastic tubes"]);
    const say = (s: Triple) => `${s[0]} ${unit}, ${s[1]} ${unit}, ${s[2]} ${unit}`;
    const squares = ([a, b, c]: Triple) => md`\(${a}^2 + ${b}^2 = ${big(a * a + b * b)}\) and \(${c}^2 = ${big(c * c)}\)`;
    const isRight = ([a, b, c]: Triple) => a * a + b * b === c * c;
    const right = rng.pick(TRIPLES);

    // The two shorter sides add up to the longest one.
    const x = rng.int(4, 12);
    const y = x + rng.int(1, 9);
    const sum: Triple = [x, y, x + y];
    // The sides go up by equal steps, as 3, 4, 5 does.
    let steps: Triple;
    do {
      const [n, k] = [rng.int(5, 16), rng.int(1, 5)];
      steps = [n, n + k, n + 2 * k];
    } while (isRight(steps) || steps[0] + steps[1] <= steps[2]);
    // One side of a real right triangle is off by 1.
    let near: Triple;
    do {
      const [a, b, c] = rng.pick(TRIPLES.filter((t) => t !== right));
      near = [a, b, c + rng.pick([-1, 1])];
    } while (isRight(near) || near[1] >= near[2] || near[0] + near[1] <= near[2] || near.join() === steps.join());

    const order = rng.shuffle([1, 2, 3, 4]);
    return {
      standard: "NC.8.G.6",
      type: "mc",
      calculator: false,
      difficulty: 2,
      prompt: md`${name} wants to make a right triangle by joining three ${thing} at their ends. Which set of side lengths forms a right triangle?`,
      ...mcFields({ text: say(right), key: order[0]! }, [
        { text: say(sum), key: order[1]!, note: md`This adds the sides **without squaring** them: \(${sum[0]} + ${sum[1]} = ${sum[2]}\). Sides like these can't even make a triangle; they would lie flat.` },
        { text: say(steps), key: order[2]!, note: md`Going up by equal steps, as 3, 4, 5 does, isn't enough. Check the squares: ${squares(steps)}.` },
        { text: say(near), key: order[3]!, note: md`Close, but the squares must match **exactly**: ${squares(near)}.` },
      ]),
      explanation: md`Square the two shorter sides, add, and compare with the square of the longest side. ${squares(right)}. They're equal, so this is a right triangle.`,
    };
  },
};

/** A right triangle with one side missing, all whole numbers. DOK 1. */
export const missingSide: Generator = {
  id: "8.G.7:missing-side",
  standard: "NC.8.G.7",
  make(rng) {
    const [s, l, c] = rng.pick(TRIPLES);
    const [flat, up] = rng.next() < 0.5 ? [s, l] : [l, s];
    const [short, long] = rng.pick([["cm", "centimeters"], ["in.", "inches"], ["ft", "feet"], ["m", "meters"], ["yd", "yards"]] as const);
    const find = rng.pick(["long", "flat", "up"] as const);
    const label = (n: number, side: string) => (side === find ? "x" : `${n} ${short}`);
    const labels = { flat: label(flat, "flat"), up: label(up, "up"), long: label(c, "long") };
    const picture = rightTriangle({
      flat, up, labels, size: 170, corner: rng.pick(["left", "right"]),
      alt: `A right triangle. The legs are labeled ${labels.flat} and ${labels.up}, and the hypotenuse is labeled ${labels.long}${labels.long.endsWith(".") ? "" : "."}`,
    });
    const base = {
      standard: "NC.8.G.7", type: "numeric", calculator: false, difficulty: 1, unit: long,
      prompt: md`A right triangle is shown.

${picture}

What is the value of \(x\), in ${long}?`,
    } as const;
    if (find === "long")
      return {
        ...base,
        answer: String(c),
        explanation: md`\(x\) is the hypotenuse, so add the squares of the legs: \(${flat}^2 + ${up}^2 = ${big(flat * flat)} + ${big(up * up)} = ${big(c * c)}\). Then \(x = \sqrt{${big(c * c)}} = ${c}\).`,
      };
    const [ask, know] = find === "flat" ? [flat, up] : [up, flat];
    return {
      ...base,
      answer: String(ask),
      explanation: md`The hypotenuse is ${c}, and \(x\) is a leg: \(x^2 + ${know}^2 = ${c}^2\). So \(x^2 = ${big(c * c)} - ${big(know * know)} = ${big(ask * ask)}\), and \(x = \sqrt{${big(ask * ask)}} = ${ask}\).`,
    };
  },
};

/** One side missing, rounded to the nearest tenth. DOK 1. */
export const missingSideRounded: Generator = {
  id: "8.G.7:missing-side-rounded",
  standard: "NC.8.G.7",
  make(rng) {
    const findLong = rng.next() < 0.5;
    // Legs a and b, or hypotenuse a and leg b.
    let a: number;
    let b: number;
    let square: number;
    do {
      [a, b] = [rng.int(4, 20), rng.int(4, 20)];
      square = findLong ? a * a + b * b : a * a - b * b;
    } while (square < 16 || isSquare(square) || Math.max(a, b, Math.sqrt(square)) / Math.min(a, b, Math.sqrt(square)) > 2.8);
    const x = Math.sqrt(square);
    const [short, long] = rng.pick([["cm", "centimeters"], ["in.", "inches"], ["ft", "feet"], ["m", "meters"]] as const);
    const labels = findLong ? { flat: `${a} ${short}`, up: `${b} ${short}`, long: "x" } : { flat: "x", up: `${b} ${short}`, long: `${a} ${short}` };
    const picture = rightTriangle({
      flat: findLong ? a : x, up: b, labels, size: 170, corner: rng.pick(["left", "right"]),
      alt: `A right triangle. The legs are labeled ${labels.flat} and ${labels.up}, and the hypotenuse is labeled ${labels.long}${labels.long.endsWith(".") ? "" : "."}`,
    });
    return {
      standard: "NC.8.G.7",
      type: "numeric",
      calculator: true,
      difficulty: 1,
      prompt: md`A right triangle is shown.

${picture}

What is the value of \(x\), in ${long}? Round your answer to the nearest tenth.`,
      unit: long,
      answer: tenth(x),
      tolerance: 0.05,
      explanation: findLong
        ? md`\(x\) is the hypotenuse: \(x^2 = ${a}^2 + ${b}^2 = ${big(a * a)} + ${big(b * b)} = ${big(square)}\). So \(x = \sqrt{${big(square)}} \approx ${tenth(x)}\).`
        : md`\(x\) is a leg: \(x^2 + ${b}^2 = ${a}^2\). So \(x^2 = ${big(a * a)} - ${big(b * b)} = ${big(square)}\), and \(x = \sqrt{${big(square)}} \approx ${tenth(x)}\).`,
    };
  },
};

type Wrong = { value: number; note: string };

/**
 * Four rounded choices in numeric order. `below` and `above` are mistakes that give a smaller or a bigger
 * number than the answer. Picking how many come from each side keeps the answer from always landing in the middle.
 * Returns null if too few of them are clearly different from each other.
 */
function rankedChoices(rng: Rng, correct: number, below: Wrong[], above: Wrong[], unit: string): Pick<Problem, "choices" | "answer" | "distractorNotes"> | null {
  const used = [correct];
  const clear = (w: Wrong) => {
    if (w.value < 1.05 || used.some((u) => Math.abs(u - w.value) < 0.35)) return false;
    used.push(w.value);
    return true;
  };
  const lows = rng.shuffle(below).filter(clear);
  const highs = rng.shuffle(above).filter(clear);
  const sizes = [0, 1, 2, 3].filter((n) => n <= lows.length && 3 - n <= highs.length);
  if (sizes.length === 0) return null;
  // The end positions are possible less often, so pick them more often when they are.
  const n = rng.pick(sizes.flatMap((k) => (k === 0 || k === 3 ? [k, k] : [k])));
  const way = rng.pick([1, -1]);
  const text = (v: number) => `${tenth(v).replace(/\B(?=(\d{3})+\.)/g, ",")} ${unit}`;
  const option = (w: Wrong): Option => ({ text: text(w.value), key: way * w.value, note: w.note });
  return mcFields({ text: text(correct), key: way * correct }, [...lows.slice(0, n), ...highs.slice(0, 3 - n)].map(option));
}

type Story = { unit: string; find: "long" | "leg"; roll(rng: Rng): readonly [number, number]; ask(p: number, q: number): string };

/** `roll` gives the two legs, or the hypotenuse and then a leg. */
const STORIES: readonly Story[] = [
  {
    unit: "miles", find: "long", roll: (r) => [r.int(3, 14), r.int(3, 14)],
    ask: (p, q) => md`Zara rides her bike ${p} miles due east. Then she rides ${q} miles due north. What is the ***approximate*** straight-line distance from her starting point to where she stops?`,
  },
  {
    unit: "inches", find: "long", roll: (r) => { const h = r.int(12, 30); return [Math.round(h * 1.6) + r.int(0, 4), h]; },
    ask: (p, q) => md`A rectangular computer screen is ${p} inches wide and ${q} inches tall. What is the ***approximate*** distance from one corner of the screen to the opposite corner?`,
  },
  {
    unit: "inches", find: "long", roll: (r) => [r.int(6, 16), r.int(6, 16)],
    ask: (p, q) => md`A metal shelf brace has the shape of a right triangle. The edge against the wall is ${p} inches long. The edge under the shelf is ${q} inches long, and it meets the wall edge at a right angle. ***Approximately*** how long is the third edge?`,
  },
  {
    unit: "meters", find: "long", roll: (r) => [r.int(16, 32), r.int(12, 24)],
    ask: (p, q) => md`Ms. Ruiz sticks a straight line of tape across a rectangular gym floor, from one corner to the opposite corner. The floor is ${p} meters long and ${q} meters wide. ***Approximately*** how long is the line of tape?`,
  },
  {
    unit: "feet", find: "leg", roll: (r) => { const len = r.int(24, 70); return [len, Math.round(len * 0.86) + r.int(-1, 0)]; },
    ask: (p, q) => md`Riding a straight escalator from the bottom to the top carries a person ${p} feet along its slope. The person also moves ${q} feet forward, measured along level ground. ***Approximately*** how much higher is the top than the bottom?`,
  },
  {
    unit: "meters", find: "leg", roll: (r) => { const len = r.int(25, 70); return [len, r.int(Math.ceil(len * 0.3), Math.floor(len * 0.8))]; },
    ask: (p, q) => md`Eli lets out ${p} meters of kite string and holds the end at ground level. The string is pulled straight. The kite is directly above a tree that is ${q} meters from Eli on level ground. ***Approximately*** how high is the kite?`,
  },
  {
    unit: "feet", find: "leg", roll: (r) => [r.int(10, 24), r.int(2, 4)],
    ask: (p, q) => md`A straight ramp is ${p} feet long. It rises ${q} feet from level ground to a loading dock. ***Approximately*** how far is it along the ground from the start of the ramp to the dock?`,
  },
];

/** A story about a right triangle, answer to the nearest tenth. DOK 2. */
export const triangleStory: Generator = {
  id: "8.G.7:triangle-story",
  standard: "NC.8.G.7",
  make(rng) {
    for (;;) {
      const story = rng.pick(STORIES);
      const [p, q] = story.roll(rng);
      const long = story.find === "long";
      const square = long ? p * p + q * q : p * p - q * q;
      if (isSquare(square) || p === q) continue;
      const x = Math.sqrt(square);
      const [hi, lo] = [Math.max(p, q), Math.min(p, q)];
      const choices = long
        ? rankedChoices(
            rng, x,
            [
              { value: Math.sqrt(hi * hi - lo * lo), note: md`This **subtracts** the squares. The missing side is the hypotenuse, so add them.` },
              { value: hi - lo, note: md`This is just \(${hi} - ${lo}\). Use the squares of the sides.` },
              { value: Math.sqrt(p + q), note: md`This is \(\sqrt{${p} + ${q}}\). Square each side before you add.` },
            ],
            [
              { value: p + q, note: md`This adds the two sides, \(${p} + ${q}\). That's the way around the corner, not the straight line.` },
              { value: square, note: md`This is \(${p}^2 + ${q}^2\). Don't forget to take the square root.` },
            ],
            story.unit,
          )
        : rankedChoices(
            rng, x,
            [
              { value: p - q, note: md`This is just \(${p} - ${q}\). Use the squares of the sides.` },
              { value: Math.sqrt(p - q), note: md`This is \(\sqrt{${p} - ${q}}\). Square each side before you subtract.` },
            ],
            [
              { value: Math.sqrt(p * p + q * q), note: md`This **adds** the squares. The ${p} ${story.unit} is the hypotenuse, so subtract to find a leg.` },
              { value: p + q, note: md`This adds the two sides, \(${p} + ${q}\). A leg can't be longer than the hypotenuse.` },
              { value: square, note: md`This is \(${p}^2 - ${q}^2\). Don't forget to take the square root.` },
            ],
            story.unit,
          );
      if (!choices) continue;
      return {
        standard: "NC.8.G.7",
        type: "mc",
        calculator: true,
        difficulty: 2,
        prompt: story.ask(p, q),
        ...choices,
        explanation: long
          ? md`The two given sides meet at a right angle, so they are the legs. The missing side is the hypotenuse: \(${p}^2 + ${q}^2 = ${big(p * p)} + ${big(q * q)} = ${big(square)}\), and \(\sqrt{${big(square)}} \approx ${tenth(x)}\) ${story.unit}.`
          : md`The slanted ${p} ${story.unit} is the hypotenuse, and ${q} ${story.unit} is a leg. So the other leg is \(\sqrt{${p}^2 - ${q}^2} = \sqrt{${big(p * p)} - ${big(q * q)}} = \sqrt{${big(square)}} \approx ${tenth(x)}\) ${story.unit}.`,
      };
    }
  },
};

/** The longest straight line in a box, rounded to the nearest tenth. DOK 2. */
export const boxDiagonal: Generator = {
  id: "8.G.7:box-diagonal",
  standard: "NC.8.G.7",
  make(rng) {
    const [thing, unit, short, lo, hi] = rng.pick([
      ["cardboard box", "inches", "in.", 8, 24],
      ["storage bin", "inches", "in.", 10, 24],
      ["glass tank", "centimeters", "cm", 20, 50],
      ["shipping crate", "feet", "ft", 3, 8],
    ] as const);
    let w: number;
    let d: number;
    let h: number;
    do {
      [w, d, h] = [rng.int(lo, hi), rng.int(lo, hi), rng.int(lo, hi)];
    } while (w < d || w > 2.5 * Math.min(d, h) || h > 1.5 * w);
    const floor = w * w + d * d;
    const total = floor + h * h;
    const x = Math.sqrt(total);
    return {
      standard: "NC.8.G.7",
      type: "numeric",
      calculator: true,
      difficulty: 2,
      prompt: md`The inside of a ${thing} is a rectangular prism, as shown.

${boxWithDiagonal(w, d, h, { w: `${w} ${short}`, d: `${d} ${short}`, h: `${h} ${short}` }, `A box ${w} ${unit} long, ${d} ${unit} wide and ${h} ${unit} tall. A dashed line crosses the bottom from corner to corner. A solid line goes from a bottom corner to the opposite top corner.`)}

What is the length of the solid line from a bottom corner to the opposite top corner, in ${unit}? Round your answer to the nearest tenth.`,
      unit,
      answer: tenth(x),
      tolerance: 0.05,
      explanation: md`First find the square of the dashed line across the bottom: \(${w}^2 + ${d}^2 = ${big(floor)}\). That line and the height are the legs of a second right triangle: \(${big(floor)} + ${h}^2 = ${big(total)}\). So the length is \(\sqrt{${big(total)}}${isSquare(total) ? " = " : md` \approx `}${isSquare(total) ? x : tenth(x)}\).`,
    };
  },
};

/** The distance between two points when it's a whole number, with a grid if it fits. DOK 1. */
export const wholeDistance: Generator = {
  id: "8.G.8:whole-distance",
  standard: "NC.8.G.8",
  make(rng) {
    const [s, l, c] = rng.pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17]] as const);
    const [dx, dy] = rng.next() < 0.5 ? [s, l] : [l, s];
    const up = rng.pick([1, -1]);
    const grid = l === 12 || (l < 9 && rng.next() < 0.6);
    const edge = grid ? 8 : 10;
    let x1: number;
    let low: number;
    do {
      x1 = rng.int(-edge + 1, edge - 1 - dx);
      low = rng.int(-edge + 1, edge - 1 - dy);
      // On a grid, keep the names of the points off the numbers on the axes.
    } while (grid && (x1 === 0 || [-1, -2].includes(x1 + dx) || low === 0 || [-1, -2].includes(low + dy)));
    const [y1, y2] = up === 1 ? [low, low + dy] : [low + dy, low];
    const [p, q] = [[x1, y1], [x1 + dx, y2]] as const;
    const picture = grid
      ? md`

${fig({
  kind: "plane", alt: `Points A${point(p)} and B${point(q)} on a coordinate plane, joined by a segment.`, x: [-8, 8], y: [-8, 8],
  paths: [{ points: [p, q] }], points: [{ at: p, label: "A", dir: up === 1 ? "sw" : "nw" }, { at: q, label: "B", dir: up === 1 ? "ne" : "se" }],
})}

`
      : " ";
    return {
      standard: "NC.8.G.8",
      type: "numeric",
      calculator: false,
      difficulty: 1,
      prompt: grid
        ? md`Points \(A\) and \(B\) are shown on the coordinate plane.${picture}What is the distance between points \(A\) and \(B\), in units?`
        : md`How far apart are the points ${point(p)} and ${point(q)}, in units?`,
      unit: "units",
      answer: String(c),
      explanation: md`The points are ${dx} units apart across (from ${raised(x1)} to ${raised(x1 + dx)}) and ${dy} units apart up and down (from ${raised(Math.min(y1, y2))} to ${raised(Math.max(y1, y2))}). These are the legs of a right triangle: \(${dx}^2 + ${dy}^2 = ${dx * dx} + ${dy * dy} = ${big(c * c)}\). The distance is \(\sqrt{${big(c * c)}} = ${c}\) units.`,
    };
  },
};

/** The rounded distance between two points, no grid. DOK 1. */
export const approximateDistance: Generator = {
  id: "8.G.8:approximate-distance",
  standard: "NC.8.G.8",
  make(rng) {
    for (;;) {
      const [x1, y1, x2, y2] = [rng.int(-9, 9), rng.int(-9, 9), rng.int(-9, 9), rng.int(-9, 9)] as const;
      const [dx, dy] = [Math.abs(x1 - x2), Math.abs(y1 - y2)];
      const square = dx * dx + dy * dy;
      if (dx < 2 || dy < 2 || isSquare(square) || (dx % 2 === 0 && dy % 2 === 0)) continue;
      const x = Math.sqrt(square);
      // Dropping the signs changes a gap only if the coordinates have different signs.
      const [sx, sy] = [Math.abs(Math.abs(x1) - Math.abs(x2)), Math.abs(Math.abs(y1) - Math.abs(y2))];
      const choices = rankedChoices(
        rng, x,
        [
          ...(sx !== dx ? [{ value: Math.hypot(sx, dy), note: md`This drops the negative sign on an \(x\)-coordinate. From ${raised(Math.min(x1, x2))} to ${raised(Math.max(x1, x2))} is ${dx} units.` }] : []),
          ...(sy !== dy ? [{ value: Math.hypot(dx, sy), note: md`This drops the negative sign on a \(y\)-coordinate. From ${raised(Math.min(y1, y2))} to ${raised(Math.max(y1, y2))} is ${dy} units.` }] : []),
          { value: Math.sqrt(dx + dy), note: md`This is \(\sqrt{${dx} + ${dy}}\). Square the ${dx} and the ${dy} before you add.` },
          { value: Math.sqrt(Math.abs(dx * dx - dy * dy)), note: md`This **subtracts** the squares. The distance is the hypotenuse, so add them.` },
        ],
        [
          { value: dx + dy, note: md`This adds the legs, \(${dx} + ${dy}\). That's the distance along the grid lines, not the straight line.` },
          { value: square, note: md`This is \(${dx}^2 + ${dy}^2\). Don't forget to take the square root.` },
        ],
        "units",
      );
      if (!choices) continue;
      return {
        standard: "NC.8.G.8",
        type: "mc",
        calculator: true,
        difficulty: 1,
        prompt: md`Point \(S\) is at ${point([x1, y1])}, and point \(T\) is at ${point([x2, y2])}. ***About*** how far apart are the two points?`,
        ...choices,
        explanation: md`Across, from ${raised(Math.min(x1, x2))} to ${raised(Math.max(x1, x2))} is ${dx} units. Up and down, from ${raised(Math.min(y1, y2))} to ${raised(Math.max(y1, y2))} is ${dy} units. So the distance is \(\sqrt{${dx}^2 + ${dy}^2} = \sqrt{${dx * dx} + ${dy * dy}} = \sqrt{${big(square)}} \approx ${tenth(x)}\) units.`,
      };
    }
  },
};

export const generators: Generator[] = [
  squareAreas,
  whichIsRight,
  missingSide,
  missingSideRounded,
  triangleStory,
  boxDiagonal,
  wholeDistance,
  approximateDistance,
];
