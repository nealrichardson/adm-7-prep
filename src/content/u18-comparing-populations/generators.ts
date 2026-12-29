import type { Generator, Rng } from "../../engine/types";
import { md, mcFields } from "../helpers";
import { boxPlot, dotPlot } from "./plots";

const sum = (xs: readonly number[]) => xs.reduce((a, b) => a + b, 0);
const sorted = (xs: readonly number[]) => [...xs].sort((a, b) => a - b);
/** Rounds off floating-point dust: 0.6000000000000001 → 0.6. */
const clean = (n: number) => Number(n.toFixed(6));
const middle = (xs: readonly number[]) => {
  const s = sorted(xs);
  return (s[Math.floor((s.length - 1) / 2)]! + s[Math.floor(s.length / 2)]!) / 2;
};
/** "\(8\)" for an odd count, or "\((8 + 9) \div 2 = 8.5\)" for an even count. */
const middleSteps = (xs: readonly number[]) => {
  const s = sorted(xs);
  if (s.length % 2) return md`\(${middle(s)}\)`;
  return md`\((${s[s.length / 2 - 1]} + ${s[s.length / 2]}) \div 2 = ${middle(s)}\)`;
};

/** `n` whole numbers with mean exactly `mean`, each within `reach` of it, and not all equal. */
function valuesWithMean(rng: Rng, n: number, mean: number, reach: number): number[] {
  for (;;) {
    const devs = Array.from({ length: n - 1 }, () => rng.int(-reach, reach));
    const last = -sum(devs);
    if (Math.abs(last) > reach) continue;
    const all = [...devs, last];
    if (new Set(all).size < n - 1) continue; // at most one repeat
    return all.map((d) => mean + d);
  }
}

const PAIRS = [
  { setup: "The table shows the points scored by two basketball teams in 5 games chosen at random.", column: "Game", of: "points", names: ["Hawks", "Bears"], unit: "points", lo: 45, hi: 65 },
  { setup: "The table shows the minutes two students spent reading on 5 days chosen at random.", column: "Day", of: "reading times", names: ["Ivy", "Omar"], unit: "minutes", lo: 22, hi: 45 },
  { setup: "The table shows the noon temperatures in two towns, in degrees Fahrenheit, on 5 days chosen at random.", column: "Day", of: "temperatures", names: ["Avon", "Dover"], unit: "degrees", lo: 60, hi: 80 },
  { setup: "The table shows the heights, in centimeters, of 5 plants chosen at random from each of two gardens.", column: "Plant", of: "heights", names: ["Garden 1", "Garden 2"], unit: "centimeters", lo: 20, hi: 50 },
] as const;

/** Difference between two means, medians or ranges, from a table. DOK 1 (median, range) or 2 (mean). */
export const compareMeasures: Generator = {
  id: "7.SP.4:compare-measures",
  standard: "NC.7.SP.4",
  make(rng) {
    const c = rng.pick(PAIRS);
    const measure = rng.pick(["mean", "median", "range"] as const);
    const value = (xs: number[]) => (measure === "mean" ? sum(xs) / 5 : measure === "median" ? middle(xs) : Math.max(...xs) - Math.min(...xs));
    let a: number[];
    let b: number[];
    do {
      const m = rng.int(c.lo, c.hi);
      a = valuesWithMean(rng, 5, m, 9);
      b = valuesWithMean(rng, 5, m + rng.int(-6, 6), 9);
    } while (value(a) === value(b));
    const [hi, lo] = value(a) > value(b) ? [0, 1] : [1, 0];
    const steps = (xs: number[]) => {
      const s = sorted(xs);
      if (measure === "mean") return md`\((${xs.join(" + ")}) \div 5 = ${sum(xs)} \div 5 = ${value(xs)}\)`;
      if (measure === "median") return md`in order, the values are ${s.join(", ")}, and the middle one is ${value(xs)}`;
      return md`\(${s[4]} - ${s[0]} = ${value(xs)}\)`;
    };
    const [va, vb] = [value(a), value(b)];
    return {
      standard: "NC.7.SP.4",
      type: "numeric",
      calculator: false,
      difficulty: measure === "mean" ? 2 : 1,
      prompt: md`${c.setup}

| ${c.column} | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| ${c.names[0]} | ${a.join(" | ")} |
| ${c.names[1]} | ${b.join(" | ")} |

How much greater is the ***${measure}*** of the ${c.of} for ${c.names[hi]} than for ${c.names[lo]}?`,
      unit: c.unit,
      answer: String(Math.abs(va - vb)),
      explanation: md`Find each ${measure}.

- ${c.names[0]}: ${steps(a)}.
- ${c.names[1]}: ${steps(b)}.

Subtract: \(${Math.max(va, vb)} - ${Math.min(va, vb)} = ${Math.abs(va - vb)}\).`,
    };
  },
};

