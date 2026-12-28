import type { LessonQuestion } from "../../engine/types";
import { md } from "../helpers";

/**
 * Questions for passing each Unit 7 lesson, one rule at a time. They are
 * separate from the authored problems, which are saved for quizzes and checks.
 */

export const multiplying: LessonQuestion[] = [
  {
    type: "mc",
    prompt: md`Which expression is equivalent to \(6^4\)?`,
    choices: [
      md`\(6 \cdot 6 \cdot 6 \cdot 6 \cdot 6\)`,
      md`\(6 + 6 + 6 + 6\)`,
      md`\(4 \cdot 4 \cdot 4 \cdot 4 \cdot 4 \cdot 4\)`,
      md`\(6 \cdot 6 \cdot 6 \cdot 6\)`,
    ],
    answer: "D",
    explanation: md`The base is 6 and the exponent is 4. So 6 is used as a factor 4 times.`,
    distractorNotes: {
      A: md`This has 4 multiplication signs, but it has 5 sixes. The exponent counts the **factors**.`,
      B: md`An exponent stands for repeated **multiplication**, not repeated addition.`,
      C: md`This swaps the base and the exponent. It is \(4^6\).`,
    },
  },
  {
    type: "mc",
    prompt: md`Which expression is equivalent to \(8^3 \cdot 8^4\)?`,
    choices: [md`\(8^7\)`, md`\(8^{12}\)`, md`\(64^7\)`, md`\(64^{12}\)`],
    answer: "A",
    explanation: md`3 eights and then 4 more eights makes 7 eights: \(8^3 \cdot 8^4 = 8^{3 + 4} = 8^7\).`,
    distractorNotes: {
      B: md`This multiplies the exponents. Count the factors: there are \(3 + 4\) eights.`,
      C: md`The base stays 8. Each factor is still an 8.`,
      D: md`The base stays 8, and the exponents are added, not multiplied.`,
    },
  },
  {
    type: "numeric",
    prompt: md`The expression \(9 \cdot 9^4\) can be written in the form \(9^n\). What is the value of \(n\)?`,
    answer: "5",
    explanation: md`9 is the same as \(9^1\). So \(9 \cdot 9^4 = 9^{1 + 4} = 9^5\), and \(n = 5\).`,
  },
  {
    type: "mc",
    prompt: md`Which expression can be written as a single power by adding the exponents?`,
    choices: [md`\(2^3 + 2^4\)`, md`\(2^3 \cdot 5^4\)`, md`\(5^3 \cdot 5^4\)`, md`\(5^4 - 5^3\)`],
    answer: "C",
    explanation: md`You can add exponents when you **multiply** powers with the **same base**. \(5^3 \cdot 5^4 = 5^7\).`,
    distractorNotes: {
      A: md`These powers are added. The rule is for multiplying.`,
      B: md`The bases, 2 and 5, are different.`,
      D: md`These powers are subtracted. The rule is for multiplying.`,
    },
  },
];

export const dividing: LessonQuestion[] = [
  {
    type: "mc",
    prompt: md`Which power is equal to \(\dfrac{2 \cdot 2 \cdot 2 \cdot 2 \cdot 2 \cdot 2}{2 \cdot 2}\)?`,
    choices: [md`\(1^4\)`, md`\(2^2\)`, md`\(2^3\)`, md`\(2^4\)`],
    answer: "D",
    explanation: md`There are 6 twos on top and 2 on the bottom. Each 2 on the bottom cancels one 2 on the top, so 4 twos are left on top: \(2^4\).`,
    distractorNotes: {
      A: md`The factors that are left on top are twos, not ones.`,
      B: md`This counts the twos that **cancel**. Count the twos that are left.`,
      C: md`This divides 6 by 2. Two twos cancel, so subtract: \(6 - 2 = 4\).`,
    },
  },
  {
    type: "numeric",
    prompt: md`What is the value of \(\dfrac{10^7}{10^5}\)?`,
    answer: "100",
    explanation: md`Subtract the exponents: \(10^{7 - 5} = 10^2 = 100\).`,
  },
  {
    type: "mc",
    prompt: md`Which expression is equivalent to \(\dfrac{12^9}{12^3}\)?`,
    choices: [md`\(12^{12}\)`, md`\(12^6\)`, md`\(12^3\)`, md`\(1^6\)`],
    answer: "B",
    explanation: md`Keep the base and subtract the exponents: \(12^{9 - 3} = 12^6\).`,
    distractorNotes: {
      A: md`This adds the exponents. That rule is for multiplying.`,
      C: md`This divides the exponents. Subtract them: \(9 - 3 = 6\).`,
      D: md`The base stays 12. The factors that are left are still twelves.`,
    },
  },
  {
    type: "numeric",
    prompt: md`The expression \(\dfrac{7^6}{7}\) can be written in the form \(7^n\). What is the value of \(n\)?`,
    answer: "5",
    explanation: md`The 7 on the bottom is \(7^1\). So \(\dfrac{7^6}{7^1} = 7^{6 - 1} = 7^5\), and \(n = 5\).`,
  },
];

