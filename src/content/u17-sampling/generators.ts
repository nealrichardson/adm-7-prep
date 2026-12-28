import type { Generator, Rng } from "../../engine/types";
import { md } from "../helpers";

/** 1200 → "1,200" for plain text. */
const text = (n: number) => String(n).replace(/\B(?=(\d{3})+$)/g, ",");
/** 1200 → "1{,}200" for math, so KaTeX adds no space after the comma. */
const tex = (n: number) => text(n).replace(/,/g, "{,}");

/** A population split into two groups. */
const GROUPS = [
  { setup: "A chess league has", who: "players", first: "adults", second: "children" },
  { setup: "An animal rescue has", who: "pets", first: "cats", second: "dogs" },
  { setup: "A garden show has", who: "plants", first: "roses", second: "lilies" },
  { setup: "A music school has", who: "students", first: "singers", second: "drummers" },
  { setup: "A parking garage has", who: "vehicles", first: "trucks", second: "cars" },
] as const;

/** Size of one group in a sample with the same makeup as the population. DOK 1 (group given) or 2 (the other group). */
export const representativeMakeup: Generator = {
  id: "7.SP.1:representative-makeup",
  standard: "NC.7.SP.1",
  make(rng) {
    const { setup, who, first, second } = rng.pick(GROUPS);
    const parts = rng.pick([4, 5, 8, 10]);
    const firstParts = rng.int(1, parts - 1);
    const popPart = 10 * rng.int(4, 12);
    const samplePart = rng.int(3, 10); // the population is always at least 4 times the sample
    const pop = parts * popPart;
    const sample = parts * samplePart;
    const firstPop = firstParts * popPart;
    const secondPop = pop - firstPop;
    const askSecond = rng.next() < 0.5;
    const [group, groupPop] = askSecond ? [second, secondPop] : [first, firstPop];
    const answer = (groupPop / popPart) * samplePart;
    return {
      standard: "NC.7.SP.1",
      type: "numeric",
      calculator: false,
      difficulty: askSecond ? 2 : 1,
      prompt: md`${setup} ${text(pop)} ${who}. Of these, ${text(firstPop)} are ${first} and the rest are ${second}. A sample of ${sample} ${who} has the same makeup as the population. How many ${group} are in the sample?`,
      unit: group,
      answer: String(answer),
      explanation: md`${askSecond ? md`There are \(${tex(pop)} - ${tex(firstPop)} = ${tex(secondPop)}\) ${second}. ` : ""}In the population, ${text(groupPop)} out of ${text(pop)} are ${group}: \(${tex(groupPop)} \div ${tex(pop)} = ${groupPop / pop}\), or ${(groupPop / popPart) * (100 / parts)}%. The sample should have the same share: \(${groupPop / pop} \times ${sample} = ${answer}\).`,
    };
  },
};

type Context = { setup: string; who: string; rel: "who" | "that"; trait: string; not: string };

const CONTEXTS: readonly Context[] = [
  { setup: "A school has", who: "students", rel: "who", trait: "walk to school", not: "do not walk to school" },
  { setup: "A company has", who: "workers", rel: "who", trait: "work from home", not: "do not work from home" },
  { setup: "A warehouse has", who: "phone cases", rel: "that", trait: "are blue", not: "are not blue" },
  { setup: "A ranch has", who: "sheep", rel: "that", trait: "have black faces", not: "do not have black faces" },
  { setup: "An orchard has", who: "trees", rel: "that", trait: "grow red apples", not: "do not grow red apples" },
  { setup: "A library has", who: "books", rel: "that", trait: "are mysteries", not: "are not mysteries" },
];

