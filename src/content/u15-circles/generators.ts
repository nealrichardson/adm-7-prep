import type { Generator, Problem, Rng } from "../../engine/types";
import { mcFields, md, type Option } from "../helpers";
import { circleFigure, sliceFigure } from "./figures";

const UNITS = ["inches", "feet", "centimeters", "meters"] as const;
const ABBR: Record<string, string> = { inches: "in", feet: "ft", centimeters: "cm", meters: "m" };

/** nπ as TeX: "π", "12π". */
const pi = (n: number) => `${n === 1 ? "" : n}\\pi`;

/**
 * How far an answer rounded to the nearest tenth may be from ours: enough for
 * 3.14 (0.051% low) or 22/7 (0.040% high) in place of π, plus rounding.
 */
const tenthsTolerance = (value: number) => Math.ceil((value * 0.00051 + 0.1) * 100) / 100;

type Wrong = { n: number; note: string };

/** Choices "nπ unit": `below` choices smaller than the answer, the rest bigger, listed up or down. */
function piChoices(rng: Rng, answer: number, unit: string, smaller: Wrong[], bigger: Wrong[], below: number): Pick<Problem, "choices" | "answer" | "distractorNotes"> {
  const wrong = [...rng.shuffle(smaller).slice(0, below), ...rng.shuffle(bigger).slice(0, 3 - below)];
  const dir = rng.pick([1, -1]);
  const option = (n: number) => ({ text: md`\(${pi(n)}\) ${unit}`, key: dir * n });
  return mcFields(option(answer), wrong.map(({ n, note }): Option => ({ ...option(n), note })));
}

/** Circumference from the radius or diameter: in terms of π (mc), or rounded (numeric). DOK 1. */
export const findCircumference: Generator = {
  id: "7.G.4:find-circumference",
  standard: "NC.7.G.4",
  make(rng) {
    const base = { standard: "NC.7.G.4", difficulty: 1 } as const;
    if (rng.next() < 0.5) {
      const unit = rng.pick(UNITS);
      const r = rng.int(5, 20);
      const prompt = (part: "radius" | "diameter", n: number) => md`A circle has a ${part} of ${n} ${unit}.

${circleFigure(part, `${n} ${ABBR[unit]}`)}

What is the circumference of the circle, in terms of \(\pi\)?`;
      if (rng.next() < 0.5)
        return {
          ...base,
          type: "mc",
          calculator: false,
          prompt: prompt("radius", r),
          ...piChoices(
            rng,
            2 * r,
            unit,
            [
              { n: r, note: md`This is \(\pi r\). The formula is \(C = 2\pi r\), so double the radius.` },
              { n: r + 2, note: md`This adds 2 to the radius. \(2\pi r\) means 2 **times** the radius.` },
              { n: r / 2, note: md`This cuts the radius in half. The diameter is **twice** the radius.` },
            ],
            [
              { n: 4 * r, note: md`This doubles twice. ${r} ${unit} is the radius, so the diameter is ${2 * r} ${unit}.` },
              { n: r * r, note: md`This is \(\pi r^2\), the formula for **area**. Circumference is \(2\pi r\).` },
              { n: 4 * r * r, note: md`This squares the diameter. Circumference is \(\pi\) times the diameter, with no squaring.` },
            ],
            rng.int(0, 3),
          ),
          explanation: md`\(C = 2\pi r = 2 \cdot \pi \cdot ${r} = ${2 * r}\pi\) ${unit}.`,
        };
      const d = 2 * r;
      return {
        ...base,
        type: "mc",
        calculator: false,
        prompt: prompt("diameter", d),
        ...piChoices(
          rng,
          d,
          unit,
          [
            { n: r, note: md`This uses the radius, ${r} ${unit}. Circumference is \(\pi\) times the **diameter**.` },
            { n: r / 2, note: md`This cuts the diameter in half twice. Circumference is \(\pi\) times the whole diameter.` },
          ],
          [
            { n: 2 * d, note: md`This doubles the diameter. In \(2\pi r\), the 2 goes with the **radius**.` },
            { n: r * r, note: md`This is \(\pi r^2\), the formula for **area**. Circumference is \(\pi d\).` },
            { n: d * d, note: md`This squares the diameter. Circumference is \(\pi\) times the diameter, with no squaring.` },
          ],
          rng.int(0, 2),
        ),
        explanation: md`\(C = \pi d = \pi \cdot ${d} = ${d}\pi\) ${unit}.`,
      };
    }
    // Each thing with a realistic range of diameters.
    const [thing, short, lo, hi, unit] = rng.pick([
      ["round swimming pool", "pool", 12, 30, "feet"],
      ["round tabletop", "tabletop", 24, 60, "inches"],
      ["hula hoop", "hoop", 28, 42, "inches"],
      ["circular flower bed", "flower bed", 6, 20, "feet"],
      ["bicycle wheel", "wheel", 16, 29, "inches"],
    ] as const);
    const d = rng.int(lo, hi);
    const useRadius = rng.next() < 0.5;
    const c = Math.PI * d;
    return {
      ...base,
      type: "numeric",
      calculator: true,
      prompt: md`A ${thing} has a ${useRadius ? "radius" : "diameter"} of ${useRadius ? d / 2 : d} ${unit}. What is the circumference of the ${short}, in ${unit}? Use 3.14 or the π key on a calculator. Round to the nearest tenth.`,
      unit,
      answer: c.toFixed(1),
      tolerance: tenthsTolerance(c),
      explanation: md`${useRadius ? md`The diameter is \(2 \times ${d / 2} = ${d}\) ${unit}. ` : ""}\(C = \pi d = \pi \times ${d} \approx ${c.toFixed(1)}\) ${unit}. (Using 3.14 for π gives ${+(3.14 * d).toFixed(2)}. That's fine too.)`,
    };
  },
};

