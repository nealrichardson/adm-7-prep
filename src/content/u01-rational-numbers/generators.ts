import type { Generator, Rng } from "../../engine/types";
import { mcFields, md, num, type Option } from "../helpers";

const nonZero = (rng: Rng, lo: number, hi: number) => {
  let n = 0;
  while (n === 0) n = rng.int(lo, hi);
  return n;
};

const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b));

/** "(x)" with a raised minus for negatives, for a number that follows an operation. */
const paren = (n: number) => (n < 0 ? `(${num(n)})` : `${n}`);

/** n/d in lowest terms as LaTeX (d > 0). Whole numbers have no denominator. */
function frac(n: number, d: number): string {
  const g = gcd(n, d);
  return rawFrac(n / g, d / g);
}
/** n/d as LaTeX without simplifying. */
function rawFrac(n: number, d: number): string {
  if (d === 1) return num(n);
  return `${n < 0 ? "\\ng " : ""}\\tfrac{${Math.abs(n)}}{${d}}`;
}
const parenText = (n: number, tex: string) => (n < 0 ? `(${tex})` : tex);
/** n/d in lowest terms as a typed answer, like "-7/12". */
function answerFrac(n: number, d: number): string {
  const g = gcd(n, d);
  return d / g === 1 ? `${n / g}` : `${n / g}/${d / g}`;
}

/** The rule for a + b in words, ending in the sum. `show` writes each number. */
function addRule(a: number, b: number, show: (n: number) => string): string {
  const total = show(a + b);
  if (a + b === 0) return md`The numbers are opposites, so the answer is 0.`;
  if (a > 0 && b > 0) return md`The answer is \(${total}\).`;
  if (a < 0 && b < 0)
    return md`Both numbers are negative, so add the sizes and keep the negative sign: \(${total}\).`;
  const [big, small] = Math.abs(a) > Math.abs(b) ? [a, b] : [b, a];
  return md`The signs are different, so subtract the sizes: \(${show(Math.abs(big))} - ${show(Math.abs(small))} = ${show(Math.abs(a + b))}\). The number with the bigger size is ${big < 0 ? "negative" : "positive"}, so the answer is \(${total}\).`;
}

/** Two signed whole numbers, added or subtracted. At least one is negative or the answer is. DOK 1. */
export const addSubtractIntegers: Generator = {
  id: "7.NS.1:add-subtract-integers",
  standard: "NC.7.NS.1",
  make(rng) {
    for (;;) {
      const a = nonZero(rng, -20, 20);
      const b = nonZero(rng, -20, 20);
      const minus = rng.next() < 0.5;
      const second = minus ? -b : b;
      if (a > 0 && b > 0 && a + second >= 0) continue; // no negatives involved
      const show = (n: number) => num(n);
      const rewrite = minus
        ? md`Subtracting \(${num(b)}\) is the same as adding its opposite: \(${num(a)} + ${paren(-b)}\). `
        : "";
      return {
        standard: "NC.7.NS.1",
        type: "numeric",
        calculator: false,
        difficulty: 1,
        prompt: md`What is the value of \(${num(a)} ${minus ? "-" : "+"} ${paren(b)}\)?`,
        answer: String(a + second),
        explanation: rewrite + addRule(a, second, show),
      };
    }
  },
};

/** Two signed fractions with different denominators, added or subtracted. DOK 2. */
export const addSubtractFractions: Generator = {
  id: "7.NS.1:add-subtract-fractions",
  standard: "NC.7.NS.1",
  make(rng) {
    for (;;) {
      const [d1, d2] = rng.shuffle(
        rng.pick([[2, 3], [2, 4], [2, 5], [2, 8], [3, 4], [3, 5], [3, 6], [4, 5], [4, 6], [4, 8], [5, 10]]),
      ) as [number, number];
      const n1 = nonZero(rng, 1 - d1, d1 - 1);
      const n2 = nonZero(rng, 1 - d2, d2 - 1);
      if (gcd(n1, d1) !== 1 || gcd(n2, d2) !== 1) continue;
      if (n1 > 0 && n2 > 0) continue;
      const minus = rng.next() < 0.5;
      const L = (d1 * d2) / gcd(d1, d2);
      const a = (n1 * L) / d1;
      const b = ((minus ? -n2 : n2) * L) / d2;
      const total = a + b;
      const show = (n: number) => rawFrac(n, L);
      const f1 = rawFrac(n1, d1);
      const f2 = parenText(n2, rawFrac(n2, d2));
      const rewrite = minus
        ? md`Subtracting \(${rawFrac(n2, d2)}\) is the same as adding its opposite, \(${rawFrac(-n2, d2)}\). `
        : "";
      const simplify = total !== 0 && gcd(total, L) > 1 ? md` In simplest form, that's \(${frac(total, L)}\).` : "";
      return {
        standard: "NC.7.NS.1",
        type: "numeric",
        calculator: false,
        difficulty: 2,
        prompt: md`What is the value of \(${f1} ${minus ? "-" : "+"} ${f2}\)?`,
        answer: answerFrac(total, L),
        explanation: md`${rewrite}Use the common denominator ${L}: \(${show(a)} + ${parenText(b, show(b))}\). ${addRule(a, b, show)}${simplify}`,
      };
    }
  },
};

