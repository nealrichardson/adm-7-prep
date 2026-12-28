import type { Generator, Rng } from "../../engine/types";
import { mcFields, md, type Option } from "../helpers";

const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));

/** Two whole numbers from 2 to `hi` with no common factor, for a ratio in simplest form. */
function simplestRatio(rng: Rng, hi: number): [number, number] {
  for (;;) {
    const a = rng.int(2, hi);
    const b = rng.int(2, hi);
    if (gcd(a, b) === 1) return [a, b];
  }
}

/** 38.5 → "38.50", 40 → "40". Amounts are always whole cents. */
const cents = (n: number) => (Number.isInteger(n) ? `${n}` : n.toFixed(2));

/** "a 7%", but "an 8%", "an 11%", "an 18%". */
const aPercent = (n: number) => `${n === 8 || n === 11 || n === 18 ? "an" : "a"} ${n}%`;

/** 2400 → "2,400". */
const commas = (n: number) => n.toLocaleString("en-US");

/** Split a total in a ratio. DOK 1. */
export const shareInRatio: Generator = {
  id: "7.RP.3:share-in-ratio",
  standard: "NC.7.RP.3",
  make(rng) {
    const [place, first, second, together] = rng.pick([
      ["A bakery case has", "muffins", "scones", "baked goods"],
      ["A sports shed has", "footballs", "soccer balls", "balls"],
      ["A garden has", "tulips", "daffodils", "flowers"],
      ["A cafeteria bin has", "forks", "spoons", "utensils"],
    ] as const);
    const [a, b] = simplestRatio(rng, 7);
    const groups = rng.int(3, 12);
    const askFirst = rng.next() < 0.5;
    const part = askFirst ? a : b;
    const wanted = askFirst ? first : second;
    const total = (a + b) * groups;
    return {
      standard: "NC.7.RP.3",
      type: "numeric",
      calculator: false,
      difficulty: 1,
      prompt: md`${place} only ${first} and ${second}. The ratio of ${first} to ${second} is ${a} to ${b}. There are ${total} ${together} in all. How many ${wanted} are there?`,
      unit: wanted,
      answer: String(part * groups),
      explanation: md`One group has \(${a} + ${b} = ${a + b}\) ${together}. The number of groups is \(${total} \div ${a + b} = ${groups}\). Each group has ${part} ${wanted}, so there are \(${groups} \times ${part} = ${part * groups}\) ${wanted}.`,
    };
  },
};

/** Two ratios that share a middle quantity, followed in either direction. DOK 2. */
export const chainedRatio: Generator = {
  id: "7.RP.3:chained-ratio",
  standard: "NC.7.RP.3",
  make(rng) {
    const [place, first, middle, last] = rng.pick([
      ["An orchard has", "apple trees", "pear trees", "plum trees"],
      ["A farm has", "goats", "sheep", "chickens"],
      ["An art room has", "paintbrushes", "markers", "crayons"],
      ["A toy store has", "puzzles", "dolls", "blocks"],
    ] as const);
    let [a, b] = simplestRatio(rng, 6);
    let [m, c] = simplestRatio(rng, 6);
    // The middle numbers must differ, or there is nothing to chain.
    while (b === m) {
      [a, b] = simplestRatio(rng, 6);
      [m, c] = simplestRatio(rng, 6);
    }
    const middleCount = ((b * m) / gcd(b, m)) * rng.int(1, 6);
    const firstCount = (middleCount / b) * a;
    const lastCount = (middleCount / m) * c;
    const askFirst = rng.next() < 0.5;
    const [given, givenName, answer, wanted] = askFirst
      ? ([lastCount, last, firstCount, first] as const)
      : ([firstCount, first, lastCount, last] as const);
    const step1 = askFirst
      ? md`\(${lastCount} \div ${c} \times ${m} = ${middleCount}\)`
      : md`\(${firstCount} \div ${a} \times ${b} = ${middleCount}\)`;
    const step2 = askFirst
      ? md`\(${middleCount} \div ${b} \times ${a} = ${firstCount}\)`
      : md`\(${middleCount} \div ${m} \times ${c} = ${lastCount}\)`;
    return {
      standard: "NC.7.RP.3",
      type: "numeric",
      calculator: false,
      difficulty: 2,
      prompt: md`${place} ${first}, ${middle}, and ${last}.

- For every ${a} ${first}, there are ${b} ${middle}.
- For every ${m} ${middle}, there are ${c} ${last}.

There are ${given} ${givenName}. How many ${wanted} are there?`,
      unit: wanted,
      answer: String(answer),
      explanation: md`Both ratios include ${middle}, so find the number of ${middle} first: ${step1} ${middle}. Then use the other ratio: ${step2} ${wanted}.`,
    };
  },
};

