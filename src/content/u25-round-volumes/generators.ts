import type { Generator, Problem, Rng } from "../../engine/types";
import type { GeometrySpec } from "../../visuals/types";
import { fig } from "../../visuals/figure";
import { mcFields, md } from "../helpers";

const STANDARD = "NC.8.G.9" as const;

type Unit = { one: string; many: string; short: string };
const CM: Unit = { one: "centimeter", many: "centimeters", short: "cm" };
const IN: Unit = { one: "inch", many: "inches", short: "in." };
const FT: Unit = { one: "foot", many: "feet", short: "ft" };
const M: Unit = { one: "meter", many: "meters", short: "m" };

const len = (n: number, u: Unit) => `${n} ${n === 1 ? u.one : u.many}`;
const commas = (n: number) => n.toLocaleString("en-US");
const texNum = (n: number) => commas(n).replace(/,/g, "{,}");
const isWhole = (n: number) => Math.abs(n - Math.round(n)) < 1e-9;

/** Coefficient of π as TeX: a whole number, or a fraction over 3. */
function piTimes(n: number): string {
  return isWhole(n) ? md`${texNum(Math.round(n))}\pi` : md`\tfrac{${texNum(Math.round(n * 3))}}{3}\pi`;
}

type Slip = { value: number; note: string };

/**
 * Choices in terms of π. Slips that are not positive, not a multiple of 1/3, or equal
 * to the answer or another slip are dropped. The answer's place is picked
 * first, so that it isn't always in the same spot.
 */
function piChoices(rng: Rng, correct: number, slips: Slip[], u: Unit): Pick<Problem, "choices" | "answer" | "distractorNotes"> {
  const usable: Slip[] = [];
  for (const s of slips)
    if (s.value > 0 && isWhole(s.value * 3) && ![correct, ...usable.map((x) => x.value)].some((v) => Math.abs(v - s.value) < 1e-9)) usable.push(s);
  const low = rng.shuffle(usable.filter((s) => s.value < correct));
  const high = rng.shuffle(usable.filter((s) => s.value > correct));
  const place = rng.pick([0, 1, 2, 3].filter((n) => low.length >= n && high.length >= 3 - n));
  const option = (v: number) => ({ text: md`\(${piTimes(v)}\) cubic ${u.many}`, key: v });
  return mcFields(
    option(correct),
    [...low.slice(0, place), ...high.slice(0, 3 - place)].map((s) => ({ ...option(s.value), note: s.note })),
  );
}

/**
 * A volume of v·π rounded to a whole number. The tolerance takes in 3.14 and
 * the π key, rounded or not. Undefined if 3.14·v falls exactly on a half.
 */
function rounded(v: number): { answer: string; tolerance: number; text: string } | undefined {
  const exact = Number((3.14 * v).toFixed(6));
  if (Math.abs((exact % 1) - 0.5) < 1e-6) return undefined;
  const answer = Math.round(exact);
  const key = Math.round(Math.PI * v);
  const gap = Math.max(0.5, Math.abs(key - answer), Math.abs(Math.PI * v - answer));
  return {
    answer: String(answer),
    tolerance: Math.ceil(gap * 100) / 100,
    text: key === answer ? "" : ` (The \\(\\pi\\) key gives about ${commas(key)}, which is also right.)`,
  };
}

const roundNote = (u: Unit) => md`Use 3.14 or the \(\pi\) key, and round to the nearest cubic ${u.one}.`;
const halve = (r: number, given: "radius" | "diameter", u: Unit) =>
  given === "diameter" ? md`The radius is half the diameter: \(${2 * r} \div 2 = ${r}\) ${r === 1 ? u.one : u.many}. ` : "";

type Thing = { name: string; unit: Unit; r: [number, number]; h: [number, number] };

