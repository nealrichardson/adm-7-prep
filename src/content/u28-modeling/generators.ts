import type { Generator, Rng } from "../../engine/types";
import { fig } from "../../visuals/figure";
import type { XY } from "../../visuals/types";
import { linear, md, mcFields, num } from "../helpers";
import { sketch } from "./graphs";

const F4 = "NC.8.F.4" as const;
const F5 = "NC.8.F.5" as const;

/** Four options in random order, for choices with no natural order. */
function shuffled(rng: Rng, correct: string, wrong: { text: string; note: string }[]) {
  const keys = rng.shuffle([0, 1, 2, 3]);
  return mcFields({ text: correct, key: keys[0]! }, wrong.map((w, i) => ({ ...w, key: keys[i + 1]! })));
}

const cap = (t: string) => t[0]!.toUpperCase() + t.slice(1);

type Story = {
  start: readonly [lo: number, hi: number, step: number];
  rate: readonly [lo: number, hi: number];
  down?: boolean;
  /** Output and input letters. */
  y: string;
  x: string;
  tell: (start: number, rate: number) => string;
  defs: string;
  /** What is changing, for a question that gives only the function. */
  scene: string;
  rateMeans: (n: number) => string;
  startMeans: (n: number) => string;
};

const STORIES: Story[] = [
  {
    start: [20, 200, 10], rate: [5, 15], y: "w", x: "m",
    tell: (s, r) => `A tank has ${s} gallons of water in it. A hose adds ${r} gallons of water every minute.`,
    defs: "the number of gallons of water, \\(w\\), in the tank after \\(m\\) minutes",
    scene: "A hose is adding water to a tank that already has some water in it.",
    rateMeans: (n) => `The tank gains ${n} gallons of water every minute.`,
    startMeans: (n) => `The tank has ${n} gallons of water before the hose is turned on.`,
  },
  {
    start: [20, 60, 5], rate: [6, 14], y: "c", x: "v",
    tell: (s, r) => `A climbing gym charges $${s} to join and $${r} for each visit.`,
    defs: "the total cost, \\(c\\), in dollars, to join and make \\(v\\) visits",
    scene: "A climbing gym charges a fee to join and a price for each visit.",
    rateMeans: (n) => `Each visit costs $${n}.`,
    startMeans: (n) => `It costs $${n} to join, before any visits.`,
  },
  {
    start: [9, 30, 1], rate: [3, 8], y: "h", x: "w",
    tell: (s, r) => `A sunflower is ${s} centimeters tall. It grows ${r} centimeters every week.`,
    defs: "the height, \\(h\\), in centimeters, of the sunflower after \\(w\\) weeks",
    scene: "Ada measures a sunflower as it grows.",
    rateMeans: (n) => `The sunflower grows ${n} centimeters every week.`,
    startMeans: (n) => `The sunflower is ${n} centimeters tall at the start.`,
  },
  {
    start: [18, 30, 1], rate: [2, 3], down: true, y: "h", x: "t",
    tell: (s, r) => `A candle is ${s} centimeters tall when it is lit. It burns down ${r} centimeters every hour.`,
    defs: "the height, \\(h\\), in centimeters, of the candle after \\(t\\) hours",
    scene: "A candle gets shorter as it burns.",
    rateMeans: (n) => `The candle gets ${n} centimeters shorter every hour.`,
    startMeans: (n) => `The candle is ${n} centimeters tall when it is lit.`,
  },
  {
    start: [30, 75, 5], rate: [2, 4], down: true, y: "d", x: "r",
    tell: (s, r) => `A bus card has $${s} on it. Each ride takes $${r} off the card.`,
    defs: "the number of dollars, \\(d\\), left on the card after \\(r\\) rides",
    scene: "A bus card has some money on it, and each ride is paid for with the card.",
    rateMeans: (n) => `Each ride takes $${n} off the card.`,
    startMeans: (n) => `The card has $${n} on it before any rides.`,
  },
  {
    start: [40, 90, 2], rate: [3, 6], down: true, y: "c", x: "d",
    tell: (s, r) => `A bag holds ${s} cups of dog food. A dog eats ${r} cups of the food every day.`,
    defs: "the number of cups of food, \\(c\\), left in the bag after \\(d\\) days",
    scene: "A dog eats the same amount of food from a bag every day.",
    rateMeans: (n) => `The dog eats ${n} cups of food every day.`,
    startMeans: (n) => `The bag holds ${n} cups of food at the start.`,
  },
];

