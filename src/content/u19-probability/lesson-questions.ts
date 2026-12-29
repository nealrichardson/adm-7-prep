import type { LessonQuestion } from "../../engine/types";
import { fig } from "../../visuals/figure";
import { md } from "../helpers";

/**
 * Questions for passing each Unit 19 lesson. They are separate from the authored
 * problems, which are saved for quizzes and checks. Numbers are friendly enough
 * to do without a calculator.
 */

export const scale: LessonQuestion[] = [
  {
    type: "mc",
    prompt: md`Which number could be the probability of an event?`,
    choices: [md`\(\ng 0.4\)`, md`\(0.4\)`, md`\(1.4\)`, md`\(4\)`],
    answer: "B",
    explanation: md`A probability is always from 0 to 1. Only 0.4 is in that range.`,
    distractorNotes: {
      A: md`A probability can't be negative. The least it can be is 0.`,
      C: md`1.4 is more than 1, and nothing is more likely than certain.`,
      D: md`A probability is not a count. It can't be greater than 1.`,
    },
  },
  {
    type: "mc",
    prompt: md`The points on the number line show the probabilities of four events.

${fig({
  kind: "numberLine",
  alt: "A number line from 0 to 1. Point P is at 0, point Q is at 0.2, point R is at 0.8, and point S is at 1.",
  min: 0,
  max: 1,
  step: 0.1,
  labelEvery: 0.5,
  points: [{ at: 0, label: "P" }, { at: 0.2, label: "Q" }, { at: 0.8, label: "R" }, { at: 1, label: "S" }],
})}

Which point belongs to an event that is likely, but not certain?`,
    choices: [md`Point P`, md`Point Q`, md`Point R`, md`Point S`],
    answer: "C",
    explanation: md`A likely event has a probability between \(\tfrac12\) and 1. Only point R, at 0.8, is there.`,
    distractorNotes: {
      A: md`Point P is at 0. A probability of 0 means the event is impossible.`,
      B: md`Point Q is at 0.2, which is less than \(\tfrac12\), so the event is unlikely.`,
      D: md`Point S is at 1. A probability of 1 means the event is certain.`,
    },
  },
  {
    type: "mc",
    prompt: md`An event becomes less and less likely. Its probability gets closer and closer to which number?`,
    choices: [md`\(0\)`, md`\(\tfrac{1}{2}\)`, md`\(1\)`, md`\(100\)`],
    answer: "A",
    explanation: md`The least likely an event can be is impossible, and an impossible event has a probability of 0.`,
    distractorNotes: {
      B: md`\(\tfrac12\) means the event is as likely to happen as not. A very unlikely event has a smaller probability.`,
      C: md`Probabilities close to 1 belong to very **likely** events.`,
      D: md`A probability is never greater than 1. (100% is the same as 1, and it means certain.)`,
    },
  },
  {
    type: "numeric",
    prompt: md`Every ticket in a jar is a winning ticket. Bo picks one ticket. What is the probability that it is a winning ticket?`,
    answer: "1",
    explanation: md`Every ticket wins, so the event is certain. A certain event has a probability of 1.`,
  },
];

export const comparing: LessonQuestion[] = [
  {
    type: "numeric",
    prompt: md`The probability of an event is \(\tfrac{2}{5}\). What percent is equal to this probability?`,
    unit: "percent",
    answer: "40",
    explanation: md`\(2 \div 5 = 0.4\), and \(0.4 = 40\%\).`,
  },
  {
    type: "mc",
    prompt: md`A drawer holds 3 black socks and 17 white socks. Ravi picks one sock without looking. Which choice ***best*** describes picking a black sock?`,
    choices: [md`impossible`, md`unlikely`, md`likely`, md`certain`],
    answer: "B",
    explanation: md`There are 20 socks, and half of 20 is 10. Only 3 are black. That is much less than half, so picking black is unlikely.`,
    distractorNotes: {
      A: md`There are 3 black socks, so it could happen.`,
      C: md`Picking a **white** sock is likely. Only 3 of the 20 socks are black.`,
      D: md`It would be certain only if every sock were black.`,
    },
  },
  {
    type: "mc",
    prompt: md`Each bag holds only red and blue marbles. For which bag is picking a red marble as likely to happen as not?`,
    choices: [
      md`1 red marble and 9 blue marbles`,
      md`5 red marbles and 10 blue marbles`,
      md`4 red marbles and 4 blue marbles`,
      md`6 red marbles and 3 blue marbles`,
    ],
    answer: "C",
    explanation: md`"As likely as not" means that exactly half of the marbles are red. 4 of the 8 marbles are red, and that is half.`,
    distractorNotes: {
      A: md`Only 1 of the 10 marbles is red, so picking red is unlikely.`,
      B: md`There are half as many red as **blue**. But red is only 5 of all 15 marbles, less than half.`,
      D: md`6 of the 9 marbles are red. That is more than half, so picking red is likely.`,
    },
  },
  {
    type: "mc",
    prompt: md`Bag 1 has 10 marbles, and 3 are red. Bag 2 has 30 marbles, and 3 are red. You pick one marble without looking. From which bag are you more likely to pick red?`,
    choices: [
      md`Neither, because both bags have 3 red marbles`,
      md`Neither, because you can't compare bags of different sizes`,
      md`Bag 2, because it has more marbles`,
      md`Bag 1, because red is a greater part of the bag`,
    ],
    answer: "D",
    explanation: md`In Bag 1, \(\tfrac{3}{10}\) of the marbles are red. In Bag 2, only \(\tfrac{3}{30} = \tfrac{1}{10}\) are red. Red is a greater part of Bag 1.`,
    distractorNotes: {
      A: md`The number of red marbles is the same, but Bag 2 has many more marbles that are **not** red.`,
      B: md`You can compare them by looking at what part of each bag is red.`,
      C: md`The extra marbles in Bag 2 are not red, so they make red **less** likely.`,
    },
  },
];

