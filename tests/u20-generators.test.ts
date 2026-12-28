import { describe, expect, it } from "vitest";
import {
  missingProbability,
  modelFromData,
  theoryOrExperiment,
  uniformModel,
} from "../src/content/u20-probability-models/generators";
import { makeGenerated } from "../src/engine/scheduler";
import { LETTERS, type Generator } from "../src/engine/types";

const SEEDS = 1000;

/** "3/8", "0.35" or TeX "\tfrac{3}{8}" as a number. */
function value(s: string): number {
  const f = /^\\tfrac\{(\d+)\}\{(\d+)\}$/.exec(s) ?? /^(\d+)\/(\d+)$/.exec(s);
  const v = f ? Number(f[1]) / Number(f[2]) : Number(s);
  if (Number.isNaN(v)) throw new Error(`cannot read ${s}`);
  return v;
}

/** Two-column table rows after the header, as lowercase name → cell text. */
function table(prompt: string): Map<string, string> {
  const rows = [...prompt.matchAll(/^\| (.+?) \| (.+?) \|$/gm)].slice(1);
  return new Map(rows.map((r) => [r[1]!.toLowerCase(), r[2]!.replace(/^\\\(|\\\)$/g, "")]));
}

const sum = (ns: number[]) => ns.reduce((a, b) => a + b, 0);

/** Check every seed against an answer worked out from the prompt alone. */
function recompute(g: Generator, solve: (prompt: string) => number) {
  const kinds = new Set<string>();
  for (let seed = 1; seed <= SEEDS; seed++) {
    const p = makeGenerated(g, seed);
    const got = value(p.answer);
    expect(got, `seed ${seed}: ${p.prompt}`).toBeCloseTo(solve(p.prompt), 9);
    expect(got).toBeGreaterThan(0);
    expect(got).toBeLessThan(1);
    // The explanation ends at the answer.
    const last = [...p.explanation.matchAll(/\\\((.*?)\\\)/g)].at(-1)![1]!.split(" = ").at(-1)!;
    expect(value(last), `seed ${seed}: ${p.explanation}`).toBeCloseTo(got, 9);
    kinds.add(p.prompt.includes("***not***") ? "not" : / or \w+\?$/.test(p.prompt) ? "or" : p.prompt.includes("are equal") ? "equal" : "one");
  }
  return kinds;
}

