import type { Generator, Problem, Rng } from "../../engine/types";
import { mcFields, md, num } from "../helpers";

/** The exact number n · 10^k, with n a positive integer that isn't a multiple of 10. */
type Sci = { n: number; k: number };

function sci(n: number, k: number): Sci {
  while (n % 10 === 0) {
    n /= 10;
    k++;
  }
  return { n, k };
}

/** The exponent when written in scientific notation. */
const expOf = (s: Sci) => s.k + String(s.n).length - 1;
const shift = (s: Sci, by: number): Sci => ({ n: s.n, k: s.k + by });
const times = (a: Sci, b: Sci) => sci(a.n * b.n, a.k + b.k);
const toNumber = (s: Sci) => Number(`${s.n}e${s.k}`);
const same = (a: Sci, b: Sci) => a.n === b.n && a.k === b.k;
/** The number between 1 and 10 in front of the power of 10. */
const coefficient = (s: Sci) => shift(s, -expOf(s));

/** a + b or a − b. Null unless the result is positive. */
function combine(a: Sci, b: Sci, op: "+" | "-"): Sci | null {
  const k = Math.min(a.k, b.k);
  const x = a.n * 10 ** (a.k - k);
  const y = b.n * 10 ** (b.k - k);
  const n = op === "+" ? x + y : x - y;
  return n > 0 ? sci(n, k) : null;
}

/** In standard form, built from digits so there is no rounding. */
function plain({ n, k }: Sci): string {
  const d = String(n);
  if (k >= 0) return d + "0".repeat(k);
  if (-k < d.length) return `${d.slice(0, k)}.${d.slice(k)}`;
  return `0.${"0".repeat(-k - d.length)}${d}`;
}

const withCommas = (s: string) => s.replace(/^\d+/, (w) => w.replace(/\B(?=(\d{3})+$)/g, "{,}"));

/** Standard form as LaTeX, with commas. */
const std = (s: Sci) => withCommas(plain(s));
const pow = (e: number) => `10^{${num(e)}}`;
const tex = (s: Sci) => md`${plain(coefficient(s))} \times ${pow(expOf(s))}`;
/** "(⁻3)" for a negative number that follows an operation sign. */
const paren = (n: number) => (n < 0 ? `(${num(n)})` : `${n}`);

/** A coefficient that is easy to work with by hand. */
const easyCoefficient = (rng: Rng): Sci =>
  rng.next() < 0.6 ? sci(rng.int(2, 9), 0) : sci(rng.pick([11, 12, 15, 21, 24, 25, 32, 35, 45]), -1);

const nonZero = (rng: Rng, lo: number, hi: number) => {
  let n = 0;
  while (n === 0) n = rng.int(lo, hi);
  return n;
};

/** Sometimes show one of the numbers in standard form. Returns the text for each, and a first step. */
function show(rng: Rng, a: Sci, b: Sci) {
  const texts = [tex(a), tex(b)];
  let step = "";
  const which = rng.int(0, 1);
  const s = [a, b][which]!;
  if (rng.next() < 0.25 && expOf(s) >= -4 && expOf(s) <= 6) {
    texts[which] = std(s);
    step = md`Rewrite \(${std(s)}\) as \(${tex(s)}\). `;
  }
  return { a: texts[0]!, b: texts[1]!, step };
}

type Mistake = { value: Sci; note: string };

/**
 * Four choices in numeric order, `nBelow` of them smaller than the answer.
 * They are listed up or down at random, so if half of the calls ask for 0 or 3
 * and half for 1 or 2, the answer is in each position equally often.
 * Returns null if the mistakes can't fill the choices.
 */
