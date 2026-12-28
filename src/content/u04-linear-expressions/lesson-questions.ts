import type { LessonQuestion } from "../../engine/types";
import { md } from "../helpers";

/**
 * Questions for passing each Unit 4 lesson, one skill at a time. They are
 * separate from the authored problems, which are saved for quizzes and checks.
 */

export const likeTerms: LessonQuestion[] = [
  {
    type: "mc",
    prompt: md`Which two terms are like terms?`,
    choices: [md`\(6x\) and \(6\)`, md`\(6x\) and \(6y\)`, md`\(6x\) and \(\ng 2x\)`, md`\(2y\) and \(2\)`],
    answer: "C",
    explanation: md`Like terms have the same variable part. \(6x\) and \(\ng 2x\) both have \(x\). Their coefficients don't have to match.`,
    distractorNotes: {
      A: md`6 is a constant. It has no variable, so it isn't like \(6x\).`,
      B: md`The coefficients match, but the variables are different.`,
      D: md`2 is a constant. It has no variable, so it isn't like \(2y\).`,
    },
  },
  {
    type: "numeric",
    prompt: md`The expression \(9n + 4 - 3n\) can be written in the form \(an + 4\). What is the value of \(a\)?`,
    answer: "6",
    explanation: md`Combine the \(n\)-terms: \(9n - 3n = 6n\). So \(a = 6\).`,
  },
  {
    type: "mc",
    prompt: md`Which expression is equivalent to \(2y - 8 + y + 3\)?`,
    choices: [md`\(2y - 5\)`, md`\(3y - 5\)`, md`\(3y + 11\)`, md`\(3y - 11\)`],
    answer: "B",
    explanation: md`\(y\) means \(1y\), so \(2y + y = 3y\). The constants: \(\ng 8 + 3 = \ng 5\). The answer is \(3y - 5\).`,
    distractorNotes: {
      A: md`Don't lose the single \(y\). It means \(1y\), so \(2y + y = 3y\).`,
      C: md`The 8 is subtracted: \(\ng 8 + 3 = \ng 5\).`,
      D: md`The 3 is added, not subtracted: \(\ng 8 + 3 = \ng 5\).`,
    },
  },
];

export const distributing: LessonQuestion[] = [
  {
    type: "mc",
    prompt: md`Which expression is equivalent to \(6(x + 2)\)?`,
    choices: [md`\(6x + 2\)`, md`\(6x + 8\)`, md`\(6x + 12\)`, md`\(x + 12\)`],
    answer: "C",
    explanation: md`Multiply both terms by 6: \(6 \cdot x = 6x\) and \(6 \cdot 2 = 12\). The answer is \(6x + 12\).`,
    distractorNotes: {
      A: md`The 6 has to multiply the 2 as well.`,
      B: md`This adds 6 and 2. Multiply instead: \(6 \cdot 2 = 12\).`,
      D: md`The 6 has to multiply the \(x\) as well.`,
    },
  },
  {
    type: "mc",
    prompt: md`Which expression is equivalent to \(\tfrac{1}{3}(12x - 9)\)?`,
    choices: [md`\(4x - 9\)`, md`\(4x - 3\)`, md`\(4x + 3\)`, md`\(36x - 27\)`],
    answer: "B",
    explanation: md`Take \(\tfrac13\) of each term: \(\tfrac13 \cdot 12x = 4x\) and \(\tfrac13 \cdot 9 = 3\). The answer is \(4x - 3\).`,
    distractorNotes: {
      A: md`The \(\tfrac13\) has to multiply the 9 as well.`,
      C: md`The 9 is subtracted, so the 3 is subtracted too.`,
      D: md`This multiplies by 3 instead of by \(\tfrac13\).`,
    },
  },
  {
    type: "numeric",
    prompt: md`The expression \(\ng 4(2x - 7)\) can be written in the form \(\ng 8x + b\). What is the value of \(b\)?`,
    answer: "28",
    explanation: md`Multiply \(\ng 4\) by the second term: \((\ng 4)(\ng 7) = 28\). A negative times a negative is positive.`,
  },
];

