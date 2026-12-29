import type { LessonCard } from "../../engine/types";
import { fig } from "../../visuals/figure";
import { md } from "../helpers";
import {
  addSubtractFractions,
  addSubtractIntegers,
  changeStory,
  distanceOnNumberLine,
  fractionToDecimal,
  meanOfSigned,
  multiplyDivideFractions,
  multiplyDivideSigns,
  orderOfOperations,
} from "./generators";
import { addingAndSubtracting, multiplyingAndDividing, realWorld } from "./lesson-questions";

const ids = (standard: string) => (...ns: number[]) => ns.map((n) => `${standard}-${String(n).padStart(2, "0")}`);
/** "7.NS.1-01" and so on. */
const ns1 = ids("7.NS.1");
const ns2 = ids("7.NS.2");
const ns3 = ids("7.NS.3");
const all20 = Array.from({ length: 20 }, (_, i) => i + 1);

export const cards: LessonCard[] = [
  {
    id: "adding-and-subtracting",
    title: "Adding and subtracting with negatives",
    body: md`
The **size** of a number is its distance from 0, also called its **absolute value**. The size of \(\ng 7\) is 7, and we write \(\lvert \ng 7 \rvert = 7\).

**To add**, look at the signs.

- **Same signs:** add the sizes and keep the sign. \(\ng 3 + (\ng 5) = \ng 8\)
- **Different signs:** subtract the sizes and keep the sign of the number with the bigger size. \(\ng 9 + 4 = \ng 5\)

On a number line, adding a positive number moves you to the right. Here is \(\ng 9 + 4\):

${fig({
  kind: "numberLine",
  alt: "A number line. The start is at ⁻9, and the end is 4 units to the right, at ⁻5.",
  min: -9,
  max: 2,
  ranges: [{ from: -9, to: -5 }],
  points: [{ at: -9, label: "start" }, { at: -5, label: "end", color: 2 }],
})}

**Opposites** add to 0, as in \(6 + (\ng 6) = 0\). The opposite of a number is also called its **additive inverse**.

**To subtract, add the opposite.** The first number stays the same:

\[\begin{aligned} 4 - 10 &= 4 + (\ng 10) = \ng 6 \\ \ng 2 - (\ng 7) &= \ng 2 + 7 = 5 \end{aligned}\]

Subtracting a positive number moves you to the left. Here is \(4 - 10\):

${fig({
  kind: "numberLine",
  alt: "A number line. The start is at 4, and the end is 10 units to the left, at ⁻6.",
  min: -8,
  max: 6,
  ranges: [{ from: -6, to: 4 }],
  points: [{ at: 4, label: "start" }, { at: -6, label: "end", color: 2 }],
})}

**Fractions and decimals** follow the same rules. Fractions need a common denominator first:

\[\ng \tfrac{1}{2} + \tfrac{1}{3} = \ng \tfrac{3}{6} + \tfrac{2}{6} = \ng \tfrac{1}{6}\]

**The distance** between two numbers on a number line is the absolute value of their difference. The distance between \(\ng 3\) and 5 is:

\[\lvert \ng 3 - 5 \rvert = \lvert \ng 8 \rvert = 8\]

You can count it: 3 units from \(\ng 3\) to 0, and 5 more units from 0 to 5.

${fig({
  kind: "numberLine",
  alt: "A number line with the part from ⁻3 to 5 marked. It is 8 units long.",
  min: -5,
  max: 7,
  ranges: [{ from: -3, to: 5 }],
})}

Either order works, because \(\lvert 5 - (\ng 3) \rvert = 8\) too. A distance is never negative.

**Marks between whole numbers** are for fractions. Count the equal parts from one whole number to the next. If there are 4 equal parts, each one is \(\tfrac14\). The first mark to the **left** of \(\ng 2\) is then \(\ng 2\tfrac14\).
`,
    check: {
      type: "mc",
      prompt: md`What is the value of \(\ng 2 - 5\)?`,
      choices: [md`\(\ng 7\)`, md`\(\ng 3\)`, md`3`, md`7`],
      answer: "A",
      explanation: md`Add the opposite: \(\ng 2 + (\ng 5)\). The signs are the same, so add the sizes and keep the sign: \(\ng 7\).`,
      distractorNotes: {
        B: md`This starts at 2 instead of \(\ng 2\): \(2 - 5 = \ng 3\).`,
        C: md`This **adds** 5: \(\ng 2 + 5 = 3\).`,
        D: md`The size is right, but both numbers being added are negative, so the answer is negative.`,
      },
    },
    practice: {
      questions: addingAndSubtracting,
      generators: [addSubtractIntegers, addSubtractFractions, distanceOnNumberLine],
      quiz: ns1(...all20),
    },
  },
  {
    id: "multiplying-and-dividing",
    title: "Multiplying and dividing with negatives",
    body: md`
Multiply or divide the sizes, then choose the sign. The same rule works for both operations:

| Signs | Answer | Examples |
|---|---|---|
| same | positive | \((\ng 4)(\ng 3) = 12\) and \(\ng 12 \div (\ng 3) = 4\) |
| different | negative | \((\ng 4)(3) = \ng 12\) and \(12 \div (\ng 3) = \ng 4\) |

With **more than two factors**, count the negatives. An even number of negatives gives a positive product. An odd number gives a negative product. (If a factor is 0, the product is 0.)

**Fractions:** to divide, multiply by the **reciprocal** of the second fraction. Change mixed numbers to fractions first.

\[\ng \tfrac{2}{3} \div \tfrac{4}{5} = \ng \tfrac{2}{3} \cdot \tfrac{5}{4} = \ng \tfrac{10}{12} = \ng \tfrac{5}{6}\]

**The negative sign in a fraction** can go in three places, and the value is the same:

\[\ng \tfrac{3}{4} = \tfrac{\ng 3}{4} = \tfrac{3}{\ng 4}\]

**To change a fraction to a decimal**, divide the top by the bottom.

- \(\tfrac{5}{8} = 5 \div 8 = 0.625\). The division ends, so this decimal **terminates**.
- \(\tfrac{2}{11} = 2 \div 11 = 0.181818\ldots = 0.\overline{18}\). The remainders loop forever, so this decimal **repeats**. The bar goes over only the digits that repeat.

**Tip:** simplify the fraction. If the only prime factors of the bottom number are 2s and 5s, the decimal terminates. If there is any other prime factor, the decimal repeats.

**Zero:** \(0 \div 5 = 0\), but \(5 \div 0\) is **undefined**. No number times 0 equals 5.
`,
    check: {
      type: "mc",
      prompt: md`What is the value of \(\ng 20 \div (\ng 4)\)?`,
      choices: [md`\(\ng 24\)`, md`\(\ng 16\)`, md`\(\ng 5\)`, md`5`],
      answer: "D",
      explanation: md`\(20 \div 4 = 5\). The signs are the same, so the answer is positive.`,
      distractorNotes: {
        A: md`This **adds** the two numbers. Divide instead.`,
        B: md`This **subtracts**: \(\ng 20 - (\ng 4) = \ng 16\). Divide instead.`,
        C: md`A negative divided by a negative is positive.`,
      },
    },
    practice: {
      questions: multiplyingAndDividing,
      generators: [multiplyDivideSigns, multiplyDivideFractions, fractionToDecimal],
      quiz: [...ns2(...all20), ...ns3(3, 5, 6)],
    },
  },
  {
    id: "all-four-operations",
    title: "Solving problems with all four operations",
    body: md`
When a problem mixes operations, the **order** matters:

1. Work inside parentheses.
2. Multiply and divide, from left to right.
3. Add and subtract, from left to right.

\[\begin{aligned} \ng 6 + 4(\ng 2.5 + 1) &= \ng 6 + 4(\ng 1.5) \\ &= \ng 6 + (\ng 6) \\ &= \ng 12 \end{aligned}\]

**In a story**, decide what 0 means and which direction is negative. Dropping, spending, owing, and going below sea level are often negative.

> A seal is at an elevation of \(\ng 4\) meters. It swims down 1.5 meters each second for 6 seconds. What is its new elevation?

1. The change each second is \(\ng 1.5\) meters.
2. The change in 6 seconds is \(6(\ng 1.5) = \ng 9\) meters.
3. The new elevation is \(\ng 4 + (\ng 9) = \ng 13\) meters.

**The mean** of a list is the sum divided by how many numbers there are. The mean of \(\ng 5\), 2, and \(\ng 3\) is:

\[\frac{\ng 5 + 2 + (\ng 3)}{3} = \frac{\ng 6}{3} = \ng 2\]

**Before you finish**, check that the answer makes sense. The seal swam down, so its elevation should be less than \(\ng 4\). ✓
`,
    check: {
      type: "numeric",
      prompt: md`What is the value of \(10 + 3(\ng 6)\)?`,
      answer: "-8",
      explanation: md`Multiply first: \(3(\ng 6) = \ng 18\). Then add: \(10 + (\ng 18) = \ng 8\).`,
    },
    practice: {
      questions: realWorld,
      generators: [orderOfOperations, changeStory, meanOfSigned],
      quiz: ns3(1, 2, 4, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20),
    },
  },
];
