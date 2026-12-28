import type { LessonQuestion } from "../../engine/types";
import { md } from "../helpers";

/**
 * Questions for passing each Unit 10 lesson. They are separate from the authored
 * problems, which are saved for quizzes and checks. None needs a calculator.
 */

export const multiplying: LessonQuestion[] = [
  {
    type: "mc",
    prompt: md`Which shows \(36 \times 10^4\) written in scientific notation?`,
    choices: [md`\(3.6 \times 10^3\)`, md`\(3.6 \times 10^4\)`, md`\(3.6 \times 10^5\)`, md`\(3.6 \times 10^6\)`],
    answer: "C",
    explanation: md`\(36 = 3.6 \times 10^1\), so \(36 \times 10^4 = 3.6 \times 10^1 \times 10^4 = 3.6 \times 10^5\).`,
    distractorNotes: {
      A: md`The coefficient got 10 times as small, so the power must get 10 times as **large**. The exponent goes up, not down.`,
      B: md`Changing 36 to 3.6 makes the number 10 times as small. The exponent has to go up by 1 to make up for it.`,
      D: md`The decimal point moves only **one** place from 36 to 3.6, so the exponent goes up by 1.`,
    },
  },
  {
    type: "numeric",
    prompt: md`The product \((5 \times 10^4)(3 \times 10^3)\) is equal to \(1.5 \times 10^n\). What is the value of \(n\)?`,
    answer: "8",
    explanation: md`\(5 \cdot 3 = 15\) and \(4 + 3 = 7\), so the product is \(15 \times 10^7\). Since \(15 = 1.5 \times 10^1\), that is \(1.5 \times 10^8\). So \(n = 8\).`,
  },
  {
    type: "numeric",
    prompt: md`What is the value of \((2 \times 10^{\ng 4})(3 \times 10^6)\)? Write your answer in standard form.`,
    answer: "600",
    explanation: md`\(2 \cdot 3 = 6\) and \(\ng 4 + 6 = 2\). So the product is \(6 \times 10^2 = 600\).`,
  },
  {
    type: "mc",
    prompt: md`Which expression is equivalent to \(0.0004 \times (2 \times 10^9)\)?`,
    choices: [md`\(8 \times 10^4\)`, md`\(8 \times 10^5\)`, md`\(8 \times 10^6\)`, md`\(8 \times 10^{13}\)`],
    answer: "B",
    explanation: md`Rewrite \(0.0004\) as \(4 \times 10^{\ng 4}\). Then \(4 \cdot 2 = 8\) and \(\ng 4 + 9 = 5\), so the product is \(8 \times 10^5\).`,
    distractorNotes: {
      A: md`This uses \(4 \times 10^{\ng 5}\) for 0.0004. The decimal point moves 4 places, so the exponent is \(\ng 4\).`,
      C: md`This uses \(4 \times 10^{\ng 3}\) for 0.0004. That counts the zeros after the decimal point. Count the places the decimal point **moves**: 4.`,
      D: md`This uses \(4 \times 10^4\) for 0.0004. A number less than 1 has a **negative** exponent.`,
    },
  },
];

