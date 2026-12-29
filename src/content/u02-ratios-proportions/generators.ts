import { LETTERS, type Generator, type Letter, type Rng } from "../../engine/types";
import { fig } from "../../visuals/figure";
import { mcFields, md } from "../helpers";

/** A positive fraction in lowest terms. */
type Frac = readonly [n: number, d: number];

const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));
const frac = (n: number, d: number): Frac => [n / gcd(n, d), d / gcd(n, d)];
const times = (a: Frac, b: Frac): Frac => frac(a[0] * b[0], a[1] * b[1]);

/** "7/4" as LaTeX. */
const improper = ([n, d]: Frac) => (d === 1 ? `${n}` : md`\tfrac{${n}}{${d}}`);

/** "1 3/4" as LaTeX. */
function mixed([n, d]: Frac): string {
  if (d === 1 || n < d) return improper([n, d]);
  return md`${Math.floor(n / d)}\tfrac{${n % d}}{${d}}`;
}

/** "3/4 cup", "1 3/4 cups". */
const quantity = (f: Frac, one: string, many: string) => md`\(${mixed(f)}\) ${f[0] <= f[1] ? one : many}`;

const answerText = ([n, d]: Frac) => (d === 1 ? `${n}` : `${n}/${d}`);

const STORIES = [
  { who: "A pump", verb: "move", one: "gallon", many: "gallons", per: "minute" },
  { who: "A loom", verb: "weave", one: "yard of cloth", many: "yards of cloth", per: "hour" },
  { who: "A leaky pipe", verb: "drip", one: "cup of water", many: "cups of water", per: "hour" },
  { who: "A frozen yogurt machine", verb: "make", one: "quart", many: "quarts", per: "minute" },
  { who: "A drill", verb: "dig", one: "foot", many: "feet", per: "minute" },
  { who: "A mill", verb: "grind", one: "pound of corn", many: "pounds of corn", per: "minute" },
] as const;

const TIMES: Frac[] = [
  [1, 2], [1, 3], [1, 4], [1, 5], [1, 6], [1, 8], [2, 3], [3, 4], [2, 5], [3, 5], [5, 6], [3, 8], [3, 2], [5, 2], [5, 4], [4, 3],
];

/** A time and rate whose product (the amount) is not a whole number. */
function fractionRate(rng: Rng, rates: readonly Frac[]) {
  for (;;) {
    const time = rng.pick(TIMES);
    const rate = rng.pick(rates);
    const amount = times(rate, time);
    if (amount[1] !== 1) return { time, rate, amount };
  }
}

const WHOLE_RATES: Frac[] = [2, 3, 4, 5, 6, 7, 8, 9, 10, 12].map((n) => [n, 1]);

/** The division that turns an amount and a time into a unit rate. */
const divide = (amount: Frac, time: Frac, rate: Frac) =>
  md`\(${mixed(amount)} \div ${mixed(time)} = ${improper(amount)} \times ${improper([time[1], time[0]])} = ${improper(rate)}\)`;

/** Fraction amount in a fraction of a minute or hour → unit rate. DOK 1. */
export const unitRate: Generator = {
  id: "7.RP.1:unit-rate",
  standard: "NC.7.RP.1",
  make(rng) {
    const s = rng.pick(STORIES);
    const { time, rate, amount } = fractionRate(rng, [
      ...WHOLE_RATES, [3, 2], [5, 2], [7, 2], [4, 3], [5, 3], [8, 3], [3, 4],
    ]);
    const units = `${s.many} per ${s.per}`;
    return {
      standard: "NC.7.RP.1",
      type: "numeric",
      calculator: false,
      difficulty: 1,
      prompt: md`${s.who} ${s.verb}s ${quantity(amount, s.one, s.many)} in ${quantity(time, s.per, `${s.per}s`)}. What is the unit rate, in ${units}?`,
      unit: units,
      answer: answerText(rate),
      explanation: md`"Per ${s.per}" means divide by the number of ${s.per}s: ${divide(amount, time, rate)}. The unit rate is \(${improper(rate)}\) ${units}.`,
    };
  },
};

/** Find the unit rate, then use it for a longer time. DOK 2. */
export const useUnitRate: Generator = {
  id: "7.RP.1:use-unit-rate",
  standard: "NC.7.RP.1",
  make(rng) {
    const s = rng.pick(STORIES);
    const { time, rate, amount } = fractionRate(rng, WHOLE_RATES);
    const n = rng.int(3, 9);
    return {
      standard: "NC.7.RP.1",
      type: "numeric",
      calculator: false,
      difficulty: 2,
      prompt: md`${s.who} ${s.verb}s ${quantity(amount, s.one, s.many)} in ${quantity(time, s.per, `${s.per}s`)}. At this rate, how many ${s.many} will it ${s.verb} in ${n} ${s.per}s?`,
      unit: s.many,
      answer: String(rate[0] * n),
      explanation: md`First find the rate for 1 ${s.per}: ${divide(amount, time, rate)}. Then multiply by ${n} ${s.per}s: \(${rate[0]} \times ${n} = ${rate[0] * n}\).`,
    };
  },
};