/** Area from the radius or diameter: in terms of π (mc), or rounded (numeric). DOK 1. */
export const findArea: Generator = {
  id: "7.G.4:find-area",
  standard: "NC.7.G.4",
  make(rng) {
    const base = { standard: "NC.7.G.4", difficulty: 1 } as const;
    if (rng.next() < 0.5) {
      const unit = rng.pick(UNITS);
      const r = rng.int(5, 15);
      const d = 2 * r;
      const area = r * r;
      const useRadius = rng.next() < 0.5;
      const part = useRadius ? "radius" : "diameter";
      const given = useRadius ? r : d;
      const smaller: Wrong[] = [
        { n: r, note: md`This forgets to square the radius: \(${r}^2 = ${area}\).` },
        { n: d, note: md`This is the **circumference** formula, \(2\pi r\). Area is \(\pi r^2\).` },
        { n: area / 4, note: useRadius ? md`${r} is already the radius. Don't cut it in half before you square it.` : md`This cuts the diameter in half twice. The radius is ${r}.` },
      ];
      const bigger: Wrong[] = [
        { n: 4 * area, note: md`This squares the diameter, ${d}. Square the **radius**, ${r}.` },
        {
          n: 2 * area,
          note: useRadius
            ? md`This doubles the area. The 2 belongs in the **circumference** formula, \(2\pi r\).`
            : md`This squares ${d} and then divides by 2. Divide by 2 **first** to get the radius, and then square.`,
        },
      ];
      // At r = 8 the halved radius and the circumference mistakes give the same number.
      const usable = r === 8 ? smaller.slice(0, 2) : smaller;
      return {
        ...base,
        type: "mc",
        calculator: false,
        prompt: md`A circle has a ${part} of ${given} ${unit}.

${circleFigure(part, `${given} ${ABBR[unit]}`)}

What is the area of the circle, in terms of \(\pi\)?`,
        ...piChoices(rng, area, `square ${unit}`, usable, bigger, Math.min(usable.length, rng.pick([1, 2, 3, 3]))),
        explanation: md`${useRadius ? "" : md`The radius is half the diameter: \(${d} \div 2 = ${r}\) ${unit}. `}\(A = \pi r^2 = \pi \cdot ${r}^2 = ${area}\pi\) square ${unit}.`,
      };
    }
    // Each thing with a realistic range of diameters.
    const [thing, short, lo, hi, unit] = rng.pick([
      ["pizza", "pizza", 8, 18, "inches"],
      ["round rug", "rug", 3, 10, "feet"],
      ["circular pond", "pond", 10, 30, "feet"],
      ["round trampoline", "trampoline", 8, 16, "feet"],
      ["circular stage", "stage", 5, 14, "meters"],
    ] as const);
    const d = rng.int(lo, hi);
    const useRadius = rng.next() < 0.5;
    const r = d / 2;
    const a = Math.PI * r * r;
    return {
      ...base,
      type: "numeric",
      calculator: true,
      prompt: md`A ${thing} has a ${useRadius ? "radius" : "diameter"} of ${useRadius ? r : d} ${unit}. What is the area of the ${short}, in square ${unit}? Use 3.14 or the π key on a calculator. Round to the nearest tenth.`,
      unit: `square ${unit}`,
      answer: a.toFixed(1),
      tolerance: tenthsTolerance(a),
      explanation: md`${useRadius ? "" : md`The radius is \(${d} \div 2 = ${r}\) ${unit}. `}\(A = \pi r^2 = \pi \times ${r}^2 = \pi \times ${r * r} \approx ${a.toFixed(1)}\) square ${unit}. (Using 3.14 for π gives ${+(3.14 * r * r).toFixed(3)}. That's fine too.)`,
    };
  },
};

