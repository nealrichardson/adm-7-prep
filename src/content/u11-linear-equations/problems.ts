import type { Problem } from "../../engine/types";
import { md } from "../helpers";

/** NC.8.EE.7: solve linear equations and inequalities in one variable. */
export const problems: Problem[] = [
  {
    id: "8.EE.7-01",
    standard: "NC.8.EE.7",
    type: "numeric",
    calculator: false,
    difficulty: 1,
    prompt: md`What is the value of \(x\) in the equation shown below?

\[9x - 8 = 4x + 27\]`,
    answer: "7",
    explanation: md`Subtract \(4x\) from both sides: \(5x - 8 = 27\). Add 8 to both sides: \(5x = 35\). Divide by 5: \(x = 7\).`,
  },
  {
    id: "8.EE.7-02",
    standard: "NC.8.EE.7",
    type: "mc",
    calculator: false,
    difficulty: 1,
    prompt: md`What is the solution to the equation shown below?

\[2x + 19 = 3 - 6x\]`,
    choices: [md`\(x = \ng 2\)`, md`\(x = 2\)`, md`\(x = \tfrac{11}{4}\)`, md`\(x = 4\)`],
    answer: "A",
    explanation: md`Add \(6x\) to both sides: \(8x + 19 = 3\). Subtract 19 from both sides: \(8x = \ng 16\). Divide by 8: \(x = \ng 2\).`,
    distractorNotes: {
      B: md`Watch the sign: \(3 - 19 = \ng 16\), not 16.`,
      C: md`This adds 19 to 3 and gets \(8x = 22\). Subtract 19 from both sides instead.`,
      D: md`This subtracts \(6x\) on the left and gets \(\ng 4x = \ng 16\). To cancel \(\ng 6x\) on the right, **add** \(6x\) to both sides.`,
    },
  },
  {
    id: "8.EE.7-03",
    standard: "NC.8.EE.7",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`Priya and Owen both collect stickers.

- Priya has 85 stickers and gives away 4 each day.
- Owen has 29 stickers and gets 3 new ones each day.
- Let \(d\) represent the number of days.

Which equation can be used to find the number of days until they have the same number of stickers?`,
    choices: [
      md`\(81d = 32d\)`,
      md`\(85 - 4d = 29 - 3d\)`,
      md`\(85 - 4d = 29 + 3d\)`,
      md`\(85 + 4d = 29 + 3d\)`,
    ],
    answer: "C",
    explanation: md`Priya loses 4 stickers each day, so she has \(85 - 4d\). Owen gains 3 each day, so he has \(29 + 3d\). Set the two amounts equal: \(85 - 4d = 29 + 3d\). (The solution is \(d = 8\), when they both have 53 stickers.)`,
    distractorNotes: {
      A: md`This combines \(85 - 4\) and \(29 + 3\). Only the daily change is multiplied by \(d\), not the starting number.`,
      B: md`Owen gets new stickers, so his number goes up: \(29 + 3d\).`,
      D: md`Priya gives stickers away, so her number goes down: \(85 - 4d\).`,
    },
  },
  {
    id: "8.EE.7-04",
    standard: "NC.8.EE.7",
    type: "numeric",
    calculator: false,
    difficulty: 2,
    prompt: md`In the equation shown below, \(c\) is a constant.

\[7x + c = 3x + 10\]

The solution to the equation is \(x = 4\). What is the value of \(c\)?`,
    answer: "-6",
    explanation: md`The solution makes the equation true, so put 4 in for \(x\): \(7(4) + c = 3(4) + 10\). That gives \(28 + c = 22\). Subtract 28 from both sides: \(c = \ng 6\).`,
  },
  {
    id: "8.EE.7-05",
    standard: "NC.8.EE.7",
    type: "numeric",
    calculator: false,
    difficulty: 1,
    prompt: md`What is the value of \(x\) in the equation shown below?

\[4(x - 3) = 2x + 10\]`,
    answer: "11",
    explanation: md`Distribute: \(4x - 12 = 2x + 10\). Subtract \(2x\) from both sides: \(2x - 12 = 10\). Add 12: \(2x = 22\). Divide by 2: \(x = 11\).`,
  },
  {
    id: "8.EE.7-06",
    standard: "NC.8.EE.7",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`Theo solved the equation \(6 - 2(x - 4) = 3x - 1\). His work is shown.

- Step 1: \(6 - 2x - 8 = 3x - 1\)
- Step 2: \(\ng 2x - 2 = 3x - 1\)
- Step 3: \(\ng 1 = 5x\)
- Step 4: \(\ng \tfrac{1}{5} = x\)

Which statement is true?`,
    choices: [
      md`Theo made a mistake in Step 1. The left side should be \(6 - 2x + 8\).`,
      md`Theo made a mistake in Step 1. The left side should be \(4(x - 4)\).`,
      md`Theo made a mistake in Step 3. The right side should be \(x\).`,
      md`Theo did not make a mistake.`,
    ],
    answer: "A",
    explanation: md`In Step 1, \(\ng 2\) multiplies both terms in the parentheses, and \((\ng 2)(\ng 4) = +8\). So the left side should be \(6 - 2x + 8\). The correct solution comes from \(14 - 2x = 3x - 1\), then \(15 = 5x\), then \(x = 3\).`,
    distractorNotes: {
      B: md`The 2 multiplies the parentheses, so you can't do \(6 - 2\) first.`,
      C: md`Step 3 follows correctly from Step 2. Adding \(2x\) to both sides gives \(3x + 2x = 5x\), not \(3x - 2x = x\).`,
      D: md`Check his answer in the original equation. The left side is \(14\tfrac25\), but the right side is \(\ng 1\tfrac35\).`,
    },
  },
  {
    id: "8.EE.7-07",
    standard: "NC.8.EE.7",
    type: "numeric",
    calculator: false,
    difficulty: 2,
    prompt: md`What is the value of \(x\) in the equation shown below?

\[3(2x + 5) - 8x = x - 9\]`,
    answer: "8",
    explanation: md`Distribute: \(6x + 15 - 8x = x - 9\). Combine like terms on the left: \(\ng 2x + 15 = x - 9\). Add \(2x\) to both sides: \(15 = 3x - 9\). Add 9: \(24 = 3x\). Divide by 3: \(x = 8\).`,
  },
  {
    id: "8.EE.7-08",
    standard: "NC.8.EE.7",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`A rectangle and an equilateral triangle have the same perimeter.

- The rectangle has a width of \(x\) units and a length of \((x + 3)\) units.
- Each side of the triangle is \((x + 5)\) units long.

What is the perimeter of the rectangle?`,
    choices: [md`9 units`, md`14 units`, md`21 units`, md`42 units`],
    answer: "D",
    explanation: md`The rectangle's perimeter is \(2x + 2(x + 3) = 4x + 6\). The triangle's perimeter is \(3(x + 5) = 3x + 15\). Set them equal: \(4x + 6 = 3x + 15\). Subtract \(3x\): \(x + 6 = 15\), so \(x = 9\). The rectangle is 9 units by 12 units, and its perimeter is \(4(9) + 6 = 42\) units.`,
    distractorNotes: {
      A: md`9 is the value of \(x\), which is the rectangle's width. The question asks for the perimeter.`,
      B: md`14 is the length of one side of the triangle: \(9 + 5\).`,
      C: md`This adds only one width and one length: \(9 + 12\). A rectangle has two of each.`,
    },
  },
  {
    id: "8.EE.7-09",
    standard: "NC.8.EE.7",
    type: "mc",
    calculator: false,
    difficulty: 1,
    prompt: md`What is the solution to the equation shown below?

\[\tfrac{3}{4}x - 2 = \tfrac{1}{4}x + 5\]`,
    choices: [md`\(x = \tfrac{7}{2}\)`, md`\(x = 6\)`, md`\(x = 7\)`, md`\(x = 14\)`],
    answer: "D",
    explanation: md`Multiply every term by 4: \(3x - 8 = x + 20\). Subtract \(x\) from both sides: \(2x - 8 = 20\). Add 8: \(2x = 28\). Divide by 2: \(x = 14\).`,
    distractorNotes: {
      A: md`This takes half of 7. If \(\tfrac12x = 7\), then \(x\) is **twice** 7.`,
      B: md`This subtracts 2 from 5. To cancel \(\ng 2\), add 2 to both sides: \(5 + 2 = 7\), so \(\tfrac12x = 7\).`,
      C: md`This adds the fractions: \(\tfrac34 + \tfrac14 = 1\). Subtract \(\tfrac14x\) from both sides instead, which leaves \(\tfrac12x\).`,
    },
  },
  {
    id: "8.EE.7-10",
    standard: "NC.8.EE.7",
    type: "numeric",
    calculator: false,
    difficulty: 2,
    prompt: md`What is the value of \(x\) in the equation shown below?

\[\tfrac{2}{3}(x + 6) = \tfrac{1}{2}x + 5\]`,
    answer: "6",
    explanation: md`Distribute: \(\tfrac23x + 4 = \tfrac12x + 5\). Multiply every term by 6: \(4x + 24 = 3x + 30\). Subtract \(3x\) from both sides: \(x + 24 = 30\). Subtract 24: \(x = 6\).`,
  },
  {
    id: "8.EE.7-11",
    standard: "NC.8.EE.7",
    type: "mc",
    calculator: true,
    difficulty: 2,
    prompt: md`Two candles are lit at the same time.

- Candle A is 30 centimeters tall and burns down 1.5 centimeters each hour.
- Candle B is 24 centimeters tall and burns down 0.75 centimeter each hour.

After how many hours will the candles be the same height?`,
    choices: [md`6 hours`, md`8 hours`, md`18 hours`, md`24 hours`],
    answer: "B",
    explanation: md`After \(h\) hours, Candle A is \(30 - 1.5h\) centimeters tall and Candle B is \(24 - 0.75h\). Set them equal: \(30 - 1.5h = 24 - 0.75h\). Add \(1.5h\) to both sides: \(30 = 24 + 0.75h\). Subtract 24: \(6 = 0.75h\). Divide by 0.75: \(h = 8\).`,
    distractorNotes: {
      A: md`6 is how many centimeters taller Candle A is at the start. Divide that by the difference in the burning rates.`,
      C: md`18 is the height of both candles, in centimeters, at that time. The question asks for the number of hours.`,
      D: md`This adds the heights and adds the rates: \(54 \div 2.25\). Both candles are getting shorter, so use the differences: \(6 \div 0.75\).`,
    },
  },
  {
    id: "8.EE.7-12",
    standard: "NC.8.EE.7",
    type: "numeric",
    calculator: true,
    difficulty: 2,
    prompt: md`What is the value of \(x\) in the equation shown below?

\[0.4(5x - 8) = 4.4x + 2.8\]`,
    answer: "-2.5",
    explanation: md`Distribute: \(2x - 3.2 = 4.4x + 2.8\). Subtract \(2x\) from both sides: \(\ng 3.2 = 2.4x + 2.8\). Subtract 2.8: \(\ng 6 = 2.4x\). Divide by 2.4: \(x = \ng 2.5\).`,
  },
  {
    id: "8.EE.7-13",
    standard: "NC.8.EE.7",
    type: "mc",
    calculator: false,
    difficulty: 1,
    prompt: md`How many solutions does the equation shown below have?

\[6x + 9 = 6x - 4\]`,
    choices: [
      md`no solutions`,
      md`exactly one solution, \(x = \ng 13\)`,
      md`exactly one solution, \(x = 0\)`,
      md`infinitely many solutions`,
    ],
    answer: "A",
    explanation: md`Subtract \(6x\) from both sides: \(9 = \ng 4\). That is never true, so no value of \(x\) works.`,
    distractorNotes: {
      B: md`\(\ng 4 - 9 = \ng 13\), but the \(x\)-terms have canceled. There is no \(x\) left to equal \(\ng 13\).`,
      C: md`Try it: \(x = 0\) gives \(9 = \ng 4\), which is false.`,
      D: md`That would need the constants to match too. Here you end with \(9 = \ng 4\), which is false.`,
    },
  },
  {
    id: "8.EE.7-14",
    standard: "NC.8.EE.7",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`Which equation has infinitely many solutions?`,
    choices: [
      md`\(2(x + 6) = x + 12\)`,
      md`\(3x - 7 = 7 - 3x\)`,
      md`\(4(x - 3) + x = 5x - 12\)`,
      md`\(5(x + 2) = 5x + 2\)`,
    ],
    answer: "C",
    explanation: md`Simplify the left side of C: \(4x - 12 + x = 5x - 12\). Both sides are the same, so every value of \(x\) works.`,
    distractorNotes: {
      A: md`The left side is \(2x + 12\). The constants match, but the \(x\)-terms don't, so the only solution is \(x = 0\).`,
      B: md`The two sides use the same numbers, but the signs are different. The only solution is \(x = \tfrac73\).`,
      D: md`The left side is \(5x + 10\), not \(5x + 2\). The \(x\)-terms match but the constants don't, so there are no solutions.`,
    },
  },
  {
    id: "8.EE.7-15",
    standard: "NC.8.EE.7",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`In the equation shown below, \(a\) and \(b\) are constants.

\[ax + 6 = 4x + b\]

Which values of \(a\) and \(b\) give an equation with ***no*** solutions?`,
    choices: [
      md`\(a = 4\) and \(b = 6\)`,
      md`\(a = 4\) and \(b = \ng 6\)`,
      md`\(a = \ng 4\) and \(b = 6\)`,
      md`\(a = 6\) and \(b = 4\)`,
    ],
    answer: "B",
    explanation: md`For no solutions, the \(x\)-terms must match and the constants must be different. So \(a = 4\), and \(b\) can't be 6. With \(b = \ng 6\), the equation is \(4x + 6 = 4x - 6\), which leaves \(6 = \ng 6\). That is never true.`,
    distractorNotes: {
      A: md`This makes both sides \(4x + 6\), so there are **infinitely many** solutions.`,
      C: md`The \(x\)-terms are different: \(\ng 4x\) and \(4x\). This equation has one solution, \(x = 0\).`,
      D: md`The \(x\)-terms are different: \(6x\) and \(4x\). This equation has one solution, \(x = \ng 1\).`,
    },
  },
  {
    id: "8.EE.7-16",
    standard: "NC.8.EE.7",
    type: "numeric",
    calculator: false,
    difficulty: 3,
    prompt: md`In the equation shown below, \(a\) and \(b\) are constants.

\[3(ax - 4) = 15x + b\]

The equation has infinitely many solutions. What is the value of \(a + b\)?`,
    answer: "-7",
    explanation: md`Distribute: \(3ax - 12 = 15x + b\). For infinitely many solutions, both sides must be exactly the same. The \(x\)-terms match when \(3a = 15\), so \(a = 5\). The constants match when \(b = \ng 12\). Then \(a + b = 5 + (\ng 12) = \ng 7\).`,
  },
  {
    id: "8.EE.7-17",
    standard: "NC.8.EE.7",
    type: "mc",
    calculator: false,
    difficulty: 1,
    prompt: md`Which choice is the solution to the inequality shown below?

\[3x + 11 > 7x - 5\]`,
    choices: [md`\(x < \ng 4\)`, md`\(x < 4\)`, md`\(x > \ng 4\)`, md`\(x > 4\)`],
    answer: "B",
    explanation: md`Subtract \(3x\) from both sides: \(11 > 4x - 5\). Add 5: \(16 > 4x\). Divide by 4: \(4 > x\). That means \(x < 4\).`,
    distractorNotes: {
      A: md`Check the sign. If you got \(\ng 4x > \ng 16\), a negative divided by a negative is positive: 4.`,
      C: md`If you got \(\ng 4x > \ng 16\), dividing by \(\ng 4\) gives positive 4 and reverses the symbol.`,
      D: md`If you got \(\ng 4x > \ng 16\), dividing by a negative number reverses the symbol.`,
    },
  },
  {
    id: "8.EE.7-18",
    standard: "NC.8.EE.7",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`Which choice is the solution to the inequality shown below?

\[\ng 2(x - 5) \le 4x - 8\]`,
    choices: [md`\(x \le 3\)`, md`\(x \ge \ng \tfrac{1}{3}\)`, md`\(x \ge \tfrac{1}{2}\)`, md`\(x \ge 3\)`],
    answer: "D",
    explanation: md`Distribute: \(\ng 2x + 10 \le 4x - 8\). Add \(2x\) to both sides: \(10 \le 6x - 8\). Add 8: \(18 \le 6x\). Divide by 6: \(3 \le x\). That means \(x \ge 3\).`,
    distractorNotes: {
      A: md`\(3 \le x\) says that \(x\) is the **larger** one, so \(x \ge 3\).`,
      B: md`Check the sign when you distribute: \((\ng 2)(\ng 5) = 10\), not \(\ng 10\).`,
      C: md`The \(\ng 2\) has to multiply the \(\ng 5\) too. The left side is \(\ng 2x + 10\), not \(\ng 2x - 5\).`,
    },
  },
  {
    id: "8.EE.7-19",
    standard: "NC.8.EE.7",
    type: "numeric",
    calculator: true,
    difficulty: 3,
    prompt: md`Mr. Abara is ordering mugs with the school logo from one of two companies.

- Company A charges a $45 design fee plus $7.50 for each mug.
- Company B charges a $9 design fee plus $9.75 for each mug.

What is the ***least*** number of mugs he can order so that Company A costs less than Company B?`,
    unit: "mugs",
    answer: "17",
    explanation: md`Let \(m\) be the number of mugs. Company A costs less when \(45 + 7.5m < 9 + 9.75m\). Subtract \(7.5m\) from both sides: \(45 < 9 + 2.25m\). Subtract 9: \(36 < 2.25m\). Divide by 2.25: \(16 < m\). For 16 mugs the costs are equal ($165 each), so he needs at least 17 mugs.`,
  },
  {
    id: "8.EE.7-20",
    standard: "NC.8.EE.7",
    type: "mc",
    calculator: true,
    difficulty: 2,
    prompt: md`Leo's tablet is charging while Ava's laptop runs on its battery.

- The tablet is at 20% and gains 1 percentage point each minute.
- The laptop is at 56% and loses 0.5 percentage point each minute.

When will the tablet have a ***higher*** battery percentage than the laptop?`,
    choices: [
      md`before 24 minutes have passed`,
      md`before 72 minutes have passed`,
      md`after more than 24 minutes`,
      md`after more than 72 minutes`,
    ],
    answer: "C",
    explanation: md`After \(m\) minutes, the tablet is at \(20 + m\) percent and the laptop is at \(56 - 0.5m\) percent. The tablet is higher when \(20 + m > 56 - 0.5m\). Add \(0.5m\) to both sides: \(20 + 1.5m > 56\). Subtract 20: \(1.5m > 36\). Divide by 1.5: \(m > 24\).`,
    distractorNotes: {
      A: md`The tablet starts out lower and has to catch up, so it is higher **after** 24 minutes, not before.`,
      B: md`Add \(0.5m\) to both sides to get \(1.5m\), not \(0.5m\). Also, the tablet is higher **after** it catches up, not before.`,
      D: md`This uses \(m - 0.5m = 0.5m\). To cancel \(\ng 0.5m\) on the right, **add** \(0.5m\) to both sides: \(m + 0.5m = 1.5m\).`,
    },
  },
];