const LISTS = [
  { setup: (n: number) => `The ages of ${n} people in a hiking club, in years, are shown.`, unit: "years", lo: 11, hi: 60 },
  { setup: (n: number) => `The numbers of goals a hockey team scored in ${n} seasons are shown.`, unit: "goals", lo: 20, hi: 60 },
  { setup: (n: number) => `The numbers of minutes ${n} customers waited at a bakery are shown.`, unit: "minutes", lo: 1, hi: 24 },
  { setup: (n: number) => `The weights of ${n} pumpkins, in pounds, are shown.`, unit: "pounds", lo: 4, hi: 30 },
] as const;

/** IQR of an unordered list with an even count, where the usual rules for quartiles agree. DOK 2. */
export const findIqr: Generator = {
  id: "7.SP.3:find-iqr",
  standard: "NC.7.SP.3",
  make(rng) {
    const c = rng.pick(LISTS);
    const n = rng.pick([8, 10]);
    const start = rng.int(c.lo, c.hi - 20);
    let s: number[];
    do s = sorted(Array.from({ length: n }, () => start + rng.int(0, 20)));
    while (new Set(s).size < n - 2);
    let shown = rng.shuffle(s);
    while (shown.join() === s.join()) shown = rng.shuffle(s);
    const [low, high] = [s.slice(0, n / 2), s.slice(n / 2)];
    const [q1, q3] = [middle(low), middle(high)];
    return {
      standard: "NC.7.SP.3",
      type: "numeric",
      calculator: false,
      difficulty: 2,
      prompt: md`${c.setup(n)}

${shown.join(", ")}

What is the interquartile range (IQR) of the data?`,
      unit: c.unit,
      answer: String(q3 - q1),
      explanation: md`Put the values in order and split them into two halves.

- Lower half: ${low.join(", ")}. Its median is Q1: ${middleSteps(low)}.
- Upper half: ${high.join(", ")}. Its median is Q3: ${middleSteps(high)}.

\(\text{IQR} = ${q3} - ${q1} = ${q3 - q1}\).`,
    };
  },
};

/** Mean absolute deviation of 4 or 5 whole numbers with a whole-number mean. DOK 2. */
export const findMad: Generator = {
  id: "7.SP.3:find-mad",
  standard: "NC.7.SP.3",
  make(rng) {
    const n = rng.pick([4, 5]);
    const c = rng.pick([
      { setup: `The numbers of laps ${n} swimmers swam are shown.`, unit: "laps", lo: 10, hi: 30 },
      { setup: `The lengths of ${n} songs, in seconds, are shown.`, unit: "seconds", lo: 150, hi: 240 },
      { setup: `The scores of ${n} players in a game are shown.`, unit: "points", lo: 10, hi: 60 },
      { setup: `The masses of ${n} eggs, in grams, are shown.`, unit: "grams", lo: 52, hi: 62 },
    ]);
    const mean = rng.int(c.lo, c.hi);
    const xs = valuesWithMean(rng, n, mean, 8);
    const dist = xs.map((x) => Math.abs(x - mean));
    const mad = sum(dist) / n;
    return {
      standard: "NC.7.SP.3",
      type: "numeric",
      calculator: false,
      difficulty: 2,
      prompt: md`${c.setup}

${xs.join(", ")}

What is the mean absolute deviation (MAD) of the data?`,
      unit: c.unit,
      answer: String(mad),
      explanation: md`1. The mean is \(${sum(xs)} \div ${n} = ${mean}\).
2. The distances from ${mean} are ${dist.join(", ")}.
3. The mean of the distances is \(${sum(dist)} \div ${n} = ${mad}\).`,
    };
  },
};

