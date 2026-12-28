import type { Generator, Rng } from "../../engine/types";
import { mcFields, md, num, type Option } from "../helpers";

const STANDARD = "NC.8.EE.3";

/** d × 10^e as LaTeX, with a raised minus in the exponent. */
const sci = (d: number, e: number) => md`${d} \times 10^{${num(e)}}`;

/** Whole number with commas, built from text so it is exact: (5, 4) → "50,000". */
const withCommas = (digits: string) => digits.replace(/\B(?=(\d{3})+$)/g, ",");

/** digits × 10^e (e is the place of the first digit) in standard form, e.g. ("318", -5) → "0.0000318". */
function standardForm(digits: string, e: number): string {
  if (e < 0) return `0.${"0".repeat(-e - 1)}${digits}`;
  return withCommas(digits.padEnd(e + 1, "0"));
}

const places = (n: number) => `${n} place${n === 1 ? "" : "s"}`;

/** Large numbers: standard form to a power of 10, or back. DOK 1. */
export const largeNumbers: Generator = {
  id: "8.EE.3:large-numbers",
  standard: STANDARD,
  make(rng) {
    const base = { standard: STANDARD, type: "numeric", calculator: false, difficulty: 1 } as const;
    const d = rng.int(1, 9);
    if (rng.next() < 0.4) {
      const e = rng.int(2, 7);
      return {
        ...base,
        prompt: md`What is \(${sci(d, e)}\) written in standard form?`,
        answer: `${d}${"0".repeat(e)}`,
        explanation: md`The exponent ${e} means multiply ${d} by 10, ${e} times. That puts ${e} zeros after the ${d}: ${standardForm(`${d}`, e)}.`,
      };
    }
    const e = rng.int(2, 11);
    const n = standardForm(`${d}`, e);
    return {
      ...base,
      prompt: md`The number ${n} can be written as \(${d} \times 10^n\). What is the value of \(n\)?`,
      answer: String(e),
      explanation: md`There are ${e} zeros after the ${d}, so ${d} is multiplied by 10, ${e} times: \(${sci(d, e)}\). So \(n = ${e}\).`,
    };
  },
};

/** Small numbers: decimal to a negative power of 10, or back. DOK 1. */
export const smallNumbers: Generator = {
  id: "8.EE.3:small-numbers",
  standard: STANDARD,
  make(rng) {
    const base = { standard: STANDARD, type: "numeric", calculator: false, difficulty: 1 } as const;
    const d = rng.int(1, 9);
    if (rng.next() < 0.4) {
      const k = rng.int(1, 6);
      const n = standardForm(`${d}`, -k);
      return {
        ...base,
        prompt: md`What is \(${sci(d, -k)}\) written in standard form?`,
        answer: n,
        explanation: md`The exponent \(${num(-k)}\) means divide ${d} by 10, ${k === 1 ? "once" : `${k} times`}. The ${d} ends up ${places(k)} after the decimal point: ${n}.`,
      };
    }
    const k = rng.int(1, 9);
    return {
      ...base,
      prompt: md`The number ${standardForm(`${d}`, -k)} can be written as \(${d} \times 10^n\). What is the value of \(n\)?`,
      answer: String(-k),
      explanation: md`The ${d} is ${places(k)} after the decimal point, so the exponent is \(${num(-k)}\): \(${sci(d, -k)}\).`,
    };
  },
};

/**
 * Round a number to a single digit times a power of 10. The answer's position is
 * picked first, so that choices in numeric order don't give it away. The first
 * digit never rounds up to 10. DOK 2.
 */
