import type { LessonQuestion } from "../../engine/types";
import { fig } from "../../visuals/figure";
import { md } from "../helpers";

/**
 * Questions for passing each Unit 1 lesson, one skill at a time. They are
 * separate from the authored problems, which are saved for quizzes and checks.
 */

export const addingAndSubtracting: LessonQuestion[] = [
  {
    type: "numeric",
    prompt: md`What is the value of \(\ng 8 + 3\)?`,
    answer: "-5",
    explanation: md`The signs are different, so subtract the sizes: \(8 - 3 = 5\). The 8 is bigger and it's negative, so the answer is \(\ng 5\).`,
  },
  {
    type: "mc",
    prompt: md`Which expression is equivalent to \(6 - (\ng 2)\)?`,
    choices: [md`\(\ng 6 + 2\)`, md`\(\ng 6 - 2\)`, md`\(6 - 2\)`, md`\(6 + 2\)`],
    answer: "D",
    explanation: md`Subtracting a number is the same as adding its opposite. The opposite of \(\ng 2\) is 2, so \(6 - (\ng 2) = 6 + 2\).`,
    distractorNotes: {
      A: md`Only the number being subtracted changes to its opposite. The 6 stays the same.`,
      B: md`The 6 stays the same, and subtracting \(\ng 2\) means **adding** 2.`,
      C: md`This subtracts 2. The problem subtracts \(\ng 2\), so add 2.`,
    },
  },
  {
    type: "numeric",
    prompt: md`What number is the additive inverse of 4.5?`,
    answer: "-4.5",
    explanation: md`A number and its additive inverse add to 0. Since \(4.5 + (\ng 4.5) = 0\), the additive inverse is \(\ng 4.5\).`,
  },
  {
    type: "mc",
    prompt: md`What is the value of \(\ng \tfrac{1}{4} - \tfrac{1}{2}\)?`,
    choices: [md`\(\tfrac{3}{4}\)`, md`\(\tfrac{1}{4}\)`, md`\(\ng \tfrac{1}{4}\)`, md`\(\ng \tfrac{3}{4}\)`],
    answer: "D",
    explanation: md`Use fourths: \(\ng \tfrac14 - \tfrac24 = \ng \tfrac14 + (\ng \tfrac24) = \ng \tfrac34\).`,
    distractorNotes: {
      A: md`The size is right, but the answer is negative. You start below 0 and go down.`,
      B: md`This adds \(\tfrac12\) instead of subtracting it.`,
      C: md`This starts at \(\tfrac14\) instead of \(\ng \tfrac14\).`,
    },
  },
  {
    type: "numeric",
    prompt: md`What is the distance between \(\ng 4\) and 7 on a number line?`,
    unit: "units",
    answer: "11",
    explanation: md`Take the absolute value of the difference: \(\lvert \ng 4 - 7 \rvert = \lvert \ng 11 \rvert = 11\). It's 4 units from \(\ng 4\) to 0, and then 7 more units to 7.

${fig({
  kind: "numberLine",
  alt: "A number line with the part from ⁻4 to 7 marked. It is 11 units long.",
  min: -6,
  max: 8,
  ranges: [{ from: -4, to: 7 }],
})}`,
  },
];