function tryMc(rng: Rng, answer: Sci, mistakes: Mistake[], nBelow: number) {
  const x = toNumber(answer);
  const pool: Mistake[] = [];
  for (const m of rng.shuffle(mistakes)) {
    if (expOf(m.value) !== 0 && !same(m.value, answer) && !pool.some((p) => same(p.value, m.value))) pool.push(m);
  }
  const below = pool.filter((m) => toNumber(m.value) < x);
  const above = pool.filter((m) => toNumber(m.value) > x);
  if (below.length < nBelow || above.length < 3 - nBelow) return null;
  const direction = rng.pick([1, -1]);
  const key = (s: Sci) => direction * toNumber(s);
  return mcFields(
    { text: md`\(${tex(answer)}\)`, key: key(answer) },
    [...below.slice(0, nBelow), ...above.slice(0, 3 - nBelow)].map((m) => ({
      text: md`\(${tex(m.value)}\)`,
      note: m.note,
      key: key(m.value),
    })),
  );
}

const base = { standard: "NC.8.EE.4", calculator: false } as const;

/** (a × 10^m)(b × 10^n). DOK 1, or 2 when the coefficient or a negative exponent needs care. */
export const multiply: Generator = {
  id: "8.EE.4:multiply",
  standard: "NC.8.EE.4",
  make(rng) {
    const simple = rng.next() < 0.35; // positive exponents, and nothing to adjust
    const nBelow = rng.pick(simple ? [1, 2, 3, 3] : [0, 1, 2, 3]);
    for (;;) {
      const ca = easyCoefficient(rng);
      const cb = sci(rng.int(2, 9), 0);
      const m = simple ? rng.int(2, 8) : nonZero(rng, -6, 9);
      const n = simple ? rng.int(2, 8) : nonZero(rng, -6, 9);
      const product = times(ca, cb);
      const carry = expOf(product); // 1 if the product of the coefficients is 10 or more
      const answer = shift(product, m + n);
      if (m + n === 0 || expOf(answer) === 0 || (simple && carry)) continue;

      const [A, B, P, C] = [ca, cb, product, coefficient(product)].map(plain);
      const addThem = md`\(${num(m)} + ${paren(n)} = ${num(m + n)}\)`;
      const mistakes: Mistake[] = [
        {
          value: shift(product, m * n),
          note: md`This multiplies the exponents. Add them instead: ${addThem}.`,
        },
        {
          value: shift(combine(ca, cb, "+")!, m + n),
          note: md`This adds ${A} and ${B}. Multiply them instead: \(${A} \cdot ${B} = ${P}\).`,
        },
        {
          value: shift(product, m - n),
          note:
            n < 0
              ? md`This loses the negative sign on the exponent \(${num(n)}\). Add the exponents: ${addThem}.`
              : md`This subtracts the exponents. When you multiply, add them: ${addThem}.`,
        },
      ];
      if (carry) {
        mistakes.push(
          {
            value: shift(answer, -1),
            note: md`\(${A} \cdot ${B}\) is ${P}, not ${C}. Changing ${P} to ${C} means the exponent has to go up by 1.`,
          },
          {
            value: shift(answer, -2),
            note: md`The exponent goes the wrong way. Changing ${P} to ${C} means **adding** 1 to the exponent.`,
          },
          {
            value: shift(answer, 1),
            note: md`The decimal point moves only **one** place from ${P} to ${C}, so the exponent goes up by 1, not 2.`,
          },
        );
      } else {
        const note = md`${P} is already between 1 and 10, so the exponent is just the sum: ${addThem}.`;
        mistakes.push({ value: shift(answer, 1), note }, { value: shift(answer, -1), note });
      }
      const fields = tryMc(rng, answer, mistakes, nBelow);
      if (!fields) continue;
      const shown = show(rng, shift(ca, m), shift(cb, n));
      const finish = carry
        ? md`That gives \(${P} \times ${pow(m + n)}\). Since \(${P} = ${C} \times 10^1\), the answer is \(${tex(answer)}\).`
        : md`The answer is \(${tex(answer)}\).`;
      return {
        ...base,
        type: "mc",
        difficulty: carry || m < 0 || n < 0 || shown.step ? 2 : 1,
        prompt: md`Which expression is equivalent to \((${shown.a})(${shown.b})\)?`,
        ...fields,
        explanation: md`${shown.step}Multiply the coefficients: \(${A} \cdot ${B} = ${P}\). Add the exponents: ${addThem}. ${finish}`,
      };
    }
  },
};