/** One percent step: tax, tip, discount, markup, or commission. Always whole cents. DOK 1. */
export const percentMoney: Generator = {
  id: "7.RP.3:percent-money",
  standard: "NC.7.RP.3",
  make(rng) {
    const base = { standard: "NC.7.RP.3", type: "numeric", calculator: true, difficulty: 1, unit: "dollars" } as const;
    const kind = rng.pick(["tax", "tip", "discount", "markup", "commission"] as const);
    if (kind === "commission") {
      const sales = 100 * rng.int(8, 60);
      const rate = rng.int(3, 12);
      const pay = (sales * rate) / 100;
      const job = rng.pick(["car", "furniture", "carpet", "computer"]);
      return {
        ...base,
        prompt: md`A ${job} salesperson earns ${aPercent(rate)} commission. She sells $${commas(sales)} worth of goods. How much commission does she earn, in dollars?`,
        answer: String(pay),
        explanation: md`A commission is a percent **of the sales**: \(${sales} \times ${rate / 100} = ${pay}\). She earns $${commas(pay)}.`,
      };
    }
    const price = rng.int(12, 90);
    if (kind === "discount") {
      const off = 5 * rng.int(2, 12);
      const result = cents((price * (100 - off)) / 100);
      const item = rng.pick(["blanket", "pair of boots", "board game", "suitcase"]);
      return {
        ...base,
        prompt: md`The regular price of a ${item} is $${price}. It is on sale for ${off}% off. What is the sale price, in dollars?`,
        answer: result,
        explanation: md`${off}% off means you pay \(100\% - ${off}\% = ${100 - off}\%\) of the price: \(${price} \times ${(100 - off) / 100} = ${result}\).`,
      };
    }
    const [rate, prompt, why] =
      kind === "tax"
        ? taxText(price, rng.int(4, 9), rng.pick(["toaster", "sweater", "telescope", "skateboard"]))
        : kind === "tip"
          ? tipText(price, rng.pick([15, 18, 20, 22, 25]))
          : markupText(price, 5 * rng.int(4, 18), rng.pick(["vase", "rug", "clock", "guitar stand"]));
    const result = cents((price * (100 + rate)) / 100);
    return {
      ...base,
      prompt,
      answer: result,
      explanation: md`${why} \(100\% + ${rate}\% = ${100 + rate}\%\), so multiply: \(${price} \times ${(100 + rate) / 100} = ${result}\).`,
    };
  },
};

type PercentText = [rate: number, prompt: string, why: string];
const taxText = (price: number, rate: number, item: string): PercentText => [
  rate,
  md`A ${item} costs $${price}. Sales tax is ${rate}%. What is the total cost with tax, in dollars?`,
  "You pay the whole price plus the tax.",
];
const tipText = (price: number, rate: number): PercentText => [
  rate,
  md`A family's dinner costs $${price}. They leave ${aPercent(rate)} tip. What is the total cost with the tip, in dollars?`,
  "They pay for the whole dinner plus the tip.",
];
const markupText = (price: number, rate: number, item: string): PercentText => [
  rate,
  md`A store buys a ${item} for $${price}. The store marks up the price by ${rate}%. What is the selling price, in dollars?`,
  "The selling price is the store's whole cost plus the markup.",
];

