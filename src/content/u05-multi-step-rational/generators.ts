import type { Generator, Rng } from "../../engine/types";
import { md, num } from "../helpers";

const nonZero = (rng: Rng, lo: number, hi: number) => {
  let n = 0;
  while (n === 0) n = rng.int(lo, hi);
  return n;
};

/** "(x)" with a raised minus for negatives, for substitution steps. */
const paren = (n: number) => (n < 0 ? `(${num(n)})` : `${n}`);

/** Evaluate an expression with negative integers. DOK 1 (simple) or 2 (fraction form). */
export const evaluateExpression: Generator = {
  id: "7.EE.3:evaluate-expression",
  standard: "NC.7.EE.3",
  make(rng) {
    if (rng.next() < 0.5) {
      // a·x − b(y + c)
      const a = rng.int(2, 6);
      const b = rng.int(2, 5);
      const c = nonZero(rng, -6, 6);
      const x = nonZero(rng, -8, 8);
      const y = nonZero(rng, -8, 8);
      const inner = y + c;
      const value = a * x - b * inner;
      const cTerm = c < 0 ? `- ${-c}` : `+ ${c}`;
      return {
        standard: "NC.7.EE.3",
        type: "numeric",
        calculator: false,
        difficulty: 1,
        prompt: md`What is the value of \(${a}x - ${b}(y ${cTerm})\) when \(x = ${num(x)}\) and \(y = ${num(y)}\)?`,
        answer: String(value),
        explanation: md`Substitute in parentheses: \(${a}${`(${num(x)})`} - ${b}(${paren(y)} ${cTerm})\). Inside the parentheses first: \(${paren(y)} ${cTerm} = ${num(inner)}\). Multiply: \(${a} \cdot ${paren(x)} = ${num(a * x)}\) and \(${b} \cdot ${paren(inner)} = ${num(b * inner)}\). Then \(${num(a * x)} - ${paren(b * inner)} = ${num(value)}\).`,
      };
    }
    // (p·x + q) / r, built so the result is a whole number
    const p = nonZero(rng, -5, 5);
    const x = nonZero(rng, -6, 6);
    const r = rng.pick([2, 3, 4, 5, -2, -3]);
    const value = nonZero(rng, -7, 7);
    const q = value * r - p * x;
    const top = p * x + q;
    const qTerm = q < 0 ? `- ${-q}` : `+ ${q}`;
    const pText = p === 1 ? "" : p === -1 ? "\\ng " : num(p);
    return {
      standard: "NC.7.EE.3",
      type: "numeric",
      calculator: false,
      difficulty: 2,
      prompt: md`What is the value of \(\dfrac{${pText}x ${q === 0 ? "" : qTerm}}{${num(r)}}\) when \(x = ${num(x)}\)?`,
      answer: String(value),
      explanation: md`Substitute: \(${num(p)} \cdot ${paren(x)} = ${num(p * x)}\). ${q === 0 ? "" : md`The top is \(${num(p * x)} ${qTerm} = ${num(top)}\). `}Divide: \(${num(top)} \div ${paren(r)} = ${num(value)}\).`,
    };
  },
};

/** A fraction or percent of a whole number, built so the result is whole. DOK 1. */
export const partOfNumber: Generator = {
  id: "7.EE.3:part-of-number",
  standard: "NC.7.EE.3",
  make(rng) {
    const base = { standard: "NC.7.EE.3", type: "numeric", calculator: false, difficulty: 1 } as const;
    if (rng.next() < 0.5) {
      const percent = rng.pick([5, 10, 15, 20, 25, 30, 35, 40, 45, 60, 65, 70, 75, 80, 85, 90]);
      const whole = 20 * rng.int(1, 12);
      const value = (percent * whole) / 100;
      return {
        ...base,
        prompt: md`What is ${percent}% of ${whole}?`,
        answer: String(value),
        explanation: md`"Of" means multiply. \(${percent}\% = ${percent / 100}\), so \(${percent / 100} \times ${whole} = ${value}\).`,
      };
    }
    const [n, d] = rng.pick([[1, 3], [2, 3], [3, 4], [2, 5], [3, 5], [4, 5], [5, 6], [3, 8], [5, 8], [7, 8]] as const);
    const unitPart = rng.int(3, 15);
    const whole = d * unitPart;
    const value = n * unitPart;
    return {
      ...base,
      prompt: md`What is \(\tfrac{${n}}{${d}}\) of ${whole}?`,
      answer: String(value),
      explanation: md`"Of" means multiply. \(${whole} \div ${d} = ${unitPart}\)${n === 1 ? "." : md`, and \(${unitPart} \times ${n} = ${value}\).`}`,
    };
  },
};

/** Percent off, then sales tax on the sale price. The total always comes out to whole cents. DOK 2. */
export const discountThenTax: Generator = {
  id: "7.EE.3:discount-then-tax",
  standard: "NC.7.EE.3",
  make(rng) {
    // Each item with a realistic price range, in steps of $20.
    const [item, lo, hi] = rng.pick([
      ["pair of skates", 2, 8],
      ["tent", 3, 10],
      ["desk", 4, 10],
      ["coat", 2, 8],
      ["backpack", 2, 4],
      ["lamp", 2, 4],
    ] as const);
    const price = 20 * rng.int(lo, hi);
    const off = rng.pick([10, 15, 20, 25, 30, 35, 40]);
    const tax = rng.pick([5, 6, 7, 8]);
    const sale = (price * (100 - off)) / 100; // whole dollars: price is a multiple of 20, off of 5
    const total = ((sale * (100 + tax)) / 100).toFixed(2);
    return {
      standard: "NC.7.EE.3",
      type: "numeric",
      calculator: true,
      difficulty: 2,
      prompt: md`A ${item} costs $${price}. It is on sale for ${off}% off. Sales tax of ${tax}% is added to the sale price. What is the total cost, in dollars?`,
      unit: "dollars",
      answer: total,
      explanation: md`${off}% off means you pay ${100 - off}%: \(${price} \times ${(100 - off) / 100} = ${sale}\). Then add ${tax}% tax to the **sale** price: \(${sale} \times ${(100 + tax) / 100} = ${total}\).`,
    };
  },
};

export const generators: Generator[] = [evaluateExpression, partOfNumber, discountThenTax];
