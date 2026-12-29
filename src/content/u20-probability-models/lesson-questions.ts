import type { LessonQuestion } from "../../engine/types";
import { fig } from "../../visuals/figure";
import { md } from "../helpers";

/**
 * Questions for passing each Unit 20 lesson, one skill at a time. They are
 * separate from the authored problems, which are saved for quizzes and checks.
 */

export const equallyLikely: LessonQuestion[] = [
  {
    type: "numeric",
    prompt: md`A spinner has 8 equal sections numbered 1 to 8. What is the probability that it lands on 3?`,
    answer: "1/8",
    explanation: md`There are 8 equally likely outcomes, and only one of them is 3. The probability is \(\tfrac18\).`,
  },
  {
    type: "mc",
    prompt: md`A fair number cube has faces numbered 1 to 6. What is the probability of rolling a number less than 4?`,
    choices: [md`\(\tfrac16\)`, md`\(\tfrac13\)`, md`\(\tfrac12\)`, md`\(\tfrac23\)`],
    answer: "C",
    explanation: md`The numbers less than 4 are 1, 2, and 3. That's 3 of the 6 outcomes: \(\tfrac36 = \tfrac12\).`,
    distractorNotes: {
      A: md`\(\tfrac16\) is the probability of **one** number. Three numbers are less than 4.`,
      B: md`This counts only two numbers. 1, 2, and 3 are all less than 4.`,
      D: md`This counts 4 too. "Less than 4" does not include 4.`,
    },
  },
  {
    type: "numeric",
    prompt: md`A vase holds 5 roses, 3 lilies, and 4 tulips. One flower is chosen at random. What is the probability that it is ***not*** a lily?`,
    answer: "3/4",
    explanation: md`There are \(5 + 3 + 4 = 12\) flowers, and \(5 + 4 = 9\) of them are not lilies: \(\tfrac{9}{12} = \tfrac34\).`,
  },
  {
    type: "mc",
    prompt: md`Which spinner has a ***uniform*** probability model for its colors?`,
    choices: [
      fig({ kind: "spinner", alt: "A spinner with 2 equal sections: 1 orange and 1 blue.", sectors: [{ label: "Orange", color: 2 }, { label: "Blue", color: 1 }] }),
      fig({ kind: "spinner", alt: "A spinner with 3 equal sections: 2 orange and 1 blue.", sectors: [{ label: "Orange", color: 2 }, { label: "Orange", color: 2 }, { label: "Blue", color: 1 }] }),
      fig({ kind: "spinner", alt: "A spinner with 4 equal sections: 1 orange and 3 blue.", sectors: [{ label: "Orange", color: 2 }, { label: "Blue", color: 1 }, { label: "Blue", color: 1 }, { label: "Blue", color: 1 }] }),
      fig({ kind: "spinner", alt: "A spinner with 5 equal sections: 3 orange and 2 blue.", sectors: [{ label: "Orange", color: 2 }, { label: "Blue", color: 1 }, { label: "Orange", color: 2 }, { label: "Blue", color: 1 }, { label: "Orange", color: 2 }] }),
    ],
    answer: "A",
    explanation: md`Uniform means every outcome has the same probability. With 1 orange and 1 blue section of equal size, each color has a probability of \(\tfrac12\).`,
    distractorNotes: {
      B: md`The **sections** are equal, but orange has a probability of \(\tfrac23\) and blue only \(\tfrac13\).`,
      C: md`The **sections** are equal, but blue is three times as likely as orange.`,
      D: md`The **sections** are equal, but orange is \(\tfrac35\) and blue is \(\tfrac25\).`,
    },
  },
  {
    type: "numeric",
    prompt: md`There are 30 books on a shelf. One is chosen at random. The probability that it is a comic book is \(\tfrac15\). How many comic books are on the shelf?`,
    unit: "comic books",
    answer: "6",
    explanation: md`\(\tfrac15\) of the 30 books are comic books: \(\tfrac15 \times 30 = 6\).`,
  },
];

