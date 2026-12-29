import type { LessonCard } from "../../engine/types";
import { fig } from "../../visuals/figure";
import { md } from "../helpers";
import { compareLikelihoods, describeLikelihood, predictCount, relativeFrequency } from "./generators";
import { comparing, fromData, predicting, scale } from "./lesson-questions";

/** "7.SP.5-01" and so on. */
const sp5 = (...ns: number[]) => ns.map((n) => `7.SP.5-${String(n).padStart(2, "0")}`);
const sp6 = (...ns: number[]) => ns.map((n) => `7.SP.6-${String(n).padStart(2, "0")}`);

export const cards: LessonCard[] = [
  {
    id: "probability-scale",
    title: "Probability: a number from 0 to 1",
    body: md`
**Probability** is a number that tells how likely an event is. It is always from **0** to **1**. As a percent, that is from 0% to 100%.

| Probability | The event is… | Example with a number cube (1–6) |
|---|---|---|
| exactly 0 | **impossible** | rolling a 7 |
| between 0 and \(\tfrac12\) | **unlikely** | rolling a 2 |
| exactly \(\tfrac12\) | **as likely to happen as not** | rolling an even number |
| between \(\tfrac12\) and 1 | **likely** | rolling a number greater than 1 |
| exactly 1 | **certain** | rolling a number less than 10 |

${fig({
  kind: "geometry",
  alt: "A line from 0 to 1. The number 0 is labeled “impossible,” ½ is labeled “as likely as not,” and 1 is labeled “certain.” The part between 0 and ½ is labeled “unlikely,” and the part between ½ and 1 is labeled “likely.”",
  points: { A: [0, 0], B: [20, 0], A1: [0, -0.6], A2: [0, 0.6], M1: [10, -0.6], M2: [10, 0.6], B1: [20, -0.6], B2: [20, 0.6] },
  segments: [{ from: "A", to: "B" }, { from: "A1", to: "A2" }, { from: "M1", to: "M2" }, { from: "B1", to: "B2" }],
  labels: [
    { at: [0, 1.8], text: "impossible" },
    { at: [10, 1.8], text: "as likely as not" },
    { at: [20, 1.8], text: "certain" },
    { at: [0, -1.8], text: "0" },
    { at: [5, -1.8], text: "unlikely" },
    { at: [10, -1.8], text: "½" },
    { at: [15, -1.8], text: "likely" },
    { at: [20, -1.8], text: "1" },
  ],
})}

The closer the number is to 1, the more likely the event is. The closer it is to 0, the less likely it is.

**To read a point on a number line,** count the equal parts from 0 to 1. If there are 4 equal parts, each one is \(\tfrac14\). A point 3 parts to the right of 0 is at \(\tfrac34\).

> The probability of snow tomorrow is 0.1. Will it snow?

Probably not, because 0.1 is close to 0. But it *could* snow. Unlikely is not the same as impossible.

**Quick check:** a probability can never be negative, and it can never be greater than 1. If you get 1.3 or 130%, look for a mistake.
`,
    check: {
      type: "mc",
      prompt: md`Imani picks a month of the year without looking. Which event has a probability of 0?`,
      choices: [
        md`picking February`,
        md`picking a month with 31 days`,
        md`picking a month with 35 days`,
        md`picking a month with at least 28 days`,
      ],
      answer: "C",
      explanation: md`A probability of 0 means the event is impossible. No month has 35 days, so she can't pick one.`,
      distractorNotes: {
        A: md`This is unlikely, because February is only 1 of 12 months. But it could happen.`,
        B: md`Several months have 31 days, so this could happen.`,
        D: md`Every month has at least 28 days. This event is certain, so its probability is 1, not 0.`,
      },
    },
    practice: {
      questions: scale,
      generators: [describeLikelihood],
      quiz: sp5(1, 2, 3, 4, 5, 6, 10, 14, 15, 20),
    },
  },
  {
    id: "comparing-chances",
    title: "Comparing chances",
    body: md`
A greater probability means a more likely event. If the probabilities are in **different forms**, write them all in the same form first.

> Which is most likely: an event with probability \(\tfrac14\), 0.3, or 27%?

As decimals, they are 0.25, 0.3, and 0.27. The greatest is **0.3**. The 27 *looks* biggest, but 27% is only 0.27.

**Comparing with half.** Sometimes you see the objects instead of a probability. Ask what part of the total you want, and compare it with half.

> A bag holds 3 red, 5 blue, and 12 white beads. You pick one without looking.

There are \(3 + 5 + 12 = 20\) beads, and half of 20 is 10.

- **White** is likely: 12 is more than half.
- **Blue** is unlikely: 5 is less than half.
- **Green** is impossible: there are 0 green beads.

**Watch out:** there are three colors, but that doesn't make them equally likely. What matters is *how many* beads there are of each color.
`,
    check: {
      type: "mc",
      prompt: md`Event J has a probability of \(\tfrac{3}{5}\). Event K has a probability of 55%. Which statement is true?`,
      choices: [
        md`Event J is more likely.`,
        md`Event K is more likely.`,
        md`The events are equally likely.`,
        md`You can't compare a fraction with a percent.`,
      ],
      answer: "A",
      explanation: md`Write both as percents: \(\tfrac35 = 60\%\). Since 60% is more than 55%, Event J is more likely.`,
      distractorNotes: {
        B: md`55 looks bigger than 3 or 5, but \(\tfrac35 = 60\%\).`,
        C: md`Both are a bit more than half, but 60% and 55% are not equal.`,
        D: md`You can compare them once they are in the same form: \(\tfrac35 = 60\%\).`,
      },
    },
    practice: {
      questions: comparing,
      generators: [compareLikelihoods],
      quiz: sp5(7, 8, 9, 11, 12, 13, 16, 17, 18, 19),
    },
  },
  {
    id: "relative-frequency",
    title: "Relative frequency",
    body: md`
Sometimes you can't tell a probability just by thinking. How likely is a dropped cup to land on its side? You have to **collect data**.

- Each time you try it is a **trial**.
- The **frequency** is how many times something happened.
- The **relative frequency** is the part of all the trials:

\[\text{relative frequency} = \frac{\text{times it happened}}{\text{total number of trials}}\]

> A dropped cup landed on its side 34 times, upside down 10 times, and right side up 6 times.

The total is \(34 + 10 + 6 = 50\) trials. The relative frequency of landing on its side is \(\tfrac{34}{50} = 0.68\).

So you can **estimate** that the probability is about 0.68.

**More trials give a better estimate.** With only a few trials, the relative frequency can jump around. In the long run, it settles close to the real probability.

| Trials | Times on its side | Relative frequency |
|---|---|---|
| 10 | 9 | 0.9 |
| 100 | 64 | 0.64 |
| 1,000 | 702 | 0.702 |
| 5,000 | 3,495 | 0.699 |

The best estimate here is about **0.7**. Trust the row with the most trials, not the first row.
`,
    check: {
      type: "numeric",
      prompt: md`Eli spins a spinner 20 times. It lands on green 7 times. What is the relative frequency of landing on green? Write your answer as a fraction or a decimal.`,
      answer: "7/20",
      explanation: md`It landed on green 7 times out of 20 trials: \(\tfrac{7}{20} = 0.35\).`,
    },
    practice: {
      questions: fromData,
      generators: [relativeFrequency],
      quiz: sp6(1, 2, 3, 6, 9, 10, 13, 14, 16, 17),
    },
  },
  {
    id: "predicting-counts",
    title: "Predicting how many times",
    body: md`
If you know a probability, you can predict about how many times an event will happen:

\[\text{expected count} = \text{probability} \times \text{number of trials}\]

> The probability that a spinner lands on gold is 0.15. How many times should you expect gold in 200 spins?

\(0.15 \times 200 = 30\) times.

**Starting from data.** If you don't know the probability, use the relative frequency.

> A baker checked 80 eggs, and 4 were cracked. How many cracked eggs should she expect in the next 600?

1. Relative frequency: \(\tfrac{4}{80} = 0.05\).
2. Multiply by the **new** number of trials: \(0.05 \times 600 = 30\) eggs.

**A prediction is not a promise.** The baker should expect *about* 30 cracked eggs. She might find 27 or 34. Exactly 30 is not certain.

**Check the question.** Does it ask how many times the event happens, or how many times it does **not** happen?
`,
    check: {
      type: "numeric",
      prompt: md`The probability that a toy frog lands on its feet is 0.2. The frog is dropped 50 times. How many times should it be expected to land on its feet?`,
      answer: "10",
      explanation: md`Multiply the probability by the number of trials: \(0.2 \times 50 = 10\).`,
    },
    practice: {
      questions: predicting,
      generators: [predictCount],
      quiz: sp6(4, 5, 7, 8, 11, 12, 15, 18, 19, 20),
    },
  },
];
