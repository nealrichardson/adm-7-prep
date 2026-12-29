import type { LessonCard } from "../../engine/types";
import { fig } from "../../visuals/figure";
import { md } from "../helpers";
import {
  constantFromTable,
  equationFromTable,
  pointOnLine,
  unitRate,
  useUnitRate,
  whichIsProportional,
} from "./generators";
import { equationsAndPoints, proportionalTables, unitRates } from "./lesson-questions";

/** "7.RP.1-01" and so on. */
const rp1 = (...ns: number[]) => ns.map((n) => `7.RP.1-${String(n).padStart(2, "0")}`);
const rp2 = (...ns: number[]) => ns.map((n) => `7.RP.2-${String(n).padStart(2, "0")}`);

export const cards: LessonCard[] = [
  {
    id: "unit-rates",
    title: "Unit rates with fractions",
    body: md`
A **rate** compares two amounts with different units, like miles and hours. A **unit rate** tells you the amount for **one** of something: miles in 1 hour, or dollars for 1 pound.

To find a unit rate, divide. The unit after "per" goes on the bottom. This works even when both numbers are fractions.

> A turtle walks \(\tfrac{3}{10}\) mile in \(\tfrac{3}{4}\) hour. What is its speed in miles **per hour**?

\[\frac{\text{miles}}{\text{hours}} = \tfrac{3}{10} \div \tfrac{3}{4} = \tfrac{3}{10} \times \tfrac{4}{3} = \tfrac{12}{30} = \tfrac{2}{5}\]

The turtle walks \(\tfrac25\) mile per hour. Remember: to divide by a fraction, multiply by its **reciprocal** (flip it).

**Using the rate.** Once you know the rate for 1 hour, multiply to get any number of hours. In 5 hours, the turtle walks \(\tfrac25 \times 5 = 2\) miles.

**Which way do I divide?** Both ways give a real rate, but they answer different questions:
- miles ÷ hours = miles in 1 hour
- hours ÷ miles = hours for 1 mile

**Mixed numbers:** change them to improper fractions first. \(2\tfrac12 = \tfrac52\).
`,
    check: {
      type: "mc",
      prompt: md`A sprinkler uses \(\tfrac{5}{6}\) gallon of water in \(\tfrac{1}{3}\) minute. How many gallons does it use per minute?`,
      choices: [md`\(\tfrac{5}{18}\) gallon`, md`\(\tfrac{2}{5}\) gallon`, md`\(\tfrac{1}{2}\) gallon`, md`\(2\tfrac{1}{2}\) gallons`],
      answer: "D",
      explanation: md`Divide gallons by minutes: \(\tfrac56 \div \tfrac13 = \tfrac56 \times 3 = \tfrac{15}{6} = 2\tfrac12\) gallons per minute.`,
      distractorNotes: {
        A: md`This multiplies \(\tfrac56 \times \tfrac13\). To find the amount for 1 minute, divide.`,
        B: md`This divides minutes by gallons. It is the number of minutes for 1 gallon.`,
        C: md`This subtracts \(\tfrac56 - \tfrac13\). To find a unit rate, divide.`,
      },
    },
    practice: {
      questions: unitRates,
      generators: [unitRate, useUnitRate],
      quiz: rp1(...Array.from({ length: 20 }, (_, i) => i + 1)),
    },
  },
  {
    id: "proportional-tables",
    title: "Is it proportional?",
    body: md`
Two amounts are **proportional** when one is always the **same number times** the other. To test a table, divide \(y\) by \(x\) in every column.

**Proportional:** beads and bracelets

| Bracelets, \(x\) | 2 | 3 | 5 |
|---|---|---|---|
| Beads, \(y\) | 36 | 54 | 90 |

\(36 \div 2 = 18\), \(54 \div 3 = 18\), and \(90 \div 5 = 18\). The ratio is always 18, so this is proportional. The number 18 is the **constant of proportionality**. It is also the unit rate: 18 beads per bracelet.

**Not proportional:** a skating rink that charges $6 to get in and $2 for each hour

| Hours, \(x\) | 1 | 2 | 4 |
|---|---|---|---|
| Cost, \(y\) | $8 | $10 | $14 |

\(8 \div 1 = 8\), but \(10 \div 2 = 5\). The ratios are different. The $6 fee breaks the pattern.

**Watch out:** "goes up by the same amount each time" isn't enough. The rink's cost goes up $2 every hour, and it still isn't proportional. The **ratio** has to stay the same.

**On a graph,** a proportional relationship is a straight line that goes through \((0, 0)\). The solid line is the rink with the $6 fee. The dashed line is a rink with no fee that charges $4 for each hour.

${fig({
  kind: "plane",
  alt: "Two straight lines. The solid line, labeled $6 fee, starts at (0, 6) and goes through (1, 8). The dashed line, labeled no fee, starts at (0, 0) and goes through (1, 4).",
  title: "Cost of Skating",
  x: [0, 5],
  y: [0, 20],
  step: [1, 2],
  xLabel: "Hours",
  yLabel: "Cost (dollars)",
  lines: [
    { through: [[0, 6], [4, 14]], ray: true },
    { through: [[0, 0], [4, 16]], ray: true, dashed: true, color: 2 },
  ],
  points: [{ at: [1, 8], label: "$6 fee", dir: "nw", color: 1 }, { at: [1, 4], label: "no fee", dir: "se", color: 2 }],
})}

Both lines are straight, but only the dashed one starts at \((0, 0)\). Only that rink's cost is proportional to the hours.

**Filling in a missing value.** Find the constant, then multiply. For 8 bracelets: \(18 \times 8 = 144\) beads.
`,
    check: {
      type: "numeric",
      prompt: md`The table shows a proportional relationship.

| \(x\) | 3 | 5 | 9 |
|---|---|---|---|
| \(y\) | 18 | 30 | 54 |

What is the constant of proportionality, \(\tfrac{y}{x}\)?`,
      answer: "6",
      explanation: md`Divide \(y\) by \(x\) in any column: \(18 \div 3 = 6\). Check the others: \(30 \div 5 = 6\) and \(54 \div 9 = 6\).`,
    },
    practice: {
      questions: proportionalTables,
      generators: [constantFromTable, whichIsProportional],
      quiz: rp2(2, 3, 9, 10, 18),
    },
  },
  {
    id: "equations-and-points",
    title: "Equations and points",
    body: md`
Every proportional relationship has an equation of the same form, where \(k\) is the constant of proportionality:

\[y = kx\]

> A bamboo plant grows 6 inches in 4 days, at a steady rate. Write an equation for its growth, \(y\) inches, in \(x\) days.

Find \(k = \tfrac{y}{x} = \tfrac{6}{4} = 1.5\). The equation is \(y = 1.5x\).

Now you can answer both kinds of questions:
- **Growth in 10 days?** \(y = 1.5 \times 10 = 15\) inches.
- **Days to grow 12 inches?** \(12 = 1.5x\), so \(x = 12 \div 1.5 = 8\) days.

**On a graph,** a proportional relationship is a straight line through \((0, 0)\). Each point \((x, y)\) tells part of the story:

${fig({
  kind: "plane",
  alt: "A straight line that starts at (0, 0) and goes through (1, 1.5) and (4, 6).",
  title: "Bamboo Growth",
  x: [0, 6],
  y: [0, 9],
  step: [1, 0.5],
  labelEvery: [1, 1],
  xLabel: "Time (days)",
  yLabel: "Growth (inches)",
  lines: [{ through: [[0, 0], [4, 6]], ray: true }],
  points: [{ at: [0, 0] }, { at: [1, 1.5], label: "(1, 1.5)", dir: "se" }, { at: [4, 6], label: "(4, 6)", dir: "se" }],
})}

| Point | What it means for the bamboo |
|---|---|
| \((0, 0)\) | In 0 days, it grows 0 inches. |
| \((1, 1.5)\) | In 1 day, it grows 1.5 inches. This is the **unit rate**. |
| \((4, 6)\) | In 4 days, it grows 6 inches. |

The point \((1, r)\) always shows the unit rate \(r\), because \(x\) is 1.

**Tip:** check your equation by putting in a pair you know. With \(x = 4\), \(1.5 \times 4 = 6\). ✓ If you had written \(x = 1.5y\) by mistake, the numbers wouldn't fit.
`,
    check: {
      type: "mc",
      prompt: md`A copy shop charges $8 for 5 color copies. The cost is proportional to the number of copies. Which equation represents the cost, \(c\), in dollars, of \(n\) copies?`,
      choices: [md`\(c = 0.625n\)`, md`\(c = 1.6n\)`, md`\(c = 8n\)`, md`\(c = n + 3\)`],
      answer: "B",
      explanation: md`The cost for each copy is \(8 \div 5 = 1.6\) dollars. So \(c = 1.6n\). Check: \(1.6 \times 5 = 8\). ✓`,
      distractorNotes: {
        A: md`This divides 5 by 8. That is the number of copies for $1, not the cost of 1 copy.`,
        C: md`$8 is the cost of 5 copies, not of each copy.`,
        D: md`This gives $8 for 5 copies, but it would charge $3 for 0 copies. Multiply by the unit rate instead.`,
      },
    },
    practice: {
      questions: equationsAndPoints,
      generators: [equationFromTable, pointOnLine],
      quiz: rp2(1, 4, 5, 6, 7, 8, 11, 12, 13, 14, 15, 16, 17, 19, 20),
    },
  },
];
