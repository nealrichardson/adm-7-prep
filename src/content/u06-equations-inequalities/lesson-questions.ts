import type { LessonQuestion } from "../../engine/types";
import { fig } from "../../visuals/figure";
import { md } from "../helpers";

/**
 * Questions for passing each Unit 6 lesson. They are separate from the authored
 * problems, which are saved for quizzes and checks. Every number is friendly
 * enough to do without a calculator.
 */

export const solvingEquations: LessonQuestion[] = [
  {
    type: "mc",
    prompt: md`What is the ***best*** first step to solve \(6x - 5 = 13\)?`,
    choices: [
      md`Add 5 to both sides.`,
      md`Subtract 5 from both sides.`,
      md`Multiply both sides by 6.`,
      md`Subtract 6 from both sides.`,
    ],
    answer: "A",
    explanation: md`Undo the "minus 5" first. The opposite of subtracting 5 is adding 5: \(6x = 18\). Then divide by 6 to get \(x = 3\).`,
    distractorNotes: {
      B: md`Subtracting 5 again gives \(6x - 10 = 8\). To undo subtracting 5, do the opposite.`,
      C: md`To undo "times 6," you **divide** by 6. That step comes second.`,
      D: md`The 6 multiplies \(x\), so subtracting 6 doesn't undo it.`,
    },
  },
  {
    type: "numeric",
    prompt: md`What is the value of \(x\) in the equation \(\ng 2x + 1 = 15\)?`,
    answer: "-7",
    explanation: md`Subtract 1 from both sides: \(\ng 2x = 14\). Divide by \(\ng 2\): \(x = \ng 7\). Check: \(\ng 2(\ng 7) + 1 = 14 + 1 = 15\). ✓`,
  },
  {
    type: "numeric",
    prompt: md`What is the value of \(x\) in the equation \(3(x - 4) = 21\)?`,
    answer: "11",
    explanation: md`Divide both sides by 3: \(x - 4 = 7\). Add 4 to both sides: \(x = 11\). Check: \(3(11 - 4) = 3 \cdot 7 = 21\). ✓`,
  },
  {
    type: "numeric",
    prompt: md`What is the value of \(x\) in the equation \(\tfrac{1}{4}x - 2 = 3\)?`,
    answer: "20",
    explanation: md`Add 2 to both sides: \(\tfrac14 x = 5\). Multiply both sides by 4: \(x = 20\). Check: \(\tfrac14(20) - 2 = 5 - 2 = 3\). ✓`,
  },
  {
    type: "mc",
    prompt: md`Which equation has the solution \(x = \ng 3\)?`,
    choices: [md`\(2x - 10 = 4\)`, md`\(\ng 2x + 10 = 4\)`, md`\(2x + 10 = 4\)`, md`\(2(x + 10) = 4\)`],
    answer: "C",
    explanation: md`Put \(\ng 3\) in for \(x\) and see which equation is true: \(2(\ng 3) + 10 = \ng 6 + 10 = 4\). ✓`,
    distractorNotes: {
      A: md`\(2(\ng 3) - 10 = \ng 16\), not 4.`,
      B: md`\(\ng 2(\ng 3) + 10 = 6 + 10 = 16\), not 4.`,
      D: md`\(2(\ng 3 + 10) = 2 \cdot 7 = 14\), not 4.`,
    },
  },
];

