import type { LessonCard } from "../../engine/types";
import { md } from "../helpers";
import {
  chainedRatio,
  findOriginal,
  percentChange,
  percentError,
  percentMoney,
  shareInRatio,
  simpleInterest,
} from "./generators";
import { percentChanges, percentsOfMoney, ratios } from "./lesson-questions";

/** "7.RP.3-01" and so on. */
const rp3 = (...ns: number[]) => ns.map((n) => `7.RP.3-${String(n).padStart(2, "0")}`);

export const cards: LessonCard[] = [
  {
    id: "scaling-and-chaining-ratios",
    title: "Scaling and chaining ratios",
    body: md`
A ratio describes one **group**. To scale it up or down, find how many groups you have.

> A salad has 2 radishes for every 5 carrots. How many radishes go with 30 carrots?

\(30 \div 5 = 6\) groups, so \(6 \times 2 = 12\) radishes.

**If you know the total,** add the parts to get the size of one group.

> The ratio of adults to children on a bus is 2 to 7. There are 45 people. How many are children?

One group is \(2 + 7 = 9\) people. \(45 \div 9 = 5\) groups, so \(5 \times 7 = 35\) children.

**Chained ratios** share a middle item. Find the middle item first, then use the other ratio.

> For every 3 drums, there are 4 flutes. For every 6 flutes, there are 5 horns. There are 20 horns. How many drums are there?

1. Horns to flutes: \(20 \div 5 = 4\) groups, and \(4 \times 6 = 24\) flutes.
2. Flutes to drums: \(24 \div 4 = 6\) groups, and \(6 \times 3 = 18\) drums.

**To write one ratio for the whole chain,** make the middle numbers match. The flutes are 4 and 6, so scale both to 12:

| | Drums | Flutes | Horns |
|---|---|---|---|
| 3 to 4, times 3 | 9 | 12 | |
| 6 to 5, times 2 | | 12 | 10 |
| Together | 9 | 12 | 10 |

So the ratio of drums to horns is 9 to 10. It is **not** 3 to 5.
`,
    check: {
      type: "numeric",
      prompt: md`A punch recipe uses 2 cups of juice for every 3 cups of seltzer. How many cups of juice go with 12 cups of seltzer?`,
      unit: "cups",
      answer: "8",
      explanation: md`\(12 \div 3 = 4\) groups, and \(4 \times 2 = 8\) cups of juice.`,
    },
    practice: {
      questions: ratios,
      generators: [shareInRatio, chainedRatio],
      quiz: rp3(2, 7, 8, 18, 19),
    },
  },
  {
    id: "percents-and-money",
    title: "Percents and money",
    body: md`
"Percent of" means multiply. 6% of $50 is \(0.06 \times 50 = 3\) dollars. The words tell you what to do with that amount:

| Word | What it means | Example with $50 | Multiply by |
|---|---|---|---|
| Tax, 6% | added to the price | $53 | 1.06 |
| Tip, 20% | added to the bill | $60 | 1.20 |
| Markup, 40% | added to what the store paid | $70 | 1.40 |
| Discount, 30% | taken off the price | $35 | 0.70 |
| Commission, 5% | a worker's share of the sales | $2.50 | 0.05 |

**The one-step way:** adding 6% leaves you with 100% + 6% = 106%, so multiply by 1.06. Taking off 30% leaves 100% − 30% = 70%, so multiply by 0.70.

**One percent after another.** Do the steps in order. A $50 item marked up 40% costs $70. If it then goes on sale for 10% off, the 10% comes off the **$70**: \(70 \times 0.90 = 63\).

**Simple interest** is money an account earns each year on the starting amount, called the **principal**:

\[\text{interest} = \text{principal} \times \text{rate} \times \text{years}\]

$400 at 3% for 5 years earns \(400 \times 0.03 \times 5 = 60\) dollars, so the account has $460. To find a missing rate, work backward: \(60 \div 5 = 12\) dollars each year, and \(12 \div 400 = 0.03 = 3\%\).

**Working backward to the original price.** After 20% off, a game costs $36. That's 80% of the original price, so **divide**: \(36 \div 0.80 = 45\) dollars. Don't add 20% of $36. The 20% was taken from the original price.
`,
    check: {
      type: "numeric",
      prompt: md`A kite costs $24. It is on sale for 25% off. What is the sale price, in dollars?`,
      unit: "dollars",
      answer: "18",
      explanation: md`25% off means you pay 75%: \(24 \times 0.75 = 18\). Or: the discount is \(24 \times 0.25 = 6\), and \(24 - 6 = 18\).`,
    },
    practice: {
      questions: percentsOfMoney,
      generators: [percentMoney, simpleInterest, findOriginal],
      quiz: rp3(1, 3, 4, 6, 9, 10, 14, 15, 16, 17, 20),
    },
  },
  {
    id: "percent-change-and-error",
    title: "Percent change and percent error",
    body: md`
**Percent change** compares how much something changed to where it **started**:

\[\text{percent change} = \frac{\text{amount of change}}{\text{starting amount}}\]

> A town had 80 streetlights. Now it has 92. What is the percent increase?

1. Change: \(92 - 80 = 12\).
2. Divide by the starting amount: \(12 \div 80 = 0.15 = 15\%\).

Always divide by the **starting** amount, not the new one. Going from 40 to 50 is a 25% increase \((10 \div 40)\). Going from 50 back to 40 is only a 20% decrease \((10 \div 50)\).

**Percent error** tells how far off an estimate is, compared to the **actual** amount:

\[\text{percent error} = \frac{\text{how far off}}{\text{actual amount}}\]

> Leo guesses that a pumpkin weighs 18 pounds. It really weighs 15 pounds.

He's off by \(18 - 15 = 3\) pounds, and \(3 \div 15 = 0.20 = 20\%\). A guess can be too high or too low, but percent error is never negative.

**Estimating.** If the numbers are messy, round them. From $19.80 to $24.95 is about 20 to 25, so the increase is about \(5 \div 20 = 25\%\).
`,
    check: {
      type: "numeric",
      prompt: md`A plant grew from 20 inches tall to 26 inches tall. What is the percent increase in its height?`,
      unit: "percent",
      answer: "30",
      explanation: md`The change is \(26 - 20 = 6\) inches. Divide by the starting height: \(6 \div 20 = 0.30 = 30\%\).`,
    },
    practice: {
      questions: percentChanges,
      generators: [percentChange, percentError],
      quiz: rp3(5, 11, 12, 13),
    },
  },
];
