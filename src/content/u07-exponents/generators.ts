import type { Generator, Rng } from "../../engine/types";
import { mcFields, md, num } from "../helpers";

const STANDARD = "NC.8.EE.1";

const nonZero = (rng: Rng, lo: number, hi: number) => {
  let n = 0;
  while (n === 0) n = rng.int(lo, hi);
  return n;
};

/** "5^{\ng 3}". An exponent of 1 is left off. */
const pow = (base: number, exp: number) => (exp === 1 ? `${base}` : `${base}^{${num(exp)}}`);

/** "(x)" with a raised minus for negatives, for the second number in a sum or product. */
const paren = (n: number) => (n < 0 ? `(${num(n)})` : `${n}`);

/** `value` is only for spotting equal choices. It is a logarithm for the big powers. */
type Choice = { text: string; value: number };
type Distractor = Choice & { note: string };

const log = (base: number, exp: number) => exp * Math.log(base);

/**
 * Build the choices in random order (they are expressions, so there is no
 * numeric order to follow). Returns null if two choices have the same value,
 * and the caller tries other numbers.
 */
function tryMc(rng: Rng, correct: Choice, distractors: Distractor[]) {
  const values = [correct, ...distractors].map((c) => c.value);
  if (values.some((v, i) => values.some((w, j) => j < i && Math.abs(v - w) < 1e-9))) return null;
  const [first, ...rest] = rng.shuffle([0, 1, 2, 3]);
  return mcFields(
    { text: correct.text, key: first! },
    distractors.map((d, i) => ({ text: d.text, note: d.note, key: rest[i]! })),
  );
}

/** "The expression … can be written in the form a^n. What is the value of n?" */
const formPrompt = (expr: string, base: number) =>
  md`The expression \(${expr}\) can be written in the form \(${base}^n\). What is the value of \(n\)?`;

/** a^m · a^n, as multiple choice or "find n". DOK 1. */
export const productOfPowers: Generator = {
  id: "8.EE.1:product-of-powers",
  standard: STANDARD,
  make(rng) {
    const shared = { standard: STANDARD, calculator: false, difficulty: 1 } as const;
    for (;;) {
      const a = rng.int(2, 12);
      if (rng.next() < 0.5) {
        const m = rng.int(1, 9);
        const n = rng.int(2, 9);
        const total = m + n;
        return {
          ...shared,
          type: "numeric",
          prompt: formPrompt(md`${pow(a, m)} \cdot ${pow(a, n)}`, a),
          answer: String(total),
          explanation: md`${m === 1 ? md`${a} is the same as \(${a}^1\). ` : ""}The bases match, so add the exponents: \(${m} + ${n} = ${total}\). The expression is \(${pow(a, total)}\), so \(n = ${total}\).`,
        };
      }
      const m = rng.int(2, 9);
      const n = rng.int(2, 9);
      const total = m + n;
      const fields = tryMc(rng, { text: md`\(${pow(a, total)}\)`, value: log(a, total) }, [
        {
          text: md`\(${pow(a, m * n)}\)`,
          value: log(a, m * n),
          note: md`This multiplies the exponents. Count the factors: there are \(${m} + ${n} = ${total}\) of them.`,
        },
        {
          text: md`\(${pow(a * a, total)}\)`,
          value: log(a * a, total),
          note: md`This multiplies the bases. Each factor is still ${a}, so the base stays ${a}.`,
        },
        {
          text: md`\(${pow(a * a, m * n)}\)`,
          value: log(a * a, m * n),
          note: md`This multiplies the bases and the exponents. Keep the base and add the exponents.`,
        },
      ]);
      if (!fields) continue;
      return {
        ...shared,
        type: "mc",
        prompt: md`Which expression is equivalent to \(${pow(a, m)} \cdot ${pow(a, n)}\)?`,
        ...fields,
        explanation: md`Keep the base and add the exponents: \(${pow(a, m)} \cdot ${pow(a, n)} = ${a}^{${m} + ${n}} = ${pow(a, total)}\).`,
      };
    }
  },
};