const CYLINDERS: Thing[] = [
  { name: "A candle", unit: CM, r: [2, 5], h: [6, 15] },
  { name: "A soup pot", unit: IN, r: [4, 6], h: [5, 10] },
  { name: "A round swimming pool", unit: FT, r: [6, 12], h: [3, 5] },
  { name: "A water tank", unit: M, r: [2, 6], h: [3, 10] },
];

const CONES: Thing[] = [
  // The cup stays under 12 cm so that it never has a released item's numbers.
  { name: "A paper cup", unit: CM, r: [3, 5], h: [7, 11] },
  { name: "A party hat", unit: IN, r: [2, 4], h: [6, 12] },
  { name: "A pile of gravel", unit: FT, r: [4, 12], h: [3, 8] },
  { name: "A tent", unit: M, r: [2, 4], h: [3, 6] },
];

/** Volume of a cylinder or cone, from the radius or the diameter: in terms of π, or rounded. */
function baseAndHeight(rng: Rng, shape: "cylinder" | "cone"): Omit<Problem, "id"> {
  const cone = shape === "cone";
  const given = rng.pick(["radius", "diameter"] as const);
  const approx = rng.next() < 0.4;
  let thing: Thing, r: number, h: number, v: number, nearest: ReturnType<typeof rounded>;
  do {
    thing = rng.pick(cone ? CONES : CYLINDERS);
    r = rng.int(...thing.r);
    h = rng.int(...thing.h);
    if (approx) h += 0.5; // awkward enough to want a calculator
    v = (r * r * h) / (cone ? 3 : 1);
    nearest = rounded(v);
  } while (!nearest || (!approx && !isWhole(v)));
  const u = thing.unit;
  const across = given === "radius" ? r : 2 * r;
  const labels = { [given === "radius" ? "r" : "diameter"]: `${across} ${u.short}`, h: `${h} ${u.short}` };
  const setup = md`${thing.name} is shaped like a ${shape}. It has a ${given} of ${len(across, u)} and a height of ${len(h, u)}.

${fig({ kind: "solid", shape, alt: `A ${shape} with a ${given} of ${len(across, u)} and a height of ${len(h, u)}.`, r, h, labels })}
`;
  const third = cone ? md`\tfrac13 ` : "";
  const work = md`${halve(r, given, u)}Use \(V = ${third}\pi r^2 h\): \(${third}\pi (${r}^2)(${h}) = ${third}\pi (${r * r})(${h})`;
  if (approx) {
    const decimal = cone && !isWhole(v) ? "" : md` = ${texNum(v)}\pi`;
    return {
      standard: STANDARD,
      type: "numeric",
      calculator: true,
      difficulty: 2,
      prompt: md`${setup}
What is the ***approximate*** volume, in cubic ${u.many}? ${roundNote(u)}`,
      unit: `cubic ${u.many}`,
      answer: nearest.answer,
      tolerance: nearest.tolerance,
      explanation: md`${work}${decimal}\). With 3.14 for \(\pi\), that is about ${commas(Number(nearest.answer))} cubic ${u.many}.${nearest.text}`,
    };
  }
  const k = cone ? 3 : 1;
  const slips: Slip[] = [
    { value: (r * h) / k, note: md`This doesn't square the radius. Use \(r^2 = ${r} \times ${r} = ${r * r}\).` },
    { value: (2 * r * h) / k, note: md`This uses \(2 \times ${r}\) for \(${r}^2\). Squaring means \(${r} \times ${r}\).` },
    { value: 4 * v, note: given === "diameter" ? md`This uses the **diameter** as the radius. Cut ${2 * r} in half first.` : md`This doubles the radius before squaring it. The formula uses the radius, ${r}.` },
    { value: (h * h * r) / k, note: md`This squares the height instead of the radius.` },
  ];
  if (given === "radius") slips.push({ value: v / 4, note: md`This cuts ${r} in half first. But ${r} is already the radius.` });
  if (cone)
    slips.push(
      { value: r * h, note: md`This doesn't square the radius, and it leaves out the \(\tfrac13\).` },
      { value: 3 * v, note: md`This is the volume of a **cylinder**. A cone is \(\tfrac13\) of that.` },
      { value: 1.5 * v, note: md`This multiplies by \(\tfrac12\). A cone is \(\tfrac13\) of the cylinder.` },
      { value: v / 3, note: md`This takes a third twice. Multiply by \(\tfrac13\) just once.` },
    );
  else
    slips.push(
      { value: r * r + h, note: md`This **adds** the height. Multiply the base area by the height.` },
      { value: 2 * v, note: md`This doubles the volume. The base is one circle, with area \(\pi r^2\).` },
    );
  return {
    standard: STANDARD,
    type: "mc",
    calculator: false,
    difficulty: given === "diameter" && cone ? 2 : 1,
    prompt: md`${setup}
What is the volume, in terms of \(\pi\)?`,
    ...piChoices(rng, v, slips, u),
    explanation: md`${work} = ${piTimes(v)}\) cubic ${u.many}.`,
  };
}