describe("unit 20 generators", () => {
  it("uniform-model", () => {
    const kinds = recompute(uniformModel, (prompt) => {
      const cards = /numbered from 1 to (\d+)\..* is (greater than|less than|a multiple of) (\d+)\?$/.exec(prompt);
      if (cards) {
        const [n, k] = [Number(cards[1]), Number(cards[3])];
        let good = 0;
        for (let x = 1; x <= n; x++)
          if (cards[2] === "greater than" ? x > k : cards[2] === "less than" ? x < k : Number.isInteger(x / k)) good++;
        return good / n;
      }
      const counts = [...prompt.matchAll(/^- (\d+) (\w+) /gm)].map((m) => ({ n: Number(m[1]), color: m[2]! }));
      const event = /that it is (.*)\?$/.exec(prompt)![1]!;
      const wanted = event.replace("***not*** ", "").split(" or ");
      const matches = counts.filter((c) => wanted.includes(c.color) !== event.includes("not"));
      return sum(matches.map((c) => c.n)) / sum(counts.map((c) => c.n));
    });
    expect([...kinds].sort()).toEqual(["not", "one", "or"]);
  });

  it("missing-probability", () => {
    const kinds = recompute(missingProbability, (prompt) => {
      const rows = table(prompt);
      expect(rows.size).toBe(4);
      const known = [...rows].filter(([, v]) => v !== "?");
      const left = 1 - sum(known.map(([, v]) => value(v)));
      const missing = [...rows].filter(([, v]) => v === "?").map(([n]) => n);
      const event = prompt.split("\n").at(-1)!;
      const asked = [...rows.keys()].filter((n) => new RegExp(`\\b${n}\\b`).test(event));
      if (missing.length === 2) {
        for (const n of missing) expect(prompt.split("\n")[0]!).toContain(n);
        expect(asked).toHaveLength(1);
        return left / 2;
      }
      expect(asked).toContain(missing[0]);
      return sum(asked.map((n) => (rows.get(n) === "?" ? left : value(rows.get(n)!))));
    });
    expect([...kinds].sort()).toEqual(["equal", "one", "or"]);
  });

  it("model-from-data", () => {
    const kinds = recompute(modelFromData, (prompt) => {
      const rows = table(prompt);
      expect(rows.size).toBe(4);
      const event = prompt.split("\n").at(-1)!;
      const asked = [...rows].filter(([n]) => new RegExp(`\\b${n}\\b`).test(event));
      const p = sum(asked.map(([, v]) => Number(v))) / sum([...rows.values()].map(Number));
      return event.includes("***not***") ? 1 - p : p;
    });
    expect([...kinds].sort()).toEqual(["not", "one", "or"]);
  });

  it("theory-or-experiment has exactly one correct choice", () => {
    for (let seed = 1; seed <= SEEDS; seed++) {
      const p = makeGenerated(theoryOrExperiment, seed);
      const trials = Number(/(?:rolled|spun) (\d+) times/.exec(p.prompt)![1]);
      const hits = Number(/In (\d+) of the/.exec(p.prompt)![1]);
      const spinner = /has (\d+) equal sections[^]*?(\d+) sections? (?:is|are)/.exec(p.prompt);
      const theory = spinner
        ? Number(spinner[2]) / Number(spinner[1])
        : /lands on a \d\./.test(p.prompt)
          ? 1 / 6
          : 2 / 6; // greater than 4, or less than 3
      if (!spinner) expect(p.prompt).toMatch(/lands on a (\d|number greater than 4|number less than 3)\./);
      expect(hits).toBeLessThan(trials);
      const pairs = p.choices!.map((c) => [...c.matchAll(/\\\((.*?)\\\)/g)].map((m) => value(m[1]!)));
      const close = (a: number, b: number) => Math.abs(a - b) < 1e-9;
      expect(close(theory, hits / trials)).toBe(false);
      for (const v of pairs.flat()) {
        expect(v).toBeGreaterThan(0);
        expect(v).toBeLessThan(1);
      }
      const matches = LETTERS.filter((_, i) => close(pairs[i]![0]!, theory) && close(pairs[i]![1]!, hits / trials));
      expect(matches, `seed ${seed}: ${p.prompt}`).toEqual([p.answer]);
      expect(new Set(pairs.map((x) => x.map((v) => v.toFixed(9)).join())).size).toBe(4);
    }
  });

  it("theory-or-experiment keeps the results believable for a fair cube or equal sections", () => {
    for (let seed = 1; seed <= SEEDS; seed++) {
      const { prompt } = makeGenerated(theoryOrExperiment, seed);
      const trials = Number(/(?:rolled|spun) (\d+) times/.exec(prompt)![1]);
      const hits = Number(/In (\d+) of the/.exec(prompt)![1]);
      const spinner = /has (\d+) equal sections[^]*?(\d+) sections? (?:is|are)/.exec(prompt);
      const p = spinner ? Number(spinner[2]) / Number(spinner[1]) : /lands on a \d\./.test(prompt) ? 1 / 6 : 2 / 6;
      // 2 standard deviations, plus half a hit for rounding the expected count.
      const limit = 2 * Math.sqrt(trials * p * (1 - p)) + 0.5;
      expect(Math.abs(hits - trials * p), `seed ${seed}: ${prompt}`).toBeLessThanOrEqual(limit + 1e-9);
    }
  });

  it("theory-or-experiment puts the answer in each position about equally often", () => {
    const answers = Array.from({ length: 2000 }, (_, i) => makeGenerated(theoryOrExperiment, i + 1).answer);
    for (const l of LETTERS) {
      const share = answers.filter((a) => a === l).length / answers.length;
      expect(share, l).toBeGreaterThan(0.2);
      expect(share, l).toBeLessThan(0.3);
    }
  });
});