export const subtracting: LessonQuestion[] = [
  {
    type: "mc",
    prompt: md`Which expression is equivalent to \(9 - (x + 4)\)?`,
    choices: [md`\(5 - x\)`, md`\(5 + x\)`, md`\(13 - x\)`, md`\(13 + x\)`],
    answer: "A",
    explanation: md`The minus sign applies to both terms: \(9 - x - 4\). Then \(9 - 4 = 5\), so the answer is \(5 - x\).`,
    distractorNotes: {
      B: md`The \(x\) is inside the parentheses, so it is subtracted.`,
      C: md`The 4 is inside the parentheses, so it is subtracted too: \(9 - 4 = 5\).`,
      D: md`This adds the parentheses. Everything inside is subtracted.`,
    },
  },
  {
    type: "mc",
    prompt: md`Which expression is equivalent to \(\tfrac{2}{3}x - \tfrac{1}{6}x\)?`,
    choices: [md`\(\tfrac{1}{6}x\)`, md`\(\tfrac{1}{3}x\)`, md`\(\tfrac{1}{2}x\)`, md`\(\tfrac{5}{6}x\)`],
    answer: "C",
    explanation: md`Use a common denominator: \(\tfrac23 = \tfrac46\). Then \(\tfrac46x - \tfrac16x = \tfrac36x = \tfrac12x\).`,
    distractorNotes: {
      A: md`This changes the denominator to 6 but keeps the numerator 2. \(\tfrac23\) equals \(\tfrac46\), not \(\tfrac26\).`,
      B: md`This subtracts the numerators and the denominators separately. Find a common denominator first.`,
      D: md`This adds the fractions instead of subtracting.`,
    },
  },
  {
    type: "numeric",
    prompt: md`The expression \((8x + 5) - (6x - 2)\) can be written in the form \(2x + b\). What is the value of \(b\)?`,
    answer: "7",
    explanation: md`Flip the signs in the second parentheses: \(8x + 5 - 6x + 2\). The constants are \(5 + 2 = 7\).`,
  },
];

export const factoring: LessonQuestion[] = [
  {
    type: "numeric",
    prompt: md`What is the greatest common factor of \(24x\) and \(36\)?`,
    answer: "12",
    explanation: md`12 is the largest number that divides both 24 and 36: \(24 = 12 \cdot 2\) and \(36 = 12 \cdot 3\).`,
  },
  {
    type: "mc",
    prompt: md`Which expression is equivalent to \(7x + 7\)?`,
    choices: [md`\(7x\)`, md`\(7(x + 1)\)`, md`\(7(x + 7)\)`, md`\(14x\)`],
    answer: "B",
    explanation: md`The GCF is 7. \(7x = 7 \cdot x\) and \(7 = 7 \cdot 1\), so \(7x + 7 = 7(x + 1)\).`,
    distractorNotes: {
      A: md`Dividing 7 by 7 leaves **1**, not 0. The second term can't disappear.`,
      C: md`Expanding gives \(7x + 49\). The 7 has to be divided by 7 too.`,
      D: md`\(7x\) and 7 aren't like terms, so they can't be added together.`,
    },
  },
  {
    type: "mc",
    prompt: md`Which expression is equivalent to \(\ng 6x + 15\)?`,
    choices: [md`\(\ng 3(2x + 5)\)`, md`\(\ng 3(2x - 5)\)`, md`\(\ng 3(2x - 15)\)`, md`\(3(2x + 5)\)`],
    answer: "B",
    explanation: md`Factor out \(\ng 3\). \(\ng 6x = \ng 3 \cdot 2x\) and \(15 = (\ng 3)(\ng 5)\). So \(\ng 6x + 15 = \ng 3(2x - 5)\).`,
    distractorNotes: {
      A: md`Expanding gives \(\ng 6x - 15\). When you factor out a negative, the signs inside flip.`,
      C: md`Expanding gives \(\ng 6x + 45\). The 15 has to be divided by 3 too.`,
      D: md`Expanding gives \(6x + 15\). The first term should be negative.`,
    },
  },
];

