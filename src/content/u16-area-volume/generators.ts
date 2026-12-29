import type { Generator, Rng } from "../../engine/types";
import { mcFields, md, type Option } from "../helpers";
import { fig, lShape, rectangleWithNotch, rectangleWithTriangle } from "./figures";

const S = "NC.7.G.6" as const;
const UNITS = [
  ["cm", "centimeters"],
  ["in.", "inches"],
  ["ft", "feet"],
  ["m", "meters"],
] as const;

/** Isosceles triangles with whole-number sides: base, height, slanted side. */
const ISOSCELES = [
  [6, 4, 5],
  [8, 3, 5],
  [10, 12, 13],
  [12, 8, 10],
  [16, 6, 10],
  [18, 12, 15],
] as const;

/** 1128 as "1,128", for text. */
const commas = (n: number) => String(n).replace(/\B(?=(\d{3})+$)/g, ",");
/** Commas for the numbers in an explanation, which are all in math, and one period after "in.²". */
const tidy = (explanation: string) =>
  explanation.replace(/\d{4,}/g, (n) => commas(Number(n)).replaceAll(",", "{,}")).replaceAll("in.².", "in.²");

/** The longest triangular prism whose front triangle is still drawn big enough to label. */
const longest = (base: number) => Math.floor(base * 1.35);

/** A pyramid height that makes a whole-number volume, and isn't too tall and thin to label. */
function pyramidHeight(rng: Rng, w: number, baseArea: number): number {
  const most = Math.floor(w * 1.5);
  return baseArea % 3 === 0 ? rng.int(4, most) : 3 * rng.int(2, Math.floor(most / 3));
}

/** Area of a rectangle joined to, or missing, another shape. DOK 2. */
export const compositeArea: Generator = {
  id: "7.G.6:composite-area",
  standard: S,
  make(rng) {
    const [u, words] = rng.pick(UNITS);
    const base = { standard: S, type: "numeric", calculator: false, difficulty: 2, unit: `square ${words}` } as const;
    const kind = rng.int(1, 3);
    if (kind === 1) {
      const w = rng.int(9, 15);
      const h = rng.int(8, 14);
      const top = rng.int(3, w - 4);
      const right = rng.int(3, h - 4);
      return {
        ...base,
        prompt: md`All of the corners in this figure are square corners.

${lShape({ w, h, top, right, u })}

What is the area of the figure, in square ${words}?`,
        answer: String(w * right + top * (h - right)),
        explanation: tidy(md`Cut it into two rectangles with a line across. The bottom one is ${w} by ${right}: \(${w} \times ${right} = ${w * right}\). The top one is ${top} wide and \(${h} - ${right} = ${h - right}\) tall: \(${top} \times ${h - right} = ${top * (h - right)}\). Total: \(${w * right} + ${top * (h - right)} = ${w * right + top * (h - right)}\) square ${words}.`),
      };
    }
    if (kind === 2) {
      const w = 2 * rng.int(4, 8);
      const h = rng.int(4, 9);
      const t = rng.int(3, 7);
      return {
        ...base,
        prompt: md`This figure is made of a rectangle and a triangle.

${rectangleWithTriangle({ w, h, t, u })}

What is the area of the figure, in square ${words}?`,
        answer: String(w * h + (w * t) / 2),
        explanation: tidy(md`Rectangle: \(${w} \times ${h} = ${w * h}\). Triangle: \(\tfrac12 \times ${w} \times ${t} = ${(w * t) / 2}\). Total: \(${w * h} + ${(w * t) / 2} = ${w * h + (w * t) / 2}\) square ${words}.`),
      };
    }
    const w = rng.int(11, 14);
    const h = rng.int(8, 11);
    const b = 2 * rng.int(3, 4);
    const t = rng.int(4, h - 3);
    return {
      ...base,
      prompt: md`A triangle is cut out of a rectangle. The part that is left is shaded.

${rectangleWithNotch({ w, h, b, t, u })}

What is the area of the shaded part, in square ${words}?`,
      answer: String(w * h - (b * t) / 2),
      explanation: tidy(md`Whole rectangle: \(${w} \times ${h} = ${w * h}\). Triangle that was cut out: \(\tfrac12 \times ${b} \times ${t} = ${(b * t) / 2}\). Subtract: \(${w * h} - ${(b * t) / 2} = ${w * h - (b * t) / 2}\) square ${words}.`),
    };
  },
};

