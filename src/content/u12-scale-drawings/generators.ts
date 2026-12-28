import type { Generator, Letter } from "../../engine/types";
import { LETTERS } from "../../engine/types";
import { md } from "../helpers";
import { rectangle, twoRectangles } from "./figures";

const STANDARD = "NC.7.G.1" as const;
const numeric = { standard: STANDARD, type: "numeric", calculator: false } as const;

const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));

/** n/d as a whole number, fraction or mixed number: for an answer ("1 3/4") and as TeX. */
function mixed(n: number, d: number): { answer: string; tex: string } {
  const g = gcd(n, d);
  const [top, bottom] = [n / g, d / g];
  const [whole, rest] = [Math.floor(top / bottom), top % bottom];
  if (rest === 0) return { answer: `${whole}`, tex: `${whole}` };
  return {
    answer: `${whole ? `${whole} ` : ""}${rest}/${bottom}`,
    tex: `${whole || ""}\\tfrac{${rest}}{${bottom}}`,
  };
}

/** 6000 as "6{,}000", for TeX. */
const withComma = (n: number) => n.toLocaleString("en-US").replace(/,/g, "{,}");

/** One of the thing or several: "1 inch", "2.5 inches". */
const count = (n: number, [one, many]: readonly [string, string]) => `${n} ${n === 1 ? one : many}`;

/** Drawing length to actual length, or back, with a scale of 1 inch or 1 centimeter. DOK 1. */
export const scaleLength: Generator = {
  id: "7.G.1:scale-length",
  standard: STANDARD,
  make(rng) {
    // Drawing lengths are counted in halves, and give realistic actual lengths.
    const c = rng.pick([
      { plan: "map", thing: "the road between two towns", unit: ["inch", "inches"], real: "miles", scales: [5, 8, 10, 12, 15, 20], halves: [3, 18] },
      { plan: "floor plan", thing: "a wall", unit: ["inch", "inches"], real: "feet", scales: [4, 6, 8], halves: [3, 12] },
      { plan: "scale drawing of a park", thing: "a path", unit: ["centimeter", "centimeters"], real: "meters", scales: [5, 8, 10, 20], halves: [3, 24] },
      { plan: "trail map", thing: "a bike trail", unit: ["centimeter", "centimeters"], real: "kilometers", scales: [2, 3, 4, 5], halves: [3, 16] },
    ] as const);
    const scale = rng.pick<number>(c.scales);
    const drawing = rng.int(c.halves[0], c.halves[1]) / 2;
    const actual = drawing * scale;
    const given = md`A ${c.plan} has a scale of 1 ${c.unit[0]} = ${scale} ${c.real}.`;
    if (rng.next() < 0.5)
      return {
        ...numeric,
        difficulty: 1,
        prompt: md`${given} On the ${c.plan.split(" of ")[0]!}, ${c.thing} is ${count(drawing, c.unit)} long. What is its actual length, in ${c.real}?`,
        unit: c.real,
        answer: `${actual}`,
        explanation: md`Each ${c.unit[0]} stands for ${scale} ${c.real}, so multiply: \(${drawing} \times ${scale} = ${actual}\) ${c.real}.`,
      };
    return {
      ...numeric,
      difficulty: 1,
      prompt: md`${given} The actual length of ${c.thing} is ${actual} ${c.real}. How long is it on the ${c.plan.split(" of ")[0]!}, in ${c.unit[1]}?`,
      unit: c.unit[1],
      answer: `${drawing}`,
      explanation: md`Every ${scale} ${c.real} is 1 ${c.unit[0]}, so divide: \(${actual} \div ${scale} = ${drawing}\) ${count(drawing, c.unit).split(" ")[1]!}.`,
    };
  },
};

/** The same with a scale like 3/4 inch = 5 feet. DOK 2. */
export const fractionScale: Generator = {
  id: "7.G.1:fraction-scale",
  standard: STANDARD,
  make(rng) {
    const [n, d] = rng.pick([[1, 2], [1, 4], [3, 4]] as const);
    const feet = rng.int(2, 6);
    const groups = rng.int(3, 16);
    const thing = rng.pick(["a fence", "a hedge", "a garden path"]);
    const part = md`\(\tfrac{${n}}{${d}}\) inch`;
    const drawing = mixed(groups * n, d);
    const long = groups * n <= d ? "inch" : "inches";
    const actual = groups * feet;
    const given = md`A scale drawing uses a scale of ${part} = ${feet} feet.`;
    if (rng.next() < 0.5)
      return {
        ...numeric,
        difficulty: 2,
        prompt: md`${given} In the drawing, ${thing} is \(${drawing.tex}\) ${long} long. What is its actual length, in feet?`,
        unit: "feet",
        answer: `${actual}`,
        explanation: md`Count the groups of ${part}: \(${drawing.tex} \div \tfrac{${n}}{${d}} = ${groups}\). Each group stands for ${feet} feet: \(${groups} \times ${feet} = ${actual}\) feet.`,
      };
    return {
      ...numeric,
      difficulty: 2,
      prompt: md`${given} The actual length of ${thing} is ${actual} feet. How long is it in the drawing, in inches?`,
      unit: "inches",
      answer: drawing.answer,
      explanation: md`Count the groups of ${feet} feet: \(${actual} \div ${feet} = ${groups}\). Each group is ${part} in the drawing: \(${groups} \times \tfrac{${n}}{${d}} = ${drawing.tex}\) ${long}.`,
    };
  },
};

