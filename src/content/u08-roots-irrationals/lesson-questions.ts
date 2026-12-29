import type { LessonQuestion } from "../../engine/types";
import { fig } from "../../visuals/figure";
import { md } from "../helpers";

/**
 * Questions for passing each Unit 8 lesson. They are separate from the authored
 * problems, which are saved for quizzes and checks. All of them can be done
 * without a calculator.
 */

export const squareRoots: LessonQuestion[] = [
  {
    type: "mc",
    prompt: md`Which shows ***all*** of the solutions to \(x^2 = 49\)?`,
    choices: [md`\(x = 7\) only`, md`\(x = \ng 7\) only`, md`\(x = 7\) or \(x = \ng 7\)`, md`\(x = 24.5\) only`],
    answer: "C",
    explanation: md`\(7 \cdot 7 = 49\) and \((\ng 7)(\ng 7) = 49\), so both 7 and \(\ng 7\) work.`,
    distractorNotes: {
      A: md`7 works, but so does \(\ng 7\): a negative times a negative is positive.`,
      B: md`\(\ng 7\) works, but so does 7.`,
      D: md`This divides 49 by 2. Ask what number times **itself** makes 49.`,
    },
  },
  {
    type: "numeric",
    prompt: md`What is the ***negative*** solution to \(n^2 = 100\)?`,
    answer: "-10",
    explanation: md`\(10^2 = 100\) and \((\ng 10)^2 = 100\). The negative solution is \(\ng 10\).`,
  },
  {
    type: "numeric",
    prompt: md`What is the value of \(\sqrt{\tfrac{1}{25}}\)?`,
    answer: "1/5",
    explanation: md`Take the root of the top and the bottom: \(\sqrt1 = 1\) and \(\sqrt{25} = 5\). So the answer is \(\tfrac15\). Check: \(\tfrac15 \cdot \tfrac15 = \tfrac{1}{25}\). ✓`,
  },
  {
    type: "mc",
    prompt: md`What is the value of \(\sqrt{0.09}\)?`,
    choices: [md`0.03`, md`0.045`, md`0.3`, md`3`],
    answer: "C",
    explanation: md`\(3^2 = 9\), and \(0.3 \cdot 0.3 = 0.09\). So \(\sqrt{0.09} = 0.3\).`,
    distractorNotes: {
      A: md`\(0.03 \cdot 0.03 = 0.0009\), which is too small. Check your answer by squaring it.`,
      B: md`This is half of 0.09. A square root isn't the same as dividing by 2.`,
      D: md`\(3^2 = 9\), not 0.09. Don't lose the decimal point.`,
    },
  },
  {
    type: "numeric",
    prompt: md`A square poster has an area of 81 square inches. What is the length of one side, in inches?`,
    unit: "inches",
    answer: "9",
    explanation: md`Side × side = 81, and \(9 \cdot 9 = 81\). Each side is 9 inches long.`,
  },
  {
    type: "numeric",
    prompt: md`What is the ***positive*** solution to \(x^2 - 5 = 20\)?`,
    answer: "5",
    explanation: md`Add 5 to both sides: \(x^2 = 25\). The solutions are 5 and \(\ng 5\), and the positive one is 5.`,
  },
];

export const cubeRoots: LessonQuestion[] = [
  {
    type: "mc",
    prompt: md`What is the solution to \(x^3 = 27\)?`,
    choices: [md`\(x = 3\) only`, md`\(x = 3\) or \(x = \ng 3\)`, md`\(x = 9\) only`, md`\(x = 81\) only`],
    answer: "A",
    explanation: md`\(3 \cdot 3 \cdot 3 = 27\), so \(x = 3\). An equation like this has just one solution.`,
    distractorNotes: {
      B: md`\((\ng 3)(\ng 3)(\ng 3) = \ng 27\), not 27. Only squares give two solutions.`,
      C: md`This divides 27 by 3. Ask what number, used as a factor three times, makes 27.`,
      D: md`This multiplies 27 by 3 instead of finding the cube root.`,
    },
  },
  {
    type: "numeric",
    prompt: md`What is the value of \(\sqrt[3]{125}\)?`,
    answer: "5",
    explanation: md`\(5 \cdot 5 \cdot 5 = 125\), so \(\sqrt[3]{125} = 5\).`,
  },
  {
    type: "numeric",
    prompt: md`A cube has a volume of 8 cubic feet. What is the length of one edge, in feet?`,
    unit: "feet",
    answer: "2",
    explanation: md`\(e^3 = 8\), and \(2 \cdot 2 \cdot 2 = 8\). Each edge is 2 feet long.`,
  },
  {
    type: "numeric",
    prompt: md`What is the value of \(\sqrt[3]{\tfrac{1}{64}}\)?`,
    answer: "1/4",
    explanation: md`Take the cube root of the top and the bottom: \(\sqrt[3]{1} = 1\) and \(\sqrt[3]{64} = 4\). So the answer is \(\tfrac14\).`,
  },
  {
    type: "mc",
    prompt: md`Which number is a perfect cube?`,
    choices: [md`9`, md`30`, md`100`, md`216`],
    answer: "D",
    explanation: md`\(6 \cdot 6 \cdot 6 = 216\), so 216 is a perfect cube.`,
    distractorNotes: {
      A: md`9 is a perfect **square**: \(3^2 = 9\). But \(2^3 = 8\) and \(3^3 = 27\), so 9 is not a perfect cube.`,
      B: md`\(30 = 10 \times 3\), but cubing isn't multiplying by 3. \(3^3 = 27\) and \(4^3 = 64\).`,
      C: md`100 is a perfect **square**: \(10^2 = 100\). The cubes near it are 64 and 125.`,
    },
  },
];

