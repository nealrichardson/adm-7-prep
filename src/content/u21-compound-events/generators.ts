import type { Generator, Problem, Rng } from "../../engine/types";
import { fig } from "../../visuals/figure";
import { mcFields, md } from "../helpers";

const STANDARD = "NC.7.SP.8" as const;

const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));

/** A probability as [favorable, total]. */
type Prob = readonly [number, number];
type Mistake = { p: Prob; note: string };

const sameValue = (p: Prob, q: Prob) => p[0] * q[1] === q[0] * p[1];
const simplest = ([n, d]: Prob): Prob => [n / gcd(n, d), d / gcd(n, d)];
const slash = (p: Prob) => simplest(p).join("/");
const tex = ([n, d]: Prob) => md`\tfrac{${n}}{${d}}`;
/** "6/36 = 1/6", or just "5/36" when it is already in simplest form. */
const reduced = (p: Prob) => (gcd(p[0], p[1]) === 1 ? tex(p) : md`${tex(p)} = ${tex(simplest(p))}`);

/**
 * Choices in numeric order, with the correct answer's position picked first so
 * that no letter is favored. Returns null if there are too few usable mistakes.
 */
function probabilityChoices(
  rng: Rng,
  correct: Prob,
  mistakes: Mistake[],
): Pick<Problem, "choices" | "answer" | "distractorNotes"> | null {
  const usable: Mistake[] = [];
  for (const m of mistakes) {
    if (m.p[0] <= 0 || m.p[0] >= m.p[1]) continue;
    if (sameValue(m.p, correct) || usable.some((u) => sameValue(u.p, m.p))) continue;
    usable.push(m);
  }
  const value = (p: Prob) => p[0] / p[1];
  const below = rng.shuffle(usable.filter((m) => value(m.p) < value(correct)));
  const above = rng.shuffle(usable.filter((m) => value(m.p) > value(correct)));
  const splits = [0, 1, 2, 3].filter((k) => below.length >= k && above.length >= 3 - k);
  if (splits.length === 0) return null;
  const k = rng.pick(splits);
  const direction = rng.pick([1, -1]); // ascending or descending
  const option = (p: Prob) => ({ text: md`\(${tex(simplest(p))}\)`, key: direction * value(p) });
  return mcFields(
    option(correct),
    [...below.slice(0, k), ...above.slice(0, 3 - k)].map((m) => ({ ...option(m.p), note: m.note })),
  );
}

const MENUS = [
  { who: "A smoothie shop lets you build a smoothie.", one: "smoothie", parts: [["fruit", "fruits"], ["kind of milk", "kinds of milk"], ["topping", "toppings"]] },
  { who: "A shop prints custom T-shirts.", one: "T-shirt", parts: [["shirt color", "shirt colors"], ["size", "sizes"], ["design", "designs"]] },
  { who: "A game lets you build a character.", one: "character", parts: [["hat", "hats"], ["cape", "capes"], ["pet", "pets"]] },
  { who: "A camp lets each camper plan a day.", one: "day", parts: [["morning activity", "morning activities"], ["lunch", "lunches"], ["afternoon activity", "afternoon activities"]] },
] as const;

/** Count the outcomes when choosing one from each of 2 or 3 groups. DOK 1. */
export const countOutcomes: Generator = {
  id: "7.SP.8:count-outcomes",
  standard: STANDARD,
  make(rng) {
    const menu = rng.pick(MENUS);
    const parts = menu.parts.slice(0, rng.int(2, 3));
    const counts = parts.map(() => rng.int(2, 6));
    const total = counts.reduce((a, b) => a * b, 1);
    const [first, second, third] = counts;
    return {
      standard: STANDARD,
      type: "numeric",
      calculator: false,
      difficulty: 1,
      prompt: md`${menu.who} You choose one from each group.

${parts.map(([, many], i) => `- ${counts[i]} ${many}`).join("\n")}

How many different outcomes are in the sample space?`,
      answer: String(total),
      explanation: md`Picture a tree diagram. It starts with ${first} branches, one for each ${parts[0]![0]}. Each of those splits into ${second} branches, one for each ${parts[1]![0]}${third === undefined ? "" : md`. Each of those splits into ${third} branches, one for each ${parts[2]![0]}`}. Multiply: \(${counts.join(md` \times `)} = ${total}\). Each path is one possible ${menu.one}.`,
    };
  },
};

