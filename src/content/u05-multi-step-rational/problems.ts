import type { Problem } from "../../engine/types";
import { md } from "../helpers";

/** NC.7.EE.3: multi-step real-world and mathematical problems with rational numbers. */
export const problems: Problem[] = [
  {
    id: "7.EE.3-01",
    standard: "NC.7.EE.3",
    type: "numeric",
    calculator: false,
    difficulty: 1,
    prompt: md`What is the value of the expression \(\dfrac{3a - b}{2c}\) when \(a = 4\), \(b = \ng 6\), and \(c = 3\)?`,
    answer: "3",
    explanation: md`Substitute in parentheses: \(\dfrac{3(4) - (\ng 6)}{2(3)} = \dfrac{12 + 6}{6} = \dfrac{18}{6} = 3\).`,
  },
  {
    id: "7.EE.3-02",
    standard: "NC.7.EE.3",
    type: "mc",
    calculator: false,
    difficulty: 1,
    prompt: md`What is the value of \(5 - 3(y - 4)\) when \(y = \ng 2\)?`,
    choices: [md`23`, md`7`, md`\(\ng 12\)`, md`\(\ng 13\)`],
    answer: "A",
    explanation: md`Parentheses first: \(\ng 2 - 4 = \ng 6\). Multiply: \(3(\ng 6) = \ng 18\). Then \(5 - (\ng 18) = 5 + 18 = 23\).`,
    distractorNotes: {
      B: md`This ignores the parentheses: \(5 - 3(\ng 2) - 4\). Work inside the parentheses first.`,
      C: md`This subtracts \(5 - 3\) first. Multiplication comes before subtraction.`,
      D: md`Subtracting \(\ng 18\) means adding 18: \(5 + 18 = 23\).`,
    },
  },
  {
    id: "7.EE.3-03",
    standard: "NC.7.EE.3",
    type: "mc",
    calculator: true,
    difficulty: 1,
    prompt: md`Marcus buys these items.

- 3 shirts that cost $14.95 each
- 1 hat that costs $11.50

He pays with a $100 bill. How much change does he get back?`,
    choices: [md`$73.55`, md`$56.35`, md`$55.15`, md`$43.65`],
    answer: "D",
    explanation: md`Shirts: \(3 \times 14.95 = 44.85\). Total: \(44.85 + 11.50 = 56.35\). Change: \(100 - 56.35 = 43.65\).`,
    distractorNotes: {
      A: md`He bought **3** shirts: \(3 \times 14.95 = 44.85\), not 14.95.`,
      B: md`$56.35 is what he **spent**. The change is \(100 - 56.35\).`,
      C: md`Don't forget the hat: the total is \(44.85 + 11.50\).`,
    },
  },
  {
    id: "7.EE.3-04",
    standard: "NC.7.EE.3",
    type: "numeric",
    calculator: false,
    difficulty: 1,
    prompt: md`What is the value of the expression shown below?

\[\tfrac{2}{3} \cdot (\ng 9) + 4.5\]`,
    answer: "-1.5",
    explanation: md`\(\tfrac23 \cdot (\ng 9) = \ng 6\) (\(9 \div 3 = 3\), \(3 \times 2 = 6\), and a positive times a negative is negative). Then \(\ng 6 + 4.5 = \ng 1.5\).`,
  },
  {
    id: "7.EE.3-05",
    standard: "NC.7.EE.3",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`A recipe uses \(2\tfrac{3}{4}\) cups of flour for each batch. Nina has 10 cups of flour. How many ***full*** batches can she make?`,
    choices: [md`3 batches`, md`3.6 batches`, md`4 batches`, md`27 batches`],
    answer: "A",
    explanation: md`Divide: \(10 \div 2\tfrac34 = 10 \div \tfrac{11}{4} = \tfrac{40}{11} = 3\tfrac{7}{11}\). She has enough for 3 full batches but not a 4th. Check: 3 batches use \(8\tfrac14\) cups, and 4 batches would use 11 cups.`,
    distractorNotes: {
      B: md`About 3.6 batches is right, but the question asks for **full** batches.`,
      C: md`Rounding up to 4 would need \(4 \times 2.75 = 11\) cups, and she has only 10.`,
      D: md`This **multiplies**: \(10 \times 2.75 = 27.5\), or 27 full batches. To find how many batches fit, divide.`,
    },
  },
  {
    id: "7.EE.3-06",
    standard: "NC.7.EE.3",
    type: "mc",
    calculator: true,
    difficulty: 2,
    prompt: md`Tasha had some money.

- She spent \(\tfrac{1}{4}\) of the money on a book.
- She spent 30% of the money on lunch.
- She has $28.80 left.

How much money did Tasha start with?`,
    choices: [md`$12.96`, md`$38.40`, md`$52.36`, md`$64.00`],
    answer: "D",
    explanation: md`She spent \(\tfrac14 = 25\%\) and 30%, a total of 55%. So 45% is left, and 45% of the total is $28.80. The total is \(28.80 \div 0.45 = 64\). Check: \(\tfrac14\) of 64 is 16, 30% of 64 is 19.20, and \(64 - 16 - 19.20 = 28.80\). ✓`,
    distractorNotes: {
      A: md`This is 45% **of** $28.80. The $28.80 is 45% of the starting amount, so divide.`,
      B: md`This uses only the \(\tfrac14\) for the book and ignores lunch: \(28.80 \div 0.75\).`,
      C: md`This divides by 55%, the part she **spent**. The $28.80 is the 45% that's left.`,
    },
  },
  {
    id: "7.EE.3-07",
    standard: "NC.7.EE.3",
    type: "numeric",
    calculator: false,
    difficulty: 2,
    prompt: md`Devon's garden has an area of 48 square feet. He plants tomatoes in \(\tfrac{3}{8}\) of the garden. He divides the rest of the garden equally among 4 kinds of herbs. What is the area, in square feet, for each kind of herb?`,
    unit: "square feet",
    answer: "7.5",
    explanation: md`The part without tomatoes is \(1 - \tfrac38 = \tfrac58\) of the garden: \(\tfrac58 \times 48 = 30\) square feet. Divide by 4 kinds of herbs: \(30 \div 4 = 7.5\) square feet each.`,
  },
  {
    id: "7.EE.3-08",
    standard: "NC.7.EE.3",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`The temperature at 6 a.m. was ⁻4.5°F. By noon it had risen 12.75°F. By 9 p.m. it had dropped 10.5°F from the noon temperature. What was the temperature at 9 p.m.?`,
    choices: [md`⁻27.75°F`, md`⁻2.25°F`, md`2.25°F`, md`6.75°F`],
    answer: "B",
    explanation: md`\(\ng 4.5 + 12.75 = 8.25\). Then \(8.25 - 10.5 = \ng 2.25\). The temperature was ⁻2.25°F.`,
    distractorNotes: {
      A: md`The temperature **rose** 12.75°F, so add it.`,
      C: md`\(8.25 - 10.5\) is negative, because 10.5 is bigger than 8.25.`,
      D: md`The starting temperature was **negative** 4.5°F.`,
    },
  },
  {
    id: "7.EE.3-09",
    standard: "NC.7.EE.3",
    type: "mc",
    calculator: true,
    difficulty: 2,
    prompt: md`A bike costs $180. It is on sale for 15% off. Sales tax of 7% is added to the sale price. What is the total cost of the bike?`,
    choices: [md`$192.60`, md`$165.60`, md`$163.71`, md`$142.29`],
    answer: "C",
    explanation: md`Sale price: \(180 \times 0.85 = 153\). Add 7% tax: \(153 \times 1.07 = 163.71\).`,
    distractorNotes: {
      A: md`This adds tax but forgets the 15% discount.`,
      B: md`This combines the percents (15% − 7% = 8% off). The tax is figured on the **sale** price, so do the steps in order.`,
      D: md`The tax is **added**: multiply by 1.07, not 0.93.`,
    },
  },
  {
    id: "7.EE.3-10",
    standard: "NC.7.EE.3",
    type: "numeric",
    calculator: false,
    difficulty: 2,
    prompt: md`A board is \(8\tfrac{1}{2}\) feet long. Lin cuts off 3 pieces that are each \(1\tfrac{3}{4}\) feet long. How long, in feet, is the board that is left?`,
    unit: "feet",
    answer: "3 1/4",
    explanation: md`The 3 pieces: \(3 \times 1\tfrac34 = 3 \times \tfrac74 = \tfrac{21}{4} = 5\tfrac14\) feet. What's left: \(8\tfrac12 - 5\tfrac14 = 8\tfrac24 - 5\tfrac14 = 3\tfrac14\) feet.`,
  },
  {
    id: "7.EE.3-11",
    standard: "NC.7.EE.3",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`Which is the ***best*** estimate of the value of \(60.3 \div 5\tfrac{7}{8} + 14.9\)?`,
    choices: [md`375`, md`25`, md`10`, md`3`],
    answer: "B",
    explanation: md`Round to friendly numbers: \(60 \div 6 + 15 = 10 + 15 = 25\). (The exact value is about 25.2.)`,
    distractorNotes: {
      A: md`This multiplies 60 by 6 instead of dividing: \(360 + 15 = 375\).`,
      C: md`10 is the estimate for \(60.3 \div 5\tfrac78\). Don't forget to add about 15.`,
      D: md`This adds first: \(60 \div (6 + 15)\) is about 3. Division comes before addition.`,
    },
  },
  {
    id: "7.EE.3-12",
    standard: "NC.7.EE.3",
    type: "numeric",
    calculator: true,
    difficulty: 1,
    prompt: md`Avery earns $12.40 per hour at her job. She gets a 5% raise. What is her new pay per hour, in dollars?`,
    unit: "dollars",
    answer: "13.02",
    explanation: md`A 5% raise means she earns 105% of her old pay: \(12.40 \times 1.05 = 13.02\). Or: the raise is \(12.40 \times 0.05 = 0.62\), and \(12.40 + 0.62 = 13.02\).`,
  },
  {
    id: "7.EE.3-13",
    standard: "NC.7.EE.3",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`A water tank holds 120 gallons when it is full. Right now it is \(\tfrac{3}{8}\) full. Water is being added at a rate of 4.5 gallons per minute. How long will it take to fill the tank?`,
    choices: [md`\(337\tfrac12\) minutes`, md`\(26\tfrac23\) minutes`, md`\(16\tfrac23\) minutes`, md`10 minutes`],
    answer: "C",
    explanation: md`The tank already has \(\tfrac38 \times 120 = 45\) gallons, so it needs \(120 - 45 = 75\) more gallons. \(75 \div 4.5 = 16\tfrac23\) minutes.`,
    distractorNotes: {
      A: md`This **multiplies** \(75 \times 4.5\). Divide gallons by gallons per minute to get minutes.`,
      B: md`This is the time to fill an **empty** tank. The tank is already \(\tfrac38\) full.`,
      D: md`45 gallons is what's **already** in the tank. The tank still needs 75 gallons.`,
    },
  },
  {
    id: "7.EE.3-14",
    standard: "NC.7.EE.3",
    type: "numeric",
    calculator: false,
    difficulty: 2,
    prompt: md`What is the value of \(\tfrac{1}{2}m - \tfrac{3}{4}n\) when \(m = \ng 6\) and \(n = \ng 4\)?`,
    answer: "0",
    explanation: md`\(\tfrac12(\ng 6) = \ng 3\) and \(\tfrac34(\ng 4) = \ng 3\). So \(\ng 3 - (\ng 3) = \ng 3 + 3 = 0\).`,
  },
  {
    id: "7.EE.3-15",
    standard: "NC.7.EE.3",
    type: "mc",
    calculator: true,
    difficulty: 3,
    prompt: md`Ms. Okafor is buying supplies for the art club.

- She buys 4 paint sets that cost $11.75 each.
- She buys 3 packs of brushes that cost $4.29 each.
- She uses a coupon for 10% off the total.

She and 2 other teachers will split the final cost equally. How much will each teacher pay?`,
    choices: [md`$19.96`, md`$18.39`, md`$17.96`, md`$13.47`],
    answer: "C",
    explanation: md`Paint sets: \(4 \times 11.75 = 47.00\). Brushes: \(3 \times 4.29 = 12.87\). Total: \(59.87\). After the coupon: \(59.87 \times 0.9 = 53.883\). Split among **3** teachers: \(53.883 \div 3 \approx 17.96\).`,
    distractorNotes: {
      A: md`This forgets the 10% coupon.`,
      B: md`The coupon is for 10% off the **total**, not just the paint sets.`,
      D: md`Ms. Okafor and 2 others make **3** people, not 4.`,
    },
  },
  {
    id: "7.EE.3-16",
    standard: "NC.7.EE.3",
    type: "mc",
    calculator: true,
    difficulty: 2,
    prompt: md`A plumber charges $65 for a house call plus $48.50 for each hour of work. Her bill for one job was $234.75. How many hours did she work?`,
    choices: [md`6.2 hours`, md`4.8 hours`, md`3.6 hours`, md`3.5 hours`],
    answer: "D",
    explanation: md`Take away the house-call fee: \(234.75 - 65 = 169.75\). Divide by the hourly rate: \(169.75 \div 48.50 = 3.5\) hours. Check: \(65 + 48.50 \times 3.5 = 65 + 169.75 = 234.75\). ✓`,
    distractorNotes: {
      A: md`This **adds** the $65 fee. The fee is part of the bill, so subtract it first.`,
      B: md`This divides the whole bill by 48.50. Subtract the $65 fee first.`,
      C: md`This divides by the $65 fee. Each **hour** costs $48.50.`,
    },
  },
  {
    id: "7.EE.3-17",
    standard: "NC.7.EE.3",
    type: "numeric",
    calculator: true,
    difficulty: 3,
    prompt: md`A phone cost $240 last month. This month the price went up 15%. Next month the price will go down 15% from this month's price. What will the price be next month, in dollars?`,
    unit: "dollars",
    answer: "234.6",
    explanation: md`This month: \(240 \times 1.15 = 276\). Next month: \(276 \times 0.85 = 234.60\). It does **not** go back to $240, because the 15% decrease is taken from the bigger price, $276.`,
  },
  {
    id: "7.EE.3-18",
    standard: "NC.7.EE.3",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`A diver's position is \(\ng 18\tfrac{3}{4}\) feet, which means she is \(18\tfrac{3}{4}\) feet below the surface. She rises \(\tfrac{2}{5}\) of the way to the surface. What is her new position, in feet?`,
    choices: [md`\(\ng 26\tfrac14\) feet`, md`\(\ng 11\tfrac14\) feet`, md`\(\ng 7\tfrac12\) feet`, md`\(11\tfrac14\) feet`],
    answer: "B",
    explanation: md`The distance to the surface is \(18\tfrac34\) feet. She rises \(\tfrac25 \times 18\tfrac34 = \tfrac25 \times \tfrac{75}{4} = \tfrac{150}{20} = 7\tfrac12\) feet. New position: \(\ng 18\tfrac34 + 7\tfrac12 = \ng 11\tfrac14\) feet.`,
    distractorNotes: {
      A: md`She **rises**, so she moves toward 0, not deeper.`,
      C: md`\(7\tfrac12\) feet is how far she **rose**, not where she ends up.`,
      D: md`She is still below the surface, so her position is negative.`,
    },
  },
  {
    id: "7.EE.3-19",
    standard: "NC.7.EE.3",
    type: "mc",
    calculator: true,
    difficulty: 3,
    prompt: md`A school club held a movie night.

- The club sold 85 tickets for $6.50 each.
- It spent $1.25 per ticket on snacks.
- It paid $40 to rent a projector.

The club will donate \(\tfrac{3}{4}\) of its profit to an animal shelter. How much will the club donate?`,
    choices: [md`$414.38`, md`$334.69`, md`$304.69`, md`$101.56`],
    answer: "C",
    explanation: md`Money in: \(85 \times 6.50 = 552.50\). Costs: \(85 \times 1.25 = 106.25\), plus $40, for a total of \(146.25\). Profit: \(552.50 - 146.25 = 406.25\). Donation: \(\tfrac34 \times 406.25 \approx 304.69\).`,
    distractorNotes: {
      A: md`This takes \(\tfrac34\) of the ticket money without subtracting the costs. Profit = money in − costs.`,
      B: md`Don't forget the $40 projector rental. It's a cost too.`,
      D: md`This is \(\tfrac14\) of the profit, the part the club **keeps**.`,
    },
  },
  {
    id: "7.EE.3-20",
    standard: "NC.7.EE.3",
    type: "numeric",
    calculator: false,
    difficulty: 1,
    prompt: md`What is the value of the expression shown below?

\[\ng 3.6 \div 0.4 + 2 \cdot (\ng 1.5)\]`,
    answer: "-12",
    explanation: md`Divide and multiply first. \(\ng 3.6 \div 0.4 = \ng 9\) and \(2 \cdot (\ng 1.5) = \ng 3\). Then \(\ng 9 + (\ng 3) = \ng 12\).`,
  },
];