/** a^m / a^n with m > n, as multiple choice or "find n". DOK 1. */
export const quotientOfPowers: Generator = {
  id: "8.EE.1:quotient-of-powers",
  standard: STANDARD,
  make(rng) {
    const shared = { standard: STANDARD, calculator: false, difficulty: 1 } as const;
    for (;;) {
      const a = rng.int(2, 12);
      const diff = rng.int(2, 9);
      if (rng.next() < 0.5) {
        const n = rng.int(1, 8);
        const m = n + diff;
        return {
          ...shared,
          type: "numeric",
          prompt: formPrompt(md`\dfrac{${pow(a, m)}}{${pow(a, n)}}`, a),
          answer: String(diff),
          explanation: md`${n === 1 ? md`The ${a} on the bottom is the same as \(${a}^1\). ` : ""}The bases match, so subtract the exponents: \(${m} - ${n} = ${diff}\). The expression is \(${pow(a, diff)}\), so \(n = ${diff}\).`,
        };
      }
      const n = rng.int(2, 8);
      const m = n + diff;
      const divides = m % n === 0;
      const fields = tryMc(rng, { text: md`\(${pow(a, diff)}\)`, value: log(a, diff) }, [
        {
          text: md`\(${pow(a, m + n)}\)`,
          value: log(a, m + n),
          note: md`This adds the exponents. That rule is for multiplying powers.`,
        },
        {
          text: md`\(1^{${diff}}\)`,
          value: 0,
          note: md`This divides the bases. The factors that are left on top are still ${a}, so the base stays ${a}.`,
        },
        divides
          ? {
              text: md`\(${pow(a, m / n)}\)`,
              value: log(a, m / n),
              note: md`This divides the exponents. Subtract them: \(${m} - ${n} = ${diff}\).`,
            }
          : {
              text: md`\(${pow(a, m * n)}\)`,
              value: log(a, m * n),
              note: md`This multiplies the exponents. Subtract them: \(${m} - ${n} = ${diff}\).`,
            },
      ]);
      if (!fields) continue;
      return {
        ...shared,
        type: "mc",
        prompt: md`Which expression is equivalent to \(\dfrac{${pow(a, m)}}{${pow(a, n)}}\)?`,
        ...fields,
        explanation: md`Keep the base and subtract the exponents: \(\dfrac{${pow(a, m)}}{${pow(a, n)}} = ${a}^{${m} - ${n}} = ${pow(a, diff)}\).`,
      };
    }
  },
};

/** [number, small base, exponent]: number = base^exponent. */
const REWRITES = [
  [4, 2, 2],
  [8, 2, 3],
  [16, 2, 4],
  [32, 2, 5],
  [9, 3, 2],
  [27, 3, 3],
  [25, 5, 2],
  [125, 5, 3],
  [36, 6, 2],
  [49, 7, 2],
  [100, 10, 2],
  [1000, 10, 3],
] as const;

/** (a^m)^n as multiple choice (DOK 1), or 8^5 = 2^n (DOK 2). */
export const powerOfPower: Generator = {
  id: "8.EE.1:power-of-a-power",
  standard: STANDARD,
  make(rng) {
    const shared = { standard: STANDARD, calculator: false } as const;
    for (;;) {
      if (rng.next() < 0.4) {
        const [big, a, k] = rng.pick(REWRITES);
        const n = rng.int(2, 9);
        return {
          ...shared,
          type: "numeric",
          difficulty: 2,
          prompt: formPrompt(pow(big, n), a),
          answer: String(k * n),
          explanation: md`Write ${big} as a power of ${a}: \(${big} = ${pow(a, k)}\). Then multiply the exponents: \(${pow(big, n)} = (${pow(a, k)})^{${n}} = ${a}^{${k} \cdot ${n}} = ${pow(a, k * n)}\). So \(n = ${k * n}\).`,
        };
      }
      const a = rng.int(2, 12);
      const m = rng.int(2, 9);
      const n = rng.int(2, 6);
      const fields = tryMc(rng, { text: md`\(${pow(a, m * n)}\)`, value: log(a, m * n) }, [
        {
          text: md`\(${pow(a, m + n)}\)`,
          value: log(a, m + n),
          note: md`This adds the exponents. There are ${n} **groups** of ${m} factors, so multiply: \(${m} \cdot ${n} = ${m * n}\).`,
        },
        {
          text: md`\(${pow(a * n, m)}\)`,
          value: log(a * n, m),
          note: md`This multiplies the base by ${n}. The base stays ${a}.`,
        },
        {
          text: md`\(${n} \cdot ${pow(a, m)}\)`,
          value: Math.log(n) + log(a, m),
          note: md`This multiplies \(${pow(a, m)}\) by ${n}. The exponent ${n} means \(${pow(a, m)}\) is a **factor** ${n} times.`,
        },
      ]);
      if (!fields) continue;
      return {
        ...shared,
        type: "mc",
        difficulty: 1,
        prompt: md`Which expression is equivalent to \((${pow(a, m)})^{${n}}\)?`,
        ...fields,
        explanation: md`This is ${n} groups of ${m} factors, so multiply the exponents: \((${pow(a, m)})^{${n}} = ${a}^{${m} \cdot ${n}} = ${pow(a, m * n)}\).`,
      };
    }
  },
};

