import type { LessonQuestion } from "../../engine/types";
import { md } from "../helpers";

/**
 * Questions for passing each Unit 9 lesson, one skill at a time. They are
 * separate from the authored problems, which are saved for quizzes and checks.
 */

export const large: LessonQuestion[] = [
  {
    type: "numeric",
    prompt: md`What is \(2 \times 10^3\) written in standard form?`,
    answer: "2000",
    explanation: md`\(10^3 = 1{,}000\), so \(2 \times 10^3 = 2 \times 1{,}000 = 2{,}000\).`,
  },
  {
    type: "mc",
    prompt: md`Which number is equal to \(7 \times 10^4\)?`,
    choices: [md`280`, md`7,000`, md`70,000`, md`700,000`],
    answer: "C",
    explanation: md`\(10^4 = 10{,}000\), so \(7 \times 10^4 = 70{,}000\). There are 4 zeros after the 7.`,
    distractorNotes: {
      A: md`This is \(7 \times 10 \times 4\). The exponent means \(10 \times 10 \times 10 \times 10\), not \(10 \times 4\).`,
      B: md`This has 4 digits in all. The exponent 4 tells you how many zeros go **after** the 7.`,
      D: md`This has 5 zeros after the 7. The exponent is only 4.`,
    },
  },
  {
    type: "numeric",
    prompt: md`The number 50,000,000 can be written as \(5 \times 10^n\). What is the value of \(n\)?`,
    answer: "7",
    explanation: md`There are 7 zeros after the 5, so \(50{,}000{,}000 = 5 \times 10^7\).`,
  },
  {
    type: "numeric",
    prompt: md`Three million can be written as \(3 \times 10^n\). What is the value of \(n\)?`,
    answer: "6",
    explanation: md`Three million is 3,000,000. There are 6 zeros after the 3, so it is \(3 \times 10^6\).`,
  },
];

export const small: LessonQuestion[] = [
  {
    type: "mc",
    prompt: md`Which expression is equal to 0.07?`,
    choices: [
      md`\(7 \times 10^{\ng 3}\)`,
      md`\(7 \times 10^{\ng 2}\)`,
      md`\(7 \times 10^{\ng 1}\)`,
      md`\(7 \times 10^2\)`,
    ],
    answer: "B",
    explanation: md`The 7 is 2 places after the decimal point, so \(0.07 = 7 \times 10^{\ng 2}\).`,
    distractorNotes: {
      A: md`This counts all 3 digits in 0.07. Count only the places **after** the decimal point.`,
      C: md`This counts only the one zero after the decimal point. Count the place where the 7 is, too.`,
      D: md`A positive exponent makes a **large** number: \(7 \times 10^2 = 700\).`,
    },
  },
  {
    type: "mc",
    prompt: md`Which statement about \(5 \times 10^{\ng 6}\) is true?`,
    choices: [
      md`It is greater than 5.`,
      md`It is between 1 and 5.`,
      md`It is between 0 and 1.`,
      md`It is less than 0.`,
    ],
    answer: "C",
    explanation: md`\(5 \times 10^{\ng 6} = 0.000005\). It is a very small number, but it is still greater than 0.`,
    distractorNotes: {
      A: md`That would need a positive exponent. A negative exponent means **divide** by 10 again and again.`,
      B: md`The number is less than 5, but dividing 5 by 10 even once gives 0.5, which is already less than 1.`,
      D: md`The negative sign is in the **exponent**. It makes the number small, not negative.`,
    },
  },
  {
    type: "numeric",
    prompt: md`The number 0.000009 can be written as \(9 \times 10^n\). What is the value of \(n\)?`,
    answer: "-6",
    explanation: md`The 9 is 6 places after the decimal point, so \(0.000009 = 9 \times 10^{\ng 6}\).`,
  },
  {
    type: "numeric",
    prompt: md`The fraction \(\tfrac{2}{1{,}000}\) can be written as \(2 \times 10^n\). What is the value of \(n\)?`,
    answer: "-3",
    explanation: md`\(1{,}000 = 10^3\), so dividing by 1,000 is the same as multiplying by \(10^{\ng 3}\). Check: \(\tfrac{2}{1{,}000} = 0.002\), and the 2 is 3 places after the decimal point.`,
  },
];

