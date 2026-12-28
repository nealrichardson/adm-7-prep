import type { Generator, Rng } from "../../engine/types";
import { mcFields, md } from "../helpers";

const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));

const tfrac = (n: number, d: number) => md`\(\tfrac{${n}}{${d}}\)`;

/** n/d in lowest terms as a typed answer. */
const reduced = (n: number, d: number) => {
  const g = gcd(n, d);
  return d === g ? `${n / g}` : `${n / g}/${d / g}`;
};

/** Hundredths as a decimal, without floating-point noise: 7 → "0.07", 60 → "0.6". */
const decimal = (hundredths: number) => `${hundredths / 100}`;

/** The five descriptions, in order along the 0-to-1 scale. */
const WORDS = ["impossible", "unlikely", "as likely to happen as not", "likely", "certain"] as const;
const MEANING = [
  "An impossible event has a probability of exactly 0.",
  "An unlikely event has a probability greater than 0 but less than one half.",
  "An event that is as likely to happen as not has a probability of exactly one half.",
  "A likely event has a probability greater than one half but less than 1.",
  "A certain event has a probability of exactly 1.",
] as const;

/** A probability written in some form, in the category `k` of WORDS. */
function probabilityIn(rng: Rng, k: number): string {
  if (k === 0) return rng.pick(["0", "0%"]);
  if (k === 2) return rng.pick(["0.5", "50%", tfrac(1, 2), tfrac(4, 8), tfrac(6, 12), tfrac(10, 20)]);
  if (k === 4) return rng.pick(["1", "100%"]);
  // Stay well away from one half so the description is never in doubt.
  const hundredths = k === 1 ? rng.int(1, 35) : rng.int(65, 99);
  const fractions: readonly (readonly [number, number])[] = k === 1
    ? [[1, 12], [1, 10], [1, 8], [2, 15], [1, 6], [1, 5], [2, 9], [1, 4], [3, 10], [1, 3]]
    : [[2, 3], [7, 10], [3, 4], [7, 9], [4, 5], [5, 6], [13, 15], [7, 8], [9, 10], [11, 12]];
  return rng.pick([decimal(hundredths), `${hundredths}%`, tfrac(...rng.pick(fractions))]);
}

/** Match a probability to a description. Four of the five words are offered, in scale order. DOK 1. */
export const describeLikelihood: Generator = {
  id: "7.SP.5:describe-likelihood",
  standard: "NC.7.SP.5",
  make(rng) {
    const event = rng.pick([
      "a spinner will land on purple",
      "a spinner will land on a star",
      "a marble picked from a bag will be green",
      "a card picked from a stack will be a red card",
      "a tile picked from a box will have a vowel on it",
      "a sock picked from a drawer will be striped",
      "a ticket picked from a jar will win a prize",
    ]);
    const k = rng.int(0, 4);
    const p = probabilityIn(rng, k);
    // Dropping any wrong word at random puts the answer in each position equally often.
    const dropped = rng.pick([0, 1, 2, 3, 4].filter((i) => i !== k));
    return {
      standard: "NC.7.SP.5",
      type: "mc",
      calculator: false,
      difficulty: 1,
      prompt: md`The probability that ${event} is ${p}. Which choice ***best*** describes this event?`,
      ...mcFields(
        { text: WORDS[k]!, key: k },
        [0, 1, 2, 3, 4]
          .filter((i) => i !== k && i !== dropped)
          .map((i) => ({ text: WORDS[i]!, key: i, note: `${MEANING[i]!} This probability is ${p}.` })),
      ),
      explanation: md`${MEANING[k]!} The probability here is ${p}, so the event is **${WORDS[k]!}**.`,
    };
  },
};

/** What goes wrong when a probability in this form is compared without converting it. */
const slip = (shown: string) =>
  shown.includes("frac")
    ? "You can't judge a fraction by the size of its top or bottom number. Divide:"
    : shown.endsWith("%")
      ? "Don't compare a percent with a decimal until they are in the same form:"
      : "Don't go by the digits alone. Line up the decimal points:";

