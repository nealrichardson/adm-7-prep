import type { Generator, Rng } from "../../engine/types";
import { mcFields, md } from "../helpers";

const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));
const simplify = (n: number, d: number) => ({ n: n / gcd(n, d), d: d / gcd(n, d) });

/** n/d exactly as given, in LaTeX. */
const raw = (n: number, d: number) => `\\tfrac{${n}}{${d}}`;
/** n/d in simplest form, in LaTeX. */
const frac = (n: number, d: number) => {
  const s = simplify(n, d);
  return raw(s.n, s.d);
};
/** "n/d" in simplest form, as an answer. */
const answer = (n: number, d: number) => {
  const s = simplify(n, d);
  return `${s.n}/${s.d}`;
};
/** "6/18 = 1/3", or just "5/18" when it is already in simplest form. */
const simplified = (n: number, d: number) => (gcd(n, d) === 1 ? raw(n, d) : `${raw(n, d)} = ${frac(n, d)}`);

/** Split `total` into `parts` whole numbers that are each at least `min`. */
function split(rng: Rng, total: number, parts: number, min: number): number[] {
  const spare = total - parts * min;
  const cuts = [0, ...Array.from({ length: parts - 1 }, () => rng.int(0, spare)).sort((a, b) => a - b), spare];
  return cuts.slice(1).map((c, i) => c - cuts[i]! + min);
}

const BAGS = [
  { item: "marble", holder: "A bag" },
  { item: "bead", holder: "A jar" },
  { item: "button", holder: "A box" },
  { item: "paper clip", holder: "A drawer" },
] as const;
const COLORS = ["red", "blue", "green", "yellow", "white", "black", "purple"] as const;

/** Favorable ÷ total when every outcome is equally likely. DOK 1. */
export const uniformModel: Generator = {
  id: "7.SP.7:uniform-model",
  standard: "NC.7.SP.7",
  make(rng) {
    const base = { standard: "NC.7.SP.7", type: "numeric", calculator: false, difficulty: 1 } as const;
    if (rng.next() < 0.6) {
      const { item, holder } = rng.pick(BAGS);
      const colors = rng.shuffle(COLORS).slice(0, rng.int(3, 4));
      const counts = colors.map(() => rng.int(2, 9));
      const total = counts.reduce((a, b) => a + b, 0);
      const [a, b] = [counts[0]!, counts[1]!];
      const kind = rng.pick(["one", "not", "or"] as const);
      const event = { one: `${colors[0]}`, not: `***not*** ${colors[0]}`, or: `${colors[0]} or ${colors[1]}` }[kind];
      const good = { one: a, not: total - a, or: a + b }[kind];
      const how = {
        one: `${a} of them are ${colors[0]}.`,
        not: md`\(${total} - ${a} = ${good}\) of them are not ${colors[0]}.`,
        or: md`\(${a} + ${b} = ${good}\) of them are ${colors[0]} or ${colors[1]}.`,
      }[kind];
      const bullets = rng.shuffle(colors.map((c, i) => `- ${counts[i]} ${c} ${item}s`)).join("\n");
      return {
        ...base,
        prompt: `${holder} holds these ${item}s.\n\n${bullets}\n\nOne ${item} is chosen at random. What is the probability that it is ${event}?`,
        answer: answer(good, total),
        explanation: md`There are ${total} ${item}s in all, and each one is equally likely to be chosen. ${how} The probability is \(${simplified(good, total)}\).`,
      };
    }
    const n = rng.pick([10, 12, 15, 16, 18, 20, 24, 25, 30, 36, 40]);
    const thing = rng.pick(["cards", "tiles", "tickets", "slips of paper"]);
    const one = thing.replace(/^(\w+)s\b/, "$1");
    const kind = rng.pick(["greater than", "less than", "a multiple of"] as const);
    const k = kind === "a multiple of" ? rng.int(2, Math.floor(n / 2)) : rng.int(3, n - 2);
    const matches = Array.from({ length: n }, (_, i) => i + 1).filter((x) =>
      kind === "greater than" ? x > k : kind === "less than" ? x < k : x % k === 0,
    );
    const good = matches.length;
    const list = good <= 6 ? matches.join(", ") : `${matches[0]}, ${matches[1]}, and so on up to ${matches[good - 1]}`;
    return {
      ...base,
      prompt: `A set of ${n} ${thing} is numbered from 1 to ${n}. Each number is used once. One ${one} is chosen at random. What is the probability that its number is ${kind} ${k}?`,
      answer: answer(good, n),
      explanation: md`All ${n} numbers are equally likely. The numbers that are ${kind.replace("a multiple", "multiples")} ${k} are ${list}. That's ${good} numbers, so the probability is \(${simplified(good, n)}\).`,
    };
  },
};