export const rationalOrNot: LessonQuestion[] = [
  {
    type: "mc",
    prompt: md`Which of these is a ***rational*** number?`,
    choices: [md`\(\sqrt5\)`, md`\(\pi\)`, md`\(\sqrt{11}\)`, md`\(\sqrt{100}\)`],
    answer: "D",
    explanation: md`\(\sqrt{100} = 10\), and 10 is rational because it can be written as \(\tfrac{10}{1}\).`,
    distractorNotes: {
      A: md`5 is not a perfect square, so its square root is irrational.`,
      B: md`\(\pi\) never ends and never repeats, so it's irrational.`,
      C: md`11 is not a perfect square, so its square root is irrational.`,
    },
  },
  {
    type: "mc",
    prompt: md`Why is \(0.\overline{7}\) a rational number?`,
    choices: [
      md`Its decimal stops.`,
      md`Its decimal repeats.`,
      md`It is less than 1.`,
      md`Every decimal is rational.`,
    ],
    answer: "B",
    explanation: md`The bar means the 7 repeats forever. Repeating decimals can be written as fractions, so they're rational.`,
    distractorNotes: {
      A: md`The bar means the 7 goes on forever: 0.7777…`,
      C: md`Size doesn't matter. Some numbers less than 1 are irrational, like \(\sqrt{0.5}\).`,
      D: md`Decimals that go on forever **without** repeating are irrational.`,
    },
  },
  {
    type: "mc",
    prompt: md`What is \(\tfrac{5}{6}\) written as a decimal?`,
    choices: [md`0.56`, md`\(0.8\overline{3}\)`, md`\(0.\overline{83}\)`, md`1.2`],
    answer: "B",
    explanation: md`Divide: \(5 \div 6 = 0.8333\ldots\) Only the 3 repeats, so the bar goes over just the 3.`,
    distractorNotes: {
      A: md`This just writes the 5 and the 6 after the decimal point. Divide 5 by 6.`,
      C: md`This means 0.838383… Put the bar only over the digits that repeat.`,
      D: md`This is \(6 \div 5\). Divide the top by the bottom.`,
    },
  },
  {
    type: "mc",
    prompt: md`Only one of these numbers is ***irrational***. Which one is it?`,
    choices: [md`\(\tfrac89\)`, md`\(\sqrt[3]{8}\)`, md`\(\sqrt[3]{9}\)`, md`\(\sqrt{9}\)`],
    answer: "C",
    explanation: md`9 is not a perfect cube: \(2^3 = 8\) and \(3^3 = 27\). So \(\sqrt[3]{9}\) is irrational.`,
    distractorNotes: {
      A: md`This is a fraction of two integers, so it's rational.`,
      B: md`8 is a perfect cube: \(\sqrt[3]{8} = 2\).`,
      D: md`This is a **square** root, and 9 is a perfect square: \(\sqrt9 = 3\).`,
    },
  },
];

export const repeating: LessonQuestion[] = [
  {
    type: "mc",
    prompt: md`Which decimal does \(0.\overline{61}\) stand for?`,
    choices: [md`0.61`, md`0.611111…`, md`0.616161…`, md`0.661166…`],
    answer: "C",
    explanation: md`The bar covers both the 6 and the 1, so the block "61" repeats: 0.616161…`,
    distractorNotes: {
      A: md`The bar means the digits repeat forever, so the decimal doesn't stop.`,
      B: md`Here only the 1 repeats. The bar covers the 6 too.`,
      D: md`The whole block 61 repeats in order, not each digit twice.`,
    },
  },
  {
    type: "mc",
    prompt: md`Let \(x = 0.\overline{8}\). What is the value of \(10x - x\)?`,
    choices: [md`0`, md`0.8`, md`8`, md`8.8`],
    answer: "C",
    explanation: md`\(10x = 8.\overline{8}\) and \(x = 0.\overline{8}\). The repeating parts cancel, and 8 is left.`,
    distractorNotes: {
      A: md`The repeating parts cancel, but the 8 in front of the decimal point is left.`,
      B: md`Multiplying by 10 moves the decimal point, so \(10x = 8.\overline{8}\). Subtracting leaves 8, not 0.8.`,
      D: md`The part after the decimal point is subtracted away: \(8.\overline{8} - 0.\overline{8} = 8\).`,
    },
  },
  {
    type: "numeric",
    prompt: md`What is \(0.\overline{5}\) written as a fraction?`,
    answer: "5/9",
    explanation: md`Let \(x = 0.\overline{5}\). Then \(10x = 5.\overline{5}\). Subtract: \(9x = 5\), so \(x = \tfrac59\).`,
  },
  {
    type: "numeric",
    prompt: md`What is \(0.\overline{13}\) written as a fraction?`,
    answer: "13/99",
    explanation: md`Let \(x = 0.\overline{13}\). Two digits repeat, so \(100x = 13.\overline{13}\). Subtract: \(99x = 13\), so \(x = \tfrac{13}{99}\).`,
  },
  {
    type: "numeric",
    prompt: md`What is \(0.1\overline{2}\) written as a fraction? (Only the 2 repeats.)`,
    answer: "11/90",
    explanation: md`Let \(x = 0.1\overline{2}\). Then \(100x = 12.\overline{2}\) and \(10x = 1.\overline{2}\). Subtract: \(90x = 11\), so \(x = \tfrac{11}{90}\).`,
  },
];