export const dividing: LessonQuestion[] = [
  {
    type: "numeric",
    prompt: md`What is the value of \(\dfrac{8 \times 10^7}{4 \times 10^5}\)? Write your answer in standard form.`,
    answer: "200",
    explanation: md`\(8 \div 4 = 2\) and \(7 - 5 = 2\). So the quotient is \(2 \times 10^2 = 200\).`,
  },
  {
    type: "numeric",
    prompt: md`The quotient \(\dfrac{9 \times 10^3}{3 \times 10^{\ng 2}}\) is equal to \(3 \times 10^n\). What is the value of \(n\)?`,
    answer: "5",
    explanation: md`Subtract the exponents: \(3 - (\ng 2) = 3 + 2 = 5\). So \(n = 5\).`,
  },
  {
    type: "mc",
    prompt: md`Which expression is equivalent to \(\dfrac{2 \times 10^6}{5 \times 10^2}\)?`,
    choices: [md`\(4 \times 10^3\)`, md`\(2.5 \times 10^4\)`, md`\(4 \times 10^4\)`, md`\(4 \times 10^5\)`],
    answer: "A",
    explanation: md`\(2 \div 5 = 0.4\) and \(6 - 2 = 4\), so the quotient is \(0.4 \times 10^4\). Since \(0.4 = 4 \times 10^{\ng 1}\), that is \(4 \times 10^3\).`,
    distractorNotes: {
      B: md`This divides 5 by 2. The top number is divided by the bottom number: \(2 \div 5 = 0.4\).`,
      C: md`\(2 \div 5\) is 0.4, not 4. Changing 0.4 to 4 means the exponent has to go down by 1.`,
      D: md`The exponent goes the wrong way. Changing 0.4 to 4 makes the coefficient bigger, so the exponent goes **down** by 1.`,
    },
  },
  {
    type: "mc",
    prompt: md`An elephant has a mass of \(6 \times 10^6\) grams. A mouse has a mass of \(2 \times 10^1\) grams. The mass of the elephant is how many times the mass of the mouse?`,
    choices: [
      md`\(1.2 \times 10^8\) times`,
      md`\(3 \times 10^6\) times`,
      md`\(4 \times 10^5\) times`,
      md`\(3 \times 10^5\) times`,
    ],
    answer: "D",
    explanation: md`Divide: \(6 \div 2 = 3\) and \(6 - 1 = 5\). The elephant's mass is \(3 \times 10^5\) times the mouse's mass. That's 300,000 times!`,
    distractorNotes: {
      A: md`This multiplies the two masses. "How many times" means divide.`,
      B: md`This doesn't subtract the exponent on \(10^1\): \(6 - 1 = 5\).`,
      C: md`This subtracts the coefficients. Divide them: \(6 \div 2 = 3\).`,
    },
  },
];

export const adding: LessonQuestion[] = [
  {
    type: "numeric",
    prompt: md`The difference \((9.4 \times 10^8) - (2.1 \times 10^8)\) is equal to \(n \times 10^8\). What is the value of \(n\)?`,
    answer: "7.3",
    explanation: md`The powers of 10 already match, so subtract the coefficients: \(9.4 - 2.1 = 7.3\).`,
  },
  {
    type: "numeric",
    prompt: md`The number \(4 \times 10^5\) can be written in the form \(n \times 10^6\). What is the value of \(n\)?`,
    answer: "0.4",
    explanation: md`\(10^6\) is 10 times as large as \(10^5\), so the coefficient must be 10 times as small: \(4 \div 10 = 0.4\). Check: both are 400,000. ✓`,
  },
  {
    type: "numeric",
    prompt: md`What is the value of \((3 \times 10^4) + 500\)? Write your answer in standard form.`,
    answer: "30500",
    explanation: md`\(3 \times 10^4 = 30{,}000\), and \(30{,}000 + 500 = 30{,}500\).`,
  },
  {
    type: "mc",
    prompt: md`Which expression is equivalent to \((7 \times 10^6) + (6 \times 10^6)\)?`,
    choices: [
      md`\(4.2 \times 10^{13}\)`,
      md`\(1.3 \times 10^{13}\)`,
      md`\(1.3 \times 10^7\)`,
      md`\(1.3 \times 10^6\)`,
    ],
    answer: "C",
    explanation: md`The powers match, so add: \(7 + 6 = 13\), which gives \(13 \times 10^6\). Since \(13 = 1.3 \times 10^1\), that is \(1.3 \times 10^7\).`,
    distractorNotes: {
      A: md`This multiplies the two numbers. The question asks you to **add** them.`,
      B: md`This adds the exponents too. When you add, the power of 10 stays \(10^6\).`,
      D: md`The sum is \(13 \times 10^6\). Changing 13 to 1.3 means the exponent has to go up by 1.`,
    },
  },
  {
    type: "mc",
    prompt: md`Which expression is equivalent to \((2 \times 10^{\ng 2}) - (5 \times 10^{\ng 3})\)?`,
    choices: [
      md`\(1.5 \times 10^{\ng 2}\)`,
      md`\(1.95 \times 10^{\ng 2}\)`,
      md`\(2.5 \times 10^{\ng 2}\)`,
      md`\(4.8 \times 10^{\ng 1}\)`,
    ],
    answer: "A",
    explanation: md`Match the powers: \(5 \times 10^{\ng 3} = 0.5 \times 10^{\ng 2}\). Then \(2 - 0.5 = 1.5\), so the difference is \(1.5 \times 10^{\ng 2}\). Check: \(0.02 - 0.005 = 0.015\). ✓`,
    distractorNotes: {
      B: md`This uses \(0.05 \times 10^{\ng 2}\). From \(10^{\ng 3}\) to \(10^{\ng 2}\) is one step, so the decimal point moves only **one** place: 0.5.`,
      C: md`This adds the numbers instead of subtracting.`,
      D: md`This changes \(5 \times 10^{\ng 3}\) to \(50 \times 10^{\ng 2}\) and finds \(50 - 2\). The power gets larger, so the coefficient gets **smaller**: 0.5.`,
    },
  },
];

