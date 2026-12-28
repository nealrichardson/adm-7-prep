import type { LessonQuestion } from "../../engine/types";
import { md } from "../helpers";

/**
 * Questions for passing each Unit 5 lesson. They are separate from the authored
 * problems, which are saved for quizzes and checks. Numbers are friendly enough
 * to do without a calculator, except for some money problems.
 */

export const manyForms: LessonQuestion[] = [
  {
    type: "mc",
    prompt: md`Which percent is equal to \(\tfrac{3}{8}\)?`,
    choices: [md`0.375%`, md`3.75%`, md`37.5%`, md`38%`],
    answer: "C",
    explanation: md`\(3 \div 8 = 0.375\). To write a decimal as a percent, multiply by 100: \(0.375 = 37.5\%\).`,
    distractorNotes: {
      A: md`0.375 is the **decimal**. Multiply by 100 to get the percent.`,
      B: md`The decimal point moves **two** places, not one.`,
      D: md`38% is close, but it's rounded. The question asks for the percent that is **equal**.`,
    },
  },
  {
    type: "numeric",
    prompt: md`What is 35% of 60?`,
    answer: "21",
    explanation: md`"Of" means multiply: \(0.35 \times 60 = 21\).`,
  },
  {
    type: "mc",
    prompt: md`Which list is in order from least to greatest?`,
    choices: [
      md`0.6, \(\tfrac58\), 58%`,
      md`\(\tfrac58\), 0.6, 58%`,
      md`58%, 0.6, \(\tfrac58\)`,
      md`58%, \(\tfrac58\), 0.6`,
    ],
    answer: "C",
    explanation: md`Change them all to percents: \(0.6 = 60\%\) and \(\tfrac58 = 62.5\%\). So the order is 58%, 60%, 62.5%.`,
    distractorNotes: {
      A: md`58 looks like the biggest number, but 58% is only 0.58. Change them all to the same form first.`,
      B: md`This list goes from greatest to least.`,
      D: md`\(\tfrac58 = 62.5\%\), which is more than \(0.6 = 60\%\).`,
    },
  },
];

export const evaluating: LessonQuestion[] = [
  {
    type: "numeric",
    prompt: md`What is the value of \(3x + 8\) when \(x = \ng 5\)?`,
    answer: "-7",
    explanation: md`Substitute: \(3(\ng 5) + 8 = \ng 15 + 8 = \ng 7\).`,
  },
  {
    type: "mc",
    prompt: md`What is the value of \(\dfrac{m - n}{2}\) when \(m = \ng 4\) and \(n = 6\)?`,
    choices: [md`\(\ng 7\)`, md`\(\ng 5\)`, md`1`, md`5`],
    answer: "B",
    explanation: md`Find the top first: \(\ng 4 - 6 = \ng 10\). Then divide: \(\ng 10 \div 2 = \ng 5\).`,
    distractorNotes: {
      A: md`This divides only the 6 by 2. The whole top, \(\ng 4 - 6\), is divided by 2.`,
      C: md`This adds 6 instead of subtracting it: \(\ng 4 - 6 = \ng 10\), not 2.`,
      D: md`A negative divided by a positive is negative.`,
    },
  },
  {
    type: "numeric",
    prompt: md`What is the value of \(\ng 2(k + 3)\) when \(k = \ng 7\)?`,
    answer: "8",
    explanation: md`Parentheses first: \(\ng 7 + 3 = \ng 4\). Then \((\ng 2)(\ng 4) = 8\). A negative times a negative is positive.`,
  },
];