export const cylinderVolume: Generator = {
  id: "8.G.9:cylinder-volume",
  standard: STANDARD,
  make: (rng) => baseAndHeight(rng, "cylinder"),
};

export const coneVolume: Generator = {
  id: "8.G.9:cone-volume",
  standard: STANDARD,
  make: (rng) => baseAndHeight(rng, "cone"),
};

/** Sphere or half a sphere, from the radius or the diameter. */
export const sphereVolume: Generator = {
  id: "8.G.9:sphere-volume",
  standard: STANDARD,
  make(rng) {
    const half = rng.next() < 0.3;
    const given = rng.pick(["radius", "diameter"] as const);
    const approx = rng.next() < 0.4;
    const [name, u, lo, hi] = rng.pick<[string, Unit, number, number]>(
      half
        ? [["A mixing bowl", IN, 3, 7], ["A soup bowl", CM, 5, 9], ["A playground dome", FT, 5, 12], ["An igloo", M, 2, 4]]
        : [["A toy ball", IN, 2, 6], ["A glass ornament", CM, 3, 6], ["A beach ball", IN, 5, 9], ["A fuel tank", M, 2, 6], ["A parade balloon", FT, 3, 12]],
    );
    let r: number;
    let nearest: ReturnType<typeof rounded>;
    do {
      r = rng.int(lo, hi);
      nearest = rounded(((half ? 2 : 4) * r ** 3) / 3);
    } while (!nearest);
    const v = ((half ? 2 : 4) * r ** 3) / 3;
    const across = given === "radius" ? r : 2 * r;
    const setup = half
      ? md`${name} is shaped like half of a sphere. It has a ${given} of ${len(across, u)}.`
      : md`${name} is shaped like a sphere. It has a ${given} of ${len(across, u)}.

${fig({ kind: "solid", shape: "sphere", alt: `A sphere with a ${given} of ${len(across, u)}.`, r, labels: { [given === "radius" ? "r" : "diameter"]: `${across} ${u.short}` } })}
`;
    const whole = (4 * r ** 3) / 3;
    const work = md`${halve(r, given, u)}${half ? "A whole sphere is" : "The volume is"} \(\tfrac43 \pi r^3 = \tfrac43 \pi (${r}^3) = \tfrac43 \pi (${texNum(r ** 3)}) = ${piTimes(whole)}\) cubic ${u.many}.${half ? md` Half of that is \(${piTimes(v)}\) cubic ${u.many}.` : ""}`;
    if (approx)
      return {
        standard: STANDARD,
        type: "numeric",
        calculator: true,
        difficulty: 2,
        prompt: md`${setup}

What is the ***approximate*** volume, in cubic ${u.many}? ${roundNote(u)}`,
        unit: `cubic ${u.many}`,
        answer: nearest.answer,
        tolerance: nearest.tolerance,
        explanation: md`${work} With 3.14 for \(\pi\), that is about ${commas(Number(nearest.answer))} cubic ${u.many}.${nearest.text}`,
      };
    const top = half ? 2 : 4;
    const slips: Slip[] = [
      { value: (top * r * r) / 3, note: md`This **squares** the radius. The sphere formula cubes it: \(${r} \times ${r} \times ${r}\).` },
      { value: r ** 3 / (half ? 2 : 1), note: md`This leaves out the \(\tfrac43\) in \(\tfrac43 \pi r^3\).` },
      { value: top * r, note: md`This uses \(${r} \times 3\) for \(${r}^3\). Cubing means \(${r} \times ${r} \times ${r}\).` },
      { value: top * r ** 3, note: md`This multiplies by 4 but doesn't divide by 3.` },
      { value: 8 * v, note: given === "diameter" ? md`This uses the **diameter** as the radius. Cut ${2 * r} in half first.` : md`This doubles the radius before cubing it. The formula uses the radius, ${r}.` },
    ];
    slips.push(
      half
        ? { value: 2 * v, note: md`This is the volume of a **whole** sphere. Take half of it.` }
        : { value: 2 * v, note: md`This doubles the volume. Use \(\tfrac43 \pi r^3\) just once.` },
      half
        ? { value: v / 2, note: md`This takes half twice. Take half of the sphere just once.` }
        : { value: v / 2, note: md`This is only **half** of the sphere.` },
    );
    return {
      standard: STANDARD,
      type: "mc",
      calculator: false,
      difficulty: half ? 2 : 1,
      prompt: md`${setup}

What is the volume, in terms of \(\pi\)?`,
      ...piChoices(rng, v, slips, u),
      explanation: work,
    };
  },
};