export const writingEquations: LessonQuestion[] = [
  {
    type: "mc",
    prompt: md`Four times the sum of a number, \(n\), and 6 is 44. Which equation shows this?`,
    choices: [md`\(4n + 6 = 44\)`, md`\(10n = 44\)`, md`\(6(n + 4) = 44\)`, md`\(4(n + 6) = 44\)`],
    answer: "D",
    explanation: md`"The sum of a number and 6" is \(n + 6\). The **whole sum** is multiplied by 4, so it goes in parentheses: \(4(n + 6) = 44\).`,
    distractorNotes: {
      A: md`This multiplies only the number by 4. The whole sum is multiplied by 4, so it needs parentheses.`,
      B: md`This adds 4 and 6. The 4 multiplies, but the 6 is added to the number.`,
      C: md`This switches the 4 and the 6.`,
    },
  },
  {
    type: "numeric",
    prompt: md`Three less than 5 times a number is 32. What is the number?`,
    answer: "7",
    explanation: md`Let \(n\) be the number: \(5n - 3 = 32\). Add 3: \(5n = 35\). Divide by 5: \(n = 7\). Check: \(5 \cdot 7 - 3 = 32\). ✓`,
  },
  {
    type: "mc",
    prompt: md`A pizza costs $11 plus $2 for each topping. Rosa's pizza cost $19. Which equation can be used to find \(t\), the number of toppings on Rosa's pizza?`,
    choices: [md`\(2t + 11 = 19\)`, md`\(11t + 2 = 19\)`, md`\(13t = 19\)`, md`\(2(t + 11) = 19\)`],
    answer: "A",
    explanation: md`The toppings cost \(2t\) dollars. Add the $11 for the pizza, which is paid once: \(2t + 11 = 19\).`,
    distractorNotes: {
      B: md`This charges $11 for each topping. Each topping costs $2.`,
      C: md`This charges the $11 again for every topping. It is paid only once.`,
      D: md`This multiplies the $11 by 2. Only the number of toppings is multiplied by 2.`,
    },
  },
  {
    type: "numeric",
    prompt: md`Tariq buys 4 gift sets. Each set has one mug and one $3 card. He pays $48 in all. What is the cost, in dollars, of one mug?`,
    unit: "dollars",
    answer: "9",
    explanation: md`Let \(m\) be the cost of a mug. Each set costs \(m + 3\), so \(4(m + 3) = 48\). Divide by 4: \(m + 3 = 12\). Subtract 3: \(m = 9\).`,
  },
  {
    type: "mc",
    prompt: md`Ivy had 36 stickers. She gave away 4 stickers each day until she had 12 left. Which equation can be used to find \(d\), the number of days she gave stickers away?`,
    choices: [md`\(36 + 4d = 12\)`, md`\(36 - 4d = 12\)`, md`\(4d - 36 = 12\)`, md`\(4d = 12\)`],
    answer: "B",
    explanation: md`She started with 36 and gave away 4 each day: \(36 - 4d\). That equals the 12 she had left, so \(36 - 4d = 12\).`,
    distractorNotes: {
      A: md`She gave stickers **away**, so the number went down. Subtract \(4d\).`,
      C: md`This is backwards. Start with 36 and take away \(4d\).`,
      D: md`\(4d\) is the number of stickers she gave **away**. The 12 is what's left.`,
    },
  },
];

export const inequalityMeaning: LessonQuestion[] = [
  {
    type: "mc",
    prompt: md`Which number is a solution to \(x > \ng 4\)?`,
    choices: [md`\(\ng 7\)`, md`\(\ng 4.5\)`, md`\(\ng 4\)`, md`\(\ng 3\)`],
    answer: "D",
    explanation: md`Greater than \(\ng 4\) means to the right of \(\ng 4\) on the number line. Only \(\ng 3\) is to the right of \(\ng 4\).`,
    distractorNotes: {
      A: md`7 is greater than 4, but with negatives the order is reversed. \(\ng 7\) is to the **left** of \(\ng 4\).`,
      B: md`\(\ng 4.5\) is a little to the **left** of \(\ng 4\), so it is less than \(\ng 4\).`,
      C: md`The symbol \(>\) does not include the number itself. \(\ng 4\) is not greater than \(\ng 4\).`,
    },
  },
  {
    type: "mc",
    prompt: md`Which graph shows \(x \ge 5\)?`,
    choices: [
      fig({ kind: "numberLine", alt: "An open circle at 5 with an arrow to the right.", min: 0, max: 10, ranges: [{ from: 5, openFrom: true }] }),
      fig({ kind: "numberLine", alt: "A closed circle at 5 with an arrow to the right.", min: 0, max: 10, ranges: [{ from: 5 }] }),
      fig({ kind: "numberLine", alt: "An open circle at 5 with an arrow to the left.", min: 0, max: 10, ranges: [{ to: 5, openTo: true }] }),
      fig({ kind: "numberLine", alt: "A closed circle at 5 with an arrow to the left.", min: 0, max: 10, ranges: [{ to: 5 }] }),
    ],
    answer: "B",
    explanation: md`The symbol \(\ge\) includes 5, so the circle is closed. Greater numbers are to the right, so the arrow points right.`,
    distractorNotes: {
      A: md`An open circle leaves out 5. The "or equal to" in \(\ge\) means 5 is included.`,
      C: md`This is the graph of \(x < 5\).`,
      D: md`This is the graph of \(x \le 5\). Greater numbers are to the right.`,
    },
  },
  {
    type: "numeric",
    prompt: md`What is the ***least*** integer that is a solution to \(x > \ng 6\)?`,
    answer: "-5",
    explanation: md`\(\ng 6\) itself is not included. The next integer to the right is \(\ng 5\), so that's the least one that works.`,
  },
  {
    type: "mc",
    prompt: md`Which inequality does the graph show?

${fig({ kind: "numberLine", alt: "A closed circle at 0 with an arrow to the left.", min: -5, max: 5, ranges: [{ to: 0 }] })}`,
    choices: [md`\(x < 0\)`, md`\(x > 0\)`, md`\(x \le 0\)`, md`\(x \ge 0\)`],
    answer: "C",
    explanation: md`The arrow points left, which means "less than." The circle at 0 is closed, so 0 is included. The graph shows \(x \le 0\).`,
    distractorNotes: {
      A: md`The symbol \(<\) leaves out 0, so its circle would be **open**.`,
      B: md`This has an open circle and an arrow to the **right**.`,
      D: md`Greater numbers are to the right. This arrow points left.`,
    },
  },
  {
    type: "mc",
    prompt: md`Riders must be at least 48 inches tall to go on a roller coaster. Which inequality shows the heights, \(h\), in inches, of people who can ride?`,
    choices: [md`\(h < 48\)`, md`\(h \le 48\)`, md`\(h > 48\)`, md`\(h \ge 48\)`],
    answer: "D",
    explanation: md`"At least 48" means 48 or more. A person who is exactly 48 inches tall can ride, so use \(\ge\).`,
    distractorNotes: {
      A: md`These are the people who are too short to ride.`,
      B: md`"At least" has the word "least" in it, but it means that much **or more**.`,
      C: md`This leaves out a person who is exactly 48 inches tall.`,
    },
  },
];

