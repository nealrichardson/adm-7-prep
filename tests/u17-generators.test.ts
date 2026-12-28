import { describe, expect, it } from "vitest";
import {
  combineSamples,
  predictFromSample,
  representativeMakeup,
  spreadOfEstimates,
} from "../src/content/u17-sampling/generators";
import { makeGenerated } from "../src/engine/scheduler";
import type { Generator } from "../src/engine/types";

/** Check 1,000 seeds against a whole-number answer worked out from the prompt alone. */
function recompute(g: Generator, solve: (prompt: string) => number) {
  for (let seed = 1; seed <= 1000; seed++) {
    const p = makeGenerated(g, seed);
    const where = `seed ${seed}: ${p.prompt}`;
    const want = solve(p.prompt.replace(/(\d),(?=\d{3})/g, "$1"));
    expect(Number(p.answer), where).toBeCloseTo(want, 9);
    expect(Number.isInteger(Number(p.answer)) && want > 0, where).toBe(true);
  }
}

const numbers = (re: RegExp, prompt: string) => {
  const m = re.exec(prompt);
  if (!m) throw new Error(`unexpected prompt: ${prompt}`);
  return m.slice(1).map(Number);
};

/** The counts in the second column of the results table. */
const tableCounts = (prompt: string) => [...prompt.matchAll(/^\| \d+ \| (\d+) \|$/gm)].map((m) => Number(m[1]));

describe("unit 17 generators", () => {
  it("representative-makeup gives the sample the population's share", () => {
    recompute(representativeMakeup, (prompt) => {
      const m = /(\d+) \w+\. Of these, (\d+) are (\w+) and the rest are (\w+)\. A sample of (\d+) .* How many (\w+) are/.exec(prompt)!;
      const [pop, first, sample] = [Number(m[1]), Number(m[2]), Number(m[5])];
      expect([m[3], m[4]]).toContain(m[6]);
      expect(sample).toBeLessThanOrEqual(pop / 4);
      const share = m[6] === m[3] ? first / pop : 1 - first / pop;
      return share * sample;
    });
  });

  it("predict-from-sample scales the sample up, or the rest of it", () => {
    let rest = 0;
    recompute(predictFromSample, (prompt) => {
      const [pop, n, count] = numbers(/has (\d+) [\w ]+\. In a random sample of (\d+) [\w ]+, (\d+) /, prompt);
      const asksRest = / not /.test(prompt.split("Based on")[1]!);
      if (asksRest) rest++;
      expect(count!).toBeLessThan(n!);
      return ((asksRest ? n! - count! : count!) / n!) * pop!;
    });
    expect(rest).toBeGreaterThan(200);
    expect(rest).toBeLessThan(400);
  });

  it("combine-samples pools all three samples", () => {
    recompute(combineSamples, (prompt) => {
      const [pop, n] = numbers(/has (\d+) [\w ]+\. Three different random samples of (\d+) /, prompt);
      const counts = tableCounts(prompt);
      expect(counts).toHaveLength(3);
      for (const c of counts) expect(c > 0 && c < n!).toBe(true);
      return (counts.reduce((a, b) => a + b, 0) / (3 * n!)) * pop!;
    });
  });

  it("asks about the whole population by its size, in plain words", () => {
    const asks: [Generator, RegExp][] = [
      [predictFromSample, /Based on the sample, about how many of the ([\d,]+) [\w ]+\?$/],
      [combineSamples, /Based on all three samples together, about how many of the ([\d,]+) [\w ]+\?$/],
      [spreadOfEstimates, /Each sample is used to predict how many of the ([\d,]+) [\w ]+\. What is the difference/],
    ];
    for (const [g, question] of asks) {
      for (let seed = 1; seed <= 200; seed++) {
        const { prompt } = makeGenerated(g, seed);
        const asked = question.exec(prompt);
        expect(asked, prompt).not.toBeNull();
        expect(asked![1], prompt).toBe(/has ([\d,]+) /.exec(prompt)![1]);
      }
    }
  });

  it("spread-of-estimates subtracts the least prediction from the greatest", () => {
    recompute(spreadOfEstimates, (prompt) => {
      const [pop, n] = numbers(/has (\d+) [\w ]+\. Four random samples of (\d+) /, prompt);
      const counts = tableCounts(prompt);
      expect(counts).toHaveLength(4);
      for (const c of counts) expect(c > 0 && c < n!).toBe(true);
      const predictions = counts.map((c) => (c / n!) * pop!).sort((a, b) => a - b);
      return predictions[3]! - predictions[0]!;
    });
  });
});