/** Distance between two numbers in tenths, at least one negative. DOK 1. */
export const distanceOnNumberLine: Generator = {
  id: "7.NS.1:distance-on-number-line",
  standard: "NC.7.NS.1",
  make(rng) {
    for (;;) {
      const [step, most] = rng.pick([[10, 0], [5, 1], [1, 9]] as const); // whole numbers, halves, or tenths
      const p = (nonZero(rng, -12, 12) * 10 + step * rng.int(0, most)) / 10;
      const q = (nonZero(rng, -12, 12) * 10 + step * rng.int(0, most)) / 10;
      if (p === q || (p > 0 && q > 0)) continue;
      const diff = Math.round((p - q) * 10) / 10;
      return {
        standard: "NC.7.NS.1",
        type: "numeric",
        calculator: false,
        difficulty: 1,
        prompt: md`What is the distance between \(${num(p)}\) and \(${num(q)}\) on a number line?`,
        unit: "units",
        answer: String(Math.abs(diff)),
        explanation: md`Distance is the absolute value of the difference: \(\lvert ${num(p)} - ${paren(q)} \rvert = \lvert ${num(diff)} \rvert = ${Math.abs(diff)}\).`,
      };
    }
  },
};

/** Multiply or divide signed numbers, sometimes with one decimal or three factors. DOK 1. */
export const multiplyDivideSigns: Generator = {
  id: "7.NS.2:multiply-divide-signs",
  standard: "NC.7.NS.2",
  make(rng) {
    const base = { standard: "NC.7.NS.2", type: "numeric", calculator: false, difficulty: 1 } as const;
    const sign = () => (rng.next() < 0.5 ? -1 : 1);
    const form = rng.pick(["product", "quotient", "three"] as const);
    if (form === "three") {
      let f = [0, 0, 0];
      while (!f.some((n) => n < 0)) f = [2, 3, 2].map((_, i) => sign() * rng.int(2, i === 1 ? 9 : 5));
      const value = f[0]! * f[1]! * f[2]!;
      const negatives = f.filter((n) => n < 0).length;
      return {
        ...base,
        prompt: md`What is the value of \((${num(f[0]!)})(${num(f[1]!)})(${num(f[2]!)})\)?`,
        answer: String(value),
        explanation: md`Multiply the sizes: \(${f.map(Math.abs).join(" \\cdot ")} = ${Math.abs(value)}\). There ${negatives === 1 ? "is 1 negative factor" : `are ${negatives} negative factors`}, an ${negatives % 2 ? "odd" : "even"} number, so the product is ${value < 0 ? "negative" : "positive"}: \(${num(value)}\).`,
      };
    }
    let s1 = 1;
    let s2 = 1;
    while (s1 > 0 && s2 > 0) [s1, s2] = [sign(), sign()];
    // The first factor is in tenths a third of the time.
    const scale = rng.next() < 1 / 3 ? 10 : 1;
    const a10 = rng.int(2, 12);
    const b = s2 * rng.int(2, 12);
    const a = (s1 * a10) / scale;
    const product = (s1 * a10 * b) / scale;
    const why = s1 === s2 ? "The signs are the same, so the answer is positive" : "The signs are different, so the answer is negative";
    if (form === "product") {
      return {
        ...base,
        prompt: md`What is the value of \((${num(a)})(${num(b)})\)?`,
        answer: String(product),
        explanation: md`Multiply the sizes: \(${Math.abs(a)} \times ${Math.abs(b)} = ${Math.abs(product)}\). ${why}: \(${num(product)}\).`,
      };
    }
    // b's sign is what the student divides by; the quotient is a.
    const same = (product < 0) === (b < 0);
    return {
      ...base,
      prompt: md`What is the value of \(${num(product)} \div ${paren(b)}\)?`,
      answer: String(a),
      explanation: md`Divide the sizes: \(${Math.abs(product)} \div ${Math.abs(b)} = ${Math.abs(a)}\). ${same ? "The signs are the same, so the answer is positive" : "The signs are different, so the answer is negative"}: \(${num(a)}\).`,
    };
  },
};