function pickStory(rng: Rng) {
  const s = rng.pick(STORIES);
  const [lo, hi, step] = s.start;
  return { s, start: lo + step * rng.int(0, (hi - lo) / step), rate: rng.int(...s.rate) };
}

/** Choose the equation for a starting value and a rate in words. DOK 1. */
export const functionFromStory: Generator = {
  id: "8.F.4:function-from-story",
  standard: F4,
  make(rng) {
    const { s, start, rate } = pickStory(rng);
    const eq = (right: string) => md`\(${s.y} = ${right}\)`;
    const correct = s.down ? `${start} - ${rate}${s.x}` : linear(rate, start, s.x);
    const wrong = s.down
      ? [
          { text: eq(`${start} + ${rate}${s.x}`), note: "This goes up. The amount gets smaller, so the change is subtracted." },
          { text: eq(`${rate} - ${start}${s.x}`), note: `This swaps the numbers. ${start} is the starting value, and ${rate} is the amount that repeats.` },
          { text: eq(`${rate}${s.x} - ${start}`), note: "This subtracts in the wrong order. Begin with the starting value and take the change away from it." },
        ]
      : [
          { text: eq(linear(start, rate, s.x)), note: `This swaps the numbers. ${rate} is the amount that repeats, so it goes with the variable.` },
          { text: eq(linear(rate, -start, s.x)), note: "This subtracts the starting value. It should be added." },
          { text: eq(linear(rate + start, 0, s.x)), note: `This repeats both numbers every time. The ${start} counts only once.` },
        ];
    return {
      standard: F4, type: "mc", calculator: false, difficulty: 1,
      prompt: md`${s.tell(start, rate)}

Which function gives ${s.defs}?`,
      ...shuffled(rng, eq(correct), wrong),
      explanation: md`The starting value is ${start}. The amount that repeats is ${rate}, so it multiplies \(${s.x}\). The value goes ${s.down ? "**down**, so subtract" : "**up**, so add"}: \(${s.y} = ${correct}\).`,
    };
  },
};

/** What the slope or the y-intercept of a model means. DOK 2. */
export const meaningInModel: Generator = {
  id: "8.F.4:meaning-in-model",
  standard: F4,
  make(rng) {
    const { s, start, rate } = pickStory(rng);
    const right = s.down ? rng.pick([`${start} - ${rate}${s.x}`, `\\ng ${rate}${s.x} + ${start}`]) : rng.pick([`${rate}${s.x} + ${start}`, `${start} + ${rate}${s.x}`]);
    const askSlope = rng.next() < 0.5;
    const slope = s.down ? num(-rate) : `${rate}`;
    const [ask, other] = askSlope ? ["slope", "y-intercept"] : ["y-intercept", "slope"];
    const [mine, theirs] = askSlope ? [s.rateMeans, s.startMeans] : [s.startMeans, s.rateMeans];
    const [n, m] = askSlope ? [rate, start] : [start, rate];
    return {
      standard: F4, type: "mc", calculator: false, difficulty: 2,
      prompt: md`${s.scene} The function \(${s.y} = ${right}\) gives ${s.defs}.

What is the meaning of the ${ask} of the function?`,
      ...shuffled(rng, mine(n), [
        { text: mine(m), note: `This is the right idea with the wrong number. ${m} goes with the ${other}.` },
        { text: theirs(m), note: `This is the meaning of the ${other}.` },
        { text: theirs(n), note: `This uses the number from the ${ask}, but it tells what the ${other} means.` },
      ]),
      explanation: askSlope
        ? md`The slope is the number that multiplies \(${s.x}\), which is \(${slope}\). It tells how much \(${s.y}\) changes each time \(${s.x}\) goes up by 1. ${s.rateMeans(rate)}`
        : md`The y-intercept is the value when \(${s.x} = 0\), which is ${start}. It tells the starting value. ${s.startMeans(start)}`,
    };
  },
};

