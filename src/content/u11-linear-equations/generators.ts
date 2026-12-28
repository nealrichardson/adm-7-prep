import type { Generator, Rng } from "../../engine/types";
import { linear, mcFields, md, num } from "../helpers";

const nonZero = (rng: Rng, lo: number, hi: number) => {
  let n = 0;
  while (n === 0) n = rng.int(lo, hi);
  return n;
};

/** "Subtract \(4x\) from both sides" or "Add \(4x\) to both sides", to cancel a term. */
const cancel = (tex: string, negative: boolean) =>
  negative ? md`Add \(${tex}\) to both sides` : md`Subtract \(${tex}\) from both sides`;

/**
 * Steps for ax + b (rel) cx + d with a ≠ c. Moves the smaller x-term, so the
 * coefficient left over is positive (and an inequality never has to be flipped).
 */
function solveSteps(a: number, b: number, c: number, d: number, rel = "="): string {
  const small = Math.min(a, c);
  const k = Math.abs(a - c);
  const xOnLeft = a > c;
  const [withX, other] = xOnLeft ? [b, d] : [d, b];
  const show = (xSide: string, n: number) => (xOnLeft ? md`\(${xSide} ${rel} ${num(n)}\)` : md`\(${num(n)} ${rel} ${xSide}\)`);
  const steps = [`${cancel(linear(Math.abs(small), 0), small < 0)}: ${show(linear(k, withX), other)}.`];
  const right = other - withX;
  if (withX !== 0) steps.push(`${cancel(`${Math.abs(withX)}`, withX < 0)}: ${show(linear(k, 0), right)}.`);
  if (k !== 1) steps.push(`Divide both sides by ${k}: ${show("x", right / k)}.`);
  return steps.join(" ");
}

/** ax + b = cx + d with a whole-number solution. DOK 1. */
export const bothSides: Generator = {
  id: "8.EE.7:both-sides",
  standard: "NC.8.EE.7",
  make(rng) {
    for (;;) {
      const a = nonZero(rng, -9, 9);
      const c = nonZero(rng, -9, 9);
      const b = nonZero(rng, -12, 12);
      const x = nonZero(rng, -9, 9);
      const d = b + (a - c) * x;
      if (a === c || d === 0 || Math.abs(d) > 40) continue;
      return {
        standard: "NC.8.EE.7",
        type: "numeric",
        calculator: false,
        difficulty: 1,
        prompt: md`What is the value of \(x\) in the equation shown below?

\[${linear(a, b)} = ${linear(c, d)}\]`,
        answer: String(x),
        explanation: solveSteps(a, b, c, d),
      };
    }
  },
};

/** k(ax + b) = cx + d, or k(x + b) + mx = cx + d. DOK 2. */
export const distributeThenSolve: Generator = {
  id: "8.EE.7:distribute-then-solve",
  standard: "NC.8.EE.7",
  make(rng) {
    for (;;) {
      const k = rng.pick([-5, -4, -3, -2, 2, 3, 4, 5, 6]);
      const combine = rng.next() < 0.5;
      const a = combine ? 1 : rng.int(1, 4);
      const b = nonZero(rng, -8, 8);
      const m = combine ? nonZero(rng, -6, 6) : 0;
      const c = nonZero(rng, -9, 9);
      const x = nonZero(rng, -8, 8);
      const total = k * a + m;
      const d = total * x + k * b - c * x;
      if (total === 0 || total === c || d === 0 || Math.abs(d) > 50) continue;

      const extra = combine ? ` ${m < 0 ? "-" : "+"} ${linear(Math.abs(m), 0)}` : "";
      const expanded = `${linear(k * a, k * b)}${extra}`;
      const simplify = combine
        ? md` Combine like terms: \(${linear(total, k * b)} = ${linear(c, d)}\).`
        : "";
      return {
        standard: "NC.8.EE.7",
        type: "numeric",
        calculator: false,
        difficulty: 2,
        prompt: md`What is the value of \(x\) in the equation shown below?

\[${num(k)}(${linear(a, b)})${extra} = ${linear(c, d)}\]`,
        answer: String(x),
        explanation: md`Multiply both terms in the parentheses by \(${num(k)}\): \(${expanded} = ${linear(c, d)}\).${simplify} ${solveSteps(total, k * b, c, d)}`,
      };
    }
  },
};

const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b));