/** Volume of a rectangular or triangular prism. DOK 1. */
export const prismVolume: Generator = {
  id: "7.G.6:prism-volume",
  standard: S,
  make(rng) {
    const [u, words] = rng.pick(UNITS);
    const base = { standard: S, type: "numeric", calculator: false, difficulty: 1, unit: `cubic ${words}` } as const;
    if (rng.next() < 0.4) {
      const [w, d, h] = [rng.int(4, 12), rng.int(3, 8), rng.int(3, 10)];
      return {
        ...base,
        prompt: md`What is the volume, in cubic ${words}, of this rectangular prism?

${fig({ kind: "solid", shape: "prism", alt: `A rectangular prism ${w} ${u} long, ${d} ${u} deep, and ${h} ${u} tall.`, w, h, d, labels: { w: `${w} ${u}`, h: `${h} ${u}`, d: `${d} ${u}` } })}`,
        answer: String(w * d * h),
        explanation: tidy(md`Area of the base: \(B = ${w} \times ${d} = ${w * d}\). Volume: \(V = Bh = ${w * d} \times ${h} = ${w * d * h}\) cubic ${words}.`),
      };
    }
    const b = rng.int(6, 12);
    const h = b % 2 === 0 ? rng.int(3, 9) : 2 * rng.int(2, 4);
    const length = rng.int(b - 1, longest(b));
    const area = (b * h) / 2;
    return {
      ...base,
      prompt: md`What is the volume, in cubic ${words}, of this triangular prism?

${fig({ kind: "solid", shape: "triangularPrism", alt: `A triangular prism. The triangle has a base of ${b} ${u} and a height of ${h} ${u}. The prism is ${length} ${u} long.`, base: b, h, length, labels: { base: `${b} ${u}`, h: `${h} ${u}`, length: `${length} ${u}` } })}`,
      answer: String(area * length),
      explanation: tidy(md`The base is the triangle: \(B = \tfrac12 \times ${b} \times ${h} = ${area}\). Multiply by the length of the prism: \(V = ${area} \times ${length} = ${area * length}\) cubic ${words}.`),
    };
  },
};

/** Volume of a pyramid with a rectangular base, built to be a whole number. DOK 1. */
export const pyramidVolume: Generator = {
  id: "7.G.6:pyramid-volume",
  standard: S,
  make(rng) {
    const [u, words] = rng.pick(UNITS);
    const w = rng.int(5, 12);
    const d = rng.next() < 0.5 ? w : rng.int(4, w + 1);
    const B = w * d;
    const h = pyramidHeight(rng, w, B);
    const V = (B * h) / 3;
    const shape = w === d ? "square" : "rectangular";
    return {
      standard: S,
      type: "numeric",
      calculator: false,
      difficulty: 1,
      unit: `cubic ${words}`,
      prompt: md`What is the volume, in cubic ${words}, of this ${shape} pyramid?

${fig({ kind: "solid", shape: "pyramid", alt: `A pyramid with a base that is ${w} ${u} by ${d} ${u}. Its height, straight up from the base, is ${h} ${u}.`, w, h, d, labels: { w: `${w} ${u}`, h: `${h} ${u}`, d: `${d} ${u}` } })}`,
      answer: String(V),
      explanation: tidy(md`Area of the base: \(B = ${w} \times ${d} = ${B}\). A pyramid is \(\tfrac13\) of the prism with the same base and height: \(V = \tfrac13 \times ${B} \times ${h} = \tfrac13 \times ${B * h} = ${V}\) cubic ${words}.`),
    };
  },
};

/** Put the choices in order, going up or down, so the answer isn't always in the same place. */
function ordered(rng: Rng, u: string, power: string, correct: number, wrong: [value: number, note: string][]) {
  const up = rng.next() < 0.5 ? 1 : -1;
  const seen = new Set([correct]);
  const picked: Option[] = [];
  for (const [value, note] of rng.shuffle(wrong)) {
    if (picked.length === 3 || seen.has(value)) continue;
    seen.add(value);
    picked.push({ text: `${commas(value)} ${u}${power}`, note, key: up * value });
  }
  return mcFields({ text: `${commas(correct)} ${u}${power}`, key: up * correct }, picked);
}