export const stories: LessonQuestion[] = [
  {
    type: "mc",
    prompt: md`A phone plan costs \(20 + 0.10t\) dollars for a month with \(t\) text messages. What does the 20 represent?`,
    choices: [
      md`the cost before any text messages are sent`,
      md`the cost of each text message`,
      md`the number of text messages`,
      md`the total cost for the month`,
    ],
    answer: "A",
    explanation: md`The 20 isn't multiplied by \(t\), so it stays the same no matter how many texts are sent. It is the cost when \(t = 0\).`,
    distractorNotes: {
      B: md`The cost of each text is 0.10, the number multiplied by \(t\).`,
      C: md`The number of text messages is \(t\).`,
      D: md`The total cost is the whole expression, \(20 + 0.10t\).`,
    },
  },
  {
    type: "mc",
    prompt: md`A town's population was \(p\). It grew by 8%. Which expression represents the new population?`,
    choices: [md`\(0.08p\)`, md`\(0.92p\)`, md`\(1.08p\)`, md`\(1.8p\)`],
    answer: "C",
    explanation: md`The new population is the old one plus 8% of it: \(p + 0.08p = 1.08p\).`,
    distractorNotes: {
      A: md`\(0.08p\) is only the **increase**, not the new population.`,
      B: md`\(0.92p\) is an 8% **decrease**.`,
      D: md`8% is 0.08, not 0.8.`,
    },
  },
  {
    type: "numeric",
    prompt: md`A pair of boots is on sale for 35% off. The regular price is \(b\) dollars. The sale price can be written as \(kb\). What is the value of \(k\)?`,
    answer: "0.65",
    explanation: md`35% off means you pay \(100\% - 35\% = 65\%\) of the price: \(b - 0.35b = 0.65b\). So \(k = 0.65\).`,
  },
  {
    type: "mc",
    prompt: md`Each side of a square tile is \(s + 2\) inches long. Which expression represents the perimeter of the tile, in inches?`,
    choices: [md`\(s + 8\)`, md`\(4s + 2\)`, md`\(4s + 8\)`, md`\(8s\)`],
    answer: "C",
    explanation: md`A square has 4 equal sides, so the perimeter is \(4(s + 2) = 4s + 8\).`,
    distractorNotes: {
      A: md`The 4 multiplies the \(s\) as well as the 2.`,
      B: md`The 4 multiplies the 2 as well as the \(s\).`,
      D: md`\(s\) and 2 aren't like terms, so \(s + 2\) can't be combined into \(2s\).`,
    },
  },
  {
    type: "mc",
    prompt: md`Tia walks \(m\) miles each weekday and \(m\) miles each day of the weekend. She writes the total for one week as \(5m + 2m\). Which expression is equivalent?`,
    choices: [md`\(7m\)`, md`\(7m^2\)`, md`\(10m\)`, md`\(7 + m\)`],
    answer: "A",
    explanation: md`Combine like terms: \(5m + 2m = 7m\). That makes sense, because she walks \(m\) miles on each of 7 days.`,
    distractorNotes: {
      B: md`Adding like terms doesn't change the variable part. \(5m + 2m = 7m\).`,
      C: md`This multiplies 5 and 2. Add the coefficients instead.`,
      D: md`She walks \(m\) miles 7 times, so multiply \(m\) by 7.`,
    },
  },
  {
    type: "numeric",
    prompt: md`A pool has \(500 - 25h\) gallons of water left after draining for \(h\) hours. How many gallons drain out each hour?`,
    unit: "gallons",
    answer: "25",
    explanation: md`The amount goes down by 25 for each hour \(h\), so 25 gallons drain out each hour. The 500 is how much water there was at the start.`,
  },
  {
    type: "mc",
    prompt: md`Omar buys lunch for \(c\) dollars and leaves an 18% tip. Which expression represents the total he pays, in dollars?`,
    choices: [md`\(0.18c\)`, md`\(0.82c\)`, md`\(c + 0.18\)`, md`\(c + 0.18c\)`],
    answer: "D",
    explanation: md`The tip is 18% **of** \(c\), which is \(0.18c\). The total is the lunch plus the tip: \(c + 0.18c\).`,
    distractorNotes: {
      A: md`This is only the tip.`,
      B: md`This takes 18% **off** the price. A tip is added.`,
      C: md`This adds 18 cents. The tip is 18% **of** \(c\), so it is \(0.18c\).`,
    },
  },
  {
    type: "mc",
    prompt: md`Which situation can be represented by the expression \(0.9x\)?`,
    choices: [
      md`A price of \(x\) dollars increases by 9%.`,
      md`A price of \(x\) dollars increases by 90%.`,
      md`A price of \(x\) dollars decreases by 90%.`,
      md`A price of \(x\) dollars decreases by 10%.`,
    ],
    answer: "D",
    explanation: md`\(0.9x\) is 90% of the price. Paying 90% means the price went down by 10%: \(x - 0.1x = 0.9x\).`,
    distractorNotes: {
      A: md`A 9% increase is \(x + 0.09x = 1.09x\).`,
      B: md`A 90% increase is \(x + 0.9x = 1.9x\).`,
      C: md`A 90% decrease leaves only 10% of the price: \(0.1x\).`,
    },
  },
  {
    type: "mc",
    prompt: md`There are \(n\) players on a team. Each player gets a hat that costs $9 and a shirt that costs $14. Which expression shows the total cost as the number of players times the cost for ***one*** player?`,
    choices: [md`\(9n + 14\)`, md`\(n(9 + 14)\)`, md`\(9n + 14n\)`, md`\(n + (9 + 14)\)`],
    answer: "B",
    explanation: md`One player costs \(9 + 14\) dollars. Multiply by \(n\) players: \(n(9 + 14)\).`,
    distractorNotes: {
      A: md`Every player gets a shirt, so the 14 has to be multiplied by \(n\) too.`,
      C: md`This gives the right total, but it shows the cost of all the hats plus the cost of all the shirts.`,
      D: md`This adds the number of players. **Multiply** by \(n\) instead.`,
    },
  },
];
