import type { LessonQuestion } from "../../engine/types";
import { md } from "../helpers";

/**
 * Questions for passing each Unit 21 lesson. They are separate from the authored
 * problems, which are saved for quizzes and checks. The sample spaces are small
 * enough to list by hand.
 */

export const listing: LessonQuestion[] = [
  {
    type: "mc",
    prompt: md`A tree diagram starts with 3 branches, one for each kind of bread. Each of those splits into 4 branches, one for each kind of soup. How many paths go from the start to the end of the tree?`,
    choices: [md`4 paths`, md`7 paths`, md`12 paths`, md`81 paths`],
    answer: "C",
    explanation: md`Each of the 3 breads has 4 soups to go with it: \(3 \times 4 = 12\) paths.`,
    distractorNotes: {
      A: md`4 is the number of paths for just **one** kind of bread.`,
      B: md`This adds 3 + 4. Each of the 3 branches splits into 4, so multiply.`,
      D: md`This is \(3 \times 3 \times 3 \times 3\). There are only two choices to make: \(3 \times 4\).`,
    },
  },
  {
    type: "mc",
    prompt: md`Lucy picks one letter (X, Y, or Z) and one number (1 or 2). She starts an organized list.

X1, X2, Y1, Y2, Z1

Which outcome is missing?`,
    choices: [md`X3`, md`Z2`, md`Z3`, md`YZ`],
    answer: "B",
    explanation: md`Each letter goes with 1 and with 2. The list has Z1 but not Z2.`,
    distractorNotes: {
      A: md`3 is not one of the numbers. The numbers are 1 and 2.`,
      C: md`The missing outcome does start with Z, but the only numbers are 1 and 2.`,
      D: md`Each outcome has one letter and one **number**, not two letters.`,
    },
  },
  {
    type: "numeric",
    prompt: md`A coin is flipped 4 times. How many outcomes, such as HTTH, are in the sample space?`,
    unit: "outcomes",
    answer: "16",
    explanation: md`Each flip has 2 possible results: \(2 \times 2 \times 2 \times 2 = 16\).`,
  },
  {
    type: "mc",
    prompt: md`A coin is flipped twice. The sample space is HH, HT, TH, TT. Which outcomes make up the event "the two flips are different"?`,
    choices: [md`HT and TH`, md`HT only`, md`HH and TT`, md`HT, TH, and TT`],
    answer: "A",
    explanation: md`The flips are different when one is heads and the other is tails. That can happen in two orders: HT and TH.`,
    distractorNotes: {
      B: md`TH also has one of each. The order is different, so it's another outcome.`,
      C: md`In these outcomes the two flips are the **same**.`,
      D: md`In TT, the two flips are the same.`,
    },
  },
];

export const compound: LessonQuestion[] = [
  {
    type: "mc",
    prompt: md`Owen flips a fair coin and picks one of 4 cards labeled A, B, C, and D at random. What is the probability that he gets heads and card B?`,
    choices: [md`\(\tfrac18\)`, md`\(\tfrac16\)`, md`\(\tfrac14\)`, md`\(\tfrac34\)`],
    answer: "A",
    explanation: md`There are \(2 \times 4 = 8\) equally likely outcomes. Only one of them is heads with card B, so the probability is \(\tfrac18\).`,
    distractorNotes: {
      B: md`This adds 2 + 4 to count the outcomes. Multiply: \(2 \times 4 = 8\).`,
      C: md`This is the probability of card B alone. The coin has to land on heads too.`,
      D: md`This adds \(\tfrac12 + \tfrac14\). Getting **both** is less likely than getting either one, so the answer must be smaller than \(\tfrac14\).`,
    },
  },
  {
    type: "numeric",
    prompt: md`A fair coin is flipped twice. What is the probability that both flips land on tails?`,
    answer: "1/4",
    explanation: md`The sample space is HH, HT, TH, TT. One of the 4 outcomes is TT, so the probability is \(\tfrac14\).`,
  },
  {
    type: "mc",
    prompt: md`A fair coin is flipped twice. What is the probability of getting ***at least*** one heads?`,
    choices: [md`\(\tfrac14\)`, md`\(\tfrac12\)`, md`\(\tfrac23\)`, md`\(\tfrac34\)`],
    answer: "D",
    explanation: md`"At least one" means one or more. In HH, HT, TH, TT, three outcomes have at least one heads: HH, HT, and TH. The probability is \(\tfrac34\).`,
    distractorNotes: {
      A: md`This counts only HH. One heads is enough.`,
      B: md`This counts only HT and TH. HH has at least one heads too.`,
      C: md`This treats 0, 1, and 2 heads as equally likely. One heads can happen in two ways, so list the 4 outcomes.`,
    },
  },
  {
    type: "numeric",
    prompt: md`Two number cubes, each with sides numbered 1 to 6, are rolled. What is the probability that both cubes land on the same number?`,
    answer: "1/6",
    explanation: md`There are \(6 \times 6 = 36\) outcomes. The matching ones are (1, 1), (2, 2), (3, 3), (4, 4), (5, 5), and (6, 6). The probability is \(\tfrac{6}{36} = \tfrac16\).`,
  },
];