/** (a × 10^m) ÷ (b × 10^n), built from an easy quotient. DOK 1, or 2 when it needs care. */
export const divide: Generator = {
  id: "8.EE.4:divide",
  standard: "NC.8.EE.4",
  make(rng) {
    const simple = rng.next() < 0.35; // positive exponents, and nothing to adjust
    const nBelow = rng.pick(simple ? [0, 0, 1, 2] : [0, 1, 2, 3]);
    for (;;) {
      const c = easyCoefficient(rng);
      const cb = sci(rng.int(2, 9), 0);
      const ca = coefficient(times(c, cb));
      const borrow = expOf(times(c, cb)); // 1 if a ÷ b is less than 1
      const quotient = shift(c, -borrow);
      const m = simple ? rng.int(4, 12) : nonZero(rng, -5, 9);
      const n = simple ? rng.int(2, m - 1) : nonZero(rng, -5, 7);
      const answer = shift(quotient, m - n);
      if (m === n || expOf(answer) === 0 || (simple && borrow)) continue;

      const [A, B, Q, C] = [ca, cb, quotient, c].map(plain);
      const subtractThem = md`\(${num(m)} - ${paren(n)} = ${num(m - n)}\)`;
      const mistakes: Mistake[] = [
        {
          value: shift(quotient, m + n),
          note:
            n < 0
              ? md`Subtracting \(${num(n)}\) means adding ${-n}: ${subtractThem}.`
              : md`This adds the exponents. When you divide, subtract them: ${subtractThem}.`,
        },
        {
          value: shift(quotient, n - m),
          note: md`This subtracts the exponents in the wrong order. It's top minus bottom: ${subtractThem}.`,
        },
        {
          value: shift(times(ca, cb), m - n),
          note: md`This multiplies ${A} and ${B}. Divide them instead: \(${A} \div ${B} = ${Q}\).`,
        },
      ];
      const minus = combine(ca, cb, "-");
      if (minus) {
        mistakes.push({
          value: shift(minus, m - n),
          note: md`This subtracts ${B} from ${A}. Divide them instead: \(${A} \div ${B} = ${Q}\).`,
        });
      }
      if (n > 1 && m % n === 0) {
        mistakes.push({
          value: shift(quotient, m / n),
          note: md`This divides the exponents. Subtract them instead: ${subtractThem}.`,
        });
      }
      if (borrow) {
        mistakes.push(
          {
            value: shift(answer, 1),
            note: md`\(${A} \div ${B}\) is ${Q}, not ${C}. Changing ${Q} to ${C} means the exponent has to go down by 1.`,
          },
          {
            value: shift(answer, 2),
            note: md`The exponent goes the wrong way. Changing ${Q} to ${C} means **subtracting** 1 from the exponent.`,
          },
        );
      } else {
        mistakes.push({
          value: shift(answer, -1),
          note: md`${Q} is already between 1 and 10, so the exponent is just the difference: ${subtractThem}.`,
        });
      }
      const fields = tryMc(rng, answer, mistakes, nBelow);
      if (!fields) continue;
      const shown = show(rng, shift(ca, m), shift(cb, n));
      const finish = borrow
        ? md`That gives \(${Q} \times ${pow(m - n)}\). Since \(${Q} = ${C} \times 10^{\ng 1}\), the answer is \(${tex(answer)}\).`
        : md`The answer is \(${tex(answer)}\).`;
      return {
        ...base,
        type: "mc",
        difficulty: borrow || m < 0 || n < 0 || shown.step ? 2 : 1,
        prompt: md`Which expression is equivalent to \(\dfrac{${shown.a}}{${shown.b}}\)?`,
        ...fields,
        explanation: md`${shown.step}Divide the coefficients: \(${A} \div ${B} = ${Q}\). Subtract the exponents: ${subtractThem}. ${finish}`,
      };
    }
  },
};

