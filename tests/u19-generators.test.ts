import { describe, expect, it } from "vitest";
import {
  compareLikelihoods,
  describeLikelihood,
  predictCount,
  relativeFrequency,
} from "../src/content/u19-probability/generators";
import { parseRational, toNumber } from "../src/engine/rational";
import { makeGenerated } from "../src/engine/scheduler";
import { LETTERS, type Generator, type Problem } from "../src/engine/types";

const SEEDS = 2000;
const sample = (g: Generator) => Array.from({ length: SEEDS }, (_, i) => makeGenerated(g, i + 1));

/** Read a probability written as a fraction, percent, or decimal. */
function value(text: string): number {
  const frac = /\\tfrac\{(\d+)\}\{(\d+)\}/.exec(text);
  if (frac) return Number(frac[1]) / Number(frac[2]);
  if (!/^\d+(\.\d+)?%?$/.test(text)) throw new Error(`cannot read ${text}`);
  return text.endsWith("%") ? Number(text.slice(0, -1)) / 100 : Number(text);
}

/** Body rows of the Markdown table in a prompt. */
const rows = (prompt: string) =>
  [...prompt.matchAll(/^\| (.*?) \| (.*?) \|$/gm)].slice(1).map((m) => [m[1]!, m[2]!] as const);

function expectSpreadAnswers(problems: Problem[]) {
  for (const l of LETTERS) {
    const share = problems.filter((p) => p.answer === l).length / problems.length;
    expect(share, l).toBeGreaterThan(0.2);
    expect(share, l).toBeLessThan(0.3);
  }
}

describe("unit 19 generators", () => {
  it("describe-likelihood has exactly one correct description", () => {
    const fits: Record<string, (p: number) => boolean> = {
      impossible: (p) => p === 0,
      unlikely: (p) => p > 0 && p < 0.5,
      "as likely to happen as not": (p) => p === 0.5,
      likely: (p) => p > 0.5 && p < 1,
      certain: (p) => p === 1,
    };
    const problems = sample(describeLikelihood);
    const seen = new Set<string>();
    for (const p of problems) {
      const prob = value(/ is (\S+)\. Which choice/.exec(p.prompt)![1]!);
      expect(prob === 0.5 || prob <= 0.35 || prob >= 0.65, p.prompt).toBe(true);
      expect(LETTERS.filter((_, i) => fits[p.choices![i]!]!(prob)), p.prompt).toEqual([p.answer]);
      expect(Object.keys(p.distractorNotes!)).toHaveLength(3);
      seen.add(p.choices![LETTERS.indexOf(p.answer as "A")]!);
    }
    expect(seen.size).toBe(5);
    expectSpreadAnswers(problems);
  });

  it("compare-likelihoods has exactly one most or least likely event", () => {
    const problems = sample(compareLikelihoods);
    for (const p of problems) {
      const table = rows(p.prompt);
      expect(table.map(([name]) => name)).toEqual(p.choices);
      const values = table.map(([, shown]) => value(shown));
      expect(values.every((v) => v > 0 && v < 1), p.prompt).toBe(true);
      const most = p.prompt.includes("***most***");
      expect(most).not.toBe(p.prompt.includes("***least***"));
      const target = most ? Math.max(...values) : Math.min(...values);
      expect(LETTERS.filter((_, i) => Math.abs(values[i]! - target) < 0.01), p.prompt).toEqual([p.answer]);
    }
    expectSpreadAnswers(problems);
  });

  it("relative-frequency is the outcome's share of the table's total", () => {
    for (const p of sample(relativeFrequency)) {
      const table = rows(p.prompt);
      const total = table.reduce((sum, [, n]) => sum + Number(n), 0);
      const stated = /results for (\d+) /.exec(p.prompt);
      if (stated) expect(Number(stated[1]), p.prompt).toBe(total);
      const question = p.prompt.slice(p.prompt.lastIndexOf("What is")).toLowerCase();
      const asked = table.filter(([name]) => new RegExp(`\\b${name.toLowerCase()}\\?`).test(question));
      expect(asked, p.prompt).toHaveLength(1);
      expect(question).not.toContain("selling a "); // drinks are uncounted: "selling tea"
      expect(Number(asked[0]![1])).toBeGreaterThan(0);
      expect(toNumber(parseRational(p.answer)!), p.prompt).toBeCloseTo(Number(asked[0]![1]) / total, 12);
    }
  });

  it("predict-count is probability times trials, and always whole", () => {
    let fromData = 0;
    for (const p of sample(predictCount)) {
      const given = /probability that .* is (\S+)\. \D*(\d+) /.exec(p.prompt);
      let expected: number;
      if (given) {
        const [percent, N] = [Math.round(100 * value(given[1]!)), Number(given[2])];
        expected = value(given[1]!) * N;
        expect(p.calculator, p.prompt).toBe(![10, 25].some((d) => percent % d === 0) && N % 100 !== 0);
      }
      else {
        fromData++;
        const [a, b, N, ...rest] = [...p.prompt.matchAll(/\d+/g)].map(Number);
        expect(rest).toEqual([]);
        expect(b!, p.prompt).toBeLessThan(a!); // successes come after trials in every story
        expect(N!, p.prompt).toBeGreaterThan(a!);
        expected = (b! / a!) * N!;
      }
      expect(Number(p.answer), p.prompt).toBeCloseTo(expected, 8);
      expect(Number.isInteger(Number(p.answer)), p.prompt).toBe(true);
    }
    expect(fromData).toBeGreaterThan(SEEDS / 2);
    expect(fromData).toBeLessThan(SEEDS);
  });
});
