import type { Generator, Rng } from "../../engine/types";
import { mcFields, md, type Option } from "../helpers";
import { swing, triangleFromAngles, withArticle } from "./figures";

type Choice = { text: string; note: string };

/** mc fields with the choices in random order, for choices that aren't single numbers. */
function shuffled(rng: Rng, correct: string, wrong: Choice[]) {
  const keys = rng.shuffle([0, 1, 2, 3]);
  return mcFields({ text: correct, key: keys[0]! }, wrong.map((w, i): Option => ({ ...w, key: keys[i + 1]! })));
}

const list = (ns: readonly number[], unit: string) =>
  unit === "°" ? `${ns[0]}°, ${ns[1]}°, and ${ns[2]}°` : `${ns[0]} ${unit}, ${ns[1]} ${unit}, and ${ns[2]} ${unit}`;

type Sides = readonly [number, number, number];

/** Two shorter sides that are different, or the same. */
const twoShorter = (rng: Rng, same = false): [number, number] => {
  const a = rng.int(4, 9);
  return [a, same ? a : a + rng.int(1, 5)];
};
/** Sides in order, shortest first, that close up with `spare` to spare. */
const closes = (rng: Rng, spare: number, same = false): Sides => {
  const [a, b] = twoShorter(rng, same);
  // The longest side has to stay the longest.
  return [a, b, a + b - Math.min(spare, a - 1)];
};
/** Sides whose two shorter ones fall `by` short of passing the longest (0 = they lie flat). */
const fails = (rng: Rng, by: number, same = false): Sides => {
  const [a, b] = twoShorter(rng, same);
  return [a, b, a + b + by];
};

const UNITS = [["cm", "centimeters"], ["in.", "inches"]] as const;

/** Which three lengths make a triangle, or don't. DOK 1. */
export const sidesFormTriangle: Generator = {
  id: "7.G.2:sides-form-triangle",
  standard: "NC.7.G.2",
  make(rng) {
    const name = rng.pick(["Amara", "Ben", "Chloe", "Devon", "Elena", "Felix", "Grace", "Hassan", "Ines", "Jonah"]);
    const thing = rng.pick(["wooden sticks", "metal rods", "strips of cardboard", "drinking straws", "pieces of wire", "plastic tubes"]);
    const [unit, word] = rng.pick(UNITS);
    const works = rng.pick([true, false]);
    const sets = (works
      ? [closes(rng, rng.int(1, 5)), fails(rng, 0), fails(rng, rng.int(1, 3)), fails(rng, rng.int(0, 2), true)]
      : [fails(rng, rng.pick([0, 0, 1, 2])), closes(rng, 1), closes(rng, rng.int(2, 4)), closes(rng, rng.int(1, 4), true)]);
    if (new Set(sets.map(String)).size < 4) return sidesFormTriangle.make(rng);
    const [right, ...wrong] = sets as [Sides, Sides, Sides, Sides];
    const add = ([a, b, c]: Sides) => {
      const s = a + b;
      return `${a} + ${b} = ${s}, which is ${s > c ? "greater than" : s === c ? "equal to" : "less than"} ${c}`;
    };
    const why = (s: Sides) => {
      if (works)
        return s[0] + s[1] === s[2]
          ? `${add(s)}. The sum has to be ***greater***. With equal lengths, the two shorter sides lie flat on the longest one.`
          : `${add(s)}. The two shorter sides can't reach each other. Don't test only pairs that include the longest side.`;
      return `${add(s)}, so these ***do*** make a triangle.${s[0] === s[1] ? " Two sides are allowed to be equal." : s[0] + s[1] === s[2] + 1 ? " It's close, but any sum that's greater is enough." : ""}`;
    };
    return {
      standard: "NC.7.G.2",
      type: "mc",
      calculator: false,
      difficulty: 1,
      prompt: md`${name} wants to join three ${thing} at their ends to make a triangle. The lengths are in ${word}. Which set of lengths ${works ? "will" : "will ***not***"} form a triangle?`,
      ...shuffled(rng, list(right, unit), wrong.map((s) => ({ text: list(s, unit), note: why(s) }))),
      explanation: md`Add the two shorter lengths. The sum must be greater than the longest length.

${works ? `${add(right)}, so **${list(right, unit)}** will form a triangle. In the other sets, the two shorter lengths don't add up to more than the longest.` : `${add(right)}, so **${list(right, unit)}** will not form a triangle. In the other sets, the two shorter lengths add up to more than the longest.`}`,
    };
  },
};

