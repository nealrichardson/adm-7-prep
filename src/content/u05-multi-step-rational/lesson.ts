import type { LessonCard } from "../../engine/types";
import { md } from "../helpers";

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

In a multi-step problem, pick whichever form makes the math easiest. To find "\(\tfrac35\) of 40," it's easy to do \(40 \div 5 \times 3 = 24\). To compare \(\tfrac15\) and 18%, change both to percents: 20% is more than 18%.

**"Of" means multiply.** 15% of 80 is \(0.15 \times 80 = 12\).
`,
    check: {
      type: "numeric",
      prompt: md`What is \(\tfrac{3}{4}\) of 36?`,
      answer: "27",
      explanation: md`\(36 \div 4 = 9\), and \(9 \times 3 = 27\).`,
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
  },
  {
    id: "parts-of-a-whole",
    title: "Parts of a whole",
    body: md`
Many problems take out one part and then ask about what's **left**.

> A jar has 80 beads. \(\tfrac25\) of the beads are red. Of the beads that are **not** red, 25% are blue. How many beads are blue?

1. The part that's not red: \(1 - \tfrac25 = \tfrac35\).
2. The number not red: \(\tfrac35 \times 80 = 48\) beads.
3. Take 25% of **those**: \(0.25 \times 48 = 12\) blue beads.

Watch what each percent is a percent **of**. Here, 25% is of the 48 beads that are left, not of all 80.

**Working backwards.** If you know the leftover *amount* and want the total, divide:

> After spending 60% of her money, Bea has $18 left. 40% of the total is $18, so the total is \(18 \div 0.40 = \$45\).
`,
    check: {
      type: "mc",
      prompt: md`Theo has read 40% of a book. He has 90 pages left to read. How many pages are in the book?`,
      choices: [md`54 pages`, md`126 pages`, md`150 pages`, md`225 pages`],
      answer: "C",
      explanation: md`He has \(100\% - 40\% = 60\%\) of the book left. 60% of the book is 90 pages, so the book has \(90 \div 0.60 = 150\) pages.`,
      distractorNotes: {
        A: md`This is 60% **of** 90. But 90 pages is only part of the book, so the book must be longer than that.`,
        B: md`This adds 40% of 90. The 40% is of the **whole book**, not of the pages that are left.`,
        D: md`This divides by 40%, the part he has **read**. The 90 pages are the 60% that's left.`,
      },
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
        A: md`Round to friendly numbers: \(20 \times 3 = 60\), and \(60 - 40 = 20\).`,
        C: md`60 is the estimate for \(19.6 \times 3\tfrac{1}{10}\). Don't forget to subtract 41.2.`,
        D: md`That's the estimate if you add 41.2 instead of subtracting it.`,
      },
    },
  },
];