const MODELS = [
  { about: "a spinner with sections of different sizes", head: "Color", event: "the spinner stops on", names: ["Red", "Blue", "Green", "Yellow", "White", "Black", "Purple"] },
  { about: "the prize a player wins in a carnival game", head: "Prize", event: "a player wins a", names: ["Poster", "Sticker", "Yo-yo", "Keychain", "Whistle"] },
  { about: "the kind of shell found at a beach", head: "Shell", event: "the next shell found is a", names: ["Clam", "Scallop", "Cockle", "Whelk", "Mussel"] },
  { about: "the snack a machine gives out", head: "Snack", event: "the machine gives out", names: ["Pretzels", "Popcorn", "Raisins", "Crackers", "Peanuts"] },
] as const;

/** Use "the probabilities add to 1" on a table with one or two missing values. DOK 1–2. */
export const missingProbability: Generator = {
  id: "7.SP.7:missing-probability",
  standard: "NC.7.SP.7",
  make(rng) {
    const m = rng.pick(MODELS);
    const names = rng.shuffle<string>(m.names).slice(0, 4);
    // Whole-number parts of `den`; decimals use hundredths in steps of 0.05.
    const decimal = rng.next() < 0.5;
    const den = decimal ? 20 : rng.pick([8, 10, 12, 16, 20]);
    const tex = (n: number) => (decimal ? String((n * 5) / 100) : frac(n, den));
    const value = (n: number) => (decimal ? tex(n) : answer(n, den));
    const sumText = (ns: number[]) => ns.map((n) => (decimal ? tex(n) : raw(n, den))).join(" + ");
    const total = (n: number) => (decimal ? tex(n) : raw(n, den));
    const one = decimal ? "1" : raw(den, den);
    const finish = (n: number) => (decimal ? tex(n) : simplified(n, den));
    const kind = rng.pick(["one", "equal", "or"] as const);
    // parts[0] is always missing; in "equal", parts[1] is missing too and has the same value.
    let parts: number[];
    if (kind === "equal") {
      const e = rng.int(1, (den - 2) / 2);
      parts = [e, e, ...split(rng, den - 2 * e, 2, 1)];
    } else parts = split(rng, den, 4, 1);
    const missing = kind === "equal" ? 2 : 1;
    const known = parts.slice(missing);
    const knownSum = known.reduce((a, b) => a + b, 0);
    const [a, b] = [names[0]!, names[1]!];
    const low = (s: string) => s.toLowerCase();
    const rows = rng
      .shuffle(names.map((name, i) => `| ${name} | ${i < missing ? "?" : md`\(${tex(parts[i]!)}\)`} |`))
      .join("\n");
    const event = kind === "or" ? `${low(a)} or ${low(b)}` : low(a);
    const extra = kind === "equal" ? ` The probabilities of ${low(a)} and ${low(b)} are equal.` : "";
    const good = kind === "or" ? parts[0]! + parts[1]! : parts[0]!;
    const start = md`The four probabilities add to 1. The known ones add to \(${sumText(known)} = ${total(knownSum)}\).`;
    const left = den - knownSum;
    const others = parts.slice(2);
    const otherSum = others.reduce((x, y) => x + y, 0);
    const explanation = {
      one: md`${start} So the missing probability is \(${one} - ${total(knownSum)} = ${finish(left)}\).`,
      equal: md`${start} That leaves \(${one} - ${total(knownSum)} = ${total(left)}\) for ${low(a)} and ${low(b)} together. They are equal, so each one gets half: \(${finish(good)}\).`,
      or: md`The four probabilities add to 1. The outcomes that are ***not*** ${low(a)} or ${low(b)} add to \(${sumText(others)} = ${total(otherSum)}\). So the probability of ${event} is \(${one} - ${total(otherSum)} = ${finish(good)}\).`,
    }[kind];
    return {
      standard: "NC.7.SP.7",
      type: "numeric",
      calculator: false,
      difficulty: kind === "one" ? 1 : 2,
      prompt: `The table shows a probability model for ${m.about}.${extra}\n\n| ${m.head} | Probability |\n|---|---|\n${rows}\n\nWhat is the probability that ${m.event} ${event}?`,
      answer: value(good),
      explanation,
    };
  },
};

const SURVEYS = [
  { who: "A librarian recorded the topic of each book checked out one day.", head: "Topic", next: "the next book checked out is about", names: ["Animals", "Sports", "History", "Science", "Space"] },
  { who: "A ranger recorded the kind of each animal seen on a trail.", head: "Animal", next: "the next animal seen is a", names: ["Deer", "Squirrel", "Rabbit", "Turtle", "Fox"] },
  { who: "A café owner recorded the kind of each drink sold one morning.", head: "Drink", next: "the next drink sold is", names: ["Coffee", "Tea", "Cocoa", "Juice", "Milk"] },
  { who: "A student recorded the color of each car that passed the school.", head: "Color", next: "the next car to pass is", names: ["White", "Black", "Silver", "Blue", "Red"] },
] as const;