/** The least, greatest, or number of whole-number third sides. DOK 2. */
export const thirdSide: Generator = {
  id: "7.G.2:third-side",
  standard: "NC.7.G.2",
  make(rng) {
    const a = rng.int(3, 14);
    const b = a + rng.int(1, 11);
    const [unit, word] = rng.pick([...UNITS, ["ft", "feet"] as const]);
    const ask = rng.pick(["least", "greatest", "count"] as const);
    const [first, second] = rng.shuffle([a, b]);
    const [lo, hi] = [b - a, a + b];
    const q = {
      least: { text: "What is the ***least*** possible length of the third side", answer: lo + 1, why: `The least whole number greater than ${lo} is **${lo + 1}**.` },
      greatest: { text: "What is the ***greatest*** possible length of the third side", answer: hi - 1, why: `The greatest whole number less than ${hi} is **${hi - 1}**.` },
      count: { text: "How many different lengths are possible for the third side", answer: hi - lo - 1, why: `The whole numbers from ${lo + 1} to ${hi - 1} work. That's ${hi - 1} − ${lo + 1} + 1 = **${hi - lo - 1}** lengths.` },
    }[ask];
    return {
      standard: "NC.7.G.2",
      type: "numeric",
      calculator: false,
      difficulty: 2,
      prompt: md`Two sides of a triangle are ${first} ${unit} and ${second} ${unit} long. The length of the third side is a whole number of ${word}. ${q.text}${ask === "count" ? "" : `, in ${word}`}?`,
      answer: `${q.answer}`,
      ...(ask === "count" ? {} : { unit: word }),
      explanation: md`The third side must be greater than the difference, ${b} − ${a} = ${lo}, and less than the sum, ${b} + ${a} = ${hi}. ${q.why}`,
    };
  },
};

/** Two angles are given: what must the third one be? DOK 1. */
export const thirdAngle: Generator = {
  id: "7.G.2:third-angle",
  standard: "NC.7.G.2",
  make(rng) {
    const l = rng.int(30, 105);
    const r = rng.int(30, Math.min(105, 150 - l));
    const top = 180 - l - r;
    const [P, Q, R] = rng.pick([["A", "B", "C"], ["D", "E", "F"], ["J", "K", "L"], ["P", "Q", "R"], ["X", "Y", "Z"]] as const);
    return {
      standard: "NC.7.G.2",
      type: "numeric",
      calculator: false,
      difficulty: 1,
      prompt: md`In triangle ${P}${Q}${R}, angle ${P} measures ${l}° and angle ${Q} measures ${r}°. What is the measure of angle ${R}, in degrees?

${triangleFromAngles(l, r, { alt: `Triangle ${P}${Q}${R}. Angle ${P} is ${l}° and angle ${Q} is ${r}°.`, names: [P, Q, R], angles: [`${l}°`, `${r}°`] })}`,
      answer: `${top}`,
      unit: "degrees",
      explanation: md`The three angles must add up to 180°. The two you know add up to ${l}° + ${r}° = ${l + r}°. So angle ${R} is 180° − ${l + r}° = **${top}°**.`,
    };
  },
};

/** Three angles that add up to `total`, smallest first. */
function anglesWithSum(rng: Rng, total: number): Sides {
  const a = 5 * rng.int(4, 9);
  const b = 5 * rng.int(a / 5 + 1, Math.floor((total - a - 5) / 10));
  return [a, b, total - a - b];
}

