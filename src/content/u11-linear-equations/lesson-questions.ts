import type { LessonQuestion } from "../../engine/types";
import { md } from "../helpers";

/**
 * Questions for passing each Unit 11 lesson, one skill at a time. They are
 * separate from the authored problems, which are saved for quizzes and checks.
 */

export const variablesOnBothSides: LessonQuestion[] = [
  {
    type: "mc",
    prompt: md`Rosa wants to solve \(8x + 1 = 5x + 13\). Which equation could she get after one correct step?`,
    choices: [md`\(3x + 1 = 13\)`, md`\(3x + 1 = 5x + 13\)`, md`\(13x + 1 = 13\)`, md`\(9x = 18x\)`],
    answer: "A",
    explanation: md`Subtract \(5x\) from **both** sides. The left side becomes \(3x + 1\), and the right side becomes 13.`,
    distractorNotes: {
      B: md`This subtracts \(5x\) from the left side only. Do the same thing to both sides.`,
      C: md`To cancel \(+5x\) on the right, subtract it. This adds it on the left.`,
      D: md`\(8x\) and 1 aren't like terms, so they can't be combined.`,
    },
  },
  {
    type: "numeric",
    prompt: md`What is the value of \(x\) in the equation \(x + 20 = 6x\)?`,
    answer: "4",
    explanation: md`Subtract \(x\) from both sides: \(20 = 5x\). Remember that \(x\) means \(1x\), so \(6x - x = 5x\). Divide by 5: \(x = 4\).`,
  },
  {
    type: "numeric",
    prompt: md`What is the value of \(x\) in the equation \(3x + 10 = 1 - 6x\)?`,
    answer: "-1",
    explanation: md`Add \(6x\) to both sides: \(9x + 10 = 1\). Subtract 10: \(9x = \ng 9\). Divide by 9: \(x = \ng 1\).`,
  },
  {
    type: "numeric",
    prompt: md`Eight less than 5 times a number is equal to 3 times the number plus 14. What is the number?`,
    answer: "11",
    explanation: md`Write it as an equation: \(5n - 8 = 3n + 14\). Subtract \(3n\) from both sides: \(2n - 8 = 14\). Add 8: \(2n = 22\). Divide by 2: \(n = 11\).`,
  },
];

export const simplifying: LessonQuestion[] = [
  {
    type: "mc",
    prompt: md`Which equation shows \(12 - 3(x - 2) = x\) after distributing correctly?`,
    choices: [
      md`\(9x - 18 = x\)`,
      md`\(12 - 3x - 6 = x\)`,
      md`\(12 - 3x - 2 = x\)`,
      md`\(12 - 3x + 6 = x\)`,
    ],
    answer: "D",
    explanation: md`Multiply both terms by \(\ng 3\): \((\ng 3)(x) = \ng 3x\) and \((\ng 3)(\ng 2) = 6\). So the left side is \(12 - 3x + 6\).`,
    distractorNotes: {
      A: md`This does \(12 - 3\) first. The 3 multiplies the parentheses before anything is subtracted.`,
      B: md`Check the sign: \((\ng 3)(\ng 2) = 6\), not \(\ng 6\).`,
      C: md`The \(\ng 3\) has to multiply the \(\ng 2\) too.`,
    },
  },
  {
    type: "numeric",
    prompt: md`What is the value of \(x\) in the equation \(5x + 4 - 2x = x + 10\)?`,
    answer: "3",
    explanation: md`Combine like terms on the left: \(3x + 4 = x + 10\). Subtract \(x\): \(2x + 4 = 10\). Subtract 4: \(2x = 6\). Divide by 2: \(x = 3\).`,
  },
  {
    type: "numeric",
    prompt: md`What is the value of \(x\) in the equation \(3(x - 2) = 5(x - 4)\)?`,
    answer: "7",
    explanation: md`Distribute on both sides: \(3x - 6 = 5x - 20\). Subtract \(3x\): \(\ng 6 = 2x - 20\). Add 20: \(14 = 2x\). Divide by 2: \(x = 7\).`,
  },
];

export const clearing: LessonQuestion[] = [
  {
    type: "mc",
    prompt: md`Every term in \(\tfrac{1}{4}x + 3 = \tfrac{1}{2}x\) is multiplied by 4. Which equation is the result?`,
    choices: [md`\(x + 3 = 2x\)`, md`\(x + 12 = 2x\)`, md`\(x + 12 = \tfrac{1}{2}x\)`, md`\(4x + 12 = 2x\)`],
    answer: "B",
    explanation: md`Multiply each term by 4: \(4 \cdot \tfrac14x = x\), \(4 \cdot 3 = 12\), and \(4 \cdot \tfrac12x = 2x\).`,
    distractorNotes: {
      A: md`The 3 has to be multiplied by 4 too.`,
      C: md`The right side has to be multiplied by 4 too.`,
      D: md`\(4 \cdot \tfrac14 = 1\), so the first term is \(x\), not \(4x\).`,
    },
  },
  {
    type: "numeric",
    prompt: md`What is the value of \(x\) in the equation \(0.7x + 0.6 = 0.4x + 3\)?`,
    answer: "8",
    explanation: md`Multiply every term by 10: \(7x + 6 = 4x + 30\). Subtract \(4x\): \(3x + 6 = 30\). Subtract 6: \(3x = 24\). Divide by 3: \(x = 8\).`,
  },
  {
    type: "numeric",
    prompt: md`What is the value of \(x\) in the equation \(\tfrac{1}{3}(6x + 9) = x + 8\)?`,
    answer: "5",
    explanation: md`Distribute first: \(\tfrac13 \cdot 6x = 2x\) and \(\tfrac13 \cdot 9 = 3\), so \(2x + 3 = x + 8\). Subtract \(x\): \(x + 3 = 8\). Subtract 3: \(x = 5\).`,
  },
];