/** Work backward from the volume to the height, radius or diameter. Whole-number answers. */
export const missingDimension: Generator = {
  id: "8.G.9:missing-dimension",
  standard: STANDARD,
  make(rng) {
    const u = rng.pick([CM, IN, FT, M]);
    const shape = rng.pick(["cylinder", "cylinder", "cone", "cone", "sphere"] as const);
    const want = shape === "sphere" ? rng.pick(["radius", "diameter"] as const) : rng.pick(["height", "height", "radius", "diameter"] as const);
    const base = { standard: STANDARD, type: "numeric", calculator: false, difficulty: 2, unit: u.many } as const;
    const last = (r: number) => (want === "diameter" ? md` The diameter is twice the radius: \(2 \times ${r} = ${2 * r}\) ${u.many}.` : "");
    if (shape === "sphere") {
      const r = rng.pick([2, 3, 4, 5, 6, 9, 10]);
      const v = (4 * r ** 3) / 3;
      return {
        ...base,
        prompt: md`A sphere has a volume of \(${piTimes(v)}\) cubic ${u.many}. What is the ${want} of the sphere, in ${u.many}?`,
        answer: String(want === "radius" ? r : 2 * r),
        explanation: md`\(\tfrac43 \pi r^3 = ${piTimes(v)}\). Divide both sides by \(\pi\), then multiply both sides by \(\tfrac34\): \(r^3 = ${texNum(r ** 3)}\). Since \(${r} \times ${r} \times ${r} = ${texNum(r ** 3)}\), the radius is ${len(r, u)}.${last(r)}`,
      };
    }
    const cone = shape === "cone";
    let r: number, h: number;
    do {
      r = rng.int(2, 10);
      h = rng.int(2, 15);
    } while (cone && (r * r * h) % 3 !== 0);
    const v = (r * r * h) / (cone ? 3 : 1);
    const known = want === "height" ? `radius of ${len(r, u)}` : `height of ${len(h, u)}`;
    const prompt = md`A ${shape} has a volume of \(${piTimes(v)}\) cubic ${u.many} and a ${known}. What is the ${want} of the ${shape}, in ${u.many}?`;
    const start = cone
      ? md`\(\tfrac13 \pi r^2 h = ${piTimes(v)}\). Divide both sides by \(\pi\) and multiply both sides by 3: \(r^2 h = ${texNum(3 * v)}\).`
      : md`\(\pi r^2 h = ${piTimes(v)}\). Divide both sides by \(\pi\): \(r^2 h = ${texNum(v)}\).`;
    if (want === "height")
      return {
        ...base,
        prompt,
        answer: String(h),
        explanation: md`${start} The radius is ${r}, so \(${r * r}h = ${texNum(r * r * h)}\), and \(h = ${texNum(r * r * h)} \div ${r * r} = ${h}\) ${u.many}.`,
      };
    return {
      ...base,
      prompt,
      answer: String(want === "radius" ? r : 2 * r),
      explanation: md`${start} The height is ${h}, so \(r^2 = ${texNum(r * r * h)} \div ${h} = ${r * r}\). Since \(${r} \times ${r} = ${r * r}\), the radius is ${len(r, u)}.${last(r)}`,
    };
  },
};

