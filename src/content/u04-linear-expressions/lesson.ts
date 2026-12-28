import type { LessonCard } from "../../engine/types";
import { md } from "../helpers";
import { combineLikeTerms, distribute, distributeAndCombine, factorGcf, subtractExpressions } from "./generators";
import { distributing, factoring, likeTerms, stories, subtracting } from "./lesson-questions";

/** "7.EE.1-01" and so on. */
const ee1 = (...ns: number[]) => ns.map((n) => `7.EE.1-${String(n).padStart(2, "0")}`);
const ee2 = (...ns: number[]) => ns.map((n) => `7.EE.2-${String(n).padStart(2, "0")}`);

export const cards: LessonCard[] = [
  {
    id: "like-terms",
    title: "Terms and like terms",
    body: md`
An **expression** is built from **terms** joined by + and −. In \(5x - 2 + 3x\), the terms are \(5x\), \(\ng 2\), and \(3x\).

- The number in front of a variable is its **coefficient**. In \(5x\), the coefficient is 5.
- A term with no variable is a **constant**.
- **Like terms** have the same variable part: \(5x\) and \(3x\) are like terms; \(5x\) and \(2\) are not.

You can only **combine** like terms, by adding their coefficients:

\[\begin{aligned} 5x - 2 + 3x + 9 &= (5x + 3x) + (\ng 2 + 9) \\ &= 8x + 7 \end{aligned}\]

**Heads up:** the NC test prints negative numbers with a small raised minus, like ⁻2. It means the same thing as −2.

**Tip:** the sign *in front of* a term belongs to that term. In \(6x - 4x\), the term is \(\ng 4x\), so the answer is \(2x\), not \(10x\).
`,
    check: {
      type: "mc",
      prompt: md`Which expression is equivalent to \(4x + 7 - x + 2\)?`,
      choices: [md`\(3x + 5\)`, md`\(3x + 9\)`, md`\(5x + 9\)`, md`\(12x\)`],
      answer: "B",
      explanation: md`Combine the \(x\)-terms: \(4x - x = 3x\). Combine the constants: \(7 + 2 = 9\). So the expression is \(3x + 9\).`,
      distractorNotes: {
        A: md`The 2 is added, not subtracted: \(7 + 2 = 9\).`,
        C: md`The minus sign belongs to \(x\), so \(4x - x = 3x\), not \(5x\).`,
        D: md`\(x\)-terms and constants are not like terms, so they can't be added together.`,
      },
    },
    practice: {
      questions: likeTerms,
      generators: [combineLikeTerms],
      quiz: ee1(1, 4),
    },
  },
  {
    id: "distributive-property",
    title: "The distributive property",
    body: md`
To **expand** \(a(b + c)\), multiply the number outside by **every** term inside:

\[\begin{aligned} 4(2x + 3) &= 4 \cdot 2x + 4 \cdot 3 \\ &= 8x + 12 \end{aligned}\]

Be extra careful with negatives. The negative sign goes along for the ride:

\[\begin{aligned} \ng 3(x - 5) &= (\ng 3)(x) + (\ng 3)(\ng 5) \\ &= \ng 3x + 15 \end{aligned}\]

Fractions and decimals work the same way:

\[\begin{aligned} \tfrac{1}{2}(6x - 8) &= 3x - 4 \\ 0.5(4y + 10) &= 2y + 5 \end{aligned}\]

**Most common mistake:** multiplying only the first term, as in \(4(2x + 3) = 8x + 3\). ✗
`,
    check: {
      type: "mc",
      prompt: md`Which expression is equivalent to \(\ng 2(3x - 5)\)?`,
      choices: [md`\(\ng 6x - 10\)`, md`\(\ng 6x - 5\)`, md`\(\ng 6x + 10\)`, md`\(6x - 10\)`],
      answer: "C",
      explanation: md`Multiply both terms by \(\ng 2\): \((\ng 2)(3x) = \ng 6x\) and \((\ng 2)(\ng 5) = 10\). So the answer is \(\ng 6x + 10\).`,
      distractorNotes: {
        A: md`A negative times a negative is positive: \((\ng 2)(\ng 5) = +10\).`,
        B: md`The \(\ng 2\) has to multiply the 5 too.`,
        D: md`The first term is \((\ng 2)(3x) = \ng 6x\). The negative can't be dropped.`,
      },
    },
    practice: {
      questions: distributing,
      generators: [distribute, distributeAndCombine],
      quiz: ee1(2, 3, 7, 9, 13, 14, 17, 19),
    },
  },
  {
    id: "subtracting-expressions",
    title: "Subtracting an expression",
    body: md`
A minus sign in front of parentheses means "subtract **everything** inside." It works like multiplying by \(\ng 1\), so every sign inside flips:

\[\begin{aligned} (5x + 3) - (2x - 4) &= 5x + 3 - 2x + 4 \\ &= 3x + 7 \end{aligned}\]

Notice \(-(\ng 4)\) became \(+4\).

Fraction coefficients combine the usual way. Find a common denominator:

\[\begin{aligned} \tfrac{1}{2}x + \tfrac{1}{4}x &= \tfrac{2}{4}x + \tfrac{1}{4}x \\ &= \tfrac{3}{4}x \end{aligned}\]
`,
    check: {
      type: "mc",
      prompt: md`Which expression is equivalent to \((7x + 1) - (3x - 6)\)?`,
      choices: [md`\(4x - 5\)`, md`\(4x + 7\)`, md`\(10x - 5\)`, md`\(10x + 7\)`],
      answer: "B",
      explanation: md`Flip every sign in the second expression: \(7x + 1 - 3x + 6\). Then combine: \(4x + 7\).`,
      distractorNotes: {
        A: md`This forgets to flip the sign of \(\ng 6\). Subtracting \(\ng 6\) means adding 6.`,
        C: md`This adds \(3x\) instead of subtracting it, and doesn't flip the \(\ng 6\).`,
        D: md`The minus sign applies to \(3x\) too: \(7x - 3x = 4x\).`,
      },
    },
    practice: {
      questions: subtracting,
      generators: [subtractExpressions],
      quiz: ee1(6, 8, 12, 15, 18, 20),
    },
  },
  {
    id: "factoring",
    title: "Factoring: distributing in reverse",
    body: md`
**Factoring** undoes the distributive property. Find the **greatest common factor (GCF)** of the terms and pull it out:

\[\begin{aligned} 12x + 18 &= 6 \cdot 2x + 6 \cdot 3 \\ &= 6(2x + 3) \end{aligned}\]

You can always **check** a factored answer by expanding it again: \(6(2x + 3) = 12x + 18\). ✓

If the first term is negative, you can factor out a negative number. The signs inside flip:

\[\ng 4x - 8 = \ng 4(x + 2)\]

The same expression can be factored more than one way. \(2(6x + 9)\) also equals \(12x + 18\), but only \(6(2x + 3)\) uses the *greatest* common factor.
`,
    check: {
      type: "mc",
      prompt: md`Which expression is equivalent to \(20x - 15\)?`,
      choices: [md`\(5(4x - 3)\)`, md`\(5(4x - 15)\)`, md`\(5(15x - 10)\)`, md`\(4(5x - 3)\)`],
      answer: "A",
      explanation: md`The GCF of 20 and 15 is 5. \(20x = 5 \cdot 4x\) and \(15 = 5 \cdot 3\), so \(20x - 15 = 5(4x - 3)\). Check: \(5(4x - 3) = 20x - 15\). ✓`,
      distractorNotes: {
        B: md`Expanding gives \(20x - 75\). The 15 has to be divided by 5 too.`,
        C: md`This subtracts 5 from each term instead of dividing by 5.`,
        D: md`Expanding gives \(20x - 12\), not \(20x - 15\).`,
      },
    },
    practice: {
      questions: factoring,
      generators: [factorGcf],
      quiz: ee1(5, 10, 11, 16),
    },
  },
  {
    id: "stories",
    title: "Expressions that tell a story",
    body: md`
Two equivalent expressions can show the **same situation in different ways**. Each form can reveal something.

**Percent increase.** A price \(p\) goes up 5%. Both of these give the new price:

\[p + 0.05p \qquad\text{and}\qquad 1.05p\]

The first shows "the price **plus** 5% of the price." The second shows "105% of the price," which is faster to compute.

**Discount.** 20% off means you pay 80%: \(p - 0.2p = 0.8p\).

**Meaning of each part.** If renting a bike costs \(15 + 2.5h\) dollars for \(h\) hours:
- **15** is the one-time fee (it doesn't change with \(h\)),
- **2.5** is the cost for each hour.

**Perimeter.** For a rectangle, \(2(\ell + w)\) and \(2\ell + 2w\) are equivalent. The first says "add the length and width, then double." The second says "two lengths plus two widths."
`,
    check: {
      type: "mc",
      prompt: md`A shirt costs \(s\) dollars. It is on sale for 30% off. Which expression gives the sale price?`,
      choices: [md`\(0.3s\)`, md`\(0.7s\)`, md`\(1.3s\)`, md`\(s - 30\)`],
      answer: "B",
      explanation: md`30% off means you pay 100% − 30% = 70% of the price: \(s - 0.3s = 0.7s\).`,
      distractorNotes: {
        A: md`\(0.3s\) is the amount you **save**, not the price you pay.`,
        C: md`\(1.3s\) is a 30% **increase**.`,
        D: md`This takes $30 off, not 30%.`,
      },
    },
    practice: {
      questions: stories,
      generators: [],
      quiz: ee2(...Array.from({ length: 20 }, (_, i) => i + 1)),
    },
  },
];