/**
 * (a × 10^m) ± (b × 10^n), where the first power is 0, 1 or 2 larger. Half ask
 * for the missing coefficient, half are multiple choice. DOK 1 if the powers match.
 */
export const addSubtract: Generator = {
  id: "8.EE.4:add-subtract",
  standard: "NC.8.EE.4",
  make(rng) {
    const numeric = rng.next() < 0.5;
    const nBelow = rng.int(0, 3);
    for (;;) {
      const gap = rng.pick([0, 0, 1, 1, 1, 2]);
      const m = nonZero(rng, -4, 9);
      const n = m - gap;
      if (n === 0) continue;
      const ca = rng.next() < 0.5 ? sci(rng.int(2, 9), 0) : sci(rng.int(12, 98), -1);
      const cb = gap === 2 || rng.next() < 0.6 ? sci(rng.int(2, 9), 0) : sci(rng.int(12, 98), -1);
      const op = rng.pick(["+", "-"] as const);
      const matched = shift(cb, -gap); // b × 10^n = matched × 10^m
      const total = combine(ca, matched, op);
      if (!total) continue;
      const answer = shift(total, m);
      if (expOf(answer) === 0) continue;

      const [A, B, M, T] = [ca, cb, matched, total].map(plain);
      const opWord = op === "+" ? "Add" : "Subtract";
      const matchStep = md`\(${B} \times ${pow(n)} = ${M} \times ${pow(m)}\)`;
      const shown = show(rng, shift(ca, m), shift(cb, n));
      const steps = md`${shown.step}${
        gap === 0 ? "The powers of 10 match." : `Match the powers of 10: ${matchStep}.`
      } ${opWord} the coefficients: \(${A} ${op} ${M} = ${T}\).`;
      const difficulty: Problem["difficulty"] = gap === 0 && !shown.step ? 1 : 2;
      const expression = md`(${shown.a}) ${op} (${shown.b})`.replace(/\((\d[\d{},.]*)\)/g, "$1");

      if (numeric) {
        if (expOf(total) !== 0) continue;
        return {
          ...base,
          type: "numeric",
          difficulty,
          prompt: md`The ${op === "+" ? "sum" : "difference"} \(${expression}\) can be written in the form \(n \times ${pow(m)}\). What is the value of \(n\)?`,
          answer: T!,
          explanation: md`${steps} So \(n = ${T}\).`,
        };
      }

      const mistakes: Mistake[] = [];
      const push = (value: Sci | null, note: string) => {
        if (value) mistakes.push({ value, note });
      };
      const unmatched = combine(ca, cb, op);
      const opposite = combine(ca, matched, op === "+" ? "-" : "+");
      push(
        opposite && shift(opposite, m),
        op === "+" ? md`This subtracts the numbers instead of adding them.` : md`This adds the numbers instead of subtracting them.`,
      );
      push(
        unmatched && shift(unmatched, m + n),
        md`This adds the exponents. When you add or subtract numbers, the power of 10 stays the same.`,
      );
      if (gap === 0) {
        push(
          times(shift(ca, m), shift(cb, n)),
          md`This multiplies the numbers. The question asks you to ${opWord.toLowerCase()} them.`,
        );
      } else {
        const matchFirst = md`Make the powers of 10 match before you ${opWord.toLowerCase()} the coefficients: ${matchStep}.`;
        push(unmatched && shift(unmatched, m), matchFirst);
        push(unmatched && shift(unmatched, n), matchFirst);
        push(
          combine(shift(ca, m), shift(cb, m + gap), op),
          md`The decimal point moves the wrong way. The power gets larger, so the coefficient gets **smaller**: ${matchStep}.`,
        );
        push(shift(total, n), md`After you match the powers, both numbers use \(${pow(m)}\). Keep that power in the answer.`);
      }
      const C = plain(coefficient(total));
      if (expOf(total) !== 0) {
        const change = expOf(total) > 0 ? `up by ${expOf(total)}` : `down by ${-expOf(total)}`;
        push(
          shift(coefficient(total), m),
          md`\(${A} ${op} ${M}\) is ${T}, not ${C}. Changing ${T} to ${C} means the exponent has to go ${change}.`,
        );
      }
      const fields = tryMc(rng, answer, mistakes, nBelow);
      if (!fields) continue;
      const finish =
        expOf(total) === 0
          ? md`The answer is \(${tex(answer)}\).`
          : md`That gives \(${T} \times ${pow(m)}\). In scientific notation, the answer is \(${tex(answer)}\).`;
      return {
        ...base,
        type: "mc",
        difficulty,
        prompt: md`Which expression is equivalent to \(${expression}\)?`,
        ...fields,
        explanation: md`${steps} ${finish}`,
      };
    }
  },
};