/**
 * Side view of a cylinder with a cone or half sphere on top, or a cone cut out
 * of it. `labels` are for the width, the cylinder's height, and the cone's height.
 */
export function sideView(
  kind: "cone" | "dome" | "hole",
  [r, h, k]: readonly [r: number, h: number, coneHeight: number],
  labels: readonly [width: string, h: string, coneHeight?: string],
  alt: string,
): string {
  const spec: GeometrySpec = {
    kind: "geometry",
    alt,
    size: 210,
    points: { A: [-r, 0], B: [r, 0], C: [r, h], D: [-r, h], M: [0, h], T: [0, kind === "hole" ? h - k : h + k] },
    polygons: [{ points: ["A", "B", "C", "D"], fill: true }],
    segments: [
      { from: "A", to: "B", label: labels[0], side: "right" },
      { from: "A", to: "D", label: labels[1], side: "left" },
    ],
  };
  if (kind === "dome") spec.sectors = [{ center: "M", r, from: "C", to: "D" }];
  else {
    if (kind === "cone") spec.polygons!.push({ points: ["D", "C", "T"], fill: true });
    else spec.segments!.push({ from: "D", to: "T", dashed: true }, { from: "C", to: "T", dashed: true });
    // The cone is often too narrow for a label inside, so its height is measured on the right.
    const x = r + 0.06 * (h + k);
    spec.points.E = [x, h];
    spec.points.F = [x, spec.points.T![1]];
    spec.segments!.push(
      { from: "M", to: "T", dashed: true, color: 2 },
      { from: "E", to: "F", color: 2, label: labels[2], side: kind === "hole" ? "left" : "right" },
    );
  }
  return fig(spec);
}