/** Slope or y-intercept of a linear function from a table that skips x = 0. DOK 1. */
export const tableSlopeOrIntercept: Generator = {
  id: "8.F.4:table-slope-or-intercept",
  standard: F4,
  make(rng) {
    const slope = rng.pick([-6, -5, -4, -3, -2, -1.5, -0.5, 0.5, 1.5, 2, 3, 4, 5, 6]);
    const b = rng.int(-12, 12);
    const scale = Number.isInteger(slope) ? 1 : 2; // even x-values keep y whole
    const xs = rng.shuffle([1, 2, 3, 4, 5, 6, 7, 8]).slice(0, 4).sort((p, q) => p - q).map((x) => x * scale);
    if (rng.next() < 0.5) xs.reverse();
    const y = (x: number) => slope * x + b;
    const text = (n: number) => String(n).replace("-", "⁻");
    const [x1, x2] = [Math.min(...xs), [...xs].sort((p, q) => p - q)[1]!];
    const askSlope = rng.next() < 0.4;
    const paren = (n: number) => (n < 0 ? `(${num(n)})` : `${n}`);
    const slopeStep = md`From \(x = ${x1}\) to \(x = ${x2}\), \(y\) changes from ${text(y(x1))} to ${text(y(x2))}. The slope is \(\dfrac{${num(y(x2))} - ${paren(y(x1))}}{${x2} - ${x1}} = \dfrac{${num(y(x2) - y(x1))}}{${x2 - x1}} = ${num(slope)}\).`;
    return {
      standard: F4, type: "numeric", calculator: false, difficulty: 1,
      prompt: md`The table shows some values of a linear function.

| \(x\) | \(y\) |
|---|---|
${xs.map((x) => `| ${x} | ${text(y(x))} |`).join("\n")}

What is the ${askSlope ? "slope" : "y-intercept"} of the function?`,
      answer: String(askSlope ? slope : b),
      explanation: askSlope
        ? slopeStep
        : md`${slopeStep} Put \(x = ${x1}\) and \(y = ${num(y(x1))}\) into \(y = mx + b\): \(${num(y(x1))} = ${num(slope)}(${x1}) + b\), so \(${num(y(x1))} = ${num(slope * x1)} + b\) and \(b = ${num(b)}\).`,
    };
  },
};

const ORDERS = [
  // items, what the fee is, price range in quarters
  { items: "mugs", one: "mug", fee: "shipping fee", quarters: [24, 48] },
  { items: "plants", one: "plant", fee: "delivery fee", quarters: [18, 60] },
  { items: "sandwiches", one: "sandwich", fee: "delivery fee", quarters: [22, 44] },
  { items: "photo books", one: "photo book", fee: "handling fee", quarters: [32, 72] },
  { items: "T-shirts", one: "T-shirt", fee: "setup fee", quarters: [30, 64] },
] as const;

/** A fixed fee plus a price per item, from a table of totals. DOK 2. */
export const feeFromTable: Generator = {
  id: "8.F.4:fee-from-table",
  standard: F4,
  make(rng) {
    const o = rng.pick(ORDERS);
    const price = rng.int(o.quarters[0], o.quarters[1]) / 4;
    const fee = rng.int(8, 40) / 4;
    const n1 = rng.int(2, 4);
    const n2 = n1 + rng.int(2, 3);
    const n3 = n2 + rng.int(1, 3);
    const total = (n: number) => price * n + fee;
    const m = (n: number) => n.toFixed(2);
    const ask = rng.pick(["fee", "fee", "price"] as const);
    const step1 = md`From ${n1} to ${n2} ${o.items}, the total goes up \(${m(total(n2))} - ${m(total(n1))} = ${m(total(n2) - total(n1))}\) dollars. That is \(${m(total(n2) - total(n1))} \div ${n2 - n1} = ${m(price)}\) dollars for each ${o.one}.`;
    return {
      standard: F4, type: "numeric", calculator: true, difficulty: 2,
      prompt: md`An online shop charges the same price for every ${o.one}. It also adds one ${o.fee} to each order, no matter how big the order is. Here are three orders.

| ${cap(o.items)} ordered | Amount charged |
|---|---|
${[n1, n2, n3].map((n) => `| ${n} | $${m(total(n))} |`).join("\n")}

${ask === "fee" ? `How much is the ${o.fee}, in dollars?` : `How much, in dollars, does the shop charge for each ${o.one}, ***not*** including the ${o.fee}?`}`,
      unit: "dollars",
      answer: m(ask === "fee" ? fee : price),
      explanation: ask === "price" ? step1 : md`${step1} So ${n1} ${o.items} cost \(${n1} \times ${m(price)} = ${m(n1 * price)}\) dollars. The rest is the fee: \(${m(total(n1))} - ${m(n1 * price)} = ${m(fee)}\) dollars.`,
    };
  },
};

const MEASURES = [
  { what: "the amount of water in a water tower", it: "the amount of water", yLabel: "Water (thousand gallons)" },
  { what: "the height of a drone", it: "the height", yLabel: "Height (meters)", unit: "seconds" },
  { what: "the temperature in a greenhouse", it: "the temperature", yLabel: "Temperature (°C)" },
  { what: "the number of people at a fair", it: "the number of people", yLabel: "People (hundreds)" },
] as const;

