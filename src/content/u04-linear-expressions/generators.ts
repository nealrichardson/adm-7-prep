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

/**
 * Like tryMc, but lists the choices in ascending or descending order at random
 * (the real test does both), so the answer's position can't be guessed from
 * the kind of mistake each choice shows.
 */
function tryMcEitherOrder(rng: Rng, correct: Omit<Option, "note">, distractors: Option[]) {
  const dir = rng.next() < 0.5 ? 1 : -1;
  const flip = <T extends { key: number }>(o: T): T => ({ ...o, key: dir * o.key });
  return tryMc(flip(correct), distractors.map(flip));
}

/** k(ax + b) → distribute only, nothing to combine. DOK 1. */
export const distribute: Generator = {
  id: "7.EE.1:distribute",
  standard: "NC.7.EE.1",
  make(rng) {
    for (;;) {
      const k = rng.pick([-6, -5, -4, -3, -2, 2, 3, 4, 5, 6, 7, 8]);
      const a = rng.int(1, 9);
      const b = nonZero(rng, -9, 9);
      const A = k * a;
      const B = k * b;

      const kx = md`(${num(k)})(${linear(a, 0)})`;
      const kb = md`(${num(k)})(${num(b)})`;
      // Third distractor: a sign error when a negative is involved, otherwise adding instead of multiplying.
      const third: Option =
        k < 0 || b < 0
          ? { text: md`\(${linear(A, -B)}\)`, key: key(A, -B), note: md`Watch the sign: \(${kb} = ${num(B)}\).` }
          : {
              text: md`\(${linear(A, k + b)}\)`,
              key: key(A, k + b),
              note: md`This adds \(${k} + ${b}\). Multiply instead: \(${kb} = ${num(B)}\).`,
            };
      const fields = tryMcEitherOrder(rng, { text: md`\(${linear(A, B)}\)`, key: key(A, B) }, [
        {
          text: md`\(${linear(A, b)}\)`,
          key: key(A, b),
          note: md`The number outside multiplies **every** term inside the parentheses, including \(${num(b)}\).`,
        },
        {
          text: md`\(${linear(a, B)}\)`,
          key: key(a, B),
          note: md`The number outside multiplies the \(x\)-term too: \(${kx} = ${linear(A, 0)}\).`,
        },
        third,
      ]);
      if (!fields) continue;
      return {
        standard: "NC.7.EE.1",
        type: "mc",
        calculator: false,
        difficulty: 1,
        prompt: md`Which expression is equivalent to \(${num(k)}(${linear(a, b)})\)?`,
        ...fields,
        explanation: md`Multiply both terms by \(${num(k)}\): \(${kx} = ${linear(A, 0)}\) and \(${kb} = ${num(B)}\). So the answer is \(${linear(A, B)}\).`,
      };
    }
  },
};

/** (ax + b) − (cx + d) with a > c > 0. DOK 1 (d > 0) or 2 (d < 0, a double negative). */
export const subtractExpressions: Generator = {
  id: "7.EE.1:subtract-expressions",
  standard: "NC.7.EE.1",
  make(rng) {
    for (;;) {
      const a = rng.int(2, 9);
      const c = rng.int(1, a - 1);
      const b = nonZero(rng, -9, 9);
      const d = rng.next() < 0.3 ? -rng.int(1, 9) : rng.int(1, 9);
      const A = a - c;
      const B = b - d;
      if (B === 0 || b + d === 0) continue;

      const ax = linear(a, 0);
      const cx = linear(c, 0);
      const flipX = md`\(${ax} - ${cx} = ${linear(A, 0)}\)`;
      const flipD =
        d < 0 ? md`subtracting \(${num(d)}\) means adding ${-d}` : md`the ${d} is subtracted, not added`;
      const distractors: Option[] = [
        {
          text: md`\(${linear(A, b + d)}\)`,
          key: key(A, b + d),
          note: md`The minus sign applies to **both** terms in the second parentheses, so ${flipD}.`,
        },
        {
          text: md`\(${linear(a + c, B)}\)`,
          key: key(a + c, B),
          note: md`The minus sign applies to \(${cx}\) too: ${flipX}.`,
        },
        {
          text: md`\(${linear(a + c, b + d)}\)`,
          key: key(a + c, b + d),
          note: md`This adds the two expressions. The minus sign flips every sign in the second parentheses.`,
        },
        {
          text: md`\(${linear(-A, -B)}\)`,
          key: key(-A, -B),
          note: md`This subtracts in the wrong order. Start with \(${linear(a, b)}\) and take away \(${linear(c, d)}\).`,
        },
      ];
      const fields = tryMcEitherOrder(
        rng,
        { text: md`\(${linear(A, B)}\)`, key: key(A, B) },
        rng.shuffle(distractors).slice(0, 3),
      );
      if (!fields) continue;
      return {
        standard: "NC.7.EE.1",
        type: "mc",
        calculator: false,
        difficulty: d < 0 ? 2 : 1,
        prompt: md`Which expression is equivalent to \((${linear(a, b)}) - (${linear(c, d)})\)?`,
        ...fields,
        explanation: md`Flip every sign in the second parentheses: \(${linear(a, b)} - ${cx} ${d < 0 ? "+" : "-"} ${Math.abs(d)}\). Then combine like terms. \(x\)-terms: ${flipX}. Constants: \(${sum(b, -d)} = ${num(B)}\). So the answer is \(${linear(A, B)}\).`,
      };
    }
  },
};