/** px + b = qx + d with fraction or decimal coefficients and a whole-number solution. DOK 2. */
export const fractionsAndDecimals: Generator = {
  id: "8.EE.7:fractions-and-decimals",
  standard: "NC.8.EE.7",
  make(rng) {
    const base = { standard: "NC.8.EE.7", type: "numeric", difficulty: 2 } as const;
    /** Appends a constant (given as text without its sign) to an x-term. */
    const plus = (term: string, n: number, shown: string) => `${term} ${n < 0 ? "-" : "+"} ${shown}`;
    for (;;) {
      if (rng.next() < 0.6) {
        const fractions = [[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [1, 6], [5, 6]] as const;
        const [n1, d1] = rng.pick(fractions);
        const [n2, d2] = rng.pick(fractions);
        const lcd = (d1 * d2) / gcd(d1, d2);
        if (lcd > 12) continue;
        const a = (n1 * lcd) / d1;
        const c = (n2 * lcd) / d2;
        const x = lcd * nonZero(rng, -3, 3);
        const b = nonZero(rng, -9, 9);
        const d = b + ((a - c) * x) / lcd;
        if (a === c || d === 0) continue;
        return {
          ...base,
          calculator: false,
          prompt: md`What is the value of \(x\) in the equation shown below?

\[${plus(md`\tfrac{${n1}}{${d1}}x`, b, `${Math.abs(b)}`)} = ${plus(md`\tfrac{${n2}}{${d2}}x`, d, `${Math.abs(d)}`)}\]`,
          answer: String(x),
          explanation: md`${d1 === d2 ? `Both denominators are ${lcd}` : `The least common denominator is ${lcd}`}. Multiply **every** term by ${lcd} to clear the fractions: \(${linear(a, b * lcd)} = ${linear(c, d * lcd)}\). ${solveSteps(a, b * lcd, c, d * lcd)}`,
        };
      }
      // Decimals in tenths: everything below is 10 times the number shown.
      const a = rng.int(1, 49);
      const c = rng.int(1, 49);
      const x = nonZero(rng, -9, 9);
      const b = nonZero(rng, -99, 99);
      const d = b + (a - c) * x;
      if (a === c || a % 10 === 0 || c % 10 === 0 || b % 10 === 0 || d === 0 || Math.abs(d) > 200) continue;
      const tenths = (n: number) => String(Math.abs(n) / 10);
      return {
        ...base,
        calculator: true,
        prompt: md`What is the value of \(x\) in the equation shown below?

\[${plus(`${tenths(a)}x`, b, tenths(b))} = ${plus(`${tenths(c)}x`, d, tenths(d))}\]`,
        answer: String(x),
        explanation: md`Multiply **every** term by 10 to clear the decimals: \(${linear(a, b)} = ${linear(c, d)}\). ${solveSteps(a, b, c, d)}`,
      };
    }
  },
};

const NONE = "no solutions";
const ALL = "infinitely many solutions";
const only = (x: number) => md`exactly one solution, \(x = ${num(x)}\)`;

/** How many solutions does k(ax + b) = cx + d have? DOK 2. */
export const countSolutions: Generator = {
  id: "8.EE.7:count-solutions",
  standard: "NC.8.EE.7",
  make(rng) {
    for (;;) {
      const kind = rng.pick(["none", "one", "all"] as const);
      const k = rng.pick([-4, -3, -2, 2, 3, 4, 5]);
      const a = rng.int(1, 4);
      const b = nonZero(rng, -7, 7);
      const A = k * a;
      const B = k * b;
      const x = kind === "one" && rng.next() < 0.7 ? nonZero(rng, -6, 6) : 0;
      const c = kind === "one" ? nonZero(rng, -9, 9) : A;
      if (kind === "one" && c === A) continue;
      const d =
        kind === "one" ? B + (A - c) * x : kind === "all" ? B : rng.pick([b, -B, B + nonZero(rng, -5, 5)]);
      if (d === 0 || Math.abs(d) > 45) continue;

      const after = md`\(${linear(A, B)} = ${linear(c, d)}\)`;
      const [p, q, r, s] = rng.shuffle([0, 1, 2, 3]) as [number, number, number, number];
      const fields =
        kind === "none"
          ? mcFields({ text: NONE, key: p }, [
              { text: only(0), key: q, note: md`Try it: \(x = 0\) gives \(${num(B)} = ${num(d)}\), which is false.` },
              {
                text: only(d - B),
                key: r,
                note: md`The \(x\)-terms cancel, so there is no \(x\) left to equal \(${num(d - B)}\).`,
              },
              {
                text: ALL,
                key: s,
                note: md`The \(x\)-terms match, but the constants don't: \(${num(B)} = ${num(d)}\) is never true.`,
              },
            ])
          : kind === "all"
            ? mcFields({ text: ALL, key: p }, [
                {
                  text: NONE,
                  key: q,
                  note: md`There would be no solutions if you ended with a ***false*** statement. \(${num(B)} = ${num(B)}\) is true.`,
                },
                { text: only(0), key: r, note: md`\(x = 0\) works, but it is not the only number that does.` },
                { text: only(1), key: s, note: md`\(x = 1\) works, but it is not the only number that does.` },
              ])
            : mcFields({ text: only(x), key: p }, [
                {
                  text: NONE,
                  key: q,
                  note:
                    x === 0
                      ? md`0 is a number like any other. \(x = 0\) makes the equation true, so it is a solution.`
                      : md`The \(x\)-terms don't cancel, because \(${num(A)}\) and \(${num(c)}\) are different. So there is one solution.`,
                },
                {
                  text: ALL,
                  key: r,
                  note: md`The \(x\)-terms would have to match on both sides, but \(${num(A)}\) and \(${num(c)}\) are different.`,
                },
                x === 0
                  ? {
                      text: only(A - c),
                      key: s,
                      note: md`This is the coefficient left over. \(${linear(A - c, 0)} = 0\) means \(x = 0\).`,
                    }
                  : { text: only(-x), key: s, note: md`Check the signs. This is the opposite of the solution.` },
              ]);
      const ending =
        kind === "one"
          ? md`The \(x\)-terms are different, so there is one solution. ${solveSteps(A, B, c, d)}`
          : md`The \(x\)-terms are the same on both sides, so they cancel and leave \(${num(B)} = ${num(d)}\). ${
              kind === "none"
                ? "That is never true, so there are no solutions."
                : "That is always true, so every number is a solution."
            }`;
      return {
        standard: "NC.8.EE.7",
        type: "mc",
        calculator: false,
        difficulty: 2,
        prompt: md`How many solutions does the equation shown below have?

\[${num(k)}(${linear(a, b)}) = ${linear(c, d)}\]`,
        ...fields,
        explanation: md`Distribute first: ${after}. ${ending}`,
      };
    }
  },
};

const RELATIONS = {
  "<": { flip: ">", holds: (p: number, q: number) => p < q },
  ">": { flip: "<", holds: (p: number, q: number) => p > q },
  "\\le": { flip: "\\ge", holds: (p: number, q: number) => p <= q },
  "\\ge": { flip: "\\le", holds: (p: number, q: number) => p >= q },
} as const;

/** Solve ax + b < cx + d (or >, ≤, ≥). Wrong choices flip the symbol or the sign. DOK 2. */
export const inequalityBothSides: Generator = {
  id: "8.EE.7:inequality-both-sides",
  standard: "NC.8.EE.7",
  make(rng) {
    for (;;) {
      const a = nonZero(rng, -9, 9);
      const c = nonZero(rng, -9, 9);
      const b = nonZero(rng, -12, 12);
      const v = nonZero(rng, -9, 9);
      const d = b + (a - c) * v;
      const rel = rng.pick(["<", ">", "\\le", "\\ge"] as const);
      if (a === c || d === 0 || Math.abs(d) > 40) continue;

      const { flip, holds } = RELATIONS[rel];
      const right = a > c ? rel : flip;
      const wrong = a > c ? flip : rel;
      const text = (r: string, n: number) => md`\(x ${r} ${num(n)}\)`;
      // Order: both "less than" choices, then both "greater than", each from low to high.
      const key = (r: string, n: number) => (r === "<" || r === "\\le" ? 0 : 100) + n;
      const option = (r: string, n: number) => ({ text: text(r, n), key: key(r, n) });
      const zeroWorks = holds(b, d);
      const testZero = md`Test \(x = 0\) in the original inequality: \(${num(b)} ${rel} ${num(d)}\) is ${zeroWorks ? "true" : "false"}, so 0 should ${zeroWorks ? "" : "***not*** "}be a solution.`;
      const steps = solveSteps(a, b, c, d, rel);
      const readBackward = a > c ? "" : md` That is the same as ${text(right, v)}.`;
      return {
        standard: "NC.8.EE.7",
        type: "mc",
        calculator: false,
        difficulty: 2,
        prompt: md`Which choice is the solution to the inequality shown below?

\[${linear(a, b)} ${rel} ${linear(c, d)}\]`,
        ...mcFields(option(right, v), [
          { ...option(wrong, v), note: md`The symbol points the wrong way. ${testZero}` },
          { ...option(right, -v), note: md`Check your signs. The number should be \(${num(v)}\), not \(${num(-v)}\).` },
          {
            ...option(wrong, -v),
            note: md`The number has the wrong sign and the symbol points the wrong way. The two sides are equal when \(x = ${num(v)}\), not when \(x = ${num(-v)}\).`,
          },
        ]),
        explanation: `${steps}${readBackward}`,
      };
    }
  },
};

export const generators: Generator[] = [
  bothSides,
  distributeThenSolve,
  fractionsAndDecimals,
  countSolutions,
  inequalityBothSides,
];
