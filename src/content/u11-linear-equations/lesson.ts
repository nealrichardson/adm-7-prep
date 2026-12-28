import type { LessonCard } from "../../engine/types";
import { md } from "../helpers";
import {
  bothSides,
  countSolutions,
  distributeThenSolve,
  fractionsAndDecimals,
  inequalityBothSides,
} from "./generators";
import { clearing, counting, inequalities, simplifying, variablesOnBothSides } from "./lesson-questions";

/** "8.EE.7-01" and so on. */
const ee7 = (...ns: number[]) => ns.map((n) => `8.EE.7-${String(n).padStart(2, "0")}`);

export const cards: LessonCard[] = [
  {
    id: "variables-on-both-sides",
    title: "Variables on both sides",
    body: md`
You already know how to solve \(4x + 3 = 27\). Now the variable can be on **both** sides. The new first step is to get all the \(x\)-terms on **one** side.

Solve \(7x + 3 = 4x + 24\):

\[\begin{aligned} 7x + 3 &= 4x + 24 \\ 3x + 3 &= 24 &&\text{subtract } 4x \\ 3x &= 21 &&\text{subtract } 3 \\ x &= 7 &&\text{divide by } 3 \end{aligned}\]

**Check** by putting 7 into both sides: \(7(7) + 3 = 52\) and \(4(7) + 24 = 52\). ✓

**Tip:** move the ***smaller*** \(x\)-term. Then the number in front of \(x\) stays positive. In \(2x + 15 = 3 - 4x\), the smaller one is \(\ng 4x\), so **add** \(4x\) to both sides:

\[\begin{aligned} 6x + 15 &= 3 \\ 6x &= \ng 12 \\ x &= \ng 2 \end{aligned}\]

**In a story,** look for two amounts that become **equal**. Write an expression for each one and put = between them.

> Tank A has 60 liters and loses 2 liters each minute. Tank B has 10 liters and gains 3 liters each minute. When do they hold the same amount?

After \(m\) minutes, Tank A has \(60 - 2m\) liters and Tank B has \(10 + 3m\) liters:

\[\begin{aligned} 60 - 2m &= 10 + 3m \\ 60 &= 10 + 5m \\ 50 &= 5m \\ 10 &= m \end{aligned}\]

They hold the same amount after 10 minutes.
`,
    check: {
      type: "numeric",
      prompt: md`What is the value of \(x\) in the equation \(5x + 2 = 3x + 14\)?`,
      answer: "6",
      explanation: md`Subtract \(3x\) from both sides: \(2x + 2 = 14\). Subtract 2: \(2x = 12\). Divide by 2: \(x = 6\).`,
    },
    practice: {
      questions: variablesOnBothSides,
      generators: [bothSides],
      quiz: ee7(1, 2, 3, 4),
    },
  },
  {
    id: "simplify-first",
    title: "Simplify each side first",
    body: md`
If an equation has parentheses or like terms, clean up **each side by itself** before you move anything across.

1. **Distribute** to remove parentheses.
2. **Combine like terms** on each side.
3. Get the \(x\)-terms on one side, and solve.

Solve \(3(2x - 1) - 2x = x + 12\):

\[\begin{aligned} 6x - 3 - 2x &= x + 12 &&\text{distribute} \\ 4x - 3 &= x + 12 &&\text{combine } 6x - 2x \\ 3x - 3 &= 12 &&\text{subtract } x \\ 3x &= 15 &&\text{add } 3 \\ x &= 5 &&\text{divide by } 3 \end{aligned}\]

**Check:** \(3(2 \cdot 5 - 1) - 2 \cdot 5 = 27 - 10 = 17\), and \(5 + 12 = 17\). ✓

**Watch out for a minus sign in front of parentheses.** It goes along with the number:

\[10 - 2(x - 3) = 10 - 2x + 6\]

The last term is \(+6\) because \((\ng 2)(\ng 3) = 6\). And don't do \(10 - 2\) first. The 2 is multiplying the parentheses, and multiplying comes before subtracting.
`,
    check: {
      type: "numeric",
      prompt: md`What is the value of \(x\) in the equation \(2(x + 5) = 4x\)?`,
      answer: "5",
      explanation: md`Distribute: \(2x + 10 = 4x\). Subtract \(2x\) from both sides: \(10 = 2x\). Divide by 2: \(x = 5\).`,
    },
    practice: {
      questions: simplifying,
      generators: [distributeThenSolve],
      quiz: ee7(5, 6, 7, 8),
    },
  },
  {
    id: "fractions-and-decimals",
    title: "Equations with fractions and decimals",
    body: md`
You can get rid of fractions in an equation. Multiply **every term on both sides** by the **least common denominator**.

Solve \(\tfrac{2}{3}x - 1 = \tfrac{1}{2}x + 2\). The least common denominator of 3 and 2 is 6:

\[\begin{aligned} 6 \cdot \tfrac{2}{3}x - 6 \cdot 1 &= 6 \cdot \tfrac{1}{2}x + 6 \cdot 2 \\ 4x - 6 &= 3x + 12 \\ x - 6 &= 12 \\ x &= 18 \end{aligned}\]

**Check:** \(\tfrac{2}{3}(18) - 1 = 11\) and \(\tfrac{1}{2}(18) + 2 = 11\). ✓

**Decimals** work the same way. Multiply every term by 10 if the numbers have one decimal place, or by 100 if they have two:

\[\begin{aligned} 0.5x + 1.2 &= 0.3x + 2 \\ 5x + 12 &= 3x + 20 &&\text{multiply by } 10 \\ 2x &= 8 \\ x &= 4 \end{aligned}\]

**Most common mistake:** forgetting to multiply the whole numbers. In the last example, the 2 has to become 20.

**With parentheses,** it is often easiest to distribute first: \(\tfrac{1}{4}(8x - 12)\) is just \(2x - 3\).
`,
    check: {
      type: "numeric",
      prompt: md`What is the value of \(x\) in the equation \(\tfrac{1}{2}x = \tfrac{1}{3}x + 2\)?`,
      answer: "12",
      explanation: md`Multiply every term by 6: \(3x = 2x + 12\). Subtract \(2x\) from both sides: \(x = 12\).`,
    },
    practice: {
      questions: clearing,
      generators: [fractionsAndDecimals],
      quiz: ee7(9, 10, 11, 12),
    },
  },
  {
    id: "how-many-solutions",
    title: "One, none, or infinitely many solutions",
    body: md`
Sometimes the \(x\)-terms **cancel** completely. Then look at what is left.

**No solutions.** What is left is ***false***:

\[\begin{aligned} 2x + 5 &= 2x + 1 \\ 5 &= 1 \end{aligned}\]

5 is never equal to 1, so no value of \(x\) works.

**Infinitely many solutions.** What is left is ***true***:

\[\begin{aligned} 3(x + 2) &= 3x + 6 \\ 3x + 6 &= 3x + 6 \\ 6 &= 6 \end{aligned}\]

6 always equals 6, so **every** value of \(x\) works.

You can tell which kind you have as soon as both sides are simplified:

| \(x\)-terms | Constants | Number of solutions |
|---|---|---|
| different | any | exactly one |
| same | different | none |
| same | same | infinitely many |

**Don't mix up \(x = 0\) with "no solutions."** In \(5x + 4 = 2x + 4\), you get \(3x = 0\), so \(x = 0\). Zero is a number, so that is exactly **one** solution.
`,
    check: {
      type: "mc",
      prompt: md`How many solutions does the equation \(4x + 1 = 4x + 9\) have?`,
      choices: [
        md`no solutions`,
        md`exactly one solution, \(x = 0\)`,
        md`exactly one solution, \(x = 8\)`,
        md`infinitely many solutions`,
      ],
      answer: "A",
      explanation: md`Subtract \(4x\) from both sides: \(1 = 9\). That is never true, so there are no solutions.`,
      distractorNotes: {
        B: md`Try it: \(x = 0\) gives \(1 = 9\), which is false.`,
        C: md`8 is the difference of the constants, but there is no \(x\) left to equal 8.`,
        D: md`The \(x\)-terms match, but the constants don't. \(1 = 9\) is never true.`,
      },
    },
    practice: {
      questions: counting,
      generators: [countSolutions],
      quiz: ee7(13, 14, 15, 16),
    },
  },
  {
    id: "inequalities-both-sides",
    title: "Inequalities with variables on both sides",
    body: md`
Solve an inequality with the same steps as an equation. There is one extra rule: when you multiply or divide both sides by a **negative** number, **reverse** the symbol.

Solve \(2x + 9 < 5x - 6\). Here it is two ways:

**Move the smaller \(x\)-term.** No reversing needed.

\[\begin{aligned} 9 &< 3x - 6 \\ 15 &< 3x \\ 5 &< x \end{aligned}\]

**Move the \(x\)-terms to the left.** Now you divide by a negative.

\[\begin{aligned} \ng 3x + 9 &< \ng 6 \\ \ng 3x &< \ng 15 \\ x &> 5 &&\text{reverse the symbol} \end{aligned}\]

They agree! \(5 < x\) and \(x > 5\) both say that \(x\) is greater than 5.

**Check** with an easy number such as 0. \(2(0) + 9 < 5(0) - 6\) says \(9 < \ng 6\), which is false. So 0 should ***not*** be a solution, and it isn't. ✓

**In a story,** the words tell you which symbol to use:

> Plan A costs $30 plus $2 per visit. Plan B costs $5 per visit. When does Plan A cost less?

\[\begin{aligned} 30 + 2v &< 5v \\ 30 &< 3v \\ 10 &< v \end{aligned}\]

Plan A costs less for **more than** 10 visits. At exactly 10 visits the plans cost the same, so the first whole number that works is 11.
`,
    check: {
      type: "mc",
      prompt: md`Which choice is the solution to the inequality \(6x + 1 > 4x + 7\)?`,
      choices: [md`\(x < 3\)`, md`\(x < 4\)`, md`\(x > 3\)`, md`\(x > 4\)`],
      answer: "C",
      explanation: md`Subtract \(4x\) from both sides: \(2x + 1 > 7\). Subtract 1: \(2x > 6\). Divide by 2: \(x > 3\). The 2 is positive, so the symbol stays the same.`,
      distractorNotes: {
        A: md`Only reverse the symbol when you multiply or divide by a ***negative*** number.`,
        B: md`Subtract the 1 instead of adding it: \(7 - 1 = 6\). And the symbol doesn't reverse here.`,
        D: md`Subtract the 1 instead of adding it: \(7 - 1 = 6\), and \(6 \div 2 = 3\).`,
      },
    },
    practice: {
      questions: inequalities,
      generators: [inequalityBothSides],
      quiz: ee7(17, 18, 19, 20),
    },
  },
];
