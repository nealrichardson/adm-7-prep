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
      explanation: md`Substitute: \(${num(p)} \cdot ${paren(x)} = ${num(p * x)}\). The top is \(${num(p * x)} ${q === 0 ? "" : qTerm} = ${num(top)}\). Divide: \(${num(top)} \div ${paren(r)} = ${num(value)}\).`,
    };
  },
};

export const generators: Generator[] = [evaluateExpression];