const DOT_PAIRS = [
  { setup: "The dot plots show the number of books read last month by random samples of students from two schools.", dot: "student", names: ["North School", "South School"], axisLabel: "Books read", unit: "books" },
  { setup: "The dot plots show the number of eggs in random samples of nests from two islands.", dot: "nest", names: ["Gull Island", "Tern Island"], axisLabel: "Eggs", unit: "eggs" },
  { setup: "The dot plots show the number of goals scored in random samples of games from two leagues.", dot: "game", names: ["Red League", "Blue League"], axisLabel: "Goals", unit: "goals" },
] as const;

/** Difference between the medians of two dot plots. DOK 1. */
export const dotPlotMedians: Generator = {
  id: "7.SP.4:dot-plot-medians",
  standard: "NC.7.SP.4",
  make(rng) {
    const c = rng.pick(DOT_PAIRS);
    const n = rng.pick([7, 9, 11]);
    const place = (n + 1) / 2;
    const sample = () => {
      const center = rng.int(2, 8);
      return sorted(Array.from({ length: n }, () => Math.min(10, Math.max(1, center + rng.int(-2, 2) + rng.int(-1, 1)))));
    };
    let a: number[];
    let b: number[];
    do [a, b] = [sample(), sample()];
    while (middle(a) === middle(b) || new Set(a).size < 4 || new Set(b).size < 4);
    const [ma, mb] = [middle(a), middle(b)];
    const [more, less] = ma > mb ? c.names : [c.names[1], c.names[0]];
    return {
      standard: "NC.7.SP.4",
      type: "numeric",
      calculator: false,
      difficulty: 1,
      prompt: md`${c.setup} Each dot is one ${c.dot}.

${dotPlot({ min: 0, max: 10, axisLabel: c.axisLabel, rows: [{ name: c.names[0], values: a }, { name: c.names[1], values: b }] })}

How much greater is the ***median*** for ${more} than for ${less}?`,
      unit: c.unit,
      answer: String(Math.abs(ma - mb)),
      explanation: md`Each plot has ${n} dots, so the median is the ${place}th dot from the left. Count up each stack before you move right.

- ${c.names[0]}: the median is ${ma}.
- ${c.names[1]}: the median is ${mb}.

\(${Math.max(ma, mb)} - ${Math.min(ma, mb)} = ${Math.abs(ma - mb)}\).`,
    };
  },
};

const BOX_PAIRS = [
  { setup: "The box plots show the times, in minutes, that random samples of visitors spent at two museums.", names: ["Museum 1", "Museum 2"], axisLabel: "Time (minutes)" },
  { setup: "The box plots show the scores of random samples of players on two video games.", names: ["Game 1", "Game 2"], axisLabel: "Score" },
  { setup: "The box plots show the heights, in centimeters, of random samples of plants from two fields.", names: ["Field 1", "Field 2"], axisLabel: "Height (centimeters)" },
] as const;