/** Simple interest: the interest alone (DOK 1) or the balance (DOK 2). */
export const simpleInterest: Generator = {
  id: "7.RP.3:simple-interest",
  standard: "NC.7.RP.3",
  make(rng) {
    const principal = 100 * rng.int(2, 30);
    const rate = rng.int(2, 8);
    const years = rng.int(2, 10);
    const yearly = (principal * rate) / 100;
    const interest = yearly * years;
    const askBalance = rng.next() < 0.5;
    const name = rng.pick(["Elena", "Winston", "Aisha", "Mateo"]);
    const work = md`One year of interest is \(${principal} \times ${rate / 100} = ${yearly}\). For ${years} years, the interest is \(${yearly} \times ${years} = ${interest}\).`;
    return {
      standard: "NC.7.RP.3",
      type: "numeric",
      calculator: true,
      difficulty: askBalance ? 2 : 1,
      prompt: md`${name} puts $${commas(principal)} in an account that earns ${rate}% simple interest each year. ${name} makes no other deposits or withdrawals. ${
        askBalance
          ? md`How much money will be in the account after ${years} years, in dollars?`
          : md`How much interest will the account earn in ${years} years, in dollars?`
      }`,
      unit: "dollars",
      answer: String(askBalance ? principal + interest : interest),
      explanation: askBalance
        ? md`${work} Add the starting amount: \(${principal} + ${interest} = ${principal + interest}\).`
        : work,
    };
  },
};

/** Work backward from the amount after a percent change. DOK 2. */
export const findOriginal: Generator = {
  id: "7.RP.3:find-original",
  standard: "NC.7.RP.3",
  make(rng) {
    const original = 20 * rng.int(1, 15);
    const down = rng.next() < 0.5;
    const percent = rng.pick(down ? [10, 15, 20, 25, 30, 35, 40, 60] : [5, 10, 15, 20, 25, 30, 40, 60]);
    const left = down ? 100 - percent : 100 + percent;
    const final = (original * left) / 100; // whole: 20 · 5 = 100
    const prompt = down
      ? rng.pick([
          md`After a ${percent}% discount, a coat costs $${final}. What was the price before the discount, in dollars?`,
          md`A store takes ${percent}% off the price of a speaker. The sale price is $${final}. What was the original price, in dollars?`,
        ])
      : rng.pick([
          md`The price of a yearly museum pass went up ${percent}%. The new price is $${final}. What was the price before the increase, in dollars?`,
          md`A store marks up the cost of a chair by ${percent}%. The selling price is $${final}. How much did the store pay for the chair, in dollars?`,
        ]);
    return {
      standard: "NC.7.RP.3",
      type: "numeric",
      calculator: true,
      difficulty: 2,
      prompt,
      unit: "dollars",
      answer: String(original),
      explanation: md`$${final} is \(100\% ${down ? "-" : "+"} ${percent}\% = ${left}\%\) of the original amount. So divide: \(${final} \div ${left / 100} = ${original}\). Check: \(${original} \times ${left / 100} = ${final}\). ✓`,
    };
  },
};