/** From a circumference or area in terms of π, find the radius, the diameter, or the other one. DOK 2. */
export const workBackward: Generator = {
  id: "7.G.4:work-backward",
  standard: "NC.7.G.4",
  make(rng) {
    const unit = rng.pick(UNITS);
    const r = rng.int(3, 15);
    const fromC = rng.next() < 0.5;
    const ask = rng.pick(["radius", "diameter", "other", "other"] as const);
    const given = fromC ? md`circumference of \(${2 * r}\pi\) ${unit}` : md`area of \(${r * r}\pi\) square ${unit}`;
    const findR = fromC
      ? md`\(2\pi r = ${2 * r}\pi\), so the radius is \(${2 * r} \div 2 = ${r}\) ${unit}.`
      : md`\(\pi r^2 = ${r * r}\pi\), so \(r^2 = ${r * r}\). Since \(${r} \times ${r} = ${r * r}\), the radius is ${r} ${unit}.`;
    const base = { standard: "NC.7.G.4", type: "numeric", calculator: false, difficulty: 2 } as const;
    if (ask === "other")
      return {
        ...base,
        prompt: md`A circle has ${fromC ? "a" : "an"} ${given}. The ${fromC ? "area" : "circumference"} of the circle is \(n\pi\) ${fromC ? "square " : ""}${unit}. What is the value of \(n\)?`,
        answer: String(fromC ? r * r : 2 * r),
        explanation: md`Find the radius first. ${findR} Then ${fromC ? md`\(A = \pi r^2 = \pi \cdot ${r}^2 = ${r * r}\pi\)` : md`\(C = 2\pi r = 2 \cdot \pi \cdot ${r} = ${2 * r}\pi\)`}, so \(n = ${fromC ? r * r : 2 * r}\).`,
      };
    return {
      ...base,
      prompt: md`A circle has ${fromC ? "a" : "an"} ${given}. What is the ${ask} of the circle, in ${unit}?`,
      unit,
      answer: String(ask === "radius" ? r : 2 * r),
      explanation: md`${findR}${ask === "diameter" ? md` The diameter is \(2 \times ${r} = ${2 * r}\) ${unit}.` : ""}`,
    };
  },
};

/** Slice angle, the fraction of the circle it is, and radii that keep the area and the arc whole. */
const SLICES = [
  // Half of a circle starts at r = 6: at r = 4 too many mistakes give the same number.
  { deg: 45, top: 1, bottom: 8, radii: [4, 8, 12, 16, 20] },
  { deg: 60, top: 1, bottom: 6, radii: [6, 12, 18] },
  { deg: 72, top: 1, bottom: 5, radii: [5, 10, 15, 20] },
  { deg: 90, top: 1, bottom: 4, radii: [4, 6, 8, 10, 12, 14, 16, 18, 20] },
  { deg: 120, top: 1, bottom: 3, radii: [3, 6, 9, 12, 15, 18] },
  { deg: 135, top: 3, bottom: 8, radii: [4, 8, 12, 16, 20] },
  { deg: 180, top: 1, bottom: 2, radii: [6, 8, 10, 12, 14, 16, 18, 20] },
] as const;