export const partsOfAWhole: LessonQuestion[] = [
  {
    type: "numeric",
    prompt: md`Jada used \(\tfrac{1}{4}\) of a roll of tape on Monday and 20% of the roll on Tuesday. What percent of the roll is left?`,
    unit: "percent",
    answer: "55",
    explanation: md`\(\tfrac14 = 25\%\). She used 25% + 20% = 45%, so 100% − 45% = 55% is left.`,
  },
  {
    type: "mc",
    prompt: md`A ribbon is 90 inches long. Kai cuts off \(\tfrac{2}{5}\) of it. How long is the ribbon that is left?`,
    choices: [md`36 inches`, md`54 inches`, md`126 inches`, md`225 inches`],
    answer: "B",
    explanation: md`\(1 - \tfrac25 = \tfrac35\) of the ribbon is left: \(\tfrac35 \times 90 = 54\) inches.`,
    distractorNotes: {
      A: md`36 inches is the part he cut **off**.`,
      C: md`This adds the 36 inches. He cut it off, so the ribbon gets shorter.`,
      D: md`This divides 90 by \(\tfrac25\). The 90 inches is the whole ribbon, so multiply.`,
    },
  },
  {
    type: "mc",
    prompt: md`There are 40 students in a club.

- \(\tfrac{3}{5}\) of the students walk to school.
- 25% of the students ride bikes.
- The rest take the bus.

How many students take the bus?`,
    choices: [md`6 students`, md`10 students`, md`24 students`, md`34 students`],
    answer: "A",
    explanation: md`\(\tfrac35 = 60\%\), and 60% + 25% = 85%. That leaves 15% for the bus: \(0.15 \times 40 = 6\) students.`,
    distractorNotes: {
      B: md`10 students ride **bikes**.`,
      C: md`24 students **walk**.`,
      D: md`34 students walk or ride bikes. The question asks about the **rest**.`,
    },
  },
  {
    type: "numeric",
    prompt: md`Luis spent 75% of his savings. He has $30 left. How much money, in dollars, did he have to start with?`,
    unit: "dollars",
    answer: "120",
    explanation: md`He has 100% − 75% = 25% left. 25% of the total is $30, so the total is \(30 \div 0.25 = 120\) dollars.`,
  },
  {
    type: "mc",
    prompt: md`A swim club has 120 members this year. That is 20% fewer members than it had last year. How many members did the club have last year?`,
    choices: [md`96 members`, md`140 members`, md`144 members`, md`150 members`],
    answer: "D",
    explanation: md`This year's number is 80% of last year's. So 120 is 80% of the number you want: \(120 \div 0.80 = 150\). Check: 20% of 150 is 30, and \(150 - 30 = 120\). ✓`,
    distractorNotes: {
      A: md`This takes **another** 20% off 120. The club was bigger last year.`,
      B: md`This adds 20 members. The change is 20 **percent**.`,
      C: md`This adds 20% of 120. But the 20% was taken from **last year's** number, so divide 120 by 0.80.`,
    },
  },
  {
    type: "numeric",
    prompt: md`A tank holds 60 gallons of water when it is full. Right now it is \(\tfrac{2}{3}\) full. How many more gallons are needed to fill it?`,
    unit: "gallons",
    answer: "20",
    explanation: md`\(1 - \tfrac23 = \tfrac13\) of the tank is empty: \(\tfrac13 \times 60 = 20\) gallons.`,
  },
  {
    type: "mc",
    prompt: md`A baker makes 60 rolls. She sells \(\tfrac{1}{3}\) of the rolls in the morning. In the afternoon, she sells \(\tfrac{1}{2}\) of the rolls that are ***left***. How many rolls does she have at the end of the day?`,
    choices: [md`10 rolls`, md`20 rolls`, md`30 rolls`, md`40 rolls`],
    answer: "B",
    explanation: md`Morning: \(\tfrac13 \times 60 = 20\) sold, so 40 are left. Afternoon: \(\tfrac12 \times 40 = 20\) sold, so 20 are left.`,
    distractorNotes: {
      A: md`This takes \(\tfrac12\) of all 60 rolls in the afternoon. It should be \(\tfrac12\) of the 40 that are left.`,
      C: md`This leaves out the rolls sold in the morning.`,
      D: md`40 rolls are left after the **morning**. She sells more in the afternoon.`,
    },
  },
  {
    type: "mc",
    prompt: md`Mia gave away 40% of her stickers. She has 30 stickers left. How many stickers did she have at first?`,
    choices: [md`42 stickers`, md`50 stickers`, md`70 stickers`, md`75 stickers`],
    answer: "B",
    explanation: md`She has 60% of her stickers left. 60% of the total is 30, so the total is \(30 \div 0.60 = 50\).`,
    distractorNotes: {
      A: md`This adds 40% of 30. The 40% is of the number she had **at first**, not of 30.`,
      C: md`This adds 40 stickers. She gave away 40 **percent**.`,
      D: md`This divides by 40%, the part she **gave away**. The 30 stickers are the 60% that's left.`,
    },
  },
  {
    type: "numeric",
    prompt: md`At a camp, 25% of the campers signed up for swimming, \(\tfrac{2}{5}\) signed up for hiking, and the other 28 campers signed up for art. How many campers are there in all?`,
    unit: "campers",
    answer: "80",
    explanation: md`\(\tfrac25 = 40\%\), so swimming and hiking make 25% + 40% = 65%. The other 35% is 28 campers: \(28 \div 0.35 = 80\).`,
  },
];