export const estimating: LessonQuestion[] = [
  {
    type: "mc",
    prompt: md`Which is the ***best*** estimate of 0.00083?`,
    choices: [
      md`\(8 \times 10^{\ng 3}\)`,
      md`\(9 \times 10^{\ng 4}\)`,
      md`\(8 \times 10^{\ng 4}\)`,
      md`\(8 \times 10^{\ng 5}\)`,
    ],
    answer: "C",
    explanation: md`The next digit after the 8 is 3, so the 8 stays: 0.00083 is about 0.0008. The 8 is 4 places after the decimal point, so the estimate is \(8 \times 10^{\ng 4}\).`,
    distractorNotes: {
      A: md`This counts the 3 zeros after the decimal point. Count the place where the 8 is, too.`,
      B: md`The next digit is 3, which is less than 5. The 8 doesn't round up.`,
      D: md`This counts to the **last** digit, the 3. Count to the 8.`,
    },
  },
  {
    type: "numeric",
    prompt: md`The ***best*** estimate of 2,890, written as a single digit times a power of 10, is \(3 \times 10^n\). What is the value of \(n\)?`,
    answer: "3",
    explanation: md`2,890 is about 3,000, and \(3{,}000 = 3 \times 10^3\).`,
  },
  {
    type: "numeric",
    prompt: md`The ***best*** estimate of 745,000,000, written as a single digit times a power of 10, is \(a \times 10^8\). What is the value of \(a\)?`,
    answer: "7",
    explanation: md`The next digit after the 7 is 4, which is less than 5. So the 7 stays: 700,000,000, or \(7 \times 10^8\).`,
  },
  {
    type: "mc",
    prompt: md`Which is the ***best*** estimate of 97,000?`,
    choices: [md`\(1 \times 10^4\)`, md`\(9 \times 10^4\)`, md`\(1 \times 10^5\)`, md`\(1 \times 10^6\)`],
    answer: "C",
    explanation: md`The next digit after the 9 is 7, so round up. 97,000 is about 100,000, which is \(1 \times 10^5\).`,
    distractorNotes: {
      A: md`This is only 10,000. When the 9 rounds up to 10, the power of 10 goes up by 1.`,
      B: md`This is 90,000. The next digit is 7, so round the 9 up.`,
      D: md`This is 1,000,000. The rounded number is 100,000, which has 5 zeros, not 6.`,
    },
  },
];

export const comparing: LessonQuestion[] = [
  {
    type: "mc",
    prompt: md`Which statement is true?`,
    choices: [
      md`\(9 \times 10^3 > 2 \times 10^4\)`,
      md`\(5 \times 10^{\ng 3} > 1 \times 10^2\)`,
      md`\(3 \times 10^5 > 8 \times 10^4\)`,
      md`\(6 \times 10^{\ng 5} > 4 \times 10^{\ng 2}\)`,
    ],
    answer: "C",
    explanation: md`Compare the exponents first. 5 is greater than 4, so \(3 \times 10^5\) is greater. Check: 300,000 is greater than 80,000. ✓`,
    distractorNotes: {
      A: md`This compares 9 and 2. Compare the exponents first: 9,000 is less than 20,000.`,
      B: md`A negative exponent makes a small number: 0.005 is less than 100.`,
      D: md`\(\ng 5\) is less than \(\ng 2\), so \(6 \times 10^{\ng 5}\) is the **smaller** number: 0.00006 is less than 0.04.`,
    },
  },
  {
    type: "numeric",
    prompt: md`How many times as much is \(8 \times 10^{\ng 3}\) as \(4 \times 10^{\ng 5}\)?`,
    answer: "200",
    explanation: md`Divide the digits: \(8 \div 4 = 2\). Subtract the exponents: \(\ng 3 - (\ng 5) = 2\). So the answer is \(2 \times 10^2 = 200\).`,
  },
  {
    type: "mc",
    prompt: md`How many times as much is \(2 \times 10^5\) as \(5 \times 10^2\)?`,
    choices: [md`4,000 times`, md`2,500 times`, md`400 times`, md`40 times`],
    answer: "C",
    explanation: md`Divide the digits: \(2 \div 5 = 0.4\). Subtract the exponents: \(5 - 2 = 3\). So the answer is \(0.4 \times 10^3 = 0.4 \times 1{,}000 = 400\).`,
    distractorNotes: {
      A: md`\(2 \div 5\) is 0.4, not 4.`,
      B: md`This divides 5 by 2. Start with the first number: \(2 \div 5 = 0.4\).`,
      D: md`The decimal point moved one place too many: \(0.4 \times 1{,}000 = 400\).`,
    },
  },
  {
    type: "numeric",
    prompt: md`The number \(8 \times 10^7\) is 4 times as much as \(k \times 10^7\). What is the value of \(k\)?`,
    answer: "2",
    explanation: md`The second number is **smaller**, so divide by 4: \(8 \div 4 = 2\). The power of 10 stays the same: \(2 \times 10^7\).`,
  },
];
