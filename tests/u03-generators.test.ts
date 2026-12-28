import { describe, expect, it } from "vitest";
import {
  chainedRatio,
  findOriginal,
  percentChange,
  percentError,
  percentMoney,
  shareInRatio,
  simpleInterest,
} from "../src/content/u03-percents/generators";
import { makeGenerated } from "../src/engine/scheduler";
import { LETTERS, type Generator } from "../src/engine/types";

const SEEDS = Array.from({ length: 2000 }, (_, i) => i + 1);

/** Match a prompt and return its captured groups, or throw so a wording change can't pass unnoticed. */
function read(pattern: RegExp, prompt: string): string[] {
  const m = pattern.exec(prompt);
  if (!m) throw new Error(`cannot read "${prompt}"`);
  return m.slice(1);
}

const toNumber = (s: string) => Number(s.replace(/,/g, ""));

/** Check every seed against an answer worked out from the prompt alone. */
function recompute(g: Generator, solve: (prompt: string) => number) {
  for (const seed of SEEDS) {
    const p = makeGenerated(g, seed);
    expect(Number(p.answer), `seed ${seed}: ${p.prompt}`).toBeCloseTo(solve(p.prompt), 9);
  }
}

describe("unit 3 generators", () => {
  it("share-in-ratio", () => {
    recompute(shareInRatio, (prompt) => {
      const [first, , a, b, total, wanted] = read(
        /ratio of (.+) to (.+) is (\d+) to (\d+)\. There are (\d+) (?:baked goods|balls|flowers|utensils) in all\. How many (.+) are there/,
        prompt,
      );
      const share = Number(wanted === first ? a : b) / (Number(a) + Number(b));
      return Number(total) * share;
    });
  });

  it("chained-ratio gives whole numbers", () => {
    recompute(chainedRatio, (prompt) => {
      const [a, first, b, m, c, , given, givenName] = read(
        /every (\d+) (.+), there are (\d+) .+\.\n- For every (\d+) .+, there are (\d+) (.+)\.\n\nThere are (\d+) (.+)\. How/,
        prompt,
      );
      const lastPerFirst = (Number(b) / Number(a)) * (Number(c) / Number(m));
      const answer = givenName === first ? Number(given) * lastPerFirst : Number(given) / lastPerFirst;
      expect(answer).toBeCloseTo(Math.round(answer), 9);
      expect(b).not.toBe(m);
      return answer;
    });
  });

  it("percent-money comes out to whole cents for every kind of problem", () => {
    const kinds = new Set<string>();
    recompute(percentMoney, (prompt) => {
      const amount = toNumber(read(/\$([\d,]+)/, prompt)[0]!);
      const rate = Number(read(/(\d+)%/, prompt)[0]) / 100;
      const kind = read(/(tax|tip|off|marks up|commission)/, prompt)[0]!;
      kinds.add(kind);
      const answer = kind === "commission" ? amount * rate : kind === "off" ? amount - amount * rate : amount + amount * rate;
      expect(answer * 100).toBeCloseTo(Math.round(answer * 100), 6);
      return answer;
    });
    expect(kinds.size).toBe(5);
  });

  it("simple-interest asks for the interest or the balance", () => {
    recompute(simpleInterest, (prompt) => {
      const [principal, rate] = read(/puts \$([\d,]+) in .* earns (\d+)% simple/, prompt).map(toNumber);
      const years = Number(read(/(\d+) years/, prompt)[0]);
      const interest = (principal! * rate! * years) / 100;
      return prompt.includes("How much interest") ? interest : principal! + interest;
    });
  });

  it("find-original", () => {
    recompute(findOriginal, (prompt) => {
      const percent = Number(read(/(\d+)%/, prompt)[0]);
      const final = Number(read(/\$(\d+)/, prompt)[0]);
      const direction = read(/(discount|off|went up|marks up)/, prompt)[0]!;
      return final / (1 + (direction.endsWith("up") ? percent : -percent) / 100);
    });
  });

  it("percent-error", () => {
    recompute(percentError, (prompt) => {
      const [guess, actual] = [...prompt.matchAll(/\d[\d,]*/g)].map((m) => toNumber(m[0]));
      return (Math.abs(guess! - actual!) / actual!) * 100;
    });
  });

  it("percent-error uses realistic sizes and round estimates for grams and meters", () => {
    let measured = 0;
    for (const seed of SEEDS) {
      const { prompt } = makeGenerated(percentError, seed);
      if (!/grams|meters/.test(prompt)) continue;
      measured++;
      const [guess, actual] = [...prompt.matchAll(/\d[\d,]*/g)].map((m) => toNumber(m[0]));
      expect(actual, prompt).toBeGreaterThanOrEqual(200);
      expect(guess! % 10, prompt).toBe(0);
    }
    expect(measured).toBeGreaterThan(0);
  });

  it("share-in-ratio names what is being counted", () => {
    const nouns = { muffins: "baked goods", footballs: "balls", tulips: "flowers", forks: "utensils" };
    const seen = new Set<string>();
    for (const seed of SEEDS) {
      const { prompt } = makeGenerated(shareInRatio, seed);
      const [first, noun] = read(/has only (.+) and .+ There are \d+ (.+) in all\./, prompt);
      expect(noun, prompt).toBe(nouns[first as keyof typeof nouns]);
      seen.add(first!);
    }
    expect(seen.size).toBe(4);
  });

  it("percent-money writes \"an\" before 8%, 11% and 18%", () => {
    const seen = new Set<string>();
    for (const seed of SEEDS) {
      const { prompt } = makeGenerated(percentMoney, seed);
      const m = /\b(an?) (\d+)% (?:tip|commission)/.exec(prompt);
      if (!m) continue;
      expect(m[1], prompt).toBe(["8", "11", "18"].includes(m[2]!) ? "an" : "a");
      seen.add(m[2]!);
    }
    for (const rate of ["7", "8", "11", "12", "15", "18"]) expect(seen).toContain(rate);
  });

  it("percent-change has exactly one correct choice, in order, with the right word", () => {
    for (const seed of SEEDS) {
      const p = makeGenerated(percentChange, seed);
      const [before, after] = read(/from (\d+) to (\d+)/, p.prompt).map(Number);
      const percent = (Math.abs(after! - before!) / before!) * 100;
      const values = p.choices!.map((c) => Number(read(/^([\d.]+)%$/, c)[0]));
      // A choice within 1 point of the answer would be unfair, because some choices are rounded.
      const matches = LETTERS.filter((_, i) => Math.abs(values[i]! - percent) < 1);
      expect(matches, `seed ${seed}: ${p.prompt}`).toEqual([p.answer]);
      expect(values[LETTERS.indexOf(p.answer as "A")]).toBeCloseTo(percent, 9);
      expect(values).toEqual([...values].sort((a, b) => a - b));
      expect(p.prompt).toContain(after! > before! ? "percent increase" : "percent decrease");
      expect(Object.keys(p.distractorNotes!)).toHaveLength(3);
    }
  });

  it("percent-change puts the answer in each position about equally often", () => {
    const answers = SEEDS.map((seed) => makeGenerated(percentChange, seed).answer);
    for (const l of LETTERS) {
      const share = answers.filter((a) => a === l).length / answers.length;
      expect(share, l).toBeGreaterThan(0.2);
      expect(share, l).toBeLessThan(0.3);
    }
  });
});