export const estimate: Generator = {
  id: "8.EE.3:estimate",
  standard: STANDARD,
  make(rng) {
    const position = rng.int(0, 3);
    const up = position === 3 || (position !== 0 && rng.next() < 0.5);
    const first = rng.int(1, 8);
    const second = up ? rng.int(6, 9) : rng.int(1, 4);
    const digits = `${first}${second}${rng.int(1, 9)}`;
    const small = rng.next() < 0.5;
    const e = small ? -rng.int(2, 7) : rng.int(4, 9);
    const n = standardForm(digits, e);
    const good = up ? first + 1 : first;
    const bad = up ? first : first + 1;

    const place = small
      ? md`the first digit that isn't 0 is ${places(-e)} after the decimal point, so the exponent is \(${num(e)}\)`
      : md`there are ${e} digits after the first digit, so the exponent is ${e}`;
    const option = (d: number, x: number, note: string): Option => ({ text: md`\(${sci(d, x)}\)`, key: d * 10 ** x, note });
    const rounding = up
      ? md`The next digit is ${second}, so round the ${first} **up** to ${good}.`
      : md`The next digit is ${second}, so the ${first} stays the same. Don't round up.`;
    const badDigit = option(bad, e, rounding);
    const tooBig = option(good, e + 1, md`This is about 10 times too big: ${place}.`);
    const tooSmall = option(good, e - 1, md`This is about 10 times too small: ${place}.`);
    const bothBig = option(bad, e + 1, md`Check the exponent and the rounding: ${place}. ${rounding}`);
    const bothSmall = option(bad, e - 1, md`Check the exponent and the rounding: ${place}. ${rounding}`);
    const distractors = up
      ? [[], [badDigit, tooBig, bothBig], [badDigit, tooSmall, tooBig], [badDigit, tooSmall, bothSmall]][position]!
      : [[badDigit, tooBig, bothBig], [tooSmall, badDigit, tooBig], [tooSmall, bothSmall, badDigit], []][position]!;

    return {
      standard: STANDARD,
      type: "mc",
      calculator: false,
      difficulty: 2,
      prompt: md`Which is the ***best*** estimate of ${n}?`,
      ...mcFields({ text: md`\(${sci(good, e)}\)`, key: good * 10 ** e }, distractors),
      explanation: md`Look at the first two digits that aren't leading zeros, ${first} and ${second}. ${second} is ${up ? "5 or more" : "less than 5"}, so the first digit ${up ? `rounds up to ${good}` : `stays ${good}`}. For the power of 10, ${place}. The estimate is \(${sci(good, e)}\).`,
    };
  },
};

type Story = (big: string, small: string) => string;

const LARGE_STORIES: Story[] = [
  (big, small) => md`A video has \(${big}\) views. A song has \(${small}\) views. How many times as many views does the video have as the song?`,
  (big, small) => md`File A uses \(${big}\) bytes. File B uses \(${small}\) bytes. How many times as many bytes does File A use as File B?`,
  (big, small) => md`Lake A holds \(${big}\) gallons of water. Pond B holds \(${small}\) gallons of water. How many times as much water does Lake A hold as Pond B?`,
];
const SMALL_STORIES: Story[] = [
  (big, small) => md`Speck A has a mass of \(${big}\) gram. Speck B has a mass of \(${small}\) gram. How many times as much mass does Speck A have as Speck B?`,
  (big, small) => md`Strand A is \(${big}\) meter wide. Strand B is \(${small}\) meter wide. How many times as wide is Strand A as Strand B?`,
];
const PLAIN: Story = (big, small) => md`How many times as much is \(${big}\) as \(${small}\)?`;

/** Pairs of single digits [big, small] whose quotient ends up as a single digit times a power of 10. */
function digitPair(rng: Rng, needsBorrow: boolean): [number, number, number] {
  for (;;) {
    const small = rng.int(2, 9);
    const quotient = rng.int(2, 9);
    const product = small * quotient;
    if (!needsBorrow && product <= 9) return [product, small, quotient];
    if (needsBorrow && product % 10 === 0) return [product / 10, small, quotient];
  }
}

/** "How many times as much": divide the digits, then the powers of 10. DOK 1, or 2 if the digits divide to less than 1. */
export const timesAsMuch: Generator = {
  id: "8.EE.3:times-as-much",
  standard: STANDARD,
  make(rng) {
    const borrow = rng.next() < 0.4;
    const [a, b, quotient] = digitPair(rng, borrow);
    const gap = rng.int(borrow ? 2 : 1, 4);
    const small = rng.next() < 0.4;
    const e = small ? -rng.int(3, 5) : rng.int(6, 9);
    const f = e - gap;
    const story = rng.pick([PLAIN, ...(small ? SMALL_STORIES : LARGE_STORIES)]);
    const answer = quotient * 10 ** (borrow ? gap - 1 : gap);
    const digitQuotient = borrow ? `0.${quotient}` : `${quotient}`;
    const power = withCommas(String(10 ** gap));
    const exponents = `${num(e)} - ${f < 0 ? `(${num(f)})` : f}`;
    return {
      standard: STANDARD,
      type: "numeric",
      calculator: false,
      difficulty: borrow ? 2 : 1,
      prompt: story(sci(a, e), sci(b, f)),
      answer: String(answer),
      explanation: md`Divide the digits: \(${a} \div ${b} = ${digitQuotient}\). Divide the powers of 10 by subtracting the exponents: \(${exponents} = ${gap}\), and \(10^{${gap}}\) is ${power}. Then ${digitQuotient} × ${power} = ${withCommas(String(answer))}.`,
    };
  },
};

export const generators: Generator[] = [largeNumbers, smallNumbers, estimate, timesAsMuch];