export const estimating: LessonQuestion[] = [
  {
    type: "numeric",
    prompt: md`\(\sqrt{19}\) is between two whole numbers in a row. What is the ***greater*** of those two numbers?`,
    answer: "5",
    explanation: md`\(4^2 = 16\) and \(5^2 = 25\). So \(\sqrt{19}\) is between 4 and 5. The greater one is 5.`,
  },
  {
    type: "mc",
    prompt: md`\(6.2^2 = 38.44\) and \(6.3^2 = 39.69\). Which number is \(\sqrt{39.5}\) closest to?`,
    choices: [md`6.2`, md`6.3`, md`19.75`, md`39.5`],
    answer: "B",
    explanation: md`39.5 is between 38.44 and 39.69, and it's much closer to 39.69. So \(\sqrt{39.5}\) is closest to 6.3.`,
    distractorNotes: {
      A: md`39.5 is closer to 39.69 than to 38.44, so the root is closer to 6.3.`,
      C: md`This is half of 39.5. A square root isn't the same as dividing by 2.`,
      D: md`This is the number **under** the root sign. You still have to take the root.`,
    },
  },
  {
    type: "mc",
    prompt: md`Which statement about \(\sqrt{15}\) is true?`,
    choices: [md`\(\sqrt{15} > 4\)`, md`\(\sqrt{15} = 4\)`, md`\(\sqrt{15} < 4\)`, md`\(\sqrt{15} < 3\)`],
    answer: "C",
    explanation: md`Square both numbers: \((\sqrt{15})^2 = 15\) and \(4^2 = 16\). Since 15 is less than 16, \(\sqrt{15} < 4\).

${fig({
  kind: "numberLine",
  alt: "A number line. The point for √15 is between 3 and 4, a little to the left of 4.",
  min: 2,
  max: 6,
  step: 0.5,
  labelEvery: 1,
  points: [{ at: 3.873, label: "√15" }],
})}`,
    distractorNotes: {
      A: md`15 is bigger than 4, but \(\sqrt{15}\) isn't. Compare 15 with \(4^2 = 16\).`,
      B: md`They're close, but \(\sqrt{16}\) is exactly 4, so \(\sqrt{15}\) is a little less.`,
      D: md`\(3^2 = 9\) is less than 15, so \(\sqrt{15}\) is **more** than 3.`,
    },
  },
  {
    type: "mc",
    prompt: md`Between which two whole numbers is \(\sqrt[3]{40}\)?`,
    choices: [md`2 and 3`, md`3 and 4`, md`6 and 7`, md`13 and 14`],
    answer: "B",
    explanation: md`\(3^3 = 27\) and \(4^3 = 64\). Since 40 is between 27 and 64, \(\sqrt[3]{40}\) is between 3 and 4.`,
    distractorNotes: {
      A: md`\(3^3 = 27\) is less than 40, so the cube root is more than 3.`,
      C: md`This is the **square** root of 40. The small 3 means cube root.`,
      D: md`This divides 40 by 3. A cube root asks what number, used as a factor three times, makes 40.`,
    },
  },
  {
    type: "mc",
    prompt: md`\(\sqrt6 \approx 2.4\). Which number is closest to \(\sqrt6 + 3\)?`,
    choices: [md`3`, md`5.4`, md`7.2`, md`9`],
    answer: "B",
    explanation: md`Use the estimate for the root, then add: \(2.4 + 3 = 5.4\).`,
    distractorNotes: {
      A: md`This adds first and then takes the root: \(\sqrt{6 + 3} = \sqrt9 = 3\). Only the 6 is under the root sign.`,
      C: md`This multiplies \(2.4 \times 3\) instead of adding.`,
      D: md`This adds \(6 + 3\) and forgets the root.`,
    },
  },
];