/** Multiply or divide two signed fractions. DOK 1 (multiply) or 2 (divide). */
export const multiplyDivideFractions: Generator = {
  id: "7.NS.2:multiply-divide-fractions",
  standard: "NC.7.NS.2",
  make(rng) {
    for (;;) {
      const d1 = rng.int(2, 9);
      const d2 = rng.int(2, 9);
      const n1 = nonZero(rng, -9, 9);
      const n2 = nonZero(rng, -9, 9);
      if (gcd(n1, d1) !== 1 || gcd(n2, d2) !== 1) continue;
      if (n1 > 0 && n2 > 0) continue;
      const divide = rng.next() < 0.5;
      // The fraction actually multiplied by: n2/d2 or its reciprocal, sign on top.
      const m = divide ? Math.sign(n2) * d2 : n2;
      const e = divide ? Math.abs(n2) : d2;
      const top = n1 * m;
      const bottom = d1 * e;
      const f1 = rawFrac(n1, d1);
      const f2 = rawFrac(n2, d2);
      const flipped = rawFrac(m, e);
      const rewrite = divide
        ? md`Dividing by \(${f2}\) is the same as multiplying by its reciprocal, \(${flipped}\): \(${f1} \cdot ${parenText(m, flipped)}\). `
        : "";
      const simplify = gcd(top, bottom) > 1 ? md` In simplest form, that's \(${frac(top, bottom)}\).` : "";
      return {
        standard: "NC.7.NS.2",
        type: "numeric",
        calculator: false,
        difficulty: divide ? 2 : 1,
        prompt: md`What is the value of \(${f1} ${divide ? "\\div" : "\\cdot"} ${parenText(n2, f2)}\)?`,
        answer: answerFrac(top, bottom),
        explanation: md`${rewrite}Multiply the tops and multiply the bottoms. The signs are ${top > 0 ? "the same, so the answer is positive" : "different, so the answer is negative"}: \(${rawFrac(top, bottom)}\).${simplify}`,
      };
    }
  },
};

/** Long division of n by d (both positive): whole part, digits before the loop, digits in the loop. */
function longDivision(n: number, d: number) {
  const digits: number[] = [];
  const seenAt = new Map<number, number>();
  let r = n % d;
  while (r !== 0 && !seenAt.has(r)) {
    seenAt.set(r, digits.length);
    digits.push(Math.floor((r * 10) / d));
    r = (r * 10) % d;
  }
  const start = r === 0 ? digits.length : seenAt.get(r)!;
  return { whole: Math.floor(n / d), lead: digits.slice(0, start).join(""), loop: digits.slice(start).join("") };
}
const decimalTex = (whole: number, lead: string, loop: string) =>
  `${whole}${lead || loop ? "." : ""}${lead}${loop ? `\\overline{${loop}}` : ""}`;