export const multiplyingAndDividing: LessonQuestion[] = [
  {
    type: "numeric",
    prompt: md`What is the value of \((\ng 9)(5)\)?`,
    answer: "-45",
    explanation: md`\(9 \times 5 = 45\). The signs are different, so the product is \(\ng 45\).`,
  },
  {
    type: "mc",
    prompt: md`Which product is negative?`,
    choices: [md`\((\ng 1)(\ng 3)(5)\)`, md`\((\ng 1)(3)(\ng 5)\)`, md`\((\ng 1)(\ng 3)(\ng 5)\)`, md`\((1)(\ng 3)(\ng 5)\)`],
    answer: "C",
    explanation: md`Count the negative factors. Choice C has 3, an odd number, so its product is negative. Each of the others has 2, so those products are positive.`,
    distractorNotes: {
      A: md`There are 2 negative factors. \((\ng 1)(\ng 3) = 3\), and \(3 \cdot 5 = 15\).`,
      B: md`There are 2 negative factors. \((\ng 1)(3) = \ng 3\), and \((\ng 3)(\ng 5) = 15\).`,
      D: md`There are 2 negative factors. \((1)(\ng 3) = \ng 3\), and \((\ng 3)(\ng 5) = 15\).`,
    },
  },
  {
    type: "mc",
    prompt: md`Which expression is equivalent to \(\tfrac{3}{7} \div (\ng \tfrac{2}{5})\)?`,
    choices: [
      md`\(\tfrac{3}{7} \cdot (\ng \tfrac{2}{5})\)`,
      md`\(\tfrac{3}{7} \cdot (\ng \tfrac{5}{2})\)`,
      md`\(\tfrac{3}{7} \cdot \tfrac{5}{2}\)`,
      md`\(\tfrac{7}{3} \cdot (\ng \tfrac{2}{5})\)`,
    ],
    answer: "B",
    explanation: md`Dividing by a number is the same as multiplying by its reciprocal. The reciprocal of \(\ng \tfrac25\) is \(\ng \tfrac52\). The sign stays the same.`,
    distractorNotes: {
      A: md`Changing ÷ to × isn't enough. You also have to flip the second fraction.`,
      C: md`Flipping a fraction doesn't change its sign. The reciprocal of \(\ng \tfrac25\) is \(\ng \tfrac52\).`,
      D: md`Flip the **second** fraction, not the first.`,
    },
  },
  {
    type: "mc",
    prompt: md`Which decimal is equivalent to \(\tfrac{11}{20}\)?`,
    choices: [md`0.055`, md`0.11`, md`0.55`, md`\(1.\overline{81}\)`],
    answer: "C",
    explanation: md`Divide: \(11 \div 20 = 0.55\). Or use hundredths: \(\tfrac{11}{20} = \tfrac{55}{100} = 0.55\).`,
    distractorNotes: {
      A: md`The decimal point is one place too far to the left. \(\tfrac{55}{100}\) is 0.55.`,
      B: md`This is \(\tfrac{11}{100}\). The bottom number is 20, so divide 11 by 20.`,
      D: md`This divides the bottom by the top. Find \(11 \div 20\), not \(20 \div 11\).`,
    },
  },
  {
    type: "mc",
    prompt: md`Which decimal is equivalent to \(\tfrac{1}{6}\)?`,
    choices: [md`0.16`, md`\(0.1\overline{6}\)`, md`\(0.\overline{6}\)`, md`6`],
    answer: "B",
    explanation: md`\(1 \div 6 = 0.1666\ldots\) The 6 repeats but the 1 does not, so the bar goes over only the 6: \(0.1\overline{6}\).`,
    distractorNotes: {
      A: md`This stops too soon. The 6 keeps repeating.`,
      C: md`\(0.\overline{6} = 0.666\ldots\), which is \(\tfrac23\). Don't lose the 1.`,
      D: md`This divides the bottom by the top. Find \(1 \div 6\), not \(6 \div 1\).`,
    },
  },
];

export const realWorld: LessonQuestion[] = [
  {
    type: "mc",
    prompt: md`What is the value of \(\ng 5 + 9 \div (\ng 3)\)?`,
    choices: [md`\(\ng 8\)`, md`\(\ng 2\)`, md`\(\ng \tfrac{4}{3}\)`, md`2`],
    answer: "A",
    explanation: md`Divide first: \(9 \div (\ng 3) = \ng 3\). Then add: \(\ng 5 + (\ng 3) = \ng 8\).`,
    distractorNotes: {
      B: md`\(9 \div (\ng 3)\) is \(\ng 3\), not 3. The signs are different.`,
      C: md`This adds \(\ng 5 + 9\) first. Division comes before addition.`,
      D: md`This uses 5 instead of \(\ng 5\): \(5 + (\ng 3) = 2\).`,
    },
  },
  {
    type: "numeric",
    prompt: md`The temperature changed by ⁻1.5°F each hour for 4 hours. What was the total change, in degrees Fahrenheit?`,
    unit: "°F",
    answer: "-6",
    explanation: md`The same change happened 4 times, so multiply: \(4(\ng 1.5) = \ng 6\).`,
  },
  {
    type: "mc",
    prompt: md`Mina owes her brother $20. She pays him back $6. Which expression represents her balance with him, if owing money is negative?`,
    choices: [md`\(\ng 20 - 6\)`, md`\(\ng 20 + 6\)`, md`\(20 - (\ng 6)\)`, md`\(20 + 6\)`],
    answer: "B",
    explanation: md`Owing $20 is \(\ng 20\). Paying back $6 moves her balance toward 0, so add 6: \(\ng 20 + 6 = \ng 14\). She still owes $14.`,
    distractorNotes: {
      A: md`This means she borrowed $6 **more**. Paying money back moves her balance toward 0.`,
      C: md`She **owes** the $20, so it should be \(\ng 20\).`,
      D: md`She **owes** the $20, so it should be \(\ng 20\).`,
    },
  },
  {
    type: "numeric",
    prompt: md`What is the mean of \(\ng 7\), 1, \(\ng 4\), and 2?`,
    answer: "-2",
    explanation: md`The sum is \(\ng 7 + 1 + (\ng 4) + 2 = \ng 8\). There are 4 numbers, so the mean is \(\ng 8 \div 4 = \ng 2\).`,
  },
  {
    type: "numeric",
    prompt: md`Teo cuts 3 pieces of string that are each \(\tfrac{3}{4}\) foot long. He started with 4 feet of string. How many feet of string are left?`,
    unit: "feet",
    answer: "1 3/4",
    explanation: md`The pieces use \(3 \cdot \tfrac34 = \tfrac94 = 2\tfrac14\) feet. What's left is \(4 - 2\tfrac14 = 1\tfrac34\) feet.`,
  },
];