/** A number spinner and a second, independent device. DOK 1. */
export const twoDevices: Generator = {
  id: "7.SP.8:two-devices",
  standard: STANDARD,
  make(rng) {
    const n = rng.pick([5, 8, 9, 10, 12]);
    const low = rng.int(3, n - 1);
    const high = rng.int(2, n - 2);
    const event = rng.pick([
      { text: `a number less than ${low}`, test: (x: number) => x < low },
      { text: `a number greater than ${high}`, test: (x: number) => x > high },
      { text: "an even number", test: (x: number) => x % 2 === 0 },
      { text: "an odd number", test: (x: number) => x % 2 === 1 },
    ]);
    const good = Array.from({ length: n }, (_, i) => i + 1).filter(event.test);

    const letters = ["A", "B", "C", "D", "E"].slice(0, rng.int(3, 5));
    const face = rng.int(1, 6);
    const side = rng.pick(["heads", "tails"]);
    const letter = rng.pick(letters);
    const second = rng.pick([
      { setup: "Then she flips a fair coin.", total: 2, ways: 1, text: `the coin lands on ${side}` },
      { setup: "Then she rolls a number cube with sides numbered 1 to 6.", total: 6, ways: 1, text: `the number cube lands on ${face}` },
      { setup: "Then she rolls a number cube with sides numbered 1 to 6.", total: 6, ways: 3, text: "the number cube lands on an even number" },
      {
        setup: `Then she picks one card at random from ${letters.length} cards labeled ${letters.join(", ")}.`,
        total: letters.length,
        ways: 1,
        text: `the card is labeled ${letter}`,
      },
    ]);
    const p: Prob = [good.length * second.ways, n * second.total];
    const name = rng.pick(["Imani", "Sofia", "Mei", "Leila"]);
    const spinner = fig({
      kind: "spinner",
      alt: `A spinner with ${n} equal sections numbered 1 to ${n}.`,
      sectors: Array.from({ length: n }, (_, i) => ({ label: `${i + 1}` })),
    });
    return {
      standard: STANDARD,
      type: "numeric",
      calculator: false,
      difficulty: 1,
      prompt: md`${name} spins the spinner shown. Its sections are equal. ${second.setup}

${spinner}

What is the probability that the spinner lands on ${event.text} and ${second.text}?`,
      answer: slash(p),
      explanation: md`The sample space has \(${n} \times ${second.total} = ${p[1]}\) equally likely outcomes. The spinner has ${good.length} ${good.length === 1 ? "number that works" : "numbers that work"} (${good.join(", ")}). There ${second.ways === 1 ? "is 1 way" : `are ${second.ways} ways`} for the second part to work. That makes \(${good.length} \times ${second.ways} = ${p[0]}\) outcomes in the event. The probability is \(${reduced(p)}\).`,
    };
  },
};

/** Sums on two identical number spinners (or two number cubes). DOK 2. */
export const sumOfTwo: Generator = {
  id: "7.SP.8:sum-of-two",
  standard: STANDARD,
  make(rng) {
    for (;;) {
      const n = rng.pick([4, 5, 6, 8]);
      const kind = rng.pick(["exactly", "less", "least"] as const);
      const s = kind === "exactly" ? rng.int(3, 2 * n - 1) : kind === "less" ? rng.int(4, 6) : rng.int(2 * n - 3, 2 * n - 1);
      const inEvent = (sum: number) => (kind === "exactly" ? sum === s : kind === "less" ? sum < s : sum >= s);
      const inBoundarySlip = (sum: number) => (kind === "less" ? sum <= s : sum > s);

      const pairs: [number, number][] = [];
      for (let a = 1; a <= n; a++) for (let b = 1; b <= n; b++) pairs.push([a, b]);
      const good = pairs.filter(([a, b]) => inEvent(a + b));
      const unordered = good.filter(([a, b]) => a <= b).length;
      const slip = pairs.filter(([a, b]) => inBoundarySlip(a + b)).length;
      const sums = Array.from({ length: 2 * n - 1 }, (_, i) => i + 2);
      const goodSums = sums.filter(inEvent).length;
      const total = n * n;
      const p: Prob = [good.length, total];

      const mistakes: Mistake[] = [
        {
          p: [unordered, total],
          note: md`This counts pairs like (1, 2) and (2, 1) as one outcome. They are two different outcomes.`,
        },
        {
          p: [goodSums, sums.length],
          note: md`This treats the ${sums.length} possible sums as equally likely. They aren't: some sums can be made in more ways than others.`,
        },
        {
          p: [good.length, 2 * n],
          note: md`The sample space has \(${n} \times ${n} = ${total}\) outcomes, not \(${n} + ${n} = ${2 * n}\).`,
        },
        {
          p: [unordered, (n * (n + 1)) / 2],
          note: md`This ignores the order everywhere, so it has only ${(n * (n + 1)) / 2} pairs. Those pairs are not equally likely. Count all ${total} ordered outcomes.`,
        },
      ];
      if (kind === "exactly") {
        mistakes.push({
          p: [1, total],
          note: md`This counts only one way to make a sum of ${s}. There are ${good.length} ways.`,
        });
      } else {
        mistakes.push({
          p: [slip, total],
          note:
            kind === "less"
              ? md`This includes sums of ${s}. "Less than ${s}" does not include ${s}.`
              : md`This leaves out sums of ${s}. "At least ${s}" means ${s} or more.`,
        });
      }
      const fields = probabilityChoices(rng, p, mistakes);
      if (!fields) continue;

      const name = rng.pick(["Tomas", "Aisha", "Wren", "Kofi", "Yuki"]);
      const setup =
        n === 6
          ? md`${name} rolls two number cubes, each with sides numbered 1 to 6.`
          : md`${name} spins two spinners. Each spinner has ${n} equal sections numbered 1 to ${n}.`;
      const phrase = kind === "exactly" ? `exactly ${s}` : kind === "less" ? `less than ${s}` : `at least ${s}`;
      return {
        standard: STANDARD,
        type: "mc",
        calculator: false,
        difficulty: 2,
        prompt: md`${setup} What is the probability that the sum of the two numbers is ${phrase}?`,
        ...fields,
        explanation: md`There are \(${n} \times ${n} = ${total}\) equally likely outcomes. The outcomes with a sum that is ${phrase} are ${good.map(([a, b]) => `(${a}, ${b})`).join(", ")}. That is ${good.length} outcomes, so the probability is \(${reduced(p)}\).`,
      };
    }
  },
};