export const powersOfPowers: LessonQuestion[] = [
  {
    type: "numeric",
    prompt: md`What is the value of \((10^2)^3\)?`,
    answer: "1000000",
    explanation: md`Multiply the exponents: \((10^2)^3 = 10^{2 \cdot 3} = 10^6 = 1{,}000{,}000\).`,
  },
  {
    type: "mc",
    prompt: md`Which expression is equivalent to \((3 \cdot 5)^4\)?`,
    choices: [md`\(3 \cdot 5^4\)`, md`\(3^4 \cdot 5\)`, md`\(3^4 \cdot 5^4\)`, md`\(8^4\)`],
    answer: "C",
    explanation: md`\(3 \cdot 5\) is used as a factor 4 times. That gives 4 threes and 4 fives: \(3^4 \cdot 5^4\).`,
    distractorNotes: {
      A: md`The exponent goes to the 3 as well as the 5.`,
      B: md`The exponent goes to the 5 as well as the 3.`,
      D: md`This adds 3 and 5. The numbers in the parentheses are multiplied.`,
    },
  },
  {
    type: "numeric",
    prompt: md`Since \(4 = 2^2\), the expression \(4^5\) can be written in the form \(2^n\). What is the value of \(n\)?`,
    answer: "10",
    explanation: md`\(4^5 = (2^2)^5 = 2^{2 \cdot 5} = 2^{10}\). So \(n = 10\).`,
  },
  {
    type: "mc",
    prompt: md`What is the value of \(\left(\tfrac{2}{3}\right)^3\)?`,
    choices: [md`\(\tfrac{2}{27}\)`, md`\(\tfrac{8}{27}\)`, md`\(\tfrac{6}{9}\)`, md`\(\tfrac{8}{3}\)`],
    answer: "B",
    explanation: md`The exponent goes to the top and the bottom: \(\tfrac{2^3}{3^3} = \tfrac{8}{27}\).`,
    distractorNotes: {
      A: md`The exponent goes to the 2 as well: \(2^3 = 8\).`,
      C: md`This multiplies the 2 and the 3 by 3. The exponent means \(\tfrac23 \cdot \tfrac23 \cdot \tfrac23\).`,
      D: md`The exponent goes to the bottom as well: \(3^3 = 27\).`,
    },
  },
];

export const zeroAndNegative: LessonQuestion[] = [
  {
    type: "mc",
    prompt: md`What is the value of \(14^0\)?`,
    choices: [md`0`, md`\(\tfrac{1}{14}\)`, md`1`, md`14`],
    answer: "C",
    explanation: md`Any number except 0, raised to the power 0, is 1.`,
    distractorNotes: {
      A: md`The exponent is 0, but the value isn't. Think of \(\dfrac{14^2}{14^2} = 14^0\). A number divided by itself is 1.`,
      B: md`\(\tfrac{1}{14}\) is \(14^{\ng 1}\).`,
      D: md`14 is \(14^1\).`,
    },
  },
  {
    type: "numeric",
    prompt: md`What is the value of \(3^{\ng 3}\)?`,
    answer: "1/27",
    explanation: md`\(3^{\ng 3} = \dfrac{1}{3^3} = \dfrac{1}{27}\).`,
  },
  {
    type: "mc",
    prompt: md`Which expression is equivalent to \(\dfrac{1}{7^3}\)?`,
    choices: [md`\(7^3\)`, md`\(7^{\ng 3}\)`, md`\(3^{\ng 7}\)`, md`\((\ng 7)^3\)`],
    answer: "B",
    explanation: md`1 over a power is the same as that power with a negative exponent: \(\dfrac{1}{7^3} = 7^{\ng 3}\).`,
    distractorNotes: {
      A: md`\(7^3\) is 343. The fraction \(\dfrac{1}{7^3}\) is less than 1.`,
      C: md`This swaps the base and the exponent. The base is 7.`,
      D: md`The negative goes on the exponent, not on the base.`,
    },
  },
  {
    type: "mc",
    prompt: md`What is the value of \(10^{\ng 3}\)?`,
    choices: [md`⁻1,000`, md`⁻30`, md`0.0001`, md`0.001`],
    answer: "D",
    explanation: md`\(10^{\ng 3} = \dfrac{1}{10^3} = \dfrac{1}{1{,}000} = 0.001\).`,
    distractorNotes: {
      A: md`A negative exponent doesn't make the value negative. It means 1 over \(10^3\).`,
      B: md`This multiplies 10 by ⁻3. An exponent isn't multiplication by that number.`,
      C: md`This has three zeros after the decimal point, so it is \(\dfrac{1}{10{,}000}\), or \(10^{\ng 4}\).`,
    },
  },
];