/** Read a display such as 4.05E6. DOK 1. */
export const readCalculator: Generator = {
  id: "8.EE.4:read-calculator",
  standard: "NC.8.EE.4",
  make(rng) {
    const c = rng.next() < 0.5 ? sci(rng.int(11, 99), -1) : sci(rng.int(101, 999), -2);
    const e = rng.pick([3, 4, 5, 6, 7, -2, -3, -4, -5]);
    const value = shift(c, e);
    const display = `${plain(c)}E${e < 0 ? "⁻" : ""}${Math.abs(e)}`;
    return {
      ...base,
      type: "numeric",
      calculator: true,
      difficulty: 1,
      prompt: md`A calculator shows ${display}. What number is this in standard form?`,
      answer: plain(value),
      explanation: md`${display} means \(${plain(c)} \times ${pow(e)}\). Move the decimal point ${Math.abs(e)} places to the ${e < 0 ? "left" : "right"}: \(${std(value)}\).`,
    };
  },
};

/** 1 large = 10^power small. */
const UNITS = [
  { what: "distance", large: "kilometer", small: "meter", power: 3 },
  { what: "distance", large: "kilometer", small: "centimeter", power: 5 },
  { what: "distance", large: "kilometer", small: "millimeter", power: 6 },
  { what: "length", large: "meter", small: "millimeter", power: 3 },
  { what: "mass", large: "kilogram", small: "gram", power: 3 },
  { what: "mass", large: "metric ton", small: "gram", power: 6 },
  { what: "mass", large: "kilogram", small: "milligram", power: 6 },
  { what: "volume", large: "liter", small: "milliliter", power: 3 },
] as const;

/** Change to a unit that gives a number from 1 to 1,000. DOK 2. */
export const changeUnits: Generator = {
  id: "8.EE.4:change-units",
  standard: "NC.8.EE.4",
  make(rng) {
    const { what, large, small, power } = rng.pick(UNITS);
    const c = sci(rng.int(11, 99), -1);
    const result = shift(c, rng.int(0, 2));
    const toLarge = rng.next() < 0.5;
    const given = shift(result, toLarge ? power : -power);
    const [from, to] = toLarge ? [small, large] : [large, small];
    const why = toLarge ? `larger than ${from}s, so divide` : `smaller than ${from}s, so multiply`;
    const work = toLarge
      ? md`\dfrac{${tex(given)}}{${pow(power)}}`
      : md`(${tex(given)}) \times ${pow(power)}`;
    return {
      ...base,
      type: "numeric",
      calculator: true,
      difficulty: 2,
      prompt: md`A ${what} is \(${tex(given)}\) ${from}s. What is this ${what} in ${to}s? (1 ${large} = \(${pow(power)}\) ${small}s)`,
      unit: `${to}s`,
      answer: plain(result),
      explanation: md`${to[0]!.toUpperCase()}${to.slice(1)}s are ${why}: \(${work} = ${expOf(result) === 0 ? "" : `${tex(result)} = `}${std(result)}\) ${to}s.`,
    };
  },
};

export const generators: Generator[] = [multiply, divide, addSubtract, readCalculator, changeUnits];