/** Fraction to a terminating or repeating decimal. Choices are in numeric order. DOK 2. */
export const fractionToDecimal: Generator = {
  id: "7.NS.2:fraction-to-decimal",
  standard: "NC.7.NS.2",
  make(rng) {
    // Pick the answer's position first, then a fraction and mistakes that fit it.
    // Otherwise the answer would almost never be the first or last choice.
    const position = rng.int(0, 3);
    for (;;) {
      const d = rng.pick([3, 4, 5, 6, 8, 9, 9, 11, 11, 12, 15, 16, 18, 20, 22, 25, 40]);
      const n = rng.int(1, d - 1);
      if (gcd(n, d) !== 1) continue;
      const negative = rng.next() < 0.5;
      const { lead, loop } = longDivision(n, d);
      const flip = longDivision(d, n);
      const s = negative ? "\\ng " : "";
      const option = (tex: string, key: number, note: string): Option => ({
        text: md`\(${s}${tex}\)`,
        key: negative ? -key : key,
        note,
      });
      const value = n / d;

      const mistakes: Option[] = [
        option(`0.${n}${d}`, Number(`0.${n}${d}`), md`This writes the digits of ${n} and ${d} after a decimal point. Divide instead: \(${n} \div ${d}\).`),
        option(decimalTex(0, `0${lead}`, loop), value / 10, md`The decimal point is one place too far to the left. This is the answer divided by 10.`),
      ];
      const [first, ...others] = lead;
      mistakes.push(
        first
          ? option(decimalTex(Number(first), others.join(""), loop), value * 10, md`The decimal point is one place too far to the right. This is the answer times 10.`)
          : option(decimalTex(Number(loop[0]), "", loop.slice(1) + loop[0]!), value * 10, md`The decimal point is one place too far to the right. This is the answer times 10.`),
      );
      if (n > 1 && flip.loop.length <= 2 && flip.lead.length <= 3)
        mistakes.push(
          option(decimalTex(flip.whole, flip.lead, flip.loop), d / n, md`This divides ${d} by ${n}. Divide the top by the bottom: \(${n} \div ${d}\).`),
        );
      if (loop) {
        const digits = lead + loop;
        mistakes.push(option(`0.${digits}`, Number(`0.${digits}`), md`This stops too soon. The ${loop.length === 1 ? "digit" : "digits"} ${loop} ${loop.length === 1 ? "keeps" : "keep"} repeating forever.`));
        // Bar over every digit when some don't repeat, otherwise over only the last digit.
        // A bar over just a 0 or 9 isn't a real repeating decimal, so skip those (1/11 and 10/11).
        if (digits.length > 1 && (lead || !/[09]$/.test(digits))) {
          const [l, r] = lead ? ["", digits] : [digits.slice(0, -1), digits.slice(-1)];
          const wrong = Number(`0.${l}${r.repeat(12)}`);
          mistakes.push(option(decimalTex(0, l, r), wrong, lead ? md`The bar covers too many digits. Only ${loop} repeats.` : md`The bar covers too few digits. The whole block ${loop} repeats.`));
        }
      } else if (lead.length > 2) {
        mistakes.push(option(`0.${lead.slice(0, 2)}`, Number(`0.${lead.slice(0, 2)}`), md`This leaves off the last ${lead.length === 3 ? "digit" : "digits"}. Keep dividing until the remainder is 0.`));
      }

      const key = negative ? -value : value;
      const shuffled = rng.shuffle(mistakes);
      const distractors = [
        ...shuffled.filter((o) => o.key < key).slice(0, position),
        ...shuffled.filter((o) => o.key > key).slice(0, 3 - position),
      ];
      if (distractors.length < 3) continue;
      const keys = [key, ...distractors.map((o) => o.key)];
      // Two choices with the same value, or too close to tell apart
      if (keys.some((k, i) => keys.slice(i + 1).some((m) => Math.abs(k - m) < 1e-6))) continue;
      const answer = decimalTex(0, lead, loop);
      const signNote = negative ? md` The fraction is negative, so the answer is \(${s}${answer}\).` : "";
      return {
        standard: "NC.7.NS.2",
        type: "mc",
        calculator: false,
        difficulty: 2,
        prompt: md`Which decimal is equivalent to \(${s}\tfrac{${n}}{${d}}\)?`,
        ...mcFields({ text: md`\(${s}${answer}\)`, key }, distractors),
        explanation: loop
          ? md`Divide the top by the bottom: \(${n} \div ${d} = 0.${lead}${loop.repeat(loop.length === 1 ? 3 : 2)}\ldots\) The ${loop.length === 1 ? "digit" : "digits"} ${loop} ${loop.length === 1 ? "repeats" : "repeat"}, so the decimal is \(${answer}\).${signNote}`
          : md`Divide the top by the bottom: \(${n} \div ${d} = ${answer}\). The remainder reaches 0, so the decimal terminates.${signNote}`,
      };
    }
  },
};

/** One product or quotient plus or minus another number. Tests the order and the signs. DOK 1. */
export const orderOfOperations: Generator = {
  id: "7.NS.3:order-of-operations",
  standard: "NC.7.NS.3",
  make(rng) {
    const base = { standard: "NC.7.NS.3", type: "numeric", calculator: false, difficulty: 1 } as const;
    const a = nonZero(rng, -24, 24) / 2; // whole numbers and halves
    const minus = rng.next() < 0.5;
    const op = minus ? "-" : "+";
    let step: string;
    let stepTex: string;
    let part: number;
    if (rng.next() < 0.5) {
      const [p, q] = rng.pick([[1, 2], [3, 2], [1, 3], [2, 3], [4, 3], [1, 4], [3, 4], [5, 4], [2, 5], [3, 5]] as const);
      const k = -rng.int(1, 6);
      part = p * k;
      stepTex = `\\tfrac{${p}}{${q}}(${num(q * k)})`;
      step = "Multiply";
    } else {
      const divisor = rng.pick([-6, -5, -4, -3, -2, 2, 3, 4, 5, 6]);
      part = (divisor > 0 ? -1 : rng.pick([-1, 1])) * rng.int(2, 9); // always at least one negative
      stepTex = `${paren(part * divisor)} \\div ${paren(divisor)}`;
      step = "Divide";
    }
    const value = minus ? a - part : a + part;
    return {
      ...base,
      prompt: md`What is the value of \(${num(a)} ${op} ${stepTex}\)?`,
      answer: String(value),
      explanation: md`${step} first: \(${stepTex.replace(/^\((\\ng \d+)\)/, "$1")} = ${num(part)}\). Then ${minus ? "subtract" : "add"}: \(${num(a)} ${op} ${paren(part)} = ${num(value)}\).`,
    };
  },
};