/** Compare the medians, and the IQRs or ranges, of two box plots. Choices are the 2×2 grid. DOK 2. */
export const compareBoxPlots: Generator = {
  id: "7.SP.4:compare-box-plots",
  standard: "NC.7.SP.4",
  make(rng) {
    const c = rng.pick(BOX_PAIRS);
    const spread = rng.pick(["interquartile range", "range"] as const);
    const five = () => {
      const f = [5 * rng.int(1, 5)];
      for (let i = 0; i < 4; i++) f.push(f[i]! + 5 * rng.int(1, 5));
      return f as [number, number, number, number, number];
    };
    type Five = ReturnType<typeof five>;
    const width = (f: Five) => (spread === "range" ? f[4] - f[0] : f[3] - f[1]);
    let a: Five;
    let b: Five;
    // Aim for each corner of the grid equally often.
    const [wantMedian, wantSpread] = [rng.next() < 0.5, rng.next() < 0.5];
    do [a, b] = [five(), five()];
    while (a[2] === b[2] || width(a) === width(b) || a[2] > b[2] !== wantMedian || width(a) > width(b) !== wantSpread);
    const [n1, n2] = c.names;
    const word = (more: boolean) => (more ? "greater" : "smaller");
    const medianFact = md`the median is ${a[2]} for ${n1} and ${b[2]} for ${n2}`;
    const spreadFact = md`the ${spread} is ${width(a)} for ${n1} and ${width(b)} for ${n2}`;
    const option = (m: boolean, s: boolean) => ({
      key: (m ? 0 : 2) + (s ? 0 : 1),
      text:
        m === s
          ? md`${n1} has a ${word(m)} median and a ${word(s)} ${spread} than ${n2}.`
          : md`${n1} has a ${word(m)} median but a ${word(s)} ${spread} than ${n2}.`,
      note:
        m !== wantMedian && s !== wantSpread
          ? md`This has both comparisons backward. Check which plot is which.`
          : m !== wantMedian
            ? md`This has the medians backward: ${medianFact}.`
            : md`This has the ${spread}s backward: ${spreadFact}.`,
    });
    const right = option(wantMedian, wantSpread);
    const steps = (f: Five) => (spread === "range" ? md`\(${f[4]} - ${f[0]} = ${width(f)}\)` : md`\(${f[3]} - ${f[1]} = ${width(f)}\)`);
    return {
      standard: "NC.7.SP.4",
      type: "mc",
      calculator: false,
      difficulty: 2,
      prompt: md`${c.setup}

${boxPlot({ min: 0, max: 130, step: 5, labelEvery: 20, axisLabel: c.axisLabel, rows: [{ name: n1, five: a }, { name: n2, five: b }] })}

Which statement is true?`,
      ...mcFields({ text: right.text, key: right.key }, [option(!wantMedian, wantSpread), option(wantMedian, !wantSpread), option(!wantMedian, !wantSpread)]),
      explanation: md`The line inside each box is the median: ${a[2]} for ${n1} and ${b[2]} for ${n2}.

The ${spread} is the length of ${spread === "range" ? "the whole plot, from the end of one whisker to the end of the other" : "the box"}.

- ${n1}: ${steps(a)}
- ${n2}: ${steps(b)}`,
    };
  },
};

const GAPS = [
  { setup: "Random samples of two kinds of bean plants were measured.", names: ["Kind A", "Kind B"], what: "height", unit: "centimeters", lo: 20, hi: 45 },
  { setup: "Random samples of students from two schools took the same 100-point test.", names: ["School A", "School B"], what: "score", unit: "points", lo: 60, hi: 72 },
  { setup: "Random samples of riders on two train lines were asked how long their trips take.", names: ["Line A", "Line B"], what: "trip time", unit: "minutes", lo: 18, hi: 40 },
] as const;

/** The gap between two means, measured in MADs. DOK 2. */
export const gapInMads: Generator = {
  id: "7.SP.3:gap-in-mads",
  standard: "NC.7.SP.3",
  make(rng) {
    const c = rng.pick(GAPS);
    const mad = rng.pick([2, 3, 4, 5, 6]);
    const times = rng.pick(mad % 2 ? [1, 2, 3, 4] : [0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4]);
    const low = rng.int(c.lo, c.hi);
    const high = low + mad * times;
    const [a, b] = rng.next() < 0.5 ? [low, high] : [high, low];
    const meaning =
      times >= 2
        ? "That's 2 or more, so the groups are clearly separated."
        : times <= 1
          ? "That's 1 or less, so the groups overlap a lot."
          : "That's between 1 and 2, so the groups are partly separated but still overlap.";
    return {
      standard: "NC.7.SP.3",
      type: "numeric",
      calculator: false,
      difficulty: 2,
      prompt: md`${c.setup} The table shows the results.

| | Mean ${c.what} | MAD |
|---|---|---|
| ${c.names[0]} | ${a} ${c.unit} | ${mad} ${c.unit} |
| ${c.names[1]} | ${b} ${c.unit} | ${mad} ${c.unit} |

The difference between the means is how many times the MAD?`,
      answer: String(clean(times)),
      explanation: md`The difference between the means is \(${high} - ${low} = ${high - low}\) ${c.unit}. Divide by the MAD: \(${high - low} \div ${mad} = ${times}\). ${meaning}`,
    };
  },
};

export const generators: Generator[] = [compareMeasures, findIqr, findMad, dotPlotMedians, compareBoxPlots, gapInMads];