/** A cylinder with a cone or half sphere added, or with a cone taken out. */
export const combinedSolids: Generator = {
  id: "8.G.9:combined-solids",
  standard: STANDARD,
  make(rng) {
    const kind = rng.pick(["cone", "dome", "hole"] as const);
    const [name, u, rs, hs, ks] = rng.pick<[string, Unit, number[], [number, number], number[]]>(
      {
        cone: [
          ["A storage tower", FT, [6, 9], [15, 24], [6, 7, 8, 9]],
          ["A toy rocket", IN, [2, 3], [7, 12], [3, 6]],
        ] as [string, Unit, number[], [number, number], number[]][],
        dome: [
          ["An observatory", M, [3, 6], [5, 10], [0]],
          ["A bird feeder", IN, [3], [6, 14], [0]],
        ] as [string, Unit, number[], [number, number], number[]][],
        hole: [
          ["A wooden block", CM, [3, 4, 5, 6], [10, 15], [6, 9]],
          ["A block of ice", IN, [3, 4, 5, 6], [10, 14], [6, 9]],
        ] as [string, Unit, number[], [number, number], number[]][],
      }[kind],
    );
    const r = rng.pick(rs);
    const h = rng.int(...hs);
    const k = kind === "dome" ? r : rng.pick(ks);
    const cyl = r * r * h;
    const other = kind === "dome" ? (2 * r ** 3) / 3 : (r * r * k) / 3;
    const v = kind === "hole" ? cyl - other : cyl + other;
    const top = {
      cone: `a cone on top. The cone has the same radius as the cylinder and is ${len(k, u)} tall`,
      dome: `half of a sphere on top. The half sphere has the same radius as the cylinder`,
      hole: `a cone cut out of the top. The cone has the same radius as the cylinder and is ${len(k, u)} deep`,
    }[kind];
    const alt = `Side view of a cylinder that is ${len(2 * r, u)} across and ${len(h, u)} tall, with ${top}.`;
    const diameterNote = md`This uses the **diameter** as the radius. The radius is ${r}.`;
    const flat = md`This doesn't square the radius in the cylinder and the cone.`;
    const cylNote = md`This is the cylinder only. Don't forget the ${kind === "dome" ? "half sphere" : "cone"}.`;
    const slips: Record<typeof kind, Slip[]> = {
      cone: [
        { value: cyl + 3 * other, note: md`This leaves out the \(\tfrac13\) for the cone.` },
        { value: cyl - other, note: md`This **subtracts** the cone. It sits on top, so add it.` },
        { value: cyl, note: cylNote },
        { value: 4 * v, note: diameterNote },
        { value: r * h + (r * k) / 3, note: flat },
        { value: 4 * (cyl + 3 * other), note: md`This uses the diameter as the radius, and leaves out the \(\tfrac13\) for the cone.` },
      ],
      dome: [
        { value: cyl + 2 * other, note: md`This adds a **whole** sphere. Only half of one is on top.` },
        { value: cyl - other, note: md`This **subtracts** the half sphere. It sits on top, so add it.` },
        { value: cyl, note: cylNote },
        { value: 4 * cyl + 8 * other, note: diameterNote },
        { value: cyl + (2 * r * r) / 3, note: md`This squares the radius in the sphere formula. Cube it instead.` },
        { value: cyl + 3 * other, note: md`This doesn't divide by 3 in \(\tfrac43 \pi r^3\).` },
      ],
      hole: [
        { value: cyl + other, note: md`This **adds** the cone. It was cut out, so subtract it.` },
        { value: cyl - 3 * other, note: md`This leaves out the \(\tfrac13\) for the cone.` },
        { value: cyl, note: cylNote },
        { value: 4 * v, note: diameterNote },
        { value: other, note: md`This is the part that was cut **out**. Subtract it from the cylinder.` },
        { value: r * h - (r * k) / 3, note: flat },
      ],
    };
    const part =
      kind === "dome"
        ? md`Half sphere: \(\tfrac12 \cdot \tfrac43 \pi (${r}^3) = ${piTimes(other)}\).`
        : md`Cone: \(\tfrac13 \pi (${r}^2)(${k}) = ${piTimes(other)}\).`;
    return {
      standard: STANDARD,
      type: "mc",
      calculator: false,
      difficulty: 2,
      prompt: md`${name} is shaped like a cylinder with ${top}. The cylinder has a diameter of ${len(2 * r, u)} and a height of ${len(h, u)}. The side view is shown.

${sideView(kind, [r, h, k], [`${2 * r} ${u.short}`, `${h} ${u.short}`, `${k} ${u.short}`], alt)}

What is the volume, in terms of \(\pi\)?`,
      ...piChoices(rng, v, slips[kind], u),
      explanation: md`${halve(r, "diameter", u)}Cylinder: \(\pi (${r}^2)(${h}) = ${piTimes(cyl)}\). ${part} ${kind === "hole" ? "The cone was cut out, so subtract" : "Add"}: \(${piTimes(cyl)} ${kind === "hole" ? "-" : "+"} ${piTimes(other)} = ${piTimes(v)}\) cubic ${u.many}.`,
    };
  },
};

export const generators: Generator[] = [cylinderVolume, coneVolume, sphereVolume, missingDimension, combinedSolids];