/** One triangle, more than one, or none: sort sets of measurements. DOK 2. */
export const howManyTriangles: Generator = {
  id: "7.G.2:how-many-triangles",
  standard: "NC.7.G.2",
  make(rng) {
    const unit = rng.pick(["cm", "ft"]);
    type Set = { text: string; why: string };
    const sss = (): Set => {
      const s = closes(rng, rng.int(2, 4));
      return { text: `Sides of ${list(s, unit)}`, why: `${s[0]} + ${s[1]} is greater than ${s[2]}, and three side lengths that close up make exactly one triangle.` };
    };
    const sas = (): Set => {
      const [a, b] = twoShorter(rng);
      return { text: `Sides of ${a} ${unit} and ${b} ${unit} with ${withArticle(5 * rng.int(6, 26))}° angle between them`, why: `Two sides and the angle between them make exactly one triangle.` };
    };
    const asa = (): Set => {
      const [a, b] = [5 * rng.int(6, 14), 5 * rng.int(6, 14)];
      return { text: `Angles of ${a}° and ${b}° with a side of ${rng.int(4, 12)} ${unit} between them`, why: `${a}° + ${b}° is less than 180°, so two angles and the side between them make exactly one triangle.` };
    };
    const aaa = (): Set => {
      const s = anglesWithSum(rng, 180);
      return { text: `Angles of ${list(s, "°")}`, why: `The angles add up to 180°, but nothing sets the size. More than one triangle has these angles.` };
    };
    const badSides = (): Set => {
      const s = fails(rng, rng.int(0, 3));
      return { text: `Sides of ${list(s, unit)}`, why: `${s[0]} + ${s[1]} is not greater than ${s[2]}, so no triangle has these sides.` };
    };
    const badAngles = (): Set => {
      const total = rng.pick([160, 170, 190, 200]);
      return { text: `Angles of ${list(anglesWithSum(rng, total), "°")}`, why: `The angles add up to ${total}°, not 180°, so no triangle has them.` };
    };
    const badPair = (): Set => {
      const [a, b] = [5 * rng.int(18, 22), 5 * rng.int(18, 22)];
      return { text: `Angles of ${a}° and ${b}° with a side of ${rng.int(4, 12)} ${unit} between them`, why: `${a}° + ${b}° = ${a + b}°, which leaves nothing for the third angle. No triangle has these measures.` };
    };
    const ones = rng.shuffle([sss, sas, asa]);
    const nones = rng.shuffle([badSides, badAngles, badPair]);
    const [ask, right, wrong] = rng.pick([
      ["exactly one triangle", ones[0]!, [aaa, nones[0]!, nones[1]!]],
      ["more than one triangle", aaa, [ones[0]!, ones[1]!, nones[0]!]],
      ["no triangle", nones[0]!, [ones[0]!, ones[1]!, aaa]],
    ] as const);
    const sets = rng.shuffle([right, ...wrong].map((f, i) => ({ ...f(), right: i === 0 })));
    const at = sets.findIndex((s) => s.right);
    return {
      standard: "NC.7.G.2",
      type: "mc",
      calculator: false,
      difficulty: 2,
      prompt: md`The table shows four sets of measurements.

| Set | Measurements |
|---|---|
${sets.map((s, i) => `| ${i + 1} | ${s.text} |`).join("\n")}

Which set of measurements makes ***${ask}***?`,
      ...mcFields(
        { text: `Set ${at + 1}`, key: at },
        sets.flatMap((s, i) => (s.right ? [] : [{ text: `Set ${i + 1}`, key: i, note: s.why }])),
      ),
      explanation: md`Check each set:

${sets.map((s, i) => `- Set ${i + 1}: ${s.why}`).join("\n")}

The answer is **Set ${at + 1}**.`,
    };
  },
};