/** Find the piece of a graph that is constant, decreasing, or increasing fastest. DOK 1–2. */
export const readGraphPieces: Generator = {
  id: "8.F.5:read-graph-pieces",
  standard: F5,
  make(rng) {
    const place = rng.pick(MEASURES);
    const unit = "unit" in place ? place.unit : "hours";
    const ask = rng.pick(["constant", "decreasing", "fastest"] as const);
    // One piece is the answer; the others never do what the question asks. "Fastest" has a gentler rise to compare with.
    const target = rng.int(0, 3);
    const others = ask === "constant" ? ["gentle", "down", "steep"] : ask === "decreasing" ? ["gentle", "flat", "steep"] : ["gentle", "down", "flat"];
    const kinds = rng.shuffle(others);
    kinds.splice(target, 0, ask === "constant" ? "flat" : ask === "decreasing" ? "down" : "steep");
    // Rises: 1 square up over 2 or 3; steep: 2 squares up for each 1 over. The start leaves room for a fall anywhere.
    const points: XY[] = [[0, rng.int(3, 5)]];
    const drop = rng.int(2, 3);
    for (const k of kinds) {
      const [x, y] = points.at(-1)!;
      const w = k === "steep" ? rng.int(1, 2) : rng.int(2, 3);
      points.push([x + w, k === "flat" ? y : k === "down" ? y - drop : k === "steep" ? y + 2 * w : y + 1]);
    }
    const span = (i: number) => `from ${points[i]![0]} to ${points[i + 1]![0]} ${points[i + 1]![0] === 1 ? unit.slice(0, -1) : unit}`;
    const note: Record<string, string> = {
      flat: "The graph is level here, so the value is staying the same.",
      down: "The graph goes down from left to right here, so the value is decreasing.",
      gentle: ask === "fastest" ? "The value is increasing here, but this piece isn't the steepest." : "The graph goes up from left to right here, so the value is increasing.",
      steep: "The graph goes up from left to right here, so the value is increasing.",
    };
    const question = ask === "fastest" ? `During which time is ${place.it} increasing the ***fastest***?` : `During which time is ${place.it} ***${ask}***?`;
    const picture = fig({
      kind: "plane", x: [0, 12], y: [0, 12], xLabel: `Time (${unit})`, yLabel: place.yLabel, paths: [{ points }],
      points: points.slice(1).map((at) => ({ at })), // a dot on the axis would cover its number
      alt: `Straight pieces connect these points: ${points.map(([x, y]) => `(${x}, ${y})`).join(", ")}.`,
    });
    const why = {
      constant: "**Constant** means the value stays the same, so look for the level piece.",
      decreasing: "**Decreasing** means the value goes down from left to right, so look for the piece that falls.",
      fastest: "The value increases fastest where the graph rises most steeply.",
    }[ask];
    return {
      standard: F5, type: "mc", calculator: false, difficulty: ask === "fastest" ? 2 : 1,
      prompt: md`The graph shows ${place.what} over time.

${picture}

${question}`,
      ...mcFields({ text: cap(span(target)), key: target }, [0, 1, 2, 3].filter((i) => i !== target).map((i) => ({ text: cap(span(i)), key: i, note: note[kinds[i]!]! }))),
      explanation: md`${why} That piece goes ${span(target)}.`,
    };
  },
};

type Phase = "slow" | "fast" | "stop" | "backSlow" | "backFast";
const PLANS: Phase[][] = [
  ["slow", "stop", "fast"], ["fast", "stop", "slow"], ["slow", "fast", "stop"], ["fast", "slow", "stop"],
  ["slow", "stop", "backFast"], ["fast", "stop", "backSlow"],
];

type Scene = { yLabel: string; tell: Record<Phase, string>; first: string; rise: string; stopNote: string; backNote: string };
const travel = (who: string, place: string, slow: string, fast: string): Scene => ({
  yLabel: "Distance from home",
  first: `${who} leaves home.`,
  tell: {
    slow: `${who} ${slow} at a slow, steady speed, getting farther from home`, fast: `${who} ${fast} at a fast, steady speed, getting farther from home`, stop: `${who} stops ${place}`,
    backSlow: `${who} ${slow} all the way back home at a slow, steady speed`, backFast: `${who} ${fast} all the way back home at a fast, steady speed`,
  },
  rise: "faster travel",
  stopNote: `Stopping doesn't send ${who} home. While ${who} is stopped, the distance stays the same, so the graph is level.`,
  backNote: `${who} goes back home at the end, so the distance must go down to 0.`,
});
const water = (thing: string, pause: string): Scene => ({
  yLabel: "Amount of water",
  first: `${thing} is empty.`,
  tell: {
    slow: "a small hose fills it slowly at a steady rate", fast: "a big hose fills it quickly at a steady rate", stop: `the water is turned off ${pause}`,
    backSlow: "a small drain empties it slowly at a steady rate", backFast: "a big drain empties it quickly at a steady rate",
  },
  rise: "a faster flow",
  stopNote: "Turning off the water doesn't empty it. The amount stays the same, so the graph is level.",
  backNote: "The water drains out at the end, so the amount must go down to 0.",
});

