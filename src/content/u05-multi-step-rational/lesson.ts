import type { LessonCard } from "../../engine/types";
import { md } from "../helpers";
import { discountThenTax, evaluateExpression, partOfNumber } from "./generators";
import { evaluating, manyForms, money, partsOfAWhole, reasonable } from "./lesson-questions";

/** "7.EE.3-01" and so on. */
const ee3 = (...ns: number[]) => ns.map((n) => `7.EE.3-${String(n).padStart(2, "0")}`);

export const cards: LessonCard[] = [
  {
    id: "one-number-many-forms",
    title: "One number, many forms",
    body: md`
Fractions, decimals, and percents are different ways to write the **same** number:

| Fraction | Decimal | Percent |
|---|---|---|
| \(\tfrac14\) | 0.25 | 25% |
| \(\tfrac35\) | 0.6 | 60% |
| \(\tfrac18\) | 0.125 | 12.5% |

To change a fraction to a decimal, divide the top by the bottom: \(\tfrac34 = 3 \div 4 = 0.75\). To change a decimal to a percent, multiply by 100: \(0.75 = 75\%\).

In a multi-step problem, pick whichever form makes the math easiest. To find "\(\tfrac35\) of 40," it's easy to do \(40 \div 5 \times 3 = 24\). To add "\(\tfrac15\) of the time" and "40% of the time," change both to percents: 20% + 40% = 60%.

**"Of" means multiply.** 15% of 80 is \(0.15 \times 80 = 12\).
`,
    check: {
      type: "numeric",
      prompt: md`What is \(\tfrac{3}{4}\) of 36?`,
      answer: "27",
      explanation: md`\(36 \div 4 = 9\), and \(9 \times 3 = 27\).`,
    },
    practice: {
      questions: manyForms,
      generators: [partOfNumber],
      quiz: ee3(12),
    },
  },
  {
    id: "evaluating-with-negatives",
    title: "Evaluating expressions with negatives",
    body: md`
To **evaluate** an expression, substitute each value **in parentheses**, then follow the order of operations.

Find \(\dfrac{2a - b}{c + 1}\) when \(a = 3\), \(b = \ng 4\), and \(c = 4\):

\[\frac{2(3) - (\ng 4)}{(4) + 1} = \frac{6 + 4}{5} = \frac{10}{5} = 2\]

The parentheses keep you from losing a negative sign. Subtracting a negative is adding: \(6 - (\ng 4) = 10\).

**Remember the sign rules:**
- negative × negative = positive
- negative × positive = negative
- same rules for division
`,
    check: {
      type: "numeric",
      prompt: md`What is the value of \(4 - 2y\) when \(y = \ng 3\)?`,
      answer: "10",
      explanation: md`\(4 - 2(\ng 3) = 4 - (\ng 6) = 4 + 6 = 10\).`,
    },
    practice: {
      questions: evaluating,
      generators: [evaluateExpression],
      quiz: ee3(1, 2, 4, 8, 14, 20),
    },
  },
  {
    id: "parts-of-a-whole",
    title: "Parts of a whole",
    body: md`
Many problems split something into parts and ask about what's **left**.

> Ari has 2 meters of wire. He uses \(\tfrac14\) of the wire for a lamp and 35% of it for a robot. How many centimeters of wire are left?

1. Make the units match: 2 meters = 200 centimeters.
2. Add up the parts as percents: \(\tfrac14 = 25\%\), and 25% + 35% = 60%.
3. What's left: 100% − 60% = 40%.
4. \(0.40 \times 200 = 80\) centimeters.

**Working backwards.** If you know the leftover *amount* and want the total, divide:

> After spending 60% of her money, Bea has $18 left. 40% of the total is $18, so the total is \(18 \div 0.40 = \$45\).
`,
    check: {
      type: "mc",
      prompt: md`Theo read \(\tfrac{1}{2}\) of a book on Monday and 30% of it on Tuesday. He has 40 pages left. How many pages are in the book?`,
      choices: [md`32 pages`, md`50 pages`, md`80 pages`, md`200 pages`],
      answer: "D",
      explanation: md`He has read 50% + 30% = 80%, so 20% is left. 20% of the book is 40 pages, so the book has \(40 \div 0.20 = 200\) pages.`,
      distractorNotes: {
        A: md`This is 80% of 40. But 40 pages is the part that's **left**, and the book is bigger than that.`,
        B: md`This divides 40 by 80%, the part he **read**. The 40 pages are the 20% that's left.`,
        C: md`This treats the 40 pages as half the book. Only 20% is left.`,
      },
    },
    practice: {
      questions: partsOfAWhole,
      generators: [],
      quiz: ee3(6, 7, 10, 13, 18),
    },
  },
  {
    id: "multi-step-money",
    title: "Money problems with many steps",
    body: md`
Shopping problems stack several steps. Write each step down.

> A $60 pair of shoes is 25% off. Sales tax is 5%. What is the total?

1. Discount: \(60 \times 0.75 = 45\). (25% off means you pay 75%.)
2. Tax on the **sale** price: \(45 \times 1.05 = 47.25\).
3. Total: **$47.25**.

The order matters: tax is figured on what you actually pay, after the discount. And you **can't** just add the percents together. "25% off, then 5% tax" is not the same as "20% off."

**Money answers** are rounded to the nearest cent (two decimal places).
`,
    check: {
      type: "numeric",
      prompt: md`A book costs $18. Sales tax is 6%. What is the total cost, in dollars?`,
      answer: "19.08",
      explanation: md`\(18 \times 1.06 = 19.08\). Or find the tax, \(18 \times 0.06 = 1.08\), and add it: \(18 + 1.08 = 19.08\).`,
    },
    practice: {
      questions: money,
      generators: [discountThenTax],
      quiz: ee3(3, 9, 15, 16, 17, 19),
    },
  },
  {
    id: "reasonable-answers",
    title: "Is my answer reasonable?",
    body: md`
Before you pick an answer, **estimate** it. Round to friendly numbers and do the math in your head.

> A board is \(9\tfrac{7}{8}\) feet long. How many \(1\tfrac{1}{4}\)-foot pieces can be cut from it?

Estimate: \(10 \div 1.25 = 8\). So the answer should be close to 8. An answer of 80 or 0.8 can't be right!

Exact: \(9.875 \div 1.25 = 7.9\). You can only cut **7** whole pieces.

**Check the question.** Does it want a whole number (pieces, people, batches)? Should you round up (buses needed) or down (items you can afford)?
`,
    check: {
      type: "mc",
      prompt: md`Which is the ***best*** estimate of \(19.6 \times 3\tfrac{1}{10} - 41.2\)?`,
      choices: [md`2`, md`20`, md`60`, md`100`],
      answer: "B",
      explanation: md`Round: \(20 \times 3 - 40 = 60 - 40 = 20\). (The exact value is 19.56.)`,
      distractorNotes: {
        A: md`The decimal point slipped. \(20 \times 3 = 60\), and \(60 - 40 = 20\).`,
        C: md`60 is the estimate for \(19.6 \times 3\tfrac{1}{10}\). Don't forget to subtract 41.2.`,
        D: md`That's the estimate if you add 41.2 instead of subtracting it.`,
      },
    },
    practice: {
      questions: reasonable,
      generators: [],
      quiz: ee3(5, 11),
    },
  },
];