/** Two sides and an angle not between them: which length makes one triangle, or two? DOK 2. */
export const swingingSide: Generator = {
  id: "7.G.2:swinging-side",
  standard: "NC.7.G.2",
  make(rng) {
    const two = rng.pick([true, false]);
    // For "exactly one", most answers sit at the closest distance. That's exact only at 30°, where it's half the side.
    const closest = !two && rng.int(1, 4) > 1;
    const angle = closest ? 30 : rng.pick([30, 35, 40, 45]);
    const side = 2 * rng.int(5, 10);
    const [unit, word] = rng.pick([["cm", "centimeters"], ["in.", "inches"], ["m", "meters"]] as const);
    const reach = side * Math.sin((angle * Math.PI) / 180);
    const shown = angle === 30 ? `${side / 2}` : reach.toFixed(1);
    const range = (lo: number, hi: number) => Array.from({ length: Math.max(0, hi - lo + 1) }, (_, i) => lo + i);
    const short = range(2, side).filter((n) => n < reach - 0.3);
    const middle = range(2, side - 1).filter((n) => n > reach + 0.3);
    const long = range(side, side + 6);
    const some = (ns: number[], n: number) => rng.shuffle(ns).slice(0, n);
    let right: number;
    let wrong: number[];
    if (two) {
      const lower = rng.int(0, 3);
      right = rng.pick(middle);
      wrong = [...some(angle === 30 ? [...short, side / 2] : short, lower), ...some(long, 3 - lower)];
    } else if (closest) {
      const lower = rng.int(0, 2);
      right = side / 2;
      wrong = [...some(short, lower), ...some(middle, 3 - lower)];
    } else {
      const n = Math.min(middle.length, 2);
      right = rng.pick(long);
      wrong = [...some(short, 3 - n), ...some(middle, n)];
    }
    const note = (n: number) =>
      n < reach - 0.3
        ? `${n} ${unit} is shorter than the closest distance, so the side can't reach the ray. That makes ***no*** triangle.`
        : angle === 30 && n === side / 2
          ? `${n} ${unit} is exactly the closest distance, so the side touches the ray at only ***one*** point.`
          : n < side
            ? `${n} ${unit} is longer than the closest distance but shorter than AC, so the side can land in ***two*** places.`
            : `${n} ${unit} is ${n === side ? "as long as" : "longer than"} AC, so the side lands on the ray in only ***one*** place away from A.`;
    const about = angle === 30 ? "" : "about ";
    return {
      standard: "NC.7.G.2",
      type: "mc",
      calculator: false,
      difficulty: 2,
      prompt: md`Triangle ABC has these measures:

- Angle A is ${angle}°.
- Side AC is ${side} ${unit} long.

Point B will be somewhere on the ray. The shortest distance from C to the ray is ${about}${shown} ${unit}, as shown.

${swing({ alt: `A ${angle}° angle at A. Side AC is ${side} ${word} long. A ray goes from A to the right. A dashed line from C meets the ray at a right angle and is ${about}${shown} ${word} long.`, angle, side, sideLabel: `${side} ${unit}`, reach: `${shown} ${unit}` })}

Which length for side BC makes ***exactly ${two ? "two different triangles" : "one triangle"}***?`,
      ...mcFields({ text: `${right} ${unit}`, key: right }, wrong.map((n) => ({ text: `${n} ${unit}`, key: n, note: note(n) }))),
      explanation: md`Think of side BC swinging from C.

- Shorter than ${shown} ${unit}: it can't reach the ray, so there is no triangle.
- Exactly the closest distance: it touches once, so there is one triangle.
- Between ${shown} ${unit} and ${side} ${unit}: it lands in two places, so there are two triangles.
- ${side} ${unit} or longer: it lands in one place away from A, so there is one triangle.

So **${right} ${unit}** makes exactly ${two ? "two different triangles" : "one triangle"}.`,
    };
  },
};

export const generators: Generator[] = [sidesFormTriangle, thirdSide, thirdAngle, howManyTriangles, swingingSide];
