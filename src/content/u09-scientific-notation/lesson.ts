import type { LessonCard } from "../../engine/types";
import { md } from "../helpers";
import { estimate, largeNumbers, smallNumbers, timesAsMuch } from "./generators";
import { comparing, estimating, large, small } from "./lesson-questions";

/** "8.EE.3-01" and so on. */
const ee3 = (...ns: number[]) => ns.map((n) => `8.EE.3-${String(n).padStart(2, "0")}`);

export const cards: LessonCard[] = [
  {
    id: "large-numbers",
    title: "Large numbers and powers of 10",
    body: md`
Very large numbers have a lot of zeros, and zeros are easy to miscount. **Powers of 10** make them shorter to write.

| Power of 10 | Standard form | Name |
|---|---|---|
| \(10^3\) | 1,000 | thousand |
| \(10^6\) | 1,000,000 | million |
| \(10^9\) | 1,000,000,000 | billion |

The exponent tells you how many zeros come after the 1.

**From a power of 10 to standard form.** \(4 \times 10^5\) means \(4 \times 100{,}000\), which is 400,000. That's a 4 with 5 zeros after it.

**From standard form to a power of 10.** For 80,000, count the zeros after the 8. There are 4, so \(80{,}000 = 8 \times 10^4\).

A number written this way, as a single digit (1 to 9) times a power of 10, is in **scientific notation**. (Later you'll see decimals in front too, like \(4.5 \times 10^5\).)

**Watch out:** count only the zeros **after** the first digit. 80,000 has 5 digits in all, but the exponent is 4.
`,
    check: {
      type: "mc",
      prompt: md`Which expression is equal to 600,000?`,
      choices: [md`\(6 \times 10^4\)`, md`\(6 \times 10^5\)`, md`\(5 \times 10^6\)`, md`\(6 \times 10^6\)`],
      answer: "B",
      explanation: md`There are 5 zeros after the 6, so \(600{,}000 = 6 \times 10^5\).`,
      distractorNotes: {
        A: md`This is only 60,000. Count the zeros again: there are 5.`,
        C: md`This switches the 5 and the 6. The first digit goes in front, and the number of zeros is the exponent.`,
        D: md`This counts all 6 digits. Count only the 5 zeros after the 6.`,
      },
    },
    practice: {
      questions: large,
      generators: [largeNumbers],
      quiz: ee3(1, 2, 14, 15),
    },
  },
  {
    id: "small-numbers",
    title: "Small numbers and negative exponents",
    body: md`
A **negative exponent** on 10 means divide by 10 that many times. It makes a small number.

| Power of 10 | Fraction | Decimal |
|---|---|---|
| \(10^{\ng 1}\) | \(\tfrac{1}{10}\) | 0.1 |
| \(10^{\ng 2}\) | \(\tfrac{1}{100}\) | 0.01 |
| \(10^{\ng 3}\) | \(\tfrac{1}{1{,}000}\) | 0.001 |

**From a power of 10 to standard form.** In \(6 \times 10^{\ng 4}\), the 6 goes 4 places after the decimal point:

\[6 \times 10^{\ng 4} = 0.0006\]

**From standard form to a power of 10.** In 0.00002, the 2 is 5 places after the decimal point:

\[0.00002 = 2 \times 10^{\ng 5}\]

**Watch out:**
- Count the place where the digit is, not just the zeros. 0.00002 has 4 zeros after the decimal point, but the 2 is in the **5th** place.
- A negative exponent does **not** make a negative number. \(6 \times 10^{\ng 4}\) is small, but it's greater than 0.
`,
    check: {
      type: "numeric",
      prompt: md`What is \(4 \times 10^{\ng 3}\) written in standard form?`,
      answer: "0.004",
      explanation: md`The exponent is \(\ng 3\), so the 4 goes 3 places after the decimal point: 0.004.`,
    },
    practice: {
      questions: small,
      generators: [smallNumbers],
      quiz: ee3(3, 4, 13, 18),
    },
  },
  {
    id: "estimating",
    title: "Estimating with one digit",
    body: md`
Real numbers usually aren't as neat as 400,000. When you only need to know **about** how big a number is, round it so that every digit after the first one is 0. Then write it as a single digit times a power of 10.

> The Sun is about 92,960,000 miles from Earth. Estimate this distance.

1. Look at the first two digits, 9 and 2. The 2 is less than 5, so the 9 stays.
2. The rounded number is 90,000,000.
3. There are 7 zeros after the 9, so the distance is about \(9 \times 10^7\) miles.

Small numbers work the same way. Skip the zeros at the front.

> Estimate 0.000367.

1. The first two digits after the zeros are 3 and 6. The 6 is 5 or more, so the 3 rounds up to 4.
2. The rounded number is 0.0004.
3. The 4 is 4 places after the decimal point, so the estimate is \(4 \times 10^{\ng 4}\).

**When a 9 rounds up,** you get 10, so the power of 10 goes up by 1. For example, 9,600 is about 10,000, which is \(1 \times 10^4\).
`,
    check: {
      type: "mc",
      prompt: md`Which is the ***best*** estimate of 6,120,000?`,
      choices: [md`\(6 \times 10^5\)`, md`\(6 \times 10^6\)`, md`\(7 \times 10^6\)`, md`\(6 \times 10^7\)`],
      answer: "B",
      explanation: md`The next digit after the 6 is 1, so the 6 stays. 6,120,000 is about 6,000,000, which is \(6 \times 10^6\).`,
      distractorNotes: {
        A: md`This is only 600,000. There are 6 digits after the first 6, so the exponent is 6.`,
        C: md`The next digit is 1, which is less than 5. The 6 doesn't round up.`,
        D: md`This counts all 7 digits. Count only the 6 digits after the first one.`,
      },
    },
    practice: {
      questions: estimating,
      generators: [estimate],
      quiz: ee3(7, 8, 9, 20),
    },
  },
  {
    id: "comparing",
    title: "How many times as much?",
    body: md`
**Which is greater?** Compare the exponents first. The number with the greater exponent is greater. If the exponents match, compare the digits.

- \(2 \times 10^7\) is greater than \(9 \times 10^5\), because 7 is greater than 5.
- \(3 \times 10^{\ng 2}\) is greater than \(8 \times 10^{\ng 6}\), because \(\ng 2\) is greater than \(\ng 6\).

**How many times as much?** Divide. Do the digits and the powers of 10 separately.

> \(9 \times 10^8\) is how many times as much as \(3 \times 10^6\)?

1. Divide the digits: \(9 \div 3 = 3\).
2. Subtract the exponents: \(8 - 6 = 2\).
3. The answer is \(3 \times 10^2 = 300\) times as much.

Sometimes the digits divide to a decimal. That's fine:

> \(1 \times 10^6\) is how many times as much as \(2 \times 10^3\)?

\(1 \div 2 = 0.5\), and \(6 - 3 = 3\). So the answer is \(0.5 \times 10^3 = 0.5 \times 1{,}000 = 500\).

**Working backwards.** If you know the larger number and how many times as much it is, divide to find the smaller one:

> \(3 \times 10^5\) is 6 times as much as a number. What is the number?

\(3 \div 6 = 0.5\), so the number is \(0.5 \times 10^5\). That's 50,000, or \(5 \times 10^4\). Check: \(6 \times 50{,}000 = 300{,}000\). ✓
`,
    check: {
      type: "numeric",
      prompt: md`\(6 \times 10^5\) is how many times as much as \(3 \times 10^2\)?`,
      answer: "2000",
      explanation: md`Divide the digits: \(6 \div 3 = 2\). Subtract the exponents: \(5 - 2 = 3\). So the answer is \(2 \times 10^3 = 2{,}000\).`,
    },
    practice: {
      questions: comparing,
      generators: [timesAsMuch],
      quiz: ee3(5, 6, 10, 11, 12, 16, 17, 19),
    },
  },
];