export const fromData: LessonQuestion[] = [
  {
    type: "mc",
    prompt: md`Zoe tossed a bottle cap. It landed faceup 10 times and facedown 15 times. What is the relative frequency of landing faceup?`,
    choices: [md`\(\tfrac{2}{5}\)`, md`\(\tfrac{1}{2}\)`, md`\(\tfrac{3}{5}\)`, md`\(\tfrac{2}{3}\)`],
    answer: "A",
    explanation: md`There were \(10 + 15 = 25\) tosses. The relative frequency of faceup is \(\tfrac{10}{25} = \tfrac25\).`,
    distractorNotes: {
      B: md`There are two ways to land, but they didn't happen equally often. Use the data.`,
      C: md`This is the relative frequency of landing face**down**: \(\tfrac{15}{25}\).`,
      D: md`This compares faceup with facedown, \(\tfrac{10}{15}\). Divide by the **total**, 25.`,
    },
  },
  {
    type: "numeric",
    prompt: md`The table shows how the students in a class got to school today.

| Way | Frequency |
|---|---|
| Walk | 7 |
| Bus | 15 |
| Car | 8 |

What is the relative frequency of taking the bus? Write your answer as a fraction or a decimal.`,
    answer: "1/2",
    explanation: md`The total is \(7 + 15 + 8 = 30\) students. The relative frequency is \(\tfrac{15}{30} = \tfrac12\).`,
  },
  {
    type: "mc",
    prompt: md`Dev wants to estimate the probability that a thumbtack lands point up. Which number of tosses will probably give him the ***best*** estimate?`,
    choices: [md`5 tosses`, md`20 tosses`, md`100 tosses`, md`2,000 tosses`],
    answer: "D",
    explanation: md`The more trials you do, the closer the relative frequency usually gets to the real probability. So 2,000 tosses is best.`,
    distractorNotes: {
      A: md`5 tosses is quick, but one lucky toss changes the result a lot.`,
      B: md`20 tosses is better than 5, but the result can still be far off.`,
      C: md`100 tosses is a good start, but one of the choices has many more.`,
    },
  },
  {
    type: "mc",
    prompt: md`Ines is testing a spinner. The table shows the relative frequency of landing on a moon.

| Spins | Relative frequency |
|---|---|
| 100 | 0.24 |
| 1,000 | 0.31 |
| 5,000 | 0.302 |

Which is the ***best*** estimate of the probability of landing on a moon?`,
    choices: [md`0.24`, md`0.28`, md`0.30`, md`0.50`],
    answer: "C",
    explanation: md`Use the row with the most spins. After 5,000 spins, the relative frequency is 0.302, which is about 0.30.`,
    distractorNotes: {
      A: md`0.24 comes from only 100 spins. The row with the most spins is a better guide.`,
      B: md`This averages the three rows. But 100 spins shouldn't count as much as 5,000 spins.`,
      D: md`The spinner lands on a moon or it doesn't, but that doesn't make the chances equal. Use the data.`,
    },
  },
];

export const predicting: LessonQuestion[] = [
  {
    type: "numeric",
    prompt: md`On any day in June, the probability of rain in a town is 30%. June has 30 days. On how many days should rain be expected?`,
    unit: "days",
    answer: "9",
    explanation: md`Multiply the probability by the number of days: \(0.30 \times 30 = 9\) days.`,
  },
  {
    type: "mc",
    prompt: md`Of the first 10 cars in a parking lot, 3 are red. Based on these results, how many of the next 200 cars should be expected to be red?`,
    choices: [md`30 cars`, md`60 cars`, md`140 cars`, md`193 cars`],
    answer: "B",
    explanation: md`The relative frequency of red is \(\tfrac{3}{10}\). \(\tfrac{3}{10} \times 200 = 60\) cars.`,
    distractorNotes: {
      A: md`This multiplies \(3 \times 10\). Multiply the relative frequency, \(\tfrac{3}{10}\), by 200.`,
      C: md`This is how many cars should be expected **not** to be red.`,
      D: md`This subtracts 7, because 3 is 7 less than 10. Use the relative frequency and multiply.`,
    },
  },
  {
    type: "numeric",
    prompt: md`Nadeem checked 40 strawberry plants, and 6 of them had flowers. Based on these results, how many plants in a field of 200 strawberry plants should he expect to have flowers?`,
    unit: "plants",
    answer: "30",
    explanation: md`The relative frequency is \(\tfrac{6}{40} = 0.15\). \(0.15 \times 200 = 30\) plants.`,
  },
  {
    type: "mc",
    prompt: md`The probability that a spinner lands on a star is 0.4. Sam will spin it 50 times. Which statement ***best*** describes what will happen?`,
    choices: [
      md`It will land on a star exactly 20 times.`,
      md`It will land on a star at least 20 times.`,
      md`It will probably land on a star close to 20 times.`,
      md`It will land on a star on each of the first 20 spins.`,
    ],
    answer: "C",
    explanation: md`The expected count is \(0.4 \times 50 = 20\). That is a prediction, not a promise, so the real count will probably be close to 20.`,
    distractorNotes: {
      A: md`20 is what to expect, but the real count can be a little more or a little less.`,
      B: md`20 is not the least it can be. The real count could be 18, for example.`,
      D: md`Probability doesn't tell you **which** spins will land on a star.`,
    },
  },
];