/** Percent increase or decrease, always a whole percent. DOK 1. */
export const percentChange: Generator = {
  id: "7.RP.3:percent-change",
  standard: "NC.7.RP.3",
  make(rng) {
    const [subject, group] = rng.pick([
      ["The number of students in a summer program", "students"],
      ["The number of daily riders on a bus route", "riders"],
      ["The number of books in a classroom library", "books"],
      ["The number of players in a league", "players"],
    ] as const);
    // Choose where the answer goes first. Choices are in numeric order, so
    // otherwise its position would give a hint.
    const position = rng.int(0, 3);
    for (;;) {
      const before = 10 * rng.int(2, 40);
      const percent = 5 * rng.int(1, 16);
      const change = (before * percent) / 100;
      if (!Number.isInteger(change)) continue;
      const up = rng.next() < 0.5;
      const after = up ? before + change : before - change;
      const word = up ? "increase" : "decrease";
      const ofNew = Math.round((change / after) * 100);
      const newOfOld = up ? 100 + percent : 100 - percent;

      const wrong: Option[] = [
        { key: ofNew, text: `${ofNew}%`, note: md`This divides the change by the **new** number, ${after}${Number.isInteger((change * 100) / after) ? "" : " (and rounds)"}. Divide by the **starting** number, ${before}.` },
        { key: change, text: `${change}%`, note: md`The number of ${group} changed by ${change}. To get a percent, compare that change to the starting number, ${before}.` },
        { key: newOfOld, text: `${newOfOld}%`, note: md`This is the new number as a percent of the starting number. The question asks for the percent **${word}**.` },
        { key: percent / 10, text: `${percent / 10}%`, note: md`The decimal point slipped: \(${change} \div ${before} = ${percent / 100}\), and that is ${percent}%.` },
      ].filter((w) => Math.abs(w.key - percent) >= 2);
      const distinct = wrong.filter((w, i) => wrong.findIndex((v) => v.key === w.key) === i);
      const below = distinct.filter((w) => w.key < percent);
      const above = distinct.filter((w) => w.key > percent);
      if (below.length < position || above.length < 3 - position) continue;

      return {
        standard: "NC.7.RP.3",
        type: "mc",
        calculator: true,
        difficulty: 1,
        prompt: md`${subject} went from ${before} to ${after}. What is the percent ${word}?`,
        ...mcFields({ text: `${percent}%`, key: percent }, [
          ...rng.shuffle(below).slice(0, position),
          ...rng.shuffle(above).slice(0, 3 - position),
        ]),
        explanation: md`The change is \(${up ? `${after} - ${before}` : `${before} - ${after}`} = ${change}\). Divide by the starting number: \(${change} \div ${before} = ${percent / 100} = ${percent}\%\).`,
      };
    }
  },
};

/** Percent error of an estimate, always a whole percent. DOK 2. */
export const percentError: Generator = {
  id: "7.RP.3:percent-error",
  standard: "NC.7.RP.3",
  make(rng) {
    let size: number;
    let percent: number;
    do {
      size = 10 * rng.int(2, 60);
      percent = rng.int(2, 40);
    } while ((size * percent) % 100 !== 0);
    const over = rng.next() < 0.5;
    const guessSize = (size * (over ? 100 + percent : 100 - percent)) / 100;
    // Grams and meters are 10 times as big, so that no trail is 20 meters long
    // and those estimates are round numbers.
    const [scale, text] = rng.pick<[number, (guess: string, actual: string) => string]>([
      [1, (g, a) => md`Rosa guesses that a jar holds ${g} marbles. The jar really holds ${a} marbles.`],
      [10, (g, a) => md`A park ranger estimates that a trail is ${g} meters long. The actual length is ${a} meters.`],
      [1, (g, a) => md`A coach predicts that ${g} people will come to a game. The actual number is ${a} people.`],
      [10, (g, a) => md`A cook estimates that a bag of rice weighs ${g} grams. The actual weight is ${a} grams.`],
    ]);
    const actual = size * scale;
    const guess = guessSize * scale;
    const off = Math.abs(guess - actual);
    const prompt = text(commas(guess), commas(actual));
    return {
      standard: "NC.7.RP.3",
      type: "numeric",
      calculator: true,
      difficulty: 2,
      prompt: md`${prompt} What is the percent error?`,
      unit: "percent",
      answer: String(percent),
      explanation: md`The error is the distance between the two numbers: \(${over ? `${guess} - ${actual}` : `${actual} - ${guess}`} = ${off}\). Divide by the **actual** number: \(${off} \div ${actual} = ${percent / 100} = ${percent}\%\).`,
    };
  },
};

export const generators: Generator[] = [
  shareInRatio,
  chainedRatio,
  percentMoney,
  simpleInterest,
  findOriginal,
  percentChange,
  percentError,
];