/** Two draws from a bag, with or without replacement. DOK 2. */
export const twoDraws: Generator = {
  id: "7.SP.8:two-draws",
  standard: STANDARD,
  make(rng) {
    for (;;) {
      const [x, y] = rng.shuffle(["red", "blue", "green", "white", "purple"]);
      const thing = rng.pick(["marble", "tile", "button", "bead"]);
      const a = rng.int(2, 5);
      const b = rng.int(1, 5);
      const n = a + b;
      if (n > 8) continue;
      const replace = rng.next() < 0.5;
      const both = rng.next() < 0.5;

      const m = replace ? n : n - 1; // things in the bag for the second draw
      const ways2 = both ? (replace ? a : a - 1) : b;
      const p: Prob = [a * ways2, n * m];
      const things = `${thing}s`;

      const mistakes: Mistake[] = [
        replace
          ? {
              p: [both ? a * (a - 1) : a * b, n * (n - 1)],
              note: md`This is the answer if the first ${thing} is **not** put back. It is put back, so the second draw is from all ${n} ${things}.`,
            }
          : {
              p: [both ? a * a : a * b, n * n],
              note: md`This is the answer if the first ${thing} **is** put back. It isn't, so only ${n - 1} ${things} are left for the second draw.`,
            },
        { p: [a, n], note: md`This is the probability for the **first** draw only. The second draw has to work too.` },
        {
          p: [ways2, m],
          note: md`This is the probability for the **second** draw only. The first draw has to work too.`,
        },
      ];
      if (both) {
        mistakes.push(
          replace
            ? {
                p: [a * (a - 1), n * n],
                note: md`The first ${thing} is put back, so there are still ${a} ${x} ${things} for the second draw, not ${a - 1}.`,
              }
            : {
                p: [a * (a - 1), n * n],
                note: md`After the first draw, only ${n - 1} ${things} are left. The sample space has \(${n} \times ${n - 1}\) outcomes, not \(${n} \times ${n}\).`,
              },
          replace
            ? {
                p: [a * a, n * (n - 1)],
                note: md`The first ${thing} is put back, so there are ${n} ${things} for the second draw, not ${n - 1}.`,
              }
            : {
                p: [a * a, n * (n - 1)],
                note: md`After a ${x} ${thing} is taken out, only ${a - 1} ${x} ${a - 1 === 1 ? thing : things} can be drawn second, not ${a}.`,
              },
        );
      } else {
        mistakes.push(
          {
            p: [2 * a * b, n * m],
            note: md`This also counts ${y} first and then ${x}. The question asks for ${x} **first**.`,
          },
          {
            p: [a * (b - 1), n * m],
            note: md`The first draw is ${x}, so all ${b} ${y} ${b === 1 ? thing : things} are still in the bag for the second draw.`,
          },
        );
      }
      const fields = probabilityChoices(rng, p, mistakes);
      if (!fields) continue;

      const name = rng.pick(["Hassan", "Elena", "Jonah", "Nadia"]);
      return {
        standard: STANDARD,
        type: "mc",
        calculator: false,
        difficulty: 2,
        prompt: md`A bag holds ${a} ${x} ${things} and ${b} ${y} ${b === 1 ? thing : things}. ${name} takes out one ${thing} at random and ${replace ? "***puts it back***" : "does ***not*** put it back"}. Then ${name} takes out a second ${thing} at random. What is the probability that ${both ? `both ${things} are ${x}` : `the first ${thing} is ${x} and the second ${thing} is ${y}`}?`,
        ...fields,
        explanation: md`There are ${n} ${things} for the first draw and ${m} for the second, so the sample space has \(${n} \times ${m} = ${n * m}\) outcomes. There are ${a} ways to draw ${x} first. Then there ${ways2 === 1 ? "is 1 way" : `are ${ways2} ways`} to draw ${both ? x : y} second. That makes \(${a} \times ${ways2} = ${a * ways2}\) outcomes in the event. The probability is \(${reduced(p)}\).`,
      };
    }
  },
};