/** The largest exponent for each base that keeps the value easy to work out by hand. */
const EASY_POWERS = [
  [2, 6],
  [3, 4],
  [4, 3],
  [5, 3],
  [6, 2],
  [7, 2],
  [8, 2],
  [9, 2],
  [10, 4],
  [11, 2],
  [12, 2],
] as const;

/** Values with zero and negative exponents, and switching between a^-n and 1/a^n. DOK 1. */
export const zeroNegative: Generator = {
  id: "8.EE.1:zero-negative-exponents",
  standard: STANDARD,
  make(rng) {
    const shared = { standard: STANDARD, calculator: false, difficulty: 1 } as const;
    const kind = rng.next();
    if (kind < 0.5) {
      // a^-n, half the time multiplied by some b^0
      const [a, most] = rng.pick(EASY_POWERS);
      const n = rng.int(1, most);
      const value = a ** n;
      const steps = n === 1 ? md`\dfrac{1}{${a}}` : md`\dfrac{1}{${pow(a, n)}} = \dfrac{1}{${value}}`;
      if (kind < 0.25) {
        return {
          ...shared,
          type: "numeric",
          prompt: md`What is the value of \(${pow(a, -n)}\)?`,
          answer: `1/${value}`,
          explanation: md`A negative exponent means 1 over the power with a positive exponent: \(${pow(a, -n)} = ${steps}\).`,
        };
      }
      const b = rng.int(2, 20);
      return {
        ...shared,
        type: "numeric",
        prompt: md`What is the value of \(${pow(b, 0)} \cdot ${pow(a, -n)}\)?`,
        answer: `1/${value}`,
        explanation: md`A zero exponent gives 1, so \(${pow(b, 0)} = 1\). A negative exponent means 1 over the power: \(${pow(a, -n)} = ${steps}\). So the value is \(1 \cdot \dfrac{1}{${value}} = \dfrac{1}{${value}}\).`,
      };
    }
    for (;;) {
      const a = rng.int(2, 12);
      const n = rng.int(2, 9);
      const negative = { text: md`\(${pow(a, -n)}\)`, value: a ** -n };
      const fraction = { text: md`\(\dfrac{1}{${pow(a, n)}}\)`, value: a ** -n };
      const product: Distractor = {
        text: md`\(${num(-a * n)}\)`,
        value: -a * n,
        note: md`This multiplies ${a} by \(${num(-n)}\). An exponent isn't multiplication by that number.`,
      };
      const toFraction = kind < 0.75;
      const swapNote = md`This swaps the base and the exponent. The base is ${a}.`;
      const fields = toFraction
        ? tryChoices(rng, fraction, [
            product,
            { text: md`\(\dfrac{1}{${pow(n, a)}}\)`, value: n ** -a, note: swapNote },
            {
              text: md`\((${num(-a)})^{${n}}\)`,
              value: (-a) ** n,
              note: md`The negative is on the exponent, not on the base. It means 1 over the power.`,
            },
          ])
        : tryChoices(rng, negative, [
            product,
            { text: md`\(${pow(n, -a)}\)`, value: n ** -a, note: swapNote },
            {
              text: md`\((${num(-a)})^{${n}}\)`,
              value: (-a) ** n,
              note: md`The negative goes on the exponent, not on the base.`,
            },
          ]);
      if (!fields) continue;
      return {
        ...shared,
        type: "mc",
        prompt: md`Which expression is equivalent to ${toFraction ? negative.text : fraction.text}?`,
        ...fields,
        explanation: md`A negative exponent means 1 over the power with a positive exponent: \(${pow(a, -n)} = \dfrac{1}{${pow(a, n)}}\).`,
      };
    }
  },
};