export const replacement: LessonQuestion[] = [
  {
    type: "mc",
    prompt: md`A box holds 4 cards labeled P, Q, R, and S. Jin picks a card, puts it back, and picks again. How many outcomes, such as "P, then R," are in the sample space?`,
    choices: [md`6 outcomes`, md`8 outcomes`, md`12 outcomes`, md`16 outcomes`],
    answer: "D",
    explanation: md`The card goes back, so there are 4 choices each time: \(4 \times 4 = 16\).`,
    distractorNotes: {
      A: md`This counts only pairs of different cards and ignores the order. "P, then R" and "R, then P" are different, and "P, then P" is possible.`,
      B: md`This adds 4 + 4. Multiply instead.`,
      C: md`This is \(4 \times 3\), the count if the first card is **not** put back.`,
    },
  },
  {
    type: "mc",
    prompt: md`Which situation is ***without*** replacement?`,
    choices: [
      md`Rolling a number cube two times`,
      md`Picking a raffle ticket, keeping it, and then picking another ticket`,
      md`Picking a card, putting it back, and then picking another card`,
      md`Spinning the same spinner two times`,
    ],
    answer: "B",
    explanation: md`The first ticket is kept, so it can't be picked again. The second pick has one fewer ticket to choose from.`,
    distractorNotes: {
      A: md`The cube still has all 6 sides for the second roll, so nothing is taken away.`,
      C: md`The card is put **back**, so this is **with** replacement.`,
      D: md`The spinner still has all of its sections for the second spin, so nothing is taken away.`,
    },
  },
  {
    type: "numeric",
    prompt: md`A bag holds 3 red tiles and 1 blue tile. Ada takes out a tile at random and does ***not*** put it back. Then she takes out another tile at random. What is the probability that both tiles are red?`,
    answer: "1/2",
    explanation: md`There are \(4 \times 3 = 12\) outcomes. There are 3 ways to draw red first and then 2 red tiles left: \(3 \times 2 = 6\) ways. The probability is \(\tfrac{6}{12} = \tfrac12\).`,
  },
  {
    type: "mc",
    prompt: md`A bag holds 2 red tiles and 2 blue tiles. Cal takes out a tile at random and ***puts it back***. Then he takes out a tile at random again. What is the probability that he draws blue both times?`,
    choices: [md`\(\tfrac18\)`, md`\(\tfrac16\)`, md`\(\tfrac14\)`, md`\(\tfrac12\)`],
    answer: "C",
    explanation: md`There are \(4 \times 4 = 16\) outcomes. There are 2 ways to draw blue each time: \(2 \times 2 = 4\) ways. The probability is \(\tfrac{4}{16} = \tfrac14\).`,
    distractorNotes: {
      A: md`This uses \(2 \times 1 = 2\) ways. The first tile is put back, so there are still 2 blue tiles.`,
      B: md`This is \(\tfrac{2}{12}\), the answer if the first tile is **not** put back.`,
      D: md`This is the probability of blue on **one** draw.`,
    },
  },
];

export const simulating: LessonQuestion[] = [
  {
    type: "numeric",
    prompt: md`Nico runs a simulation with 50 trials. The event happens in 15 of the trials. Based on the simulation, what is the probability of the event?`,
    answer: "3/10",
    explanation: md`Divide the number of times it happened by the number of trials: \(\tfrac{15}{50} = \tfrac{3}{10}\).`,
  },
  {
    type: "mc",
    prompt: md`A player makes 60% of her shots. Each random digit from 0 to 9 will stand for one shot. Which digits could mean that she ***makes*** the shot?`,
    choices: [md`Only the digit 6`, md`The digits 0 to 4`, md`The digits 0 to 5`, md`The digits 0 to 6`],
    answer: "C",
    explanation: md`60% is 6 out of 10, so 6 of the 10 digits should mean a made shot. The digits 0, 1, 2, 3, 4, 5 are 6 digits.`,
    distractorNotes: {
      A: md`One digit out of 10 is only 10%. You need **six** digits.`,
      B: md`0, 1, 2, 3, 4 is only 5 digits, which is 50%.`,
      D: md`Count the 0. The digits 0 to 6 are **7** digits, which is 70%.`,
    },
  },
  {
    type: "numeric",
    prompt: md`Each trial of a simulation is 3 coin flips. Here are 10 trials.

HHT, TTH, HTH, HHH, THT, TTT, THH, HTT, HHT, TTH

Based on the simulation, what is the probability of getting ***exactly*** 2 heads?`,
    answer: "2/5",
    explanation: md`The trials with exactly 2 heads are HHT, HTH, THH, and HHT. That is 4 out of 10 trials: \(\tfrac{4}{10} = \tfrac25\).`,
  },
  {
    type: "mc",
    prompt: md`Jo runs a simulation with 10 trials. Her friend says to run 500 trials instead. What is the ***best*** reason to run more trials?`,
    choices: [
      md`The estimate is likely to be closer to the true probability.`,
      md`The estimate will be exactly equal to the true probability.`,
      md`The event will become more likely.`,
      md`Each trial will become more accurate.`,
    ],
    answer: "A",
    explanation: md`With only a few trials, luck can change the estimate a lot. With many trials, the estimate usually gets close to the true probability.`,
    distractorNotes: {
      B: md`More trials usually help, but an estimate can still be a little off.`,
      C: md`The event has the same chance in every trial, however many trials you run.`,
      D: md`Each trial works the same way as before. It's the **total** that gives a better estimate.`,
    },
  },
];