export const money: LessonQuestion[] = [
  {
    type: "numeric",
    prompt: md`A game costs $40. It is on sale for 15% off. What is the sale price, in dollars?`,
    unit: "dollars",
    answer: "34",
    explanation: md`15% off means you pay 85%: \(40 \times 0.85 = 34\) dollars.`,
  },
  {
    type: "mc",
    prompt: md`Ben buys these items.

- 2 notebooks that cost $3.50 each
- 3 pens that cost $1.25 each

He pays with a $20 bill. How much change does he get back?`,
    choices: [md`$15.25`, md`$13.00`, md`$10.75`, md`$9.25`],
    answer: "D",
    explanation: md`Notebooks: \(2 \times 3.50 = 7.00\). Pens: \(3 \times 1.25 = 3.75\). Total: \(10.75\). Change: \(20 - 10.75 = 9.25\) dollars.`,
    distractorNotes: {
      A: md`This counts only 1 notebook and 1 pen.`,
      B: md`This leaves out the pens.`,
      C: md`$10.75 is what he **spent**. The change is \(20 - 10.75\).`,
    },
  },
  {
    type: "mc",
    prompt: md`A jacket costs $80. It is on sale for 25% off. Sales tax of 5% is added to the sale price. What is the total cost of the jacket?`,
    choices: [md`$57.00`, md`$63.00`, md`$64.00`, md`$84.00`],
    answer: "B",
    explanation: md`Sale price: \(80 \times 0.75 = 60\). Add 5% tax: \(60 \times 1.05 = 63\) dollars.`,
    distractorNotes: {
      A: md`This subtracts the tax. Tax is **added** to the price.`,
      C: md`This combines the percents (25% − 5% = 20% off). The tax is 5% of the **sale** price, so do one step at a time.`,
      D: md`This adds the tax but forgets the 25% discount.`,
    },
  },
  {
    type: "numeric",
    prompt: md`A bike shop charges a $30 fee plus $12.50 for each hour of repair work. The bill for one repair was $80. How many hours did the repair take?`,
    unit: "hours",
    answer: "4",
    explanation: md`Take away the fee: \(80 - 30 = 50\). Divide by the cost of each hour: \(50 \div 12.50 = 4\) hours.`,
  },
  {
    type: "mc",
    prompt: md`A store sells a pack of 12 markers for $8.28. It also sells single markers for $0.95 each. How much less does each marker cost when it is bought in the pack?`,
    choices: [md`$0.26`, md`$0.69`, md`$1.64`, md`$3.12`],
    answer: "A",
    explanation: md`Each marker in the pack costs \(8.28 \div 12 = 0.69\) dollars. A single marker costs $0.95, so the difference is \(0.95 - 0.69 = 0.26\) dollars.`,
    distractorNotes: {
      B: md`$0.69 is what each marker in the pack **costs**. The question asks how much **less** that is than $0.95.`,
      C: md`This **adds** the two prices. "How much less" means subtract.`,
      D: md`This is how much you save on all 12 markers: \(12 \times 0.95 - 8.28\). The question asks about **each** marker.`,
    },
  },
];