export const addToOne: LessonQuestion[] = [
  {
    type: "mc",
    prompt: md`The probability that it rains tomorrow is 0.35. What is the probability that it does ***not*** rain tomorrow?`,
    choices: [md`0.35`, md`0.5`, md`0.65`, md`1.35`],
    answer: "C",
    explanation: md`It either rains or it doesn't, so the two probabilities add to 1: \(1 - 0.35 = 0.65\).`,
    distractorNotes: {
      A: md`This is the probability that it **does** rain.`,
      B: md`There are two outcomes, but they aren't equally likely.`,
      D: md`This adds 0.35 to 1. Subtract instead. A probability can't be more than 1.`,
    },
  },
  {
    type: "numeric",
    prompt: md`The table shows a probability model for the flavor of a mystery candy.

| Flavor | Probability |
|---|---|
| Cherry | 0.25 |
| Lemon | 0.45 |
| Grape | 0.3 |

What is the probability that a candy is cherry or grape?`,
    answer: "0.55",
    explanation: md`Add the two outcomes: \(0.25 + 0.3 = 0.55\). Or subtract lemon from 1: \(1 - 0.45 = 0.55\).`,
  },
  {
    type: "mc",
    prompt: md`A spinner can stop on X, Y, or Z. Which set of probabilities is a possible model for the spinner?`,
    choices: [
      md`X: 0.3, Y: 0.3, Z: 0.3`,
      md`X: 0.1, Y: 0.7, Z: 0.2`,
      md`X: 0.5, Y: 0.4, Z: 0.3`,
      md`X: 0.8, Y: 0.8, Z: 0.4`,
    ],
    answer: "B",
    explanation: md`The probabilities have to add to 1: \(0.1 + 0.7 + 0.2 = 1\). ✓`,
    distractorNotes: {
      A: md`Equal probabilities are fine, but these add to only 0.9.`,
      C: md`These add to 1.2, which is more than 1.`,
      D: md`Each one is less than 1, but they add to 2. The **sum** must be 1.`,
    },
  },
  {
    type: "numeric",
    prompt: md`A spinner has three colors.

- The probability of pink is \(\tfrac12\).
- The probability of orange is \(\tfrac16\).
- The rest of the spinner is brown.

What is the probability of brown?`,
    answer: "1/3",
    explanation: md`Pink and orange add to \(\tfrac36 + \tfrac16 = \tfrac46\). So brown is \(1 - \tfrac46 = \tfrac26 = \tfrac13\).`,
  },
  {
    type: "numeric",
    prompt: md`A coin is bent. It is 3 times as likely to land on heads as on tails. What is the probability that it lands on tails?`,
    answer: "1/4",
    explanation: md`Heads gets 3 equal shares and tails gets 1, so there are 4 shares in all. Tails is \(\tfrac14\) and heads is \(\tfrac34\). Check: \(\tfrac14 + \tfrac34 = 1\). ✓`,
  },
];