/** tryMc for small fractions, whose equal values are better compared as ratios. */
function tryChoices(rng: Rng, correct: Choice, distractors: Distractor[]) {
  const scaled = <T extends Choice>(c: T): T => ({ ...c, value: Math.sign(c.value) * (100 + Math.log(Math.abs(c.value))) });
  return tryMc(rng, scaled(correct), distractors.map(scaled));
}

/** One or two rules with at least one negative exponent. Asks for the exponent or, if it is small, the value. DOK 2. */
export const mixedRules: Generator = {
  id: "8.EE.1:mixed-rules",
  standard: STANDARD,
  make(rng) {
    const a = rng.int(2, 10);
    const kind = rng.pick(["product", "quotient", "power", "two-step"] as const);
    let expr: string;
    let steps: string;
    let total: number;
    for (;;) {
      const p = nonZero(rng, -9, 9);
      const q = nonZero(rng, -9, 9);
      const r = nonZero(rng, -6, 6);
      if (kind === "product") {
        total = p + q;
        expr = md`${pow(a, p)} \cdot ${pow(a, q)}`;
        steps = md`To multiply powers, add the exponents: \(${num(p)} + ${paren(q)} = ${num(total)}\).`;
      } else if (kind === "quotient") {
        total = p - q;
        expr = md`\dfrac{${pow(a, p)}}{${pow(a, q)}}`;
        steps = md`To divide powers, subtract the exponents: \(${num(p)} - ${paren(q)} = ${num(total)}\).`;
      } else if (kind === "power") {
        total = p * r;
        expr = md`(${pow(a, p)})^{${num(r)}}`;
        steps = md`For a power raised to a power, multiply the exponents: \(${num(p)} \cdot ${paren(r)} = ${num(total)}\).`;
        if (p === 1 || r === 1) continue;
      } else {
        total = p + q - r;
        expr = md`\dfrac{${pow(a, p)} \cdot ${pow(a, q)}}{${pow(a, r)}}`;
        steps = md`On top, add the exponents: \(${num(p)} + ${paren(q)} = ${num(p + q)}\). Then divide by subtracting the bottom exponent: \(${num(p + q)} - ${paren(r)} = ${num(total)}\).`;
      }
      const used = kind === "power" ? [p, r] : kind === "two-step" ? [p, q, r] : [p, q];
      if (used.some((e) => e < 0) && Math.abs(total) <= 24) break;
    }

    const shared = { standard: STANDARD, type: "numeric", calculator: false, difficulty: 2 } as const;
    const size = a ** Math.abs(total);
    if (size <= 128 && rng.next() < 0.6) {
      const value =
        total === 0
          ? md`\(${pow(a, 0)} = 1\)`
          : total === 1
            ? md`\(${a}^1 = ${a}\)`
            : total > 0
              ? md`\(${pow(a, total)} = ${size}\)`
              : total === -1
                ? md`\(${pow(a, -1)} = \dfrac{1}{${a}}\)`
                : md`\(${pow(a, total)} = \dfrac{1}{${pow(a, -total)}} = \dfrac{1}{${size}}\)`;
      return {
        ...shared,
        prompt: md`What is the value of \(${expr}\)?`,
        answer: total < 0 ? `1/${size}` : `${size}`,
        explanation: md`${steps} So the value is ${value}.`,
      };
    }
    return {
      ...shared,
      prompt: formPrompt(expr, a),
      answer: String(total),
      explanation: md`${steps} So the expression is \(${a}^{${num(total)}}\), and \(n = ${num(total)}\).`,
    };
  },
};

export const generators: Generator[] = [productOfPowers, quotientOfPowers, powerOfPower, zeroNegative, mixedRules];
