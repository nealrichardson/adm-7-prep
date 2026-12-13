import type { Generator, Rng } from "../../engine/types";
import { linear, mcFields, md, num, type Option } from "../helpers";

const nonZero = (rng: Rng, lo: number, hi: number) => {
  let n = 0;
  while (n === 0) n = rng.int(lo, hi);
  return n;
};

/** Sort key so options appear in order of coefficient, then constant. */
const key = (a: number, b: number) => a * 1000 + b;

/** "a + b" as LaTeX with the second number in parentheses if negative. */
const sum = (a: number, b: number) => `${num(a)} + ${b < 0 ? `(${num(b)})` : b}`;

/** " + 4x" / " - x" for appending a term to an expression. */
const xTerm = (c: number) => ` ${c < 0 ? "-" : "+"} ${Math.abs(c) === 1 ? "" : Math.abs(c)}x`;

/** Options must be distinct; returns null on a collision (caller retries). */
function tryMc(correct: Omit<Option, "note">, distractors: Option[]) {
  try {
    return mcFields(correct, distractors);
  } catch {
    return null;
  }
}

/** ax + b − cx + d → combine like terms (the x-term subtracted is the classic sign trap). DOK 1. */
export const combineLikeTerms: Generator = {
  id: "7.EE.1:combine-like-terms",
  standard: "NC.7.EE.1",
  make(rng) {
    for (;;) {
      const a = rng.int(2, 9);
      const b = nonZero(rng, -9, 9);
      const c = -rng.int(1, 8);
      const d = nonZero(rng, -9, 9);
      const A = a + c;
      const B = b + d;
      const signSlip = a - c; // added the subtracted x-term
      if (A === 0 || B === 0 || A + B === 0) continue;

      const fields = tryMc({ text: md`\(${linear(A, B)}\)`, key: key(A, B) }, [
        {
          text: md`\(${linear(signSlip, B)}\)`,
          key: key(signSlip, B),
          note: md`The minus sign belongs to \(${linear(-c, 0)}\), so it is subtracted: \(${a}x - ${linear(-c, 0)} = ${linear(A, 0)}\).`,
        },
        {
          text: md`\(${linear(A, b - d)}\)`,
          key: key(A, b - d),
          note: md`Check the constants: \(${sum(b, d)} = ${num(B)}\).`,
        },
        {
          text: md`\(${linear(A + B, 0)}\)`,
          key: key(A + B, 0),
          note: md`\(x\)-terms and constants aren't like terms, so they can't be combined into one term.`,
        },
      ]);
      if (!fields) continue;
      return {
        standard: "NC.7.EE.1",
        type: "mc",
        calculator: false,
        difficulty: 1,
        prompt: md`Which expression is equivalent to \(${linear(a, b)}${xTerm(c)} ${d < 0 ? "-" : "+"} ${Math.abs(d)}\)?`,
        ...fields,
        explanation: md`Group the like terms. \(x\)-terms: \(${sum(a, c)} = ${num(A)}\). Constants: \(${sum(b, d)} = ${num(B)}\). So the expression is \(${linear(A, B)}\).`,
      };
    }
  },
};

/** k(ax + b) + cx → distribute then combine. DOK 1 (k > 0) or 2 (k < 0). */
export const distributeAndCombine: Generator = {
  id: "7.EE.1:distribute-combine",
  standard: "NC.7.EE.1",
  make(rng) {
    for (;;) {
      const k = rng.pick([-5, -4, -3, -2, 2, 3, 4, 5]);
      const a = rng.int(1, 6);
      const b = nonZero(rng, -7, 7);
      const c = nonZero(rng, -6, 6);
      const A = k * a + c;
      const B = k * b;
      const forgotX = a + c; // didn't multiply the x-term
      if (A === 0 || forgotX === 0) continue;

      const kx = md`(${num(k)})(${linear(a, 0)})`;
      const kb = md`(${num(k)})(${num(b)})`;
      // Third distractor: a sign error when a negative is involved, otherwise adding instead of multiplying.
      const third: Option =
        k < 0 || b < 0
          ? { text: md`\(${linear(A, -B)}\)`, key: key(A, -B), note: md`Watch the sign: \(${kb} = ${num(B)}\).` }
          : {
              text: md`\(${linear(A, k + b)}\)`,
              key: key(A, k + b),
              note: md`Multiply, don't add: \(${kb} = ${num(B)}\).`,
            };
      const fields = tryMc({ text: md`\(${linear(A, B)}\)`, key: key(A, B) }, [
        {
          text: md`\(${linear(A, b)}\)`,
          key: key(A, b),
          note: md`The number outside multiplies **every** term inside the parentheses, including \(${num(b)}\).`,
        },
        {
          text: md`\(${linear(forgotX, B)}\)`,
          key: key(forgotX, B),
          note: md`The number outside multiplies the \(x\)-term too: \(${kx} = ${linear(k * a, 0)}\).`,
        },
        third,
      ]);
      if (!fields) continue;
      return {
        standard: "NC.7.EE.1",
        type: "mc",
        calculator: false,
        difficulty: k < 0 ? 2 : 1,
        prompt: md`Which expression is equivalent to \(${num(k)}(${linear(a, b)})${xTerm(c)}\)?`,
        ...fields,
        explanation: md`Distribute: \(${kx} = ${linear(k * a, 0)}\) and \(${kb} = ${num(B)}\). Then combine the \(x\)-terms: \(${sum(k * a, c)} = ${num(A)}\). The answer is \(${linear(A, B)}\).`,
      };
    }
  },
};

export const generators: Generator[] = [combineLikeTerms, distributeAndCombine];