export const fromData: LessonQuestion[] = [
  {
    type: "mc",
    prompt: md`Lena tossed a plastic spoon. It landed facing up 12 times and facing down 8 times. Based on her results, what is the probability that the spoon lands facing up?`,
    choices: [md`\(\tfrac25\)`, md`\(\tfrac12\)`, md`\(\tfrac35\)`, md`\(\tfrac23\)`],
    answer: "C",
    explanation: md`There were \(12 + 8 = 20\) tosses, and 12 landed facing up: \(\tfrac{12}{20} = \tfrac35\).`,
    distractorNotes: {
      A: md`This is the probability of landing facing **down**.`,
      B: md`There are two ways to land, but the results show they aren't equally likely.`,
      D: md`This is \(\tfrac{8}{12}\), down compared to up. Divide by all 20 tosses.`,
    },
  },
  {
    type: "numeric",
    prompt: md`A shop sold 50 hats, and 13 of them were blue. Based on these sales, what is the probability that the next hat sold is blue?`,
    answer: "0.26",
    explanation: md`\(\tfrac{13}{50} = 0.26\). You can write the answer as a fraction or a decimal.`,
  },
  {
    type: "numeric",
    prompt: md`A baker recorded the kind of each pie sold.

| Pie | Frequency |
|---|---|
| Apple | 15 |
| Peach | 9 |
| Pecan | 6 |

Based on the results, what is the probability that the next pie sold is pecan?`,
    answer: "1/5",
    explanation: md`The total is \(15 + 9 + 6 = 30\) pies, and 6 were pecan: \(\tfrac{6}{30} = \tfrac15\).`,
  },
  {
    type: "mc",
    prompt: md`For which question do you need to ***collect data*** to make a good probability model?`,
    choices: [
      md`What is the probability that a fair coin lands on heads?`,
      md`What is the probability that a dropped piece of toast lands butter side down?`,
      md`What is the probability of rolling a 2 on a fair number cube?`,
      md`What is the probability of choosing a blue pen at random from a box with 3 blue and 4 black pens?`,
    ],
    answer: "B",
    explanation: md`The two sides of the toast may not be equally likely, and there are no equal parts to count. You have to drop some toast and see.`,
    distractorNotes: {
      A: md`A fair coin has 2 equally likely outcomes, so you know it's \(\tfrac12\).`,
      C: md`A fair cube has 6 equally likely outcomes, so you know it's \(\tfrac16\).`,
      D: md`Each pen is equally likely, so you can count: \(\tfrac37\).`,
    },
  },
];

export const theoryAndResults: LessonQuestion[] = [
  {
    type: "numeric",
    prompt: md`A spinner has 5 equal sections, and 2 of them are purple. In 30 spins, it lands on purple 9 times. What is the ***theoretical*** probability of purple?`,
    answer: "2/5",
    explanation: md`Theoretical probability comes from the equal sections, not the results: 2 of the 5 sections are purple, so it's \(\tfrac25\). (The experimental probability is \(\tfrac{9}{30} = \tfrac{3}{10}\).)`,
  },
  {
    type: "numeric",
    prompt: md`A fair number cube is rolled 48 times. About how many times should you expect it to land on 1?`,
    unit: "times",
    answer: "8",
    explanation: md`The theoretical probability of a 1 is \(\tfrac16\), and \(\tfrac16 \times 48 = 8\).`,
  },
  {
    type: "mc",
    prompt: md`A fair coin has landed on tails 4 times in a row. What is the probability that the next toss lands on tails?`,
    choices: [md`0`, md`\(\tfrac15\)`, md`\(\tfrac12\)`, md`1`],
    answer: "C",
    explanation: md`The coin doesn't remember earlier tosses. Each toss of a fair coin has a probability of \(\tfrac12\) of landing on tails.`,
    distractorNotes: {
      A: md`Heads is not "due." The coin has no memory.`,
      B: md`This counts 1 out of 5 tosses. Only the next toss matters, and it has 2 equally likely outcomes.`,
      D: md`A streak doesn't mean tails will keep coming up. The coin is fair.`,
    },
  },
  {
    type: "mc",
    prompt: md`Four students each toss the same fair coin. Who is ***most likely*** to get an experimental probability of heads that is close to \(\tfrac12\)?`,
    choices: [
      md`Ana, who tosses it 5 times`,
      md`Bo, who tosses it 25 times`,
      md`Cam, who tosses it 100 times`,
      md`Dee, who tosses it 1,000 times`,
    ],
    answer: "D",
    explanation: md`With more trials, the experimental probability usually gets closer to the theoretical probability. Dee has the most trials.`,
    distractorNotes: {
      A: md`With 5 tosses, chance makes a big difference. She can't even get exactly half heads.`,
      B: md`25 tosses is still a small number. More tosses are better.`,
      C: md`100 is pretty good, but 1,000 is better.`,
    },
  },
];