const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b));

/**
 * Factor the GCF out of gmx + gn. DOK 1. When the GCF is composite, half the
 * problems ask for the ***greatest*** common factor and include a choice that
 * is equivalent but only partly factored.
 */
export const factorGcf: Generator = {
  id: "7.EE.1:factor-gcf",
  standard: "NC.7.EE.1",
  make(rng) {
    for (;;) {
      const g = rng.int(2, 9);
      const m = rng.int(1, 7);
      const n = nonZero(rng, -9, 9);
      if (gcd(m, n) !== 1) continue;
      const P = g * m;
      const Q = g * n;

      const factored = (f: number, p: number, q: number) => ({
        text: md`\(${f}(${linear(p, q)})\)`,
        key: f * 1e6 + key(p, q),
      });
      const smaller = [2, 3].filter((f) => f < g && g % f === 0);
      const askGreatest = smaller.length > 0 && rng.next() < 0.5;

      const mistakes: Option[] = [
        {
          ...factored(g, m, Q),
          note: md`The ${Math.abs(Q)} has to be divided by ${g} too. Expanding this gives \(${linear(P, g * Q)}\).`,
        },
        {
          ...factored(g, P, n),
          note: md`The \(${linear(P, 0)}\) has to be divided by ${g} too. Expanding this gives \(${linear(g * P, Q)}\).`,
        },
        {
          ...factored(g, m, -n),
          note: md`Check the sign by expanding: this gives \(${linear(P, -Q)}\), not \(${linear(P, Q)}\).`,
        },
      ];
      if (m > 1 && m !== g) {
        mistakes.push({
          ...factored(m, g, n),
          note: md`\(${m} \cdot ${linear(g, 0)} = ${linear(P, 0)}\) works, but \(${m} \cdot ${Math.abs(n)} = ${m * Math.abs(n)}\), not ${Math.abs(Q)}.`,
        });
      }
      const distractors = rng.shuffle(mistakes).slice(0, 3);
      if (askGreatest) {
        const f = rng.pick(smaller);
        distractors[0] = {
          ...factored(f, P / f, Q / f),
          note: md`This is equivalent, but ${f} is not the ***greatest*** common factor. The terms inside still share a factor of ${g / f}.`,
        };
      }
      const fields = tryMcEitherOrder(rng, factored(g, m, n), distractors);
      if (!fields) continue;
      const expr = linear(P, Q);
      return {
        standard: "NC.7.EE.1",
        type: "mc",
        calculator: false,
        difficulty: 1,
        prompt: askGreatest
          ? md`Which expression is equivalent to \(${expr}\) and is factored using the ***greatest*** common factor?`
          : md`Which expression is equivalent to \(${expr}\)?`,
        ...fields,
        explanation: md`The greatest common factor of ${P} and ${Math.abs(Q)} is ${g}. \(${linear(P, 0)} = ${g} \cdot ${linear(m, 0)}\) and \(${Math.abs(Q)} = ${g} \cdot ${Math.abs(n)}\), so \(${expr} = ${g}(${linear(m, n)})\). You can check by expanding.`,
      };
    }
  },
};

export const generators: Generator[] = [
  combineLikeTerms,
  distribute,
  distributeAndCombine,
  subtractExpressions,
  factorGcf,
];
