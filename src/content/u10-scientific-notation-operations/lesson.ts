import type { LessonCard } from "../../engine/types";
import { md } from "../helpers";
import { addSubtract, changeUnits, divide, multiply, readCalculator } from "./generators";
import { adding, calculators, dividing, multiplying } from "./lesson-questions";

/** "8.EE.4-01" and so on. */
const ee4 = (...ns: number[]) => ns.map((n) => `8.EE.4-${String(n).padStart(2, "0")}`);

export const cards: LessonCard[] = [
  {
    id: "multiplying",
    title: "Multiplying in scientific notation",
    body: md`
A number in scientific notation has two parts: a **coefficient** (at least 1 and less than 10) and a **power of 10**.

You can multiply in any order, so multiply the coefficients together and the powers of 10 together. When you multiply powers of 10, **add** the exponents:

\[\begin{aligned} (2 \times 10^3)(4 \times 10^6) &= (2 \cdot 4) \times (10^3 \cdot 10^6) \\ &= 8 \times 10^9 \end{aligned}\]

**Check the coefficient at the end.** Sometimes it comes out to 10 or more:

\[(6 \times 10^4)(7 \times 10^2) = 42 \times 10^6\]

42 is too big to be a coefficient. Write it as \(4.2 \times 10^1\). The extra 10 joins the power of 10:

\[42 \times 10^6 = 4.2 \times 10^1 \times 10^6 = 4.2 \times 10^7\]

**When one number is in standard form** (the everyday way, like 30,000), rewrite it first:

\[30{,}000 \times (2 \times 10^{\ng 7}) = (3 \times 10^4)(2 \times 10^{\ng 7}) = 6 \times 10^{\ng 3}\]
`,
    check: {
      type: "mc",
      prompt: md`Which expression is equivalent to \((2 \times 10^3)(4 \times 10^5)\)?`,
      choices: [md`\(8 \times 10^2\)`, md`\(6 \times 10^8\)`, md`\(8 \times 10^8\)`, md`\(8 \times 10^{15}\)`],
      answer: "C",
      explanation: md`Multiply the coefficients: \(2 \cdot 4 = 8\). Add the exponents: \(3 + 5 = 8\). So the product is \(8 \times 10^8\).`,
      distractorNotes: {
        A: md`This subtracts the exponents. When you multiply powers of 10, **add** the exponents.`,
        B: md`This adds the coefficients. Multiply them: \(2 \cdot 4 = 8\).`,
        D: md`This multiplies the exponents. Add them instead: \(3 + 5 = 8\).`,
      },
    },
    practice: {
      questions: multiplying,
      generators: [multiply],
      quiz: ee4(1, 2, 3, 4, 6),
    },
  },
  {
    id: "dividing",
    title: "Dividing in scientific notation",
    body: md`
Division works the same way. Divide the coefficients, and **subtract** the exponents:

\[\frac{8 \times 10^7}{2 \times 10^3} = \frac{8}{2} \times \frac{10^7}{10^3} = 4 \times 10^4\]

**Check the coefficient at the end.** This time it may come out to less than 1:

\[\frac{3 \times 10^9}{5 \times 10^2} = 0.6 \times 10^7\]

0.6 is too small to be a coefficient. Write it as \(6 \times 10^{\ng 1}\):

\[0.6 \times 10^7 = 6 \times 10^{\ng 1} \times 10^7 = 6 \times 10^6\]

**Watch for negative exponents.** Subtracting a negative is adding:

\[\frac{8 \times 10^4}{4 \times 10^{\ng 3}} = 2 \times 10^{4 - (\ng 3)} = 2 \times 10^7\]

**"How many times as large?"** and **"How many fit?"** are both division questions.
`,
    check: {
      type: "mc",
      prompt: md`Which expression is equivalent to \(\dfrac{6 \times 10^8}{3 \times 10^2}\)?`,
      choices: [md`\(2 \times 10^4\)`, md`\(2 \times 10^6\)`, md`\(3 \times 10^6\)`, md`\(2 \times 10^{10}\)`],
      answer: "B",
      explanation: md`Divide the coefficients: \(6 \div 3 = 2\). Subtract the exponents: \(8 - 2 = 6\). So the quotient is \(2 \times 10^6\).`,
      distractorNotes: {
        A: md`This divides the exponents. Subtract them instead: \(8 - 2 = 6\).`,
        C: md`This subtracts the coefficients. Divide them: \(6 \div 3 = 2\).`,
        D: md`This adds the exponents. When you divide powers of 10, **subtract** the exponents.`,
      },
    },
    practice: {
      questions: dividing,
      generators: [divide],
      quiz: ee4(7, 8, 9, 10, 11, 12),
    },
  },
  {
    id: "adding-and-subtracting",
    title: "Adding and subtracting: match the powers",
    body: md`
3 million + 4 million = 7 million. You add the 3 and the 4, and it's still millions. Scientific notation works the same way when the powers of 10 **match**:

\[(3 \times 10^6) + (4 \times 10^6) = 7 \times 10^6\]

**If the powers don't match, make them match first.** It's easiest to change the number with the ***smaller*** power:

> Add \((5 \times 10^6) + (2 \times 10^5)\).

1. Rewrite \(2 \times 10^5\) with \(10^6\). The power gets 10 times as large, so the coefficient gets 10 times as small: \(2 \times 10^5 = 0.2 \times 10^6\).
2. Add the coefficients: \(5 + 0.2 = 5.2\).
3. Keep the power: \(5.2 \times 10^6\).

Check in standard form: \(5{,}000{,}000 + 200{,}000 = 5{,}200{,}000\). ✓

Subtracting works the same way:

\[(4 \times 10^{\ng 2}) - (3 \times 10^{\ng 3}) = (4 - 0.3) \times 10^{\ng 2} = 3.7 \times 10^{\ng 2}\]

**Careful:** you add or subtract the exponents only when you **multiply** or **divide**. When you add numbers, the power stays the same.
`,
    check: {
      type: "mc",
      prompt: md`Which expression is equivalent to \((5 \times 10^4) + (3 \times 10^3)\)?`,
      choices: [md`\(8 \times 10^3\)`, md`\(5.3 \times 10^4\)`, md`\(8 \times 10^4\)`, md`\(8 \times 10^7\)`],
      answer: "B",
      explanation: md`Match the powers: \(3 \times 10^3 = 0.3 \times 10^4\). Then \(5 + 0.3 = 5.3\), so the sum is \(5.3 \times 10^4\). Check: \(50{,}000 + 3{,}000 = 53{,}000\). ✓`,
      distractorNotes: {
        A: md`This adds 5 and 3, but the powers of 10 don't match yet. \(5 \times 10^4\) alone is already more than this.`,
        C: md`This adds 5 and 3, but the powers of 10 don't match yet. Rewrite \(3 \times 10^3\) as \(0.3 \times 10^4\) first.`,
        D: md`This adds the exponents. That's the rule for **multiplying**.`,
      },
    },
    practice: {
      questions: adding,
      generators: [addSubtract],
      quiz: ee4(13, 14, 15, 16, 17),
    },
  },
  {
    id: "calculators-and-units",
    title: "Calculator displays and sensible units",
    body: md`
**Reading a calculator.** When an answer is very large or very small, many calculators switch to scientific notation. There's no room for "× 10," so they show an **E**. The number after the E is the exponent on 10.

| Display | Meaning | Standard form |
|---|---|---|
| 5.8E6 | \(5.8 \times 10^6\) | 5,800,000 |
| 5.8E⁻4 | \(5.8 \times 10^{\ng 4}\) | 0.00058 |

E does **not** mean "raise 5.8 to a power." It means "times 10 to this power."

**Choosing a unit.** A good unit gives a number that's easy to picture. The distance from Raleigh to Asheville is about \(4 \times 10^8\) millimeters. That's true, but nobody says it! In kilometers it's about 400.

To change units, use how many small units make one large unit. Here, 1 kilometer = \(10^6\) millimeters.

- Small unit → large unit: **divide**. You need fewer of the large unit.
- Large unit → small unit: **multiply**. You need more of the small unit.

\[\frac{4 \times 10^8}{10^6} = 4 \times 10^2 = 400 \text{ kilometers}\]
`,
    check: {
      type: "numeric",
      prompt: md`A calculator shows 7.1E5. What number is this in standard form?`,
      answer: "710000",
      explanation: md`E5 means "times \(10^5\)." Move the decimal point 5 places to the right: \(7.1 \times 10^5 = 710{,}000\).`,
    },
    practice: {
      questions: calculators,
      generators: [readCalculator, changeUnits],
      quiz: ee4(5, 18, 19, 20),
    },
  },
];