/** A decimal without floating-point noise. */
const dec = (n: number) => String(Number(n.toFixed(4)));

const X_VALUES = [
  [2, 4, 6], [2, 5, 8], [3, 6, 9], [2, 6, 10], [4, 6, 10], [3, 5, 8], [5, 10, 20], [4, 8, 12], [3, 7, 10], [2, 8, 12],
] as const;

const table = (rows: (string | number)[][]) =>
  rows.map((r, i) => `| ${r.join(" | ")} |${i === 0 ? `\n|${"---|".repeat(r.length)}` : ""}`).join("\n");

/** Table of a proportional relationship → constant of proportionality. DOK 1. */
export const constantFromTable: Generator = {
  id: "7.RP.2:constant-from-table",
  standard: "NC.7.RP.2",
  make(rng) {
    const xs = rng.pick(X_VALUES);
    const k = rng.pick([0.5, 1.5, 2, 2.5, 3, 3.5, 4, 5, 6, 7, 8, 9, 11, 12]);
    const ys = xs.map((x) => dec(k * x));
    return {
      standard: "NC.7.RP.2",
      type: "numeric",
      calculator: false,
      difficulty: 1,
      prompt: md`The table shows a proportional relationship between \(x\) and \(y\).

${table([[md`\(x\)`, ...xs], [md`\(y\)`, ...ys]])}

What is the constant of proportionality, \(\tfrac{y}{x}\)?`,
      answer: dec(k),
      explanation: md`Divide \(y\) by \(x\) in any column. \(${ys[0]} \div ${xs[0]} = ${dec(k)}\). The other columns agree: \(${ys[1]} \div ${xs[1]} = ${dec(k)}\) and \(${ys[2]} \div ${xs[2]} = ${dec(k)}\).`,
    };
  },
};

/** Four rows of y-values over the same x-values: which one is proportional? DOK 2. */
export const whichIsProportional: Generator = {
  id: "7.RP.2:which-is-proportional",
  standard: "NC.7.RP.2",
  make(rng) {
    for (;;) {
      const xs = rng.pick(X_VALUES);
      const k = rng.int(2, 9);
      const plus = rng.int(2, 9);
      const m = rng.int(2, 6);
      const b = rng.int(1, 6);
      const off = rng.int(2, 9);
      const slip = rng.pick([-3, -2, -1, 1, 2, 3]);
      const rows: { ys: number[]; note?: string }[] = [
        { ys: xs.map((x) => k * x) },
        {
          ys: xs.map((x) => x + plus),
          note: md`Here \(y\) is always ${plus} **more than** \(x\). A proportional relationship **multiplies** \(x\) by the same number.`,
        },
        {
          ys: xs.map((x) => m * x + b),
          note: md`Here \(y\) is ${m} times \(x\), **plus ${b}**. The extra ${b} makes the ratios \(\tfrac{y}{x}\) different.`,
        },
        {
          ys: xs.map((x, i) => off * x + (i === 2 ? slip : 0)),
          note: md`The first two columns have a ratio of ${off}, but the last one doesn't: \(${off} \times ${xs[2]} = ${off * xs[2]}\), not ${off * xs[2] + slip}. Check every column.`,
        },
      ];
      if (new Set(rows.map((r) => r.ys.join())).size !== 4) continue;
      const shuffled = rng.shuffle(rows);
      const names = ["P", "Q", "R", "S"].map((n) => `Row ${n}`);
      const right = shuffled.findIndex((r) => !r.note);
      const notes: Partial<Record<Letter, string>> = {};
      shuffled.forEach((r, i) => {
        if (r.note) notes[LETTERS[i]!] = r.note;
      });
      return {
        standard: "NC.7.RP.2",
        type: "mc",
        calculator: false,
        difficulty: 2,
        prompt: md`Each row of the table gives different \(y\)-values for the same \(x\)-values.

${table([[md`\(x\)`, ...xs], ...shuffled.map((r, i) => [names[i]!, ...r.ys])])}

Which row shows \(y\)-values that are proportional to \(x\)?`,
        choices: names,
        answer: LETTERS[right]!,
        distractorNotes: notes,
        explanation: md`Divide \(y\) by \(x\) in every column. In ${names[right]!}, ${xs.map((x) => md`\(${k * x} \div ${x} = ${k}\)`).join(", ")}. The ratio is always ${k}, so ${names[right]!} is proportional.`,
      };
    }
  },
};