/** Four probabilities in mixed forms: which is the most (or least) likely? DOK 2. */
export const compareLikelihoods: Generator = {
  id: "7.SP.5:compare-likelihoods",
  standard: "NC.7.SP.5",
  make(rng) {
    const context = rng.pick([
      { intro: "The table shows the probability of rain today in four towns.", head: "Town", names: ["Ashby", "Brook", "Colton", "Dover"], ask: (w: string) => `In which town is rain ***${w}*** likely?` },
      { intro: "The table shows the probability of winning a prize at four carnival games.", head: "Game", names: ["Ring toss", "Duck pond", "Bean bags", "Balloon darts"], ask: (w: string) => `At which game is winning a prize ***${w}*** likely?` },
      { intro: "The table shows the probability of four events.", head: "Event", names: ["Event J", "Event K", "Event L", "Event M"], ask: (w: string) => `Which event is ***${w}*** likely to happen?` },
      { intro: "The table shows the probability that each of four buses will be late.", head: "Bus", names: ["Red Line", "Blue Line", "Green Line", "Gold Line"], ask: (w: string) => `Which bus is ***${w}*** likely to be late?` },
    ]);
    // Work in thousandths. One fraction, then nearby decimals and percents.
    const [n, d] = rng.pick([[1, 8], [1, 5], [1, 4], [3, 10], [3, 8], [2, 5], [1, 2], [3, 5], [5, 8], [7, 10], [3, 4], [4, 5], [7, 8]] as const);
    const values = [(n * 1000) / d];
    while (values.length < 4) {
      const v = values[0]! + 10 * rng.int(-12, 12);
      const hundredths = Math.floor(v / 10) * 10; // decimals and percents have at most two places
      if (hundredths >= 20 && hundredths <= 980 && values.every((u) => Math.abs(u - hundredths) >= 15)) values.push(hundredths);
    }
    const forms = ["fraction", "decimal", "percent", rng.pick(["decimal", "percent"])];
    const items = rng.shuffle(
      values.map((v, i) => {
        const dec = `${v / 1000}`;
        const shown = forms[i] === "fraction" ? tfrac(n, d) : forms[i] === "percent" ? `${v / 10}%` : dec;
        return { v, dec, shown, same: shown === dec ? dec : `${shown} = ${dec}` };
      }),
    );
    const most = rng.next() < 0.5;
    const target = (most ? Math.max : Math.min)(...values);
    const at = items.findIndex((x) => x.v === target);
    const right = items[at]!;
    const compare = most ? "less" : "greater";
    return {
      standard: "NC.7.SP.5",
      type: "mc",
      calculator: false,
      difficulty: 2,
      prompt: md`${context.intro}

| ${context.head} | Probability |
|---|---|
${items.map((x, i) => `| ${context.names[i]!} | ${x.shown} |`).join("\n")}

${context.ask(most ? "most" : "least")}`,
      ...mcFields(
        { text: context.names[at]!, key: at },
        items.flatMap((x, i) =>
          i === at
            ? []
            : [{ text: context.names[i]!, key: i, note: md`${slip(x.shown)} ${x.same}, which is ${compare} than ${right.dec}.` }],
        ),
      ),
      explanation: md`Write every probability as a decimal: ${items.map((x) => x.same).join("; ")}. The ${most ? "greatest" : "least"} is ${right.dec}, so the answer is **${context.names[at]!}**.`,
    };
  },
};

/** A frequency table; find one outcome's relative frequency. The total is given only some of the time. DOK 1. */
export const relativeFrequency: Generator = {
  id: "7.SP.6:relative-frequency",
  standard: "NC.7.SP.6",
  make(rng) {
    const c = rng.pick([
      { did: "Rosa spun a spinner many times", unit: "spins", head: "Color", names: ["Red", "Blue", "Green", "Yellow"], ask: (x: string) => `landing on ${x.toLowerCase()}` },
      { did: "Hugo picked a tile from a bag, recorded its shape, and put it back, many times", unit: "picks", head: "Shape", names: ["Circle", "Square", "Triangle", "Star"], ask: (x: string) => `picking a ${x.toLowerCase()}` },
      { did: "A park ranger recorded the birds she saw", unit: "birds", head: "Bird", names: ["Robin", "Crow", "Sparrow", "Hawk"], ask: (x: string) => `seeing a ${x.toLowerCase()}` },
      { did: "A cafe recorded the drinks it sold", unit: "drinks", head: "Drink", names: ["Tea", "Coffee", "Cocoa", "Juice"], ask: (x: string) => `selling ${x.toLowerCase()}` },
    ]);
    const names = rng.shuffle(c.names).slice(0, rng.int(3, 4));
    const total = rng.pick([20, 25, 40, 50, 80, 100]);
    // Everyone gets 2, then the rest are handed out one at a time.
    const weights = names.map(() => rng.int(1, 5));
    const bag = weights.flatMap((w, i) => Array.from({ length: w }, () => i));
    const counts = names.map(() => 2);
    for (let left = total - 2 * names.length; left > 0; left--) counts[rng.pick(bag)]!++;
    const i = rng.int(0, names.length - 1);
    const count = counts[i]!;
    const showTotal = rng.next() < 0.4;
    const answer = reduced(count, total);
    const dec = count / total;
    const totalStep = showTotal
      ? md`The total is ${total} ${c.unit}.`
      : md`Add to find the total: \(${counts.join(" + ")} = ${total}\) ${c.unit}.`;
    return {
      standard: "NC.7.SP.6",
      type: "numeric",
      calculator: false,
      difficulty: 1,
      prompt: md`${c.did}. The table shows the results${showTotal ? ` for ${total} ${c.unit}` : ""}.

| ${c.head} | Frequency |
|---|---|
${names.map((x, j) => `| ${x} | ${counts[j]!} |`).join("\n")}

What is the relative frequency of ${c.ask(names[i]!)}? Write your answer as a fraction or a decimal.`,
      answer,
      explanation: md`${totalStep} ${names[i]!} has a frequency of ${count}. Relative frequency: \(\tfrac{${count}}{${total}} = ${dec}\).`,
    };
  },
};