export const calculators: LessonQuestion[] = [
  {
    type: "mc",
    prompt: md`A calculator shows 4E⁻3. Which number is this?`,
    choices: [md`\(\ng 4 \times 10^3\)`, md`\(\ng 12\)`, md`\(4 \times 10^{\ng 3}\)`, md`\(4 \times 10^3\)`],
    answer: "C",
    explanation: md`The number after the E is the exponent on 10, so 4E⁻3 means \(4 \times 10^{\ng 3} = 0.004\).`,
    distractorNotes: {
      A: md`The negative sign belongs to the **exponent**, not to the 4. The number is small, but it's positive.`,
      B: md`This multiplies 4 by \(\ng 3\). E means "times 10 to this power."`,
      D: md`This drops the negative sign on the exponent.`,
    },
  },
  {
    type: "mc",
    prompt: md`Zoe's calculator shows 2.5E4. She writes \(2.5^4\) in her notebook. Which statement is true?`,
    choices: [
      md`Zoe is correct, because E4 means "to the fourth power."`,
      md`Zoe is not correct, because the display means \(2.5 \times 4 = 10\).`,
      md`Zoe is not correct, because the display means \(2.5 \times 10^{\ng 4} = 0.00025\).`,
      md`Zoe is not correct, because the display means \(2.5 \times 10^4 = 25{,}000\).`,
    ],
    answer: "D",
    explanation: md`E4 means "times \(10^4\)," so the display is \(2.5 \times 10^4 = 25{,}000\). But \(2.5^4 = 2.5 \cdot 2.5 \cdot 2.5 \cdot 2.5\), which is only about 39.`,
    distractorNotes: {
      A: md`The 4 is the exponent on **10**, not on 2.5.`,
      B: md`E4 means "times \(10^4\)," not "times 4."`,
      C: md`The exponent is 4, not \(\ng 4\). There is no negative sign in the display.`,
    },
  },
  {
    type: "mc",
    prompt: md`Which unit is the ***most*** sensible for giving the distance between two cities?`,
    choices: [md`kilometers`, md`meters`, md`centimeters`, md`millimeters`],
    answer: "A",
    explanation: md`Cities are far apart, so use the largest unit. A distance like 90 kilometers is easy to picture. In millimeters it would be 90,000,000.`,
    distractorNotes: {
      B: md`Meters work well for a room or a soccer field. Between cities, you'd need tens of thousands of them.`,
      C: md`Centimeters work well for a book or a desk. Between cities, you'd need millions of them.`,
      D: md`Millimeters work well for tiny things, like the thickness of a coin.`,
    },
  },
  {
    type: "numeric",
    prompt: md`A truck carries \(5 \times 10^6\) grams of sand. What is the mass of the sand in kilograms? (1 kilogram = \(10^3\) grams)`,
    unit: "kilograms",
    answer: "5000",
    explanation: md`Kilograms are larger than grams, so divide: \(\dfrac{5 \times 10^6}{10^3} = 5 \times 10^3 = 5{,}000\) kilograms.`,
  },
];