/** Table → equation y = kx. The equations are in random order. DOK 2. */
export const equationFromTable: Generator = {
  id: "7.RP.2:equation-from-table",
  standard: "NC.7.RP.2",
  make(rng) {
    for (;;) {
      const k = rng.pick<Frac>([[1, 2], [1, 3], [1, 4], [3, 2], [5, 2], [2, 3], [3, 4], ...WHOLE_RATES, [11, 1]]);
      const xs = rng.pick(X_VALUES).map((x) => x * k[1]);
      const ys = xs.map((x) => (x * k[0]) / k[1]);
      const add = ys[0]! - xs[0]!;
      const step = ys[1]! - ys[0]!;
      if (step === 1) continue;
      const eq = (f: Frac) => md`\(y = ${improper(f)}x\)`;
      const [first, ...rest] = rng.shuffle([0, 1, 2, 3]);
      const distractors = [
        {
          text: eq([k[1], k[0]]),
          note: md`This divides \(x\) by \(y\). The constant of proportionality is \(\tfrac{y}{x}\).`,
        },
        {
          text: md`\(y = x ${add < 0 ? "-" : "+"} ${Math.abs(add)}\)`,
          note: md`This works for the first column, but not the second: \(${xs[1]!} ${add < 0 ? "-" : "+"} ${Math.abs(add)} = ${xs[1]! + add}\), not ${ys[1]!}.`,
        },
        {
          text: eq([step, 1]),
          note: md`${step} is how much \(y\) goes up from the first column to the second. Divide \(y\) by \(x\) instead.`,
        },
      ];
      if (new Set([eq(k), ...distractors.map((d) => d.text)]).size !== 4) continue;
      return {
        standard: "NC.7.RP.2",
        type: "mc",
        calculator: false,
        difficulty: 2,
        prompt: md`The table shows a proportional relationship.

${table([[md`\(x\)`, ...xs], [md`\(y\)`, ...ys]])}

Which equation represents the relationship?`,
        ...mcFields(
          { text: eq(k), key: first! },
          distractors.map((d, i) => ({ ...d, key: rest[i]! })),
        ),
        explanation: md`Find the constant of proportionality: \(\tfrac{y}{x} = \tfrac{${ys[0]!}}{${xs[0]!}} = ${improper(k)}\). So the equation is ${eq(k)}. Check the second column: \(${improper(k)} \times ${xs[1]!} = ${ys[1]!}\). ✓`,
      };
    }
  },
};

/** A line through (0, 0) and one other point → a missing coordinate. DOK 2. */
export const pointOnLine: Generator = {
  id: "7.RP.2:point-on-line",
  standard: "NC.7.RP.2",
  make(rng) {
    const k = rng.pick([0.5, 1.5, 2, 2.5, 3, 3.5, 4, 5, 6, 7, 8, 9]);
    const a = rng.int(2, 9);
    let c = a;
    while (c === a) c = rng.int(2, 12);
    const b = dec(k * a);
    const d = dec(k * c);
    const findY = rng.next() < 0.5;
    // Tall enough for the line to cross almost the whole grid, with at most 10 rows.
    const yStep = [1, 2, 5, 10].find((s) => (10 * k) / s <= 10)!;
    const graph = fig({
      kind: "plane",
      alt: `A straight line that starts at (0, 0) and goes through (${a}, ${b}).`,
      x: [0, 10],
      y: [0, Math.ceil((10 * k) / yStep) * yStep],
      step: [1, yStep],
      xLabel: "x",
      yLabel: "y",
      lines: [{ through: [[0, 0], [a, k * a]], ray: true }],
      points: [{ at: [a, k * a], label: `(${a}, ${b})`, dir: a < 4 ? "se" : "nw" }],
    });
    return {
      standard: "NC.7.RP.2",
      type: "numeric",
      calculator: false,
      difficulty: 2,
      prompt: md`The graph shows a proportional relationship.

${graph}

${
        findY ? md`What is the value of \(y\) when \(x = ${c}\)?` : md`What is the value of \(x\) when \(y = ${d}\)?`
      }`,
      answer: findY ? d : String(c),
      explanation: md`The line goes through \((${a}, ${b})\). The constant of proportionality is \(\tfrac{y}{x}\): \(${b} \div ${a} = ${dec(k)}\). So \(y = ${dec(k)}x\). ${
        findY
          ? md`When \(x = ${c}\), \(y = ${dec(k)} \times ${c} = ${d}\).`
          : md`When \(y = ${d}\), \(x = ${d} \div ${dec(k)} = ${c}\).`
      }`,
    };
  },
};

export const generators: Generator[] = [
  unitRate,
  useUnitRate,
  constantFromTable,
  whichIsProportional,
  equationFromTable,
  pointOnLine,
];
