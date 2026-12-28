import type { LessonCard } from "../../engine/types";
import { md } from "../helpers";
import { mixedRules, powerOfPower, productOfPowers, quotientOfPowers, zeroNegative } from "./generators";
import { combining, dividing, multiplying, powersOfPowers, zeroAndNegative } from "./lesson-questions";

/** "8.EE.1-01" and so on. */
const ee1 = (...ns: number[]) => ns.map((n) => `8.EE.1-${String(n).padStart(2, "0")}`);

export const cards: LessonCard[] = [
  {
    id: "multiplying-powers",
    title: "Multiplying powers",
    body: md`
An **exponent** counts how many times a number is used as a factor:

\[5^4 = 5 \cdot 5 \cdot 5 \cdot 5\]

Here 5 is the **base** and 4 is the **exponent**. We call \(5^4\) a **power** of 5.

What happens when you multiply two powers of 5? Write out the factors and count them:

\[5^2 \cdot 5^4 = \underbrace{(5 \cdot 5)}_{2} \cdot \underbrace{(5 \cdot 5 \cdot 5 \cdot 5)}_{4} = 5^6\]

There are 2 fives and then 4 more fives. That makes \(2 + 4 = 6\) fives.

**Rule: to multiply powers with the same base, keep the base and add the exponents.**

- A number with no exponent has an exponent of 1. So \(5 \cdot 5^3 = 5^1 \cdot 5^3 = 5^4\).
- Sometimes you can make the bases match. Since \(9 = 3^2\), you can write \(9 \cdot 3^6 = 3^2 \cdot 3^6 = 3^8\).

**Watch out:**
- The base stays the same. \(5^2 \cdot 5^4\) is \(5^6\), not \(25^6\). You are counting fives, and each factor is still a 5.
- The bases must match. \(2^3 \cdot 5^4\) has no single base, so you can't add the exponents.
- The rule is for **multiplying**. It doesn't work for \(5^2 + 5^4\), which is \(25 + 625 = 650\).
`,
    check: {
      type: "numeric",
      prompt: md`The expression \(4^2 \cdot 4^6\) can be written in the form \(4^n\). What is the value of \(n\)?`,
      answer: "8",
      explanation: md`There are 2 fours and then 6 more fours: \(4^2 \cdot 4^6 = 4^{2 + 6} = 4^8\). So \(n = 8\).`,
    },
    practice: {
      questions: multiplying,
      generators: [productOfPowers],
      quiz: ee1(1, 2, 3, 4),
    },
  },
  {
    id: "dividing-powers",
    title: "Dividing powers",
    body: md`
Write a division of powers as a fraction, and write out the factors:

\[\frac{7^5}{7^2} = \frac{7 \cdot 7 \cdot 7 \cdot 7 \cdot 7}{7 \cdot 7}\]

Each 7 on the bottom cancels one 7 on the top, because \(\tfrac77 = 1\). Two sevens cancel, so \(5 - 2 = 3\) sevens are left on top:

\[\frac{7^5}{7^2} = 7^{5 - 2} = 7^3\]

**Rule: to divide powers with the same base, keep the base and subtract the exponents.** Take the top exponent minus the bottom exponent.

**Example with two rules.** Simplify the bottom first, then divide:

\[\frac{2^9}{2^3 \cdot 2^4} = \frac{2^9}{2^7} = 2^2 = 4\]

**Watch out:**
- Subtract the exponents. Don't divide them. \(\dfrac{7^8}{7^2}\) is \(7^6\), not \(7^4\).
- The base stays. \(\dfrac{7^5}{7^2}\) is \(7^3\), not \(1^3\). The sevens that are left over are still sevens.
`,
    check: {
      type: "numeric",
      prompt: md`The expression \(\dfrac{5^8}{5^2}\) can be written in the form \(5^n\). What is the value of \(n\)?`,
      answer: "6",
      explanation: md`Two of the 8 fives on top cancel: \(\dfrac{5^8}{5^2} = 5^{8 - 2} = 5^6\). So \(n = 6\).`,
    },
    practice: {
      questions: dividing,
      generators: [quotientOfPowers],
      quiz: ee1(5, 6, 7, 8),
    },
  },
  {
    id: "powers-of-powers",
    title: "A power raised to a power",
    body: md`
What does \((2^3)^4\) mean? The exponent 4 says to use \(2^3\) as a factor 4 times:

\[(2^3)^4 = 2^3 \cdot 2^3 \cdot 2^3 \cdot 2^3 = 2^{3+3+3+3} = 2^{12}\]

That's 4 groups of 3 twos, so there are \(3 \cdot 4 = 12\) twos.

**Rule: to raise a power to a power, keep the base and multiply the exponents.**

**Changing the base.** This rule lets you rewrite a number with a smaller base. Since \(8 = 2^3\):

\[8^5 = (2^3)^5 = 2^{15}\]

**A product or a fraction raised to a power.** The exponent goes to **every** part inside the parentheses:

\[\begin{aligned} (2 \cdot 7)^3 &= (2 \cdot 7)(2 \cdot 7)(2 \cdot 7) = 2^3 \cdot 7^3 \\ \left(\tfrac{2}{5}\right)^3 &= \tfrac{2}{5} \cdot \tfrac{2}{5} \cdot \tfrac{2}{5} = \tfrac{2^3}{5^3} = \tfrac{8}{125} \end{aligned}\]

**Add or multiply?** If you aren't sure, write it out:
- \(2^3 \cdot 2^4\) is 3 twos and then 4 more twos. **Add:** \(2^7\).
- \((2^3)^4\) is 4 groups of 3 twos. **Multiply:** \(2^{12}\).
`,
    check: {
      type: "mc",
      prompt: md`Which expression is equivalent to \((2^4)^3\)?`,
      choices: [md`\(2^7\)`, md`\(2^{12}\)`, md`\(2^{64}\)`, md`\(6^4\)`],
      answer: "B",
      explanation: md`\((2^4)^3 = 2^4 \cdot 2^4 \cdot 2^4\). That's 3 groups of 4 twos, so it equals \(2^{4 \cdot 3} = 2^{12}\).`,
      distractorNotes: {
        A: md`This adds the exponents. There are 3 **groups** of 4 twos, so multiply: \(4 \cdot 3 = 12\).`,
        C: md`This finds \(4^3 = 64\). Multiply the exponents instead: \(4 \cdot 3 = 12\).`,
        D: md`This multiplies the base by 3. The base stays 2.`,
      },
    },
    practice: {
      questions: powersOfPowers,
      generators: [powerOfPower],
      quiz: ee1(9, 10, 11, 12),
    },
  },
  {
    id: "zero-and-negative-exponents",
    title: "Zero and negative exponents",
    body: md`
You can't use 2 as a factor "zero times" or "negative three times." So what could \(2^0\) and \(2^{\ng 3}\) mean? Follow the pattern:

| Power | Value |
|---|---|
| \(2^3\) | 8 |
| \(2^2\) | 4 |
| \(2^1\) | 2 |
| \(2^0\) | 1 |
| \(2^{\ng 1}\) | \(\tfrac12\) |
| \(2^{\ng 2}\) | \(\tfrac14\) |
| \(2^{\ng 3}\) | \(\tfrac18\) |

Each time the exponent goes down by 1, the value is **divided by 2**. Keep going past \(2^1\) and you get 1, then fractions.

The division rule agrees:

- \(\dfrac{2^3}{2^3} = 2^{3 - 3} = 2^0\). Any number (except 0) divided by itself is 1, so \(2^0 = 1\).
- \(\dfrac{2^2}{2^5} = 2^{2 - 5} = 2^{\ng 3}\). Write out the factors: \(\dfrac{2 \cdot 2}{2 \cdot 2 \cdot 2 \cdot 2 \cdot 2} = \dfrac{1}{2^3}\). So \(2^{\ng 3} = \dfrac{1}{2^3}\).

**Rules** (the base can't be 0):
- **Zero exponent:** the value is 1. For example, \(9^0 = 1\).
- **Negative exponent:** write 1 over the power with the positive exponent. For example, \(5^{\ng 2} = \dfrac{1}{5^2} = \dfrac{1}{25}\).

**Watch out:**
- A negative exponent does **not** make the value negative. \(5^{\ng 2}\) is a small positive number.
- A zero exponent does **not** make the value 0.
`,
    check: {
      type: "numeric",
      prompt: md`What is the value of \(4^{\ng 2}\)?`,
      answer: "1/16",
      explanation: md`A negative exponent means 1 over the power: \(4^{\ng 2} = \dfrac{1}{4^2} = \dfrac{1}{16}\).`,
    },
    practice: {
      questions: zeroAndNegative,
      generators: [zeroNegative],
      quiz: ee1(13, 14, 15, 16),
    },
  },
  {
    id: "putting-the-rules-together",
    title: "Putting the rules together",
    body: md`
The rules you know also work when the exponents are zero or negative. The base stays the same every time:

| When you… | the exponents are… | Example |
|---|---|---|
| multiply powers | added | \(3^{\ng 2} \cdot 3^7 = 3^{\ng 2 + 7} = 3^5\) |
| divide powers | subtracted | \(\dfrac{3^4}{3^{\ng 2}} = 3^{4 - (\ng 2)} = 3^6\) |
| raise a power to a power | multiplied | \((3^{\ng 2})^4 = 3^{\ng 2 \cdot 4} = 3^{\ng 8}\) |

**Why does \(3^{\ng 2} \cdot 3^7\) lose two threes?** Since \(3^{\ng 2} = \dfrac{1}{3^2}\), you are really dividing \(3^7\) by \(3^2\). Two threes cancel.

**Longer problems.** Work inside parentheses first, then go one rule at a time:

\[\frac{(2^3)^2 \cdot 2^{\ng 1}}{2^8} = \frac{2^6 \cdot 2^{\ng 1}}{2^8} = \frac{2^5}{2^8} = 2^{\ng 3} = \frac{1}{8}\]

**Tips:**
- Be careful when you subtract a negative. \(4 - (\ng 2)\) means \(4 + 2\).
- Answers can be written in more than one way. \(2^{\ng 3}\), \(\dfrac{1}{2^3}\), and \(\dfrac18\) are all equal.
`,
    check: {
      type: "numeric",
      prompt: md`The expression \(6^{\ng 3} \cdot 6^8\) can be written in the form \(6^n\). What is the value of \(n\)?`,
      answer: "5",
      explanation: md`Multiplying powers means adding the exponents: \(\ng 3 + 8 = 5\). So the expression is \(6^5\), and \(n = 5\).`,
    },
    practice: {
      questions: combining,
      generators: [mixedRules],
      quiz: ee1(17, 18, 19, 20),
    },
  },
];