/** Expected count = probability × number of trials. From a given probability (DOK 1) or from data (DOK 2). */
export const predictCount: Generator = {
  id: "7.SP.6:predict-count",
  standard: "NC.7.SP.6",
  make(rng) {
    const base = { standard: "NC.7.SP.6", type: "numeric", calculator: true } as const;
    if (rng.next() < 0.4) {
      const c = rng.pick([
        { p: "a spinner will land on orange", ask: (N: number) => `The spinner is spun ${N} times. How many times should it be expected to land on orange?` },
        { p: "a claw machine will grab a toy", ask: (N: number) => `The claw machine is played ${N} times. How many times should it be expected to grab a toy?` },
        { p: "a customer at a sandwich shop will ask for extra cheese", ask: (N: number) => `The shop has ${N} customers today. How many should be expected to ask for extra cheese?` },
      ]);
      const percent = 5 * rng.int(1, 19);
      const N = 20 * rng.int(2, 30);
      const value = (percent * N) / 100;
      const dec = decimal(percent);
      return {
        ...base,
        // Easy to do by hand: 40% of 120, 25% of 80, 15% of 200.
        calculator: percent % 10 !== 0 && percent % 25 !== 0 && N % 100 !== 0,
        difficulty: 1,
        prompt: md`The probability that ${c.p} is ${rng.pick([dec, `${percent}%`])}. ${c.ask(N)}`,
        answer: String(value),
        explanation: md`Multiply the probability by the number of trials: \(${dec} \times ${N} = ${value}\).`,
      };
    }
    const c = rng.pick([
      { data: (k: number, n: number) => `A gardener planted ${n} seeds, and ${k} of them sprouted.`, ask: (N: number) => `how many of the next ${N} seeds should she expect to sprout?` },
      { data: (k: number, n: number) => `Wen threw ${n} darts, and ${k} of them hit the target.`, ask: (N: number) => `how many of the next ${N} darts should he expect to hit the target?` },
      { data: (k: number, n: number) => `A librarian checked ${n} returned books, and ${k} of them were late.`, ask: (N: number) => `how many of the next ${N} returned books should she expect to be late?` },
      { data: (k: number, n: number) => `Of the first ${n} people to enter a museum, ${k} took a map.`, ask: (N: number) => `how many of the next ${N} people should be expected to take a map?` },
    ]);
    for (;;) {
      const n = rng.pick([20, 25, 40, 50, 60, 75, 80, 100]);
      const k = rng.int(2, n - 2);
      const N = 10 * rng.int(3, 80);
      if (N <= n || (k * N) % n !== 0) continue;
      const value = (k * N) / n;
      const g = gcd(k, n);
      const simplify = g === 1 ? "" : md` = \tfrac{${k / g}}{${n / g}}`;
      return {
        ...base,
        difficulty: 2,
        prompt: md`${c.data(k, n)} Based on these results, ${c.ask(N)}`,
        answer: String(value),
        explanation: md`The relative frequency is \(\tfrac{${k}}{${n}}${simplify}\). Multiply by the number of new trials: \(\tfrac{${k / g}}{${n / g}} \times ${N} = ${value}\).`,
      };
    }
  },
};

export const generators: Generator[] = [describeLikelihood, compareLikelihoods, relativeFrequency, predictCount];