/** Area or curved edge of a slice, in terms of π. DOK 2. */
export const partOfCircle: Generator = {
  id: "7.G.4:part-of-circle",
  standard: "NC.7.G.4",
  make(rng) {
    const { deg, top, bottom, radii } = rng.pick(SLICES);
    const r = rng.pick<number>(radii);
    const unit = rng.pick(UNITS);
    const f = top / bottom;
    const wantArea = rng.next() < 0.5;
    const whole = wantArea ? r * r : 2 * r;
    const part = (whole * top) / bottom;
    const measure = wantArea ? `square ${unit}` : unit;
    const half = deg === 180;
    const given = half
      ? md`- The radius of the circle is ${r} ${unit}.
- Half of the circle is shaded.`
      : md`- The radius of the circle is ${r} ${unit}.
- The angle of the shaded slice is ${deg}°.`;
    const alt = `A circle with a radius labeled ${r} ${ABBR[unit]}. ${half ? "Half of the circle is shaded." : `A slice with a ${deg}° angle at the center is shaded.`}`;
    const intro = md`Use the information below about the circle shown.

${given}

${sliceFigure({ deg, radius: `${r} ${ABBR[unit]}`, alt })}

`;
    const what = wantArea ? "area of the shaded part" : "length of the curved edge of the shaded part";
    const explanation = md`${half ? md`Half of the circle is shaded.` : md`The slice is \(\tfrac{${deg}}{360} = \tfrac{${top}}{${bottom}}\) of the circle.`} The whole ${
      wantArea ? md`area is \(\pi \cdot ${r}^2 = ${whole}\pi\)` : md`circumference is \(2 \cdot \pi \cdot ${r} = ${whole}\pi\)`
    } ${measure}. The shaded part has \(\tfrac{${top}}{${bottom}} \cdot ${whole}\pi = ${pi(part)}\) ${measure}.`;
    const base = { standard: "NC.7.G.4", calculator: false, difficulty: 2 } as const;
    if (rng.next() < 0.5)
      return {
        ...base,
        type: "numeric",
        prompt: md`${intro}The ${what} is \(n\pi\) ${measure}. What is the value of \(n\)?`,
        answer: String(part),
        explanation: md`${explanation} So \(n = ${part}\).`,
      };
    const other: Wrong = wantArea
      ? { n: f * 2 * r, note: md`This is the length of the **curved edge**, from \(2\pi r\). For area, use \(\pi r^2\).` }
      : { n: f * r * r, note: md`This is the **area** of the shaded part, from \(\pi r^2\). For the curved edge, use \(2\pi r\).` };
    const slip: Wrong = wantArea
      ? { n: f * 4 * r * r, note: md`This squares the diameter, ${2 * r}. Square the radius, ${r}.` }
      : { n: f * r, note: md`This leaves out the 2 in \(2\pi r\).` };
    const wrong: Wrong[] = [
      { n: whole, note: md`This is for the **whole** circle. Only \(\tfrac{${top}}{${bottom}}\) of it is shaded.` },
      other,
      slip,
      { n: whole - part, note: md`This is for the part that is **not** shaded.` },
    ];
    const distinct = wrong.filter((w, i) => w.n !== part && wrong.findIndex((v) => v.n === w.n) === i);
    // Most mistakes give something bigger, so sometimes use only those. That makes the answer the first or last choice more often.
    const tooBig = distinct.filter((w) => w.n > part);
    const chosen = rng.shuffle(tooBig.length >= 3 && rng.next() < 0.35 ? tooBig : distinct).slice(0, 3);
    const smaller = chosen.filter((w) => w.n < part);
    return {
      ...base,
      type: "mc",
      prompt: md`${intro}What is the ${what}, in terms of \(\pi\)?`,
      ...piChoices(rng, part, measure, smaller, chosen.filter((w) => w.n > part), smaller.length),
      explanation,
    };
  },
};

export const generators: Generator[] = [findCircumference, findArea, workBackward, partOfCircle];
