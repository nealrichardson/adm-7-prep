import { describe, expect, it } from "vitest";
import { estimate, largeNumbers, smallNumbers, timesAsMuch } from "../src/content/u09-scientific-notation/generators";
import { makeGenerated } from "../src/engine/scheduler";
import { LETTERS, type Generator } from "../src/engine/types";

/**
 * Exact arithmetic on powers of 10: every value is a BigInt count of 10^-15,
 * worked out from the text alone.
 */
const SCALE = 15;

/** "0.00407" or "1,200" → scaled BigInt. */
function decimal(text: string): bigint {
  const [whole, frac = ""] = text.replace(/,/g, "").split(".");
  return BigInt(whole! + frac.padEnd(SCALE, "0"));
}

/** "4 \times 10^{\ng 3}" → scaled BigInt. */
function scientific(tex: string): bigint {
  const m = /^(\d) \\times 10\^\{(\\ng )?(\d+)\}$/.exec(tex);
  if (!m) throw new Error(`cannot read ${tex}`);
  const exponent = Number(m[3]) * (m[2] ? -1 : 1);
  return BigInt(m[1]!) * 10n ** BigInt(SCALE + exponent);
}

const mathIn = (text: string) => [...text.matchAll(/\\\((.*?)\\\)/g)].map((m) => m[1]!);
const abs = (n: bigint) => (n < 0n ? -n : n);
const SEEDS = Array.from({ length: 1000 }, (_, i) => i + 1);

/** Both forms of the conversion generators: answer in standard form, or answer the exponent. */
function checkConversions(g: Generator) {
  let toStandard = 0;
  for (const seed of SEEDS) {
    const p = makeGenerated(g, seed);
    const where = `seed ${seed}: ${p.prompt}`;
    const standard = /^What is \\\((.*?)\\\) written in standard form\?$/.exec(p.prompt);
    if (standard) {
      toStandard++;
      expect(decimal(p.answer), where).toBe(scientific(standard[1]!));
      continue;
    }
    const [, n, digit] = /^The number ([\d.,]+) can be written as \\\((\d) \\times 10\^n\\\)/.exec(p.prompt)!;
    const e = Number(p.answer);
    expect(BigInt(digit!) * 10n ** BigInt(SCALE + e), where).toBe(decimal(n!));
  }
  expect(toStandard).toBeGreaterThan(200);
  expect(toStandard).toBeLessThan(800);
}

describe("unit 9 generators", () => {
  it("large-numbers", () => {
    checkConversions(largeNumbers);
  });

  it("small-numbers", () => {
    checkConversions(smallNumbers);
  });

  it("times-as-much", () => {
    for (const seed of SEEDS) {
      const p = makeGenerated(timesAsMuch, seed);
      const [big, small] = mathIn(p.prompt).map(scientific);
      expect(p.prompt, `seed ${seed}`).not.toContain("How many times as much is");
      expect(BigInt(p.answer) * small!, `seed ${seed}: ${p.prompt}`).toBe(big);
      expect(Number(p.answer), `seed ${seed}`).toBeGreaterThan(1);
    }
  });

  it("estimate has exactly one nearest choice, and it is the true rounding", () => {
    for (const seed of SEEDS) {
      const p = makeGenerated(estimate, seed);
      const where = `seed ${seed}: ${p.prompt}`;
      const target = decimal(/estimate of ([\d.,]+)\?$/.exec(p.prompt)![1]!);
      const values = p.choices!.map((c) => scientific(mathIn(c)[0]!));
      expect(values, where).toEqual([...values].sort((a, b) => (a < b ? -1 : 1)));

      const place = 10n ** BigInt(String(target).length - 1);
      const rounded = ((target + place / 2n) / place) * place;
      expect(LETTERS.filter((_, i) => values[i] === rounded), where).toEqual([p.answer]);

      const distances = values.map((v) => abs(v - target));
      const nearest = distances.reduce((a, b) => (a < b ? a : b));
      expect(LETTERS.filter((_, i) => distances[i] === nearest), where).toEqual([p.answer]);
    }
  });

  it("estimate puts the answer in each position about equally often", () => {
    const answers = SEEDS.map((s) => makeGenerated(estimate, s).answer);
    for (const l of LETTERS) {
      const share = answers.filter((a) => a === l).length / answers.length;
      expect(share, l).toBeGreaterThan(0.2);
      expect(share, l).toBeLessThan(0.3);
    }
  });
});