export const solvingInequalities: LessonQuestion[] = [
  {
    type: "mc",
    prompt: md`Which choice is the solution to \(3x + 2 \ge 17\)?`,
    choices: [md`\(x \le 5\)`, md`\(x \ge 5\)`, md`\(x \ge 12\)`, md`\(x \ge 15\)`],
    answer: "B",
    explanation: md`Subtract 2 from both sides: \(3x \ge 15\). Divide by 3: \(x \ge 5\). You divided by a positive number, so the symbol stays the same.`,
    distractorNotes: {
      A: md`The symbol flips only when you multiply or divide by a **negative** number. Here you divide by 3.`,
      C: md`This subtracts 3 from 15. The 3 multiplies \(x\), so divide by 3.`,
      D: md`This stops at \(3x \ge 15\). There is one more step: divide by 3.`,
    },
  },
  {
    type: "mc",
    prompt: md`You solve each inequality for \(x\). In which one do you have to flip the symbol?`,
    choices: [md`\(4x - 9 > 3\)`, md`\(4x > \ng 12\)`, md`\(9 - 4x > 3\)`, md`\(\ng 9 + 4x > 3\)`],
    answer: "C",
    explanation: md`In \(9 - 4x > 3\), \(x\) is multiplied by \(\ng 4\). You have to divide by \(\ng 4\), and that flips the symbol. In the other three, you divide by positive 4.`,
    distractorNotes: {
      A: md`Here you add 9, then divide by positive 4. Adding and subtracting never flip the symbol.`,
      B: md`The \(\ng 12\) is negative, but you **divide by** positive 4. That doesn't flip the symbol.`,
      D: md`You undo the \(\ng 9\) by adding 9, which doesn't flip the symbol. Then you divide by positive 4.`,
    },
  },
  {
    type: "mc",
    prompt: md`Which choice is the solution to \(\ng x + 4 > 9\)?`,
    choices: [md`\(x < \ng 5\)`, md`\(x > \ng 5\)`, md`\(x < 5\)`, md`\(x > 5\)`],
    answer: "A",
    explanation: md`Subtract 4 from both sides: \(\ng x > 5\). Divide by \(\ng 1\) and flip the symbol: \(x < \ng 5\). Check with \(x = \ng 6\): \(6 + 4 = 10\), and \(10 > 9\). ✓`,
    distractorNotes: {
      B: md`Dividing by \(\ng 1\) flips the symbol too. Try \(x = 0\): \(0 + 4 = 4\), and 4 is not greater than 9.`,
      C: md`The symbol flips, and the 5 becomes \(\ng 5\) when you divide by \(\ng 1\).`,
      D: md`This is the solution to \(x > 5\), but the inequality says \(\ng x > 5\). Divide both sides by \(\ng 1\).`,
    },
  },
  {
    type: "numeric",
    prompt: md`The solution to \(5x - 4 > 26\) can be written as \(x > k\). What is the value of \(k\)?`,
    answer: "6",
    explanation: md`Add 4 to both sides: \(5x > 30\). Divide by 5: \(x > 6\). So \(k = 6\).`,
  },
  {
    type: "mc",
    prompt: md`Which graph shows the solution to \(\ng 2x \le 6\)?`,
    choices: [
      fig({ kind: "numberLine", alt: "A closed circle at ⁻3 with an arrow to the left.", min: -6, max: 6, ranges: [{ to: -3 }] }),
      fig({ kind: "numberLine", alt: "A closed circle at ⁻3 with an arrow to the right.", min: -6, max: 6, ranges: [{ from: -3 }] }),
      fig({ kind: "numberLine", alt: "A closed circle at 3 with an arrow to the left.", min: -6, max: 6, ranges: [{ to: 3 }] }),
      fig({ kind: "numberLine", alt: "A closed circle at 3 with an arrow to the right.", min: -6, max: 6, ranges: [{ from: 3 }] }),
    ],
    answer: "B",
    explanation: md`Dividing by \(\ng 2\) flips the symbol: \(x \ge \ng 3\). The circle at \(\ng 3\) is closed, and the arrow points right, toward greater numbers.`,
    distractorNotes: {
      A: md`This is the graph of \(x \le \ng 3\). The symbol has to flip.`,
      C: md`\(6 \div (\ng 2) = \ng 3\), not 3, and the symbol has to flip.`,
      D: md`The symbol did flip, but \(6 \div (\ng 2) = \ng 3\), not 3.`,
    },
  },
];