/** Build the graph for a plan. Rises go up half a square (slow) or 2.5 squares (fast) for each square over. */
function pathFor(plan: Phase[], width: number): XY[] {
  const points: XY[] = [[0, 0]];
  for (const phase of plan) {
    const [x, y] = points.at(-1)!;
    if (phase === "stop") points.push([x + width, y]);
    else if (phase === "slow") points.push([x + 4, y + 2]);
    else if (phase === "fast") points.push([x + 2, y + 5]);
    else points.push([x + (phase === "backFast" ? 1 : 5), 0]);
  }
  return points;
}

/** Choose the graph that fits a three-part story. DOK 2. */
export const matchStoryGraph: Generator = {
  id: "8.F.5:match-story-graph",
  standard: F5,
  make(rng) {
    const who = rng.pick(["Lena", "Omar", "Bianca", "Theo", "Yuki", "Caleb", "Farah", "Hugo"]);
    const [slow, fast] = rng.pick([["walks", "runs"], ["walks", "jogs"], ["strolls", "runs"]] as const);
    const scene = rng.next() < 0.65
      ? travel(who, rng.pick(["to talk with a friend", "to eat a snack", "to look at a map", "to rest on a bench"]), slow, fast)
      : water(rng.pick(["A wading pool", "A fish tank", "A rain barrel", "A water trough"]), rng.pick(["for a while", "during lunch", "while the hose is moved"]));
    const plan = rng.pick(PLANS);
    const width = rng.int(2, 3);
    const flip: Record<Phase, Phase> = { slow: "fast", fast: "slow", stop: "stop", backSlow: "backFast", backFast: "backSlow" };
    const returns = plan[2]!.startsWith("back");
    const right = pathFor(plan, width);

    // The stop drawn as a fall to 0, with every other piece as it should be.
    const at = plan.indexOf("stop");
    const fall = right.map((p): XY => [...p]);
    const back = right[at]![1];
    for (let i = at + 1; i < fall.length; i++) fall[i] = [fall[i]![0], fall[i]![1] - back];
    // No stop: the pieces before and after it run together.
    const noStop = pathFor(plan.filter((p) => p !== "stop"), width);
    // Keeps rising instead of coming back.
    const keepsGoing = pathFor(plan.map((p) => (p === "backFast" ? "fast" : p === "backSlow" ? "slow" : p)), width);

    const wrong = [
      { path: pathFor(plan.map((p) => flip[p]), width), note: `The steepness is switched. A steeper line means ${scene.rise}.` },
      { path: noStop, note: "This leaves out the stop. There should be a level piece." },
      returns ? { path: keepsGoing, note: scene.backNote } : { path: fall, note: scene.stopNote },
    ];
    const draw = (p: XY[]) => sketch(p, scene.yLabel, { x: [0, 10], y: [0, 8] });
    const words: Record<Phase, string> = { slow: "goes up gently", fast: "goes up steeply", stop: "is level", backSlow: "goes down gently to 0", backFast: "goes down steeply to 0" };
    const [a, b, c] = plan as [Phase, Phase, Phase];
    return {
      standard: F5, type: "mc", calculator: false, difficulty: 2,
      prompt: md`${scene.first}

- First, ${scene.tell[a]}.
- Next, ${scene.tell[b]}.
- Then, ${scene.tell[c]}.

Which graph ***best*** shows this story?`,
      ...shuffled(rng, draw(right), wrong.map((w) => ({ text: draw(w.path), note: w.note }))),
      explanation: md`Take the story one part at a time.

- ${cap(scene.tell[a])}: the graph ${words[a]}.
- ${cap(scene.tell[b])}: the graph ${words[b]}.
- ${cap(scene.tell[c])}: the graph ${words[c]}.`,
    };
  },
};

export const generators: Generator[] = [functionFromStory, meaningInModel, tableSlopeOrIntercept, feeFromTable, readGraphPieces, matchStoryGraph];