/** Surface area of a rectangular prism, triangular prism or square pyramid. DOK 2. */
export const surfaceArea: Generator = {
  id: "7.G.6:surface-area",
  standard: S,
  make(rng) {
    const [u] = rng.pick(UNITS);
    const base = { standard: S, type: "mc", calculator: false, difficulty: 2 } as const;
    const kind = rng.int(1, 3);
    if (kind === 1) {
      const [w, d, h] = [rng.int(5, 12), rng.int(3, 7), rng.int(3, 9)];
      const [wd, wh, dh] = [w * d, w * h, d * h];
      const total = 2 * (wd + wh + dh);
      return {
        ...base,
        prompt: md`What is the surface area of this rectangular prism?

${fig({ kind: "solid", shape: "prism", alt: `A rectangular prism ${w} ${u} long, ${d} ${u} deep, and ${h} ${u} tall.`, w, h, d, labels: { w: `${w} ${u}`, h: `${h} ${u}`, d: `${d} ${u}` } })}`,
        ...ordered(rng, u, "²", total, [
          [total / 2, md`This counts only one of each kind of face. Every face has a matching face on the opposite side, so double it.`],
          [total - wd, md`This leaves out the bottom face.`],
          [total - 2 * wd, md`This counts only the four sides. The top and bottom are part of the surface too.`],
          [total - 2 * wh, md`This leaves out the front and back faces.`],
          [total - dh, md`This leaves out one of the two side faces.`],
          [w * d * h, md`This number is \(${w} \times ${d} \times ${h}\), the **volume**. Surface area adds up the areas of the faces.`],
        ]),
        explanation: tidy(md`There are three pairs of matching faces: \(${w} \times ${d} = ${wd}\), \(${w} \times ${h} = ${wh}\), and \(${d} \times ${h} = ${dh}\). Add them and double: \(2(${wd} + ${wh} + ${dh}) = 2(${wd + wh + dh}) = ${total}\) ${u}².`),
      };
    }
    if (kind === 2) {
      const [b, h, s] = rng.pick(ISOSCELES);
      const length = rng.int(b - 1, longest(b));
      const [two, sides] = [b * h, (b + 2 * s) * length];
      const total = two + sides;
      return {
        ...base,
        prompt: md`What is the surface area of this triangular prism? The two slanted sides of the triangle are the same length.

${fig({ kind: "solid", shape: "triangularPrism", alt: `A triangular prism. The triangle has a base of ${b} ${u}, a height of ${h} ${u}, and two slanted sides of ${s} ${u}. The prism is ${length} ${u} long.`, base: b, h, length, labels: { base: `${b} ${u}`, h: `${h} ${u}`, length: `${length} ${u}`, slant: `${s} ${u}` } })}`,
        ...ordered(rng, u, "²", total, [
          [sides, md`This counts only the three rectangles. Add the two triangles.`],
          [sides + two / 2, md`This counts only one triangle. The prism has one at each end.`],
          [sides + 2 * two, md`This forgets the \(\tfrac12\) in the area of each triangle.`],
          [(two / 2) * length, md`This number is the **volume**: the area of the triangle times the length. Surface area adds up the areas of the faces.`],
          [total - s * length, md`This leaves out one of the two slanted rectangles.`],
        ]),
        explanation: tidy(md`Two triangles: \(2 \times \tfrac12 \times ${b} \times ${h} = ${two}\). Three rectangles, each ${length} ${u} long: \(${b} \times ${length} = ${b * length}\), \(${s} \times ${length} = ${s * length}\), and \(${s} \times ${length} = ${s * length}\). Total: \(${two} + ${b * length} + ${s * length} + ${s * length} = ${total}\) ${u}².`),
      };
    }
    const s = 2 * rng.int(2, 6);
    const l = rng.int(s / 2 + 2, s + 1);
    const total = s * s + 2 * s * l;
    return {
      ...base,
      prompt: md`The base of this pyramid is a square. The slant height is the height of each triangle face.

${fig({ kind: "solid", shape: "pyramid", alt: `A square pyramid. Each side of the base is ${s} ${u}. The slant height, up the middle of a triangle face, is ${l} ${u}.`, w: s, d: s, h: Math.sqrt(l * l - (s * s) / 4), labels: { w: `${s} ${u}`, d: `${s} ${u}`, slant: `${l} ${u}` } })}

What is the surface area of the pyramid?`,
      ...ordered(rng, u, "²", total, [
        [2 * s * l, md`This counts only the four triangles. Add the square base.`],
        [s * s + (s * l) / 2, md`This counts only one triangle. The pyramid has four.`],
        [s * s + (3 * s * l) / 2, md`This counts only three triangles. A square has four sides, so there are four.`],
        [s * s + 4 * s * l, md`This forgets the \(\tfrac12\) in the area of each triangle.`],
      ]),
      explanation: tidy(md`Base: \(${s} \times ${s} = ${s * s}\). Each triangle: \(\tfrac12 \times ${s} \times ${l} = ${(s * l) / 2}\), and there are four: \(4 \times ${(s * l) / 2} = ${2 * s * l}\). Total: \(${s * s} + ${2 * s * l} = ${total}\) ${u}².`),
    };
  },
};