/** A start value and the same change repeated several times. DOK 2. */
export const changeStory: Generator = {
  id: "7.NS.3:repeated-change",
  standard: "NC.7.NS.3",
  make(rng) {
    const story = rng.pick(["cold", "game", "submarine", "debt"] as const);
    const n = rng.int(3, 8);
    let start: number;
    let change: number;
    let prompt: string;
    let unit: string;
    if (story === "cold") {
      start = rng.int(-6, 12);
      change = -rng.int(2, Math.min(9, Math.floor(30 / n))) / 2; // at most 15 degrees in all
      unit = "°C";
      prompt = md`At sunset, the temperature on a mountain was ${start < 0 ? `⁻${-start}` : start}°C. It dropped ${-change}°C each hour for the next ${n} hours. What was the temperature then, in degrees Celsius?`;
    } else if (story === "game") {
      start = 5 * rng.int(-6, 6);
      change = -5 * rng.int(1, 5);
      unit = "points";
      prompt = md`A player has a score of ${start < 0 ? `⁻${-start}` : start} points in a game. The player loses ${-change} points on each of the next ${n} turns. What is the player's new score, in points?`;
    } else if (story === "submarine") {
      change = rng.int(3, 15) / 2;
      start = -Math.ceil(n * change) - rng.int(1, 40); // stays below the surface
      unit = "meters";
      prompt = md`A submarine is at an elevation of ⁻${-start} meters. It rises ${change} meters each minute for ${n} minutes. What is its new elevation, in meters?`;
    } else {
      change = rng.int(3, 20) / 2;
      start = -Math.ceil(n * change) + rng.int(-20, 10);
      if (start >= 0) start = -1;
      unit = "dollars";
      prompt = md`An account has a balance of ⁻$${-start}. Then $${change.toFixed(2)} is added to the account each week for ${n} weeks. What is the new balance, in dollars?`;
    }
    const total = n * change;
    const value = start + total;
    return {
      standard: "NC.7.NS.3",
      type: "numeric",
      calculator: false,
      difficulty: 2,
      prompt,
      unit,
      answer: String(value),
      explanation: md`Each change is \(${num(change)}\). The total change is \(${n}${change < 0 ? "" : " \\cdot "}${paren(change)} = ${num(total)}\). Add it to the start: \(${num(start)} + ${paren(total)} = ${num(value)}\).`,
    };
  },
};

/** Mean of 4 or 5 signed whole numbers. The mean is a whole number or a half (4), or a tenth (5). DOK 1. */
export const meanOfSigned: Generator = {
  id: "7.NS.3:mean-of-signed-numbers",
  standard: "NC.7.NS.3",
  make(rng) {
    for (;;) {
      const count = rng.pick([4, 5]);
      const list = Array.from({ length: count }, () => nonZero(rng, -12, 12));
      const negatives = list.filter((n) => n < 0).length;
      const sum = list.reduce((a, b) => a + b, 0);
      if (negatives === 0 || negatives === count) continue;
      if (count === 4 && sum % 2 !== 0) continue;
      const mean = sum / count;
      return {
        standard: "NC.7.NS.3",
        type: "numeric",
        calculator: false,
        difficulty: 1,
        prompt: md`What is the mean of these numbers?

\[${list.map(num).join(",\\; ")}\]`,
        answer: String(mean),
        explanation: md`Add the numbers: \(${list.map((n, i) => (i ? paren(n) : num(n))).join(" + ")} = ${num(sum)}\). There are ${count} numbers, so divide by ${count}: \(${num(sum)} \div ${count} = ${num(mean)}\).`,
      };
    }
  },
};

export const generators: Generator[] = [
  addSubtractIntegers,
  addSubtractFractions,
  distanceOnNumberLine,
  multiplyDivideSigns,
  multiplyDivideFractions,
  fractionToDecimal,
  orderOfOperations,
  changeStory,
  meanOfSigned,
];