const SIMULATIONS = [
  {
    setup: (k: number) => `A quiz has ${k} true-or-false questions. Priya will guess on every question.`,
    trial: (k: number) => `In each trial, she flips a coin ${k} times. Heads means a correct guess.`,
    one: "correct guess",
    count: "correct guesses",
    chance: 1 / 2,
  },
  {
    setup: (k: number) => `A frog in a video game lands on a lily pad in \\(\\tfrac13\\) of its jumps. The frog will jump ${k} times.`,
    trial: (k: number) => `In each trial, a player rolls a number cube ${k} times. A 1 or a 2 means the frog lands on a lily pad.`,
    one: "lily pad landing",
    count: "lily pad landings",
    chance: 1 / 3,
  },
  {
    setup: (k: number) => `A bus is on time on 70% of days. Marta will ride the bus on ${k} days.`,
    trial: (k: number) => `In each trial, she picks ${k} random digits from 0 to 9. The digits 0 to 6 mean the bus is on time.`,
    one: "on-time day",
    count: "on-time days",
    chance: 7 / 10,
  },
] as const;

/** Estimate a probability from a simulation's frequency table. DOK 1 (one row) or 2 (several rows). */
export const simulationTable: Generator = {
  id: "7.SP.8:simulation-table",
  standard: STANDARD,
  make(rng) {
    for (;;) {
      const sim = rng.pick(SIMULATIONS);
      const k = rng.int(2, 4);
      const trials = rng.pick([20, 25, 40, 50, 80]);
      const frequency = Array.from({ length: k + 1 }, () => 0);
      for (let t = 0; t < trials; t++) {
        let hits = 0;
        for (let i = 0; i < k; i++) if (rng.next() < sim.chance) hits++;
        frequency[hits]!++;
      }
      // "At least" and "fewer than" always cover two or more rows: no "at least 4 of 4" or "fewer than 1".
      const kind = rng.pick(["exactly", "at least", "fewer than"] as const);
      const j = kind === "exactly" ? rng.int(1, k) : kind === "at least" ? rng.int(1, k - 1) : rng.int(2, k);
      const inEvent = (x: number) => (kind === "exactly" ? x === j : kind === "at least" ? x >= j : x < j);
      const rows = frequency.flatMap((_, x) => (inEvent(x) ? [x] : []));
      const hits = rows.reduce((sum, x) => sum + frequency[x]!, 0);
      if (hits === 0 || hits === trials) continue;
      const p: Prob = [hits, trials];
      const what = j === 1 ? sim.one : sim.count;
      return {
        standard: STANDARD,
        type: "numeric",
        calculator: false,
        difficulty: rows.length === 1 ? 1 : 2,
        prompt: md`${sim.setup(k)} ${sim.trial(k)} The table shows the results of ${trials} trials.

| Number of ${sim.count} | Frequency |
|---|---|
${frequency.map((f, x) => `| ${x} | ${f} |`).join("\n")}

Based on the simulation, what is the probability of ${kind} ${j} ${what}?`,
        answer: slash(p),
        explanation: md`${rows.length === 1 ? md`The row that fits is ${rows[0]}. Its frequency is ${hits}.` : md`The rows that fit are ${rows.join(", ")}. Add their frequencies: \(${rows.map((x) => frequency[x]).join(" + ")} = ${hits}\).`} There were ${trials} trials, so the estimate is \(${reduced(p)}\).`,
      };
    }
  },
};

export const generators: Generator[] = [countOutcomes, twoDevices, sumOfTwo, twoDraws, simulationTable];