export const combining: LessonQuestion[] = [
  {
    type: "mc",
    prompt: md`Which expression is equivalent to \(6^{\ng 5} \cdot 6^2\)?`,
    choices: [md`\(\dfrac{1}{6^{10}}\)`, md`\(\dfrac{1}{6^3}\)`, md`\(6^3\)`, md`\(6^7\)`],
    answer: "B",
    explanation: md`Add the exponents: \(\ng 5 + 2 = \ng 3\). Then \(6^{\ng 3} = \dfrac{1}{6^3}\).`,
    distractorNotes: {
      A: md`This multiplies the exponents: \(\ng 5 \cdot 2 = \ng 10\). To multiply powers, add the exponents.`,
      C: md`\(\ng 5 + 2\) is \(\ng 3\), not 3.`,
      D: md`This adds 5 and 2. The first exponent is **negative** 5.`,
    },
  },
  {
    type: "numeric",
    prompt: md`The expression \((4^{\ng 3})^2\) can be written in the form \(4^n\). What is the value of \(n\)?`,
    answer: "-6",
    explanation: md`For a power raised to a power, multiply the exponents: \(\ng 3 \cdot 2 = \ng 6\). So \(n = \ng 6\).`,
  },
  {
    type: "mc",
    prompt: md`Which expression is equivalent to \(\dfrac{5^4}{5^{\ng 2}}\)?`,
    choices: [md`\(5^{\ng 8}\)`, md`\(5^{\ng 2}\)`, md`\(5^2\)`, md`\(5^6\)`],
    answer: "D",
    explanation: md`Subtract the exponents: \(4 - (\ng 2) = 4 + 2 = 6\). The answer is \(5^6\).`,
    distractorNotes: {
      A: md`This multiplies the exponents. To divide powers, subtract them.`,
      B: md`This divides the exponents. To divide powers, subtract them.`,
      C: md`This finds \(4 - 2\). The bottom exponent is **negative** 2, and \(4 - (\ng 2) = 6\).`,
    },
  },
  {
    type: "numeric",
    prompt: md`What is the value of \(2^5 \cdot 2^{\ng 5}\)?`,
    answer: "1",
    explanation: md`Add the exponents: \(5 + (\ng 5) = 0\). So the expression is \(2^0 = 1\).`,
  },
  {
    type: "mc",
    prompt: md`Which expression is equivalent to \(\dfrac{8^2}{8^6}\)?`,
    choices: [md`\(\dfrac{1}{8^4}\)`, md`\(\dfrac{1}{8^3}\)`, md`\(8^4\)`, md`\(8^8\)`],
    answer: "A",
    explanation: md`Take the top exponent minus the bottom exponent: \(2 - 6 = \ng 4\). Then \(8^{\ng 4} = \dfrac{1}{8^4}\).`,
    distractorNotes: {
      B: md`This divides 6 by 2. Subtract the exponents: \(2 - 6 = \ng 4\).`,
      C: md`This subtracts in the wrong order. It's top minus bottom: \(2 - 6 = \ng 4\).`,
      D: md`This adds the exponents. That rule is for multiplying.`,
    },
  },
];