/** Scale one random sample up to the population. DOK 1, or 2 when it asks about the rest. */
export const predictFromSample: Generator = {
  id: "7.SP.2:predict-from-sample",
  standard: "NC.7.SP.2",
  make(rng) {
    const c = rng.pick(CONTEXTS);
    const n = rng.pick([20, 25, 40, 50, 80, 100]);
    const k = rng.int(4, 30);
    const count = rng.int(2, n - 2);
    const pop = n * k;
    const askNot = rng.next() < 0.3;
    const used = askNot ? n - count : count;
    const answer = used * k;
    return {
      standard: "NC.7.SP.2",
      type: "numeric",
      calculator: true,
      difficulty: askNot ? 2 : 1,
      prompt: md`${c.setup} ${text(pop)} ${c.who}. In a random sample of ${n} ${c.who}, ${count} ${c.trait}. Based on the sample, what is the best estimate of the number of ${c.who} in the whole population ${c.rel} ${askNot ? c.not : c.trait}?`,
      unit: c.who,
      answer: String(answer),
      explanation: md`${askNot ? md`In the sample, \(${n} - ${count} = ${used}\) ${c.who} ${c.not}. ` : ""}The population is \(${tex(pop)} \div ${n} = ${k}\) times as big as the sample. So multiply the ${used} in the sample by ${k}: \(${used} \times ${k} = ${tex(answer)}\).`,
    };
  },
};

/** Counts for several samples of size n, close together but not all equal. */
function sampleCounts(rng: Rng, n: number, samples: number): number[] {
  const base = rng.int(n / 5, (7 * n) / 10);
  for (;;) {
    const counts = Array.from({ length: samples }, () => base + rng.int(-3, 3));
    if (new Set(counts).size > 1) return counts;
  }
}

const countTable = (c: Context, counts: number[]) =>
  [`| Sample | Number of ${c.who} ${c.rel} ${c.trait} |`, "|---|---|", ...counts.map((x, i) => `| ${i + 1} | ${x} |`)].join("\n");

/** Pool three random samples of the same size, then predict. DOK 2. */
export const combineSamples: Generator = {
  id: "7.SP.2:combine-samples",
  standard: "NC.7.SP.2",
  make(rng) {
    const c = rng.pick(CONTEXTS);
    const n = rng.pick([20, 30, 40, 50]);
    const k = rng.int(4, 12);
    const counts = sampleCounts(rng, n, 3);
    const total = counts.reduce((a, b) => a + b, 0);
    const pop = 3 * n * k;
    return {
      standard: "NC.7.SP.2",
      type: "numeric",
      calculator: true,
      difficulty: 2,
      prompt: md`${c.setup} ${text(pop)} ${c.who}. Three different random samples of ${n} ${c.who} are chosen. The table shows the results.

${countTable(c, counts)}

Use all three samples together. What is the best estimate of the number of ${c.who} in the whole population ${c.rel} ${c.trait}?`,
      unit: c.who,
      answer: String(total * k),
      explanation: md`Put the samples together: \(${counts.join(" + ")} = ${total}\) out of \(3 \times ${n} = ${3 * n}\) ${c.who}. The population is \(${tex(pop)} \div ${3 * n} = ${k}\) times as big, so the estimate is \(${total} \times ${k} = ${tex(total * k)}\).`,
    };
  },
};

/** Difference between the greatest and least predictions from four samples. DOK 2. */
export const spreadOfEstimates: Generator = {
  id: "7.SP.2:spread-of-estimates",
  standard: "NC.7.SP.2",
  make(rng) {
    const c = rng.pick(CONTEXTS);
    const n = rng.pick([20, 25, 40, 50]);
    const k = rng.int(4, 20);
    const counts = sampleCounts(rng, n, 4);
    const hi = Math.max(...counts);
    const lo = Math.min(...counts);
    const pop = n * k;
    return {
      standard: "NC.7.SP.2",
      type: "numeric",
      calculator: true,
      difficulty: 2,
      prompt: md`${c.setup} ${text(pop)} ${c.who}. Four random samples of ${n} ${c.who} are chosen. The table shows the results.

${countTable(c, counts)}

Each sample is used to predict the number of ${c.who} ${c.rel} ${c.trait} in the whole population. What is the difference between the greatest prediction and the least prediction?`,
      unit: c.who,
      answer: String((hi - lo) * k),
      explanation: md`The population is \(${tex(pop)} \div ${n} = ${k}\) times as big as each sample. The greatest prediction is \(${hi} \times ${k} = ${tex(hi * k)}\). The least is \(${lo} \times ${k} = ${tex(lo * k)}\). The difference is \(${tex(hi * k)} - ${tex(lo * k)} = ${tex((hi - lo) * k)}\).`,
    };
  },
};

export const generators: Generator[] = [representativeMakeup, predictFromSample, combineSamples, spreadOfEstimates];