export const reasonable: LessonQuestion[] = [
  {
    type: "numeric",
    prompt: md`A van can hold 8 students. There are 45 students going on a trip. How many vans are needed?`,
    unit: "vans",
    answer: "6",
    explanation: md`\(45 \div 8 = 5.625\). Five vans hold only 40 students, so round **up** to 6 vans.`,
  },
  {
    type: "mc",
    prompt: md`Which is the ***best*** estimate of \(49.7 \times 2.1\)?`,
    choices: [md`10`, md`50`, md`100`, md`1,000`],
    answer: "C",
    explanation: md`Round to friendly numbers: \(50 \times 2 = 100\). (The exact value is 104.37.)`,
    distractorNotes: {
      A: md`The decimal point slipped. \(50 \times 2 = 100\).`,
      B: md`Don't forget to multiply by about 2.`,
      D: md`The decimal point slipped. \(50 \times 2 = 100\).`,
    },
  },
  {
    type: "numeric",
    prompt: md`Eva has $30. Tickets cost $6.75 each. What is the greatest number of tickets she can buy?`,
    unit: "tickets",
    answer: "4",
    explanation: md`\(30 \div 6.75\) is about 4.4. Five tickets would cost $33.75, which is too much, so round **down** to 4.`,
  },
  {
    type: "mc",
    prompt: md`Which is the ***best*** estimate of \(5\tfrac{7}{8} + 3\tfrac{1}{9} - 2.05\)?`,
    choices: [md`1`, md`7`, md`9`, md`11`],
    answer: "B",
    explanation: md`Round each number: \(6 + 3 - 2 = 7\).`,
    distractorNotes: {
      A: md`This subtracts both numbers. The \(3\tfrac19\) is **added**.`,
      C: md`\(6 + 3 = 9\), but you still need to subtract about 2.`,
      D: md`This adds 2.05 instead of subtracting it.`,
    },
  },
  {
    type: "mc",
    prompt: md`Sam says that 19% of $61 is $115.90. Which statement is true?`,
    choices: [
      md`Sam's answer is reasonable, because \(19 \times 61\) is more than 1,000.`,
      md`Sam's answer is reasonable, because finding a percent makes a number bigger.`,
      md`Sam's answer is not reasonable, because 19% of $61 is about $42.`,
      md`Sam's answer is not reasonable, because 19% of $61 is about $12.`,
    ],
    answer: "D",
    explanation: md`19% is close to 20%, and $61 is close to $60. \(0.20 \times 60 = 12\), so the answer should be about $12. (The exact value is $11.59, so Sam's decimal point is in the wrong place.)`,
    distractorNotes: {
      A: md`19% means \(0.19\), not 19.`,
      B: md`19% is only part of the whole, so the answer must be **less** than $61.`,
      C: md`This subtracts 19 from 61. 19% **of** means multiply by 0.19.`,
    },
  },
  {
    type: "numeric",
    prompt: md`A board is 8 feet long. How many ***whole*** pieces that are each \(\tfrac{3}{4}\) foot long can be cut from it?`,
    unit: "pieces",
    answer: "10",
    explanation: md`\(8 \div \tfrac34 = 8 \times \tfrac43 = 10\tfrac23\). Only 10 whole pieces can be cut.`,
  },
  {
    type: "mc",
    prompt: md`A farmer has 100 eggs. Each carton holds 12 eggs. How many cartons does the farmer need to hold all of the eggs?`,
    choices: [md`8 cartons`, md`\(8\tfrac13\) cartons`, md`9 cartons`, md`88 cartons`],
    answer: "C",
    explanation: md`\(100 \div 12 = 8\tfrac13\). Eight cartons hold only 96 eggs, so the farmer needs a 9th carton for the last 4.`,
    distractorNotes: {
      A: md`8 cartons hold only 96 eggs. 4 eggs would be left out.`,
      B: md`You can't use \(\tfrac13\) of a carton. The number of cartons has to be whole.`,
      D: md`This subtracts 12 from 100. To find how many groups of 12, divide.`,
    },
  },
  {
    type: "mc",
    prompt: md`Which is the ***best*** estimate of \(31.2 \div 0.52\)?`,
    choices: [md`600`, md`60`, md`15`, md`6`],
    answer: "B",
    explanation: md`Round: \(30 \div 0.5 = 60\). Dividing by a half doubles the number. (The exact value is 60.)`,
    distractorNotes: {
      A: md`The decimal point slipped. \(30 \div 0.5 = 60\).`,
      C: md`This multiplies 30 by 0.5. Dividing by a number less than 1 gives a **bigger** number.`,
      D: md`The decimal point slipped. \(30 \div 0.5 = 60\).`,
    },
  },
  {
    type: "numeric",
    prompt: md`One gallon of paint covers 350 square feet. Nora needs to paint 900 square feet. She can only buy full gallons. How many gallons should she buy?`,
    unit: "gallons",
    answer: "3",
    explanation: md`\(900 \div 350\) is about 2.6. Two gallons cover only 700 square feet, so she should buy 3.`,
  },
];