export const counting: LessonQuestion[] = [
  {
    type: "mc",
    prompt: md`Kofi solves an equation and ends with \(7 = 7\). What does this tell him?`,
    choices: [
      md`The equation has no solutions.`,
      md`The only solution is \(x = 0\).`,
      md`The only solution is \(x = 7\).`,
      md`Every number is a solution.`,
    ],
    answer: "D",
    explanation: md`\(7 = 7\) is always true, whatever \(x\) is. So every number is a solution, and there are infinitely many solutions.`,
    distractorNotes: {
      A: md`That happens when you end with something ***false***, such as \(7 = 2\).`,
      B: md`0 does work, but so does every other number.`,
      C: md`The 7s are constants. The \(x\)-terms have canceled, so \(x\) can be anything.`,
    },
  },
  {
    type: "mc",
    prompt: md`How many solutions does the equation \(9x + 2 = 4x + 2\) have?`,
    choices: [
      md`no solutions`,
      md`exactly one solution, \(x = 0\)`,
      md`exactly one solution, \(x = 5\)`,
      md`infinitely many solutions`,
    ],
    answer: "B",
    explanation: md`Subtract \(4x\) from both sides: \(5x + 2 = 2\). Subtract 2: \(5x = 0\). Divide by 5: \(x = 0\). That is exactly one solution.`,
    distractorNotes: {
      A: md`0 is a number, so \(x = 0\) counts as a solution.`,
      C: md`5 is the coefficient in \(5x = 0\). Divide by 5 to get \(x = 0\).`,
      D: md`The constants match, but the \(x\)-terms don't. Both have to match.`,
    },
  },
  {
    type: "numeric",
    prompt: md`The equation \(ax + 3 = 8x - 5\) has no solutions. What is the value of \(a\)?`,
    answer: "8",
    explanation: md`For no solutions, the \(x\)-terms have to be the same, so \(a = 8\). The constants, 3 and \(\ng 5\), are already different.`,
  },
];

export const inequalities: LessonQuestion[] = [
  {
    type: "mc",
    prompt: md`Which choice means the same as \(\ng 2 > x\)?`,
    choices: [md`\(x < \ng 2\)`, md`\(x < 2\)`, md`\(x > \ng 2\)`, md`\(x > 2\)`],
    answer: "A",
    explanation: md`\(\ng 2 > x\) says that \(\ng 2\) is greater than \(x\). So \(x\) is less than \(\ng 2\).`,
    distractorNotes: {
      B: md`Turning the inequality around doesn't change the sign of the number.`,
      C: md`When you swap the two sides, the symbol has to turn around too. The \(x\) is on the smaller side.`,
      D: md`The number stays \(\ng 2\), and \(x\) is on the smaller side.`,
    },
  },
  {
    type: "mc",
    prompt: md`Which choice is the solution to the inequality \(x - 9 \ge 4x\)?`,
    choices: [md`\(x \le \ng 3\)`, md`\(x \le 3\)`, md`\(x \ge \ng 3\)`, md`\(x \ge 3\)`],
    answer: "A",
    explanation: md`Subtract \(x\) from both sides: \(\ng 9 \ge 3x\). Divide by 3: \(\ng 3 \ge x\). That means \(x \le \ng 3\).`,
    distractorNotes: {
      B: md`Keep the negative sign: \(\ng 9 \div 3 = \ng 3\).`,
      C: md`\(\ng 3 \ge x\) means that \(x\) is the smaller one: \(x \le \ng 3\).`,
      D: md`Keep the negative sign, and notice which side is smaller: \(\ng 3 \ge x\).`,
    },
  },
  {
    type: "mc",
    prompt: md`Ben has $50 and spends $4 each day. Cara has $15 and saves $3 each day. Which inequality can be used to find the number of days, \(d\), after which Cara has ***more*** money than Ben?`,
    choices: [
      md`\(15 + 3d < 50 - 4d\)`,
      md`\(15 + 3d > 50 - 4d\)`,
      md`\(15 + 3d > 50 + 4d\)`,
      md`\(15 - 3d > 50 - 4d\)`,
    ],
    answer: "B",
    explanation: md`Cara has \(15 + 3d\) dollars and Ben has \(50 - 4d\) dollars. Cara has more, so \(15 + 3d > 50 - 4d\).`,
    distractorNotes: {
      A: md`This says that Cara has ***less*** money than Ben.`,
      C: md`Ben spends money, so his amount goes down: \(50 - 4d\).`,
      D: md`Cara saves money, so her amount goes up: \(15 + 3d\).`,
    },
  },
  {
    type: "numeric",
    prompt: md`What is the ***least*** whole number that is a solution to \(3x > x + 12\)?`,
    answer: "7",
    explanation: md`Subtract \(x\) from both sides: \(2x > 12\). Divide by 2: \(x > 6\). 6 itself doesn't work, because \(18 > 18\) is false. The next whole number is 7.`,
  },
];