/** Find a height from a volume or a surface area. DOK 2. */
export const missingHeight: Generator = {
  id: "7.G.6:missing-height",
  standard: S,
  make(rng) {
    const [u, words] = rng.pick(UNITS);
    const base = { standard: S, type: "numeric", calculator: false, difficulty: 2, unit: words } as const;
    const kind = rng.int(1, 3);
    if (kind === 1) {
      const [w, d, h] = [rng.int(5, 12), rng.int(3, 8), rng.int(3, 11)];
      return {
        ...base,
        prompt: md`The volume of this rectangular prism is ${commas(w * d * h)} cubic ${words}.

${fig({ kind: "solid", shape: "prism", alt: `A rectangular prism ${w} ${u} long and ${d} ${u} deep. Its height is labeled h.`, w, h, d, labels: { w: `${w} ${u}`, h: "h", d: `${d} ${u}` } })}

What is the height, h, in ${words}?`,
        answer: String(h),
        explanation: tidy(md`The base has area \(${w} \times ${d} = ${w * d}\). So \(${w * d}h = ${w * d * h}\), and \(h = ${w * d * h} \div ${w * d} = ${h}\) ${words}.`),
      };
    }
    if (kind === 2) {
      const s = rng.int(4, 10);
      const h = pyramidHeight(rng, s, s * s);
      const V = (s * s * h) / 3;
      return {
        ...base,
        prompt: md`The base of this pyramid is a square. The volume of the pyramid is ${commas(V)} cubic ${words}.

${fig({ kind: "solid", shape: "pyramid", alt: `A square pyramid. Each side of the base is ${s} ${u}. Its height is labeled h.`, w: s, h, d: s, labels: { w: `${s} ${u}`, h: "h", d: `${s} ${u}` } })}

What is the height, h, in ${words}?`,
        answer: String(h),
        explanation: tidy(md`The base has area \(${s} \times ${s} = ${s * s}\), so \(\tfrac13 \times ${s * s} \times h = ${V}\). Multiply both sides by 3: \(${s * s}h = ${3 * V}\). Divide: \(h = ${3 * V} \div ${s * s} = ${h}\) ${words}.`),
      };
    }
    const s = rng.int(3, 10);
    const h = rng.int(3, 12);
    const total = 2 * s * s + 4 * s * h;
    return {
      ...base,
      prompt: md`The base of this rectangular prism is a square. The surface area of the prism is ${commas(total)} square ${words}.

${fig({ kind: "solid", shape: "prism", alt: `A rectangular prism with a square base. Each side of the base is ${s} ${u}. Its height is labeled h.`, w: s, h, d: s, labels: { w: `${s} ${u}`, h: "h", d: `${s} ${u}` } })}

What is the height, h, in ${words}?`,
      answer: String(h),
      explanation: tidy(md`The top and bottom have area \(2 \times ${s} \times ${s} = ${2 * s * s}\). That leaves \(${total} - ${2 * s * s} = ${4 * s * h}\) for the four sides. Each side has area \(${s}h\), so together they are \(${4 * s}h\). Then \(h = ${4 * s * h} \div ${4 * s} = ${h}\) ${words}.`),
    };
  },
};

export const generators: Generator[] = [compositeArea, prismVolume, pyramidVolume, surfaceArea, missingHeight];