/** Turn a frequency table into a probability. DOK 1–2. */
export const modelFromData: Generator = {
  id: "7.SP.7:model-from-data",
  standard: "NC.7.SP.7",
  make(rng) {
    const s = rng.pick(SURVEYS);
    const names = rng.shuffle<string>(s.names).slice(0, 4);
    const total = rng.pick([20, 25, 40, 50, 80, 100, 200]);
    const counts = split(rng, total, 4, 2);
    const [a, b] = [names[0]!.toLowerCase(), names[1]!.toLowerCase()];
    const [ca, cb] = [counts[0]!, counts[1]!];
    const kind = rng.pick(["one", "not", "or"] as const);
    const next = kind === "not" ? s.next.replace(/ is\b/, " is ***not***") : s.next;
    const event = kind === "or" ? `${a} or ${b}` : a;
    const good = { one: ca, not: total - ca, or: ca + cb }[kind];
    const how = {
      one: `The frequency of ${a} is ${ca}.`,
      not: md`\(${total} - ${ca} = ${good}\) of the results are ***not*** ${a}.`,
      or: md`\(${ca} + ${cb} = ${good}\) of the results are ${a} or ${b}.`,
    }[kind];
    const rows = rng.shuffle(names.map((n, i) => ({ n, c: counts[i]! })));
    return {
      standard: "NC.7.SP.7",
      type: "numeric",
      calculator: true,
      difficulty: kind === "one" ? 1 : 2,
      prompt: `${s.who} The table shows the results.\n\n| ${s.head} | Frequency |\n|---|---|\n${rows.map((r) => `| ${r.n} | ${r.c} |`).join("\n")}\n\nBased on the results, what is the probability that ${next} ${event}?`,
      answer: answer(good, total),
      explanation: md`Add the frequencies to find the total: \(${rows.map((r) => r.c).join(" + ")} = ${total}\). ${how} The probability is \(${simplified(good, total)}\).`,
    };
  },
};

/** Tell theoretical from experimental probability. DOK 2. */
export const theoryOrExperiment: Generator = {
  id: "7.SP.7:theory-or-experiment",
  standard: "NC.7.SP.7",
  make(rng) {
    const cube = rng.next() < 0.3;
    const n = cube ? 6 : rng.pick([4, 5, 8, 10]);
    const good = cube ? rng.int(1, 2) : rng.int(1, Math.ceil(n / 2) - 1);
    const trials = rng.pick([40, 50, 60, 80, 100, 120]);
    // Stay within 2 standard deviations, so a fair cube or equal sections stay believable.
    const p = good / n;
    const gap = Math.floor(2 * Math.sqrt(trials * p * (1 - p)));
    let hits = 0;
    // Different from the theoretical probability, and not half (so hits and misses differ).
    while (hits < 2 || hits * n === good * trials || hits * 2 === trials)
      hits = Math.round(p * trials) + rng.int(-gap, gap);
    const color = rng.pick(COLORS);
    const target = rng.int(1, 6);
    const event = !cube ? color : good === 1 ? `a ${target}` : rng.pick(["a number greater than 4", "a number less than 3"]);
    const setup = cube
      ? `Someone rolls a fair number cube, with faces numbered 1 to 6.\n\n- The cube is rolled ${trials} times.\n- In ${hits} of the rolls, it lands on ${event}.`
      : `A spinner has ${n} equal sections.\n\n- ${good === 1 ? "1 section is" : `${good} sections are`} ${color}.\n- The spinner is spun ${trials} times.\n- In ${hits} of the spins, it lands on ${color}.`;
    const text = (t: string, e: string) => md`Theoretical: \(${t}\); experimental: \(${e}\)`;
    const theory = frac(good, n);
    const seen = frac(hits, trials);
    const keys = rng.shuffle([0, 1, 2, 3]);
    return {
      standard: "NC.7.SP.7",
      type: "mc",
      calculator: false,
      difficulty: 2,
      prompt: `${setup}\n\nWhich choice gives the theoretical and experimental probabilities of landing on ${event}?`,
      ...mcFields({ text: text(theory, seen), key: keys[0]! }, [
        {
          text: text(seen, theory),
          key: keys[1]!,
          note: "These are switched. **Theoretical** comes from the equal parts. **Experimental** comes from the results.",
        },
        {
          text: text(theory, frac(trials - hits, trials)),
          key: keys[2]!,
          note: md`This experimental probability counts the ${trials - hits} times it did ***not*** land on ${event}.`,
        },
        {
          text: text(frac(good, n - good), seen),
          key: keys[3]!,
          note: md`This theoretical probability compares ${good} to the other ${n - good}. Divide by the **total**, ${n}.`,
        },
      ]),
      explanation: md`Theoretical: ${good} of the ${n} equal ${cube ? "faces" : "sections"} ${good === 1 ? "is a match" : "are matches"}, so \(${simplified(good, n)}\). Experimental: it happened ${hits} times in ${trials} tries, so \(${simplified(hits, trials)}\).`,
    };
  },
};

export const generators: Generator[] = [uniformModel, missingProbability, modelFromData, theoryOrExperiment];