/** Scale factor between two labeled rectangles. Half are enlargements. DOK 1. */
export const scaleFactor: Generator = {
  id: "7.G.1:scale-factor",
  standard: STANDARD,
  make(rng) {
    const [big, small] = rng.pick([[2, 1], [3, 1], [3, 2], [5, 2], [4, 3], [5, 3], [5, 4]] as const);
    const [n, d] = rng.next() < 0.5 ? [big, small] : [small, big];
    const [i, j] = rng.pick([[3, 2], [4, 2], [4, 3], [5, 3], [5, 4]] as const);
    const [p, q] = [[d * i, d * j], [n * i, n * j]] as const;
    const unit = rng.pick(["cm", "in", "ft", "m"]);
    const f = mixed(n, d);
    const same = md`\(\dfrac{${q[0]}}{${p[0]}} = ${f.tex}\)`;
    return {
      ...numeric,
      difficulty: 1,
      prompt: md`Rectangle Q is a scaled copy of Rectangle P. What is the scale factor from Rectangle P to Rectangle Q?

${twoRectangles(p, q, unit, `Rectangle P is ${p[0]} ${unit} wide and ${p[1]} ${unit} tall. Rectangle Q is ${q[0]} ${unit} wide and ${q[1]} ${unit} tall.`)}`,
      answer: f.answer,
      explanation: md`Divide a side of Q, the copy, by the matching side of P, the original: ${same}. Check with the other sides: \(\dfrac{${q[1]}}{${p[1]}} = ${f.tex}\). ✓ Q is ${n > d ? "bigger than P, so the scale factor is more than 1" : "smaller than P, so the scale factor is less than 1"}.`,
    };
  },
};

/** Which size keeps the shape? DOK 2. */
export const whichScaleDrawing: Generator = {
  id: "7.G.1:which-scale-drawing",
  standard: STANDARD,
  make(rng) {
    const place = rng.pick(["patio", "garden", "dog park", "stage", "courtyard"]);
    const [a, b] = rng.pick([[2, 1], [3, 2], [4, 3], [5, 2], [5, 3], [5, 4]] as const);
    const s = rng.int(2, 3);
    const q = rng.int(3, 6);
    const [w, h] = [a * s * q, b * s * q];
    const [e1, e2] = rng.shuffle([1, 2, 3, 4, 5]) as [number, number];
    const size = (x: number, y: number) => `${x} inches by ${y} ${y === 1 ? "inch" : "inches"}`;
    const less = (e: number) => ({
      text: size(w - h + e, e),
      note: md`This takes ${h - e} away from both numbers. Subtracting changes the shape. Divide both by the same number instead.`,
    });
    // Dividing only the length can give the right shape turned sideways, as 24 by 12 to 6 by 12.
    const sideways = q * b * b === a * a;
    const oneSide =
      rng.next() < 0.5 && !sideways
        ? { text: size(a * s, h), note: md`This divides only the length by ${q}. The width has to be divided by ${q} too.` }
        : { text: size(w, b * s), note: md`This divides only the width by ${q}. The length has to be divided by ${q} too.` };
    const options = rng.shuffle([{ text: size(a * s, b * s), note: "" }, less(e1), less(e2), oneSide]);
    const at = options.findIndex((o) => !o.note);
    return {
      standard: STANDARD,
      type: "mc",
      calculator: false,
      difficulty: 2,
      prompt: md`A rectangular ${place} is ${w} feet long and ${h} feet wide. Which could be the length and width of a scale drawing of the ${place}?`,
      choices: options.map((o) => o.text),
      answer: LETTERS[at]!,
      explanation: md`Both sides must be divided by the same number. \(${w} \div ${a * s} = ${q}\) and \(${h} \div ${b * s} = ${q}\), so ${size(a * s, b * s)} works, with a scale of 1 inch = ${q} feet.`,
      distractorNotes: Object.fromEntries(options.flatMap((o, i) => (o.note ? [[LETTERS[i]!, o.note]] : []))) as Partial<Record<Letter, string>>,
    };
  },
};