export const inequalityStories: LessonQuestion[] = [
  {
    type: "mc",
    prompt: md`Eli has $45. He saves $15 each week. He wants to have more than $200. Which inequality can be used to find \(w\), the number of weeks he needs to save?`,
    choices: [md`\(45w + 15 > 200\)`, md`\(15w + 45 < 200\)`, md`\(15w > 200\)`, md`\(15w + 45 > 200\)`],
    answer: "D",
    explanation: md`In \(w\) weeks he saves \(15w\) dollars. Add the $45 he has now. The total must be **more than** 200: \(15w + 45 > 200\).`,
    distractorNotes: {
      A: md`This switches the 45 and the 15. He saves $15 **each week**.`,
      B: md`This says he has **less** than $200.`,
      C: md`This leaves out the $45 he already has.`,
    },
  },
  {
    type: "numeric",
    prompt: md`Ms. Park is buying pizzas for a party. She solves an inequality and gets \(p \le 6.8\), where \(p\) is the number of pizzas she can afford. What is the ***greatest*** number of pizzas she can buy?`,
    unit: "pizzas",
    answer: "6",
    explanation: md`She can only buy whole pizzas. 7 is more than 6.8, so 7 is too many. The greatest whole number that works is 6.`,
  },
  {
    type: "numeric",
    prompt: md`A band needs to sell enough shirts to pay for a trip. The solution to the band's inequality is \(s \ge 72.25\), where \(s\) is the number of shirts. What is the ***least*** number of shirts the band can sell to pay for the trip?`,
    unit: "shirts",
    answer: "73",
    explanation: md`72 is less than 72.25, so 72 shirts are not enough. The next whole number is 73.`,
  },
  {
    type: "mc",
    prompt: md`Hana is working on a puzzle that has 500 pieces. She puts in 20 pieces each day. The inequality \(500 - 20d < 380\) has the solution \(d > 6\), where \(d\) is the number of days. What does the solution mean?`,
    choices: [
      md`After more than 6 days, Hana has fewer than 380 pieces left to put in.`,
      md`After more than 6 days, Hana has put in more than 380 pieces.`,
      md`During the first 6 days, Hana has fewer than 380 pieces left to put in.`,
      md`Hana finishes the puzzle in more than 380 days.`,
    ],
    answer: "A",
    explanation: md`\(500 - 20d\) is the number of pieces **left** after \(d\) days. It is less than 380 when \(d\) is greater than 6.`,
    distractorNotes: {
      B: md`\(500 - 20d\) is the number of pieces **left**, not the number she has put in.`,
      C: md`The solution is \(d > 6\), so it is about the days **after** day 6.`,
      D: md`The 380 is a number of pieces, not a number of days.`,
    },
  },
];