/** Actual area from a labeled drawing and a scale. DOK 2. */
export const actualArea: Generator = {
  id: "7.G.1:actual-area",
  standard: STANDARD,
  make(rng) {
    const [place, scales] = rng.pick([
      ["classroom", [4, 5]],
      ["playground", [10, 20]],
      ["patio", [2, 3]],
      ["parking lot", [20, 30]],
    ] as const);
    const scale = rng.pick<number>(scales);
    const w = rng.int(5, 8);
    const h = rng.int(3, w - 1);
    return {
      ...numeric,
      difficulty: 2,
      prompt: md`The scale drawing shows a rectangular ${place}. The scale is 1 inch = ${scale} feet. What is the actual area of the ${place}, in square feet?

${rectangle([w, h], "in", `A rectangle that is ${w} inches long and ${h} inches wide.`, { px: 180 })}`,
      unit: "square feet",
      answer: `${w * scale * h * scale}`,
      explanation: md`Find the actual lengths first: \(${w} \times ${scale} = ${w * scale}\) feet and \(${h} \times ${scale} = ${h * scale}\) feet. Then multiply: \(${w * scale} \times ${h * scale} = ${withComma(w * scale * h * scale)}\) square feet.`,
    };
  },
};

/** Area of a scaled copy from the area of the original. DOK 2. */
export const scaledArea: Generator = {
  id: "7.G.1:scaled-area",
  standard: STANDARD,
  make(rng) {
    const [n, d] = rng.pick([[2, 1], [3, 1], [4, 1], [5, 1], [10, 1], [1, 2], [1, 3], [3, 2]] as const);
    const area = d * d * rng.int(2, 12);
    const shape = rng.pick(["triangle", "pentagon", "logo", "sticker design"]);
    const unit = rng.pick(["square inches", "square centimeters"]);
    const f = d === 1 ? `${n}` : `\\tfrac{${n}}{${d}}`;
    const square = d === 1 ? `${n * n}` : `\\tfrac{${n * n}}{${d * d}}`;
    const result = (area / (d * d)) * n * n;
    return {
      ...numeric,
      difficulty: 2,
      prompt: md`A ${shape} has an area of ${area} ${unit}. Mai draws a scaled copy of it. Every length is multiplied by a scale factor of \(${f}\). What is the area of the copy, in ${unit}?`,
      unit,
      answer: `${result}`,
      explanation: md`Area is multiplied by the scale factor **twice**: \(${f} \times ${f} = ${square}\). So the copy's area is \(${area} \times ${square} = ${result}\) ${unit}.`,
    };
  },
};

/** [old scale, new scale, old length, new length], where the new length is whole or ends in .5. */
const REDRAWS = [2, 3, 4, 5, 6, 8, 10, 12].flatMap((from) =>
  [2, 3, 4, 5, 6, 8, 10, 12].flatMap((to) =>
    Array.from({ length: 17 }, (_, i) => [from, to, i + 2, ((i + 2) * from) / to] as const).filter(
      ([, , old, now]) => from !== to && Number.isInteger(now * 2) && now >= 1.5 && now <= 20 && old * from >= 20 && old * from <= 150,
    ),
  ),
);

/** Length in a new drawing with a different scale. DOK 2. */
export const newScale: Generator = {
  id: "7.G.1:new-scale",
  standard: STANDARD,
  make(rng) {
    const [from, to, old, now] = rng.pick(REDRAWS);
    const thing = rng.pick(["a fence", "a sidewalk", "a hedge", "a row of trees"]);
    const actual = old * from;
    return {
      ...numeric,
      difficulty: 2,
      prompt: md`In a scale drawing, ${thing} is ${old} inches long. The scale is 1 inch = ${from} feet. Omar makes a new drawing with a scale of 1 inch = ${to} feet. How long is ${thing.replace(/^a /, "the ")} in the new drawing, in inches?`,
      unit: "inches",
      answer: `${now}`,
      explanation: md`Find the actual length with the old scale: \(${old} \times ${from} = ${actual}\) feet. Then use the new scale: \(${actual} \div ${to} = ${now}\) inches. Each inch now stands for ${to > from ? "more feet, so the new drawing is smaller" : "fewer feet, so the new drawing is bigger"}.`,
    };
  },
};

export const generators: Generator[] = [scaleLength, fractionScale, scaleFactor, whichScaleDrawing, actualArea, scaledArea, newScale];
