import type { LessonQuestion } from "../../engine/types";
import { md } from "../helpers";

/**
 * Questions for passing each Unit 3 lesson. They are separate from the authored
 * problems, which are saved for quizzes and checks. The numbers are friendly
 * enough to do without a calculator.
 */

export const ratios: LessonQuestion[] = [
  {
    type: "mc",
    prompt: md`At an animal shelter, the ratio of cats to dogs is 3 to 4. There are 28 dogs. How many cats are there?`,
    choices: [md`7 cats`, md`21 cats`, md`27 cats`, md`84 cats`],
    answer: "B",
    explanation: md`28 dogs is \(28 \div 4 = 7\) groups. Each group has 3 cats, so there are \(7 \times 3 = 21\) cats.`,
    distractorNotes: {
      A: md`7 is the number of **groups**. Each group has 3 cats.`,
      C: md`This subtracts 1 because 3 is 1 less than 4. Ratios scale by multiplying, not by adding or subtracting.`,
      D: md`This multiplies 28 by 3 but forgets to divide by 4 first.`,
    },
  },
  {
    type: "numeric",
    prompt: md`The ratio of altos to sopranos in a choir is 4 to 5. The choir has only altos and sopranos, and there are 36 singers in all. How many sopranos are there?`,
    unit: "sopranos",
    answer: "20",
    explanation: md`One group has \(4 + 5 = 9\) singers. \(36 \div 9 = 4\) groups. Each group has 5 sopranos: \(4 \times 5 = 20\).`,
  },
  {
    type: "numeric",
    prompt: md`At a banquet, there are 6 guests at every table. The kitchen bakes 10 rolls for every 3 guests. It bakes 80 rolls. How many tables are there?`,
    unit: "tables",
    answer: "4",
    explanation: md`First find the guests: \(80 \div 10 = 8\) groups of 3 guests, which is 24 guests. Then find the tables: \(24 \div 6 = 4\).`,
  },
  {
    type: "mc",
    prompt: md`A camp is packing supplies.

- For every 3 tents, there are 10 campers.
- For every 5 campers, there are 2 lanterns.

The camp has 6 tents. How many lanterns does it need?`,
    choices: [md`50 lanterns`, md`20 lanterns`, md`8 lanterns`, md`4 lanterns`],
    answer: "C",
    explanation: md`Campers are in both ratios, so find them first: \(6 \div 3 \times 10 = 20\) campers. Then \(20 \div 5 \times 2 = 8\) lanterns.`,
    distractorNotes: {
      A: md`This flips the second ratio: \(20 \div 2 \times 5\). There are 2 lanterns for every 5 campers.`,
      B: md`20 is the number of **campers**. There's one more step.`,
      D: md`This uses 2 lanterns for every 3 tents. The 2 lanterns go with 5 **campers**.`,
    },
  },
];

export const percentsOfMoney: LessonQuestion[] = [
  {
    type: "numeric",
    prompt: md`A taxi ride costs $35. Jamal wants to give the driver a 20% tip. How much is the tip, in dollars?`,
    unit: "dollars",
    answer: "7",
    explanation: md`\(35 \times 0.20 = 7\). Or: 10% of 35 is 3.50, and 20% is twice that.`,
  },
  {
    type: "mc",
    prompt: md`Sales tax is 8%. Which single step changes a price into the total cost with tax?`,
    choices: [md`Multiply by 0.08`, md`Multiply by 0.92`, md`Multiply by 1.08`, md`Multiply by 1.8`],
    answer: "C",
    explanation: md`The total is 100% of the price plus 8% more. That's 108%, or 1.08.`,
    distractorNotes: {
      A: md`This gives only the **tax**. The total includes the price too.`,
      B: md`This takes 8% **off**. Tax is added.`,
      D: md`1.8 is 180%, which adds 80%. As a decimal, 8% is 0.08.`,
    },
  },
  {
    type: "numeric",
    prompt: md`A store pays $30 for a basketball. It marks up the price by 50%. What is the selling price, in dollars?`,
    unit: "dollars",
    answer: "45",
    explanation: md`The markup is \(30 \times 0.50 = 15\). Add it to the store's cost: \(30 + 15 = 45\).`,
  },
  {
    type: "numeric",
    prompt: md`Lucia earns a 4% commission on everything she sells. She sells $900 worth of paint. How much commission does she earn, in dollars?`,
    unit: "dollars",
    answer: "36",
    explanation: md`A commission is a percent of the sales: \(900 \times 0.04 = 36\).`,
  },
  {
    type: "mc",
    prompt: md`Ben puts $200 in an account that earns 5% simple interest each year. How much interest does he earn in 2 years?`,
    choices: [md`$10`, md`$20`, md`$200`, md`$220`],
    answer: "B",
    explanation: md`One year: \(200 \times 0.05 = 10\). Two years: \(10 \times 2 = 20\).`,
    distractorNotes: {
      A: md`This is the interest for only 1 year.`,
      C: md`This uses 0.5 for 5%. As a decimal, 5% is 0.05.`,
      D: md`This is all the money in the account. The question asks only for the **interest**.`,
    },
  },
  {
    type: "numeric",
    prompt: md`After a 25% discount, a puzzle costs $15. What was the original price, in dollars?`,
    unit: "dollars",
    answer: "20",
    explanation: md`$15 is 75% of the original price, so divide: \(15 \div 0.75 = 20\). Check: 25% of 20 is 5, and \(20 - 5 = 15\). ✓`,
  },
  {
    type: "mc",
    prompt: md`The price of a concert ticket goes up 10%. The new price is $55. Which equation can be used to find \(p\), the old price in dollars?`,
    choices: [md`\(0.1p = 55\)`, md`\(0.9p = 55\)`, md`\(p + 10 = 55\)`, md`\(1.1p = 55\)`],
    answer: "D",
    explanation: md`The new price is 100% + 10% = 110% of the old price, so \(1.1p = 55\). (The old price was $50.)`,
    distractorNotes: {
      A: md`$55 is the whole new price, not just the 10% increase.`,
      B: md`\(0.9p\) means the price went **down** 10%.`,
      C: md`This adds $10, not 10%.`,
    },
  },
];

export const percentChanges: LessonQuestion[] = [
  {
    type: "mc",
    prompt: md`The number of ducks on a pond went from 50 to 40. Which fraction is equal to the percent decrease?`,
    choices: [md`\(\tfrac{10}{50}\)`, md`\(\tfrac{10}{40}\)`, md`\(\tfrac{40}{50}\)`, md`\(\tfrac{50}{40}\)`],
    answer: "A",
    explanation: md`The change is 10 and the starting number is 50: \(\tfrac{10}{50} = 20\%\).`,
    distractorNotes: {
      B: md`This divides by the **new** number. Divide by the starting number, 50.`,
      C: md`This is the part that's **left**, 80%. The top should be the change.`,
      D: md`This compares the old number to the new one. The top should be the change, 10.`,
    },
  },
  {
    type: "numeric",
    prompt: md`Last week Kofi ran for 60 minutes. This week he ran for 45 minutes. What is the percent decrease?`,
    unit: "percent",
    answer: "25",
    explanation: md`The change is \(60 - 45 = 15\). Divide by the starting number: \(15 \div 60 = 0.25 = 25\%\).`,
  },
  {
    type: "mc",
    prompt: md`The price of a comic book went from $10 to $20. What is the percent increase?`,
    choices: [md`10%`, md`50%`, md`100%`, md`200%`],
    answer: "C",
    explanation: md`The change is $10, and the starting price is $10: \(10 \div 10 = 1 = 100\%\). Doubling is a 100% increase.`,
    distractorNotes: {
      A: md`The price went up 10 **dollars**. Compare that to the starting price to get a percent.`,
      B: md`This divides the change by the new price, $20. Divide by the starting price.`,
      D: md`The new price **is** 200% of the old price, but it went **up** by 100%.`,
    },
  },
  {
    type: "numeric",
    prompt: md`Hana guesses that a movie is 90 minutes long. It is really 100 minutes long. What is the percent error?`,
    unit: "percent",
    answer: "10",
    explanation: md`The error is \(100 - 90 = 10\) minutes. Divide by the **actual** length: \(10 \div 100 = 10\%\).`,
  },
  {
    type: "mc",
    prompt: md`Zoe guesses that a bag holds 24 grapes. It really holds 20 grapes. What is the percent error?`,
    choices: [md`120%`, md`20%`, md`17%`, md`4%`],
    answer: "B",
    explanation: md`The error is \(24 - 20 = 4\) grapes. Divide by the **actual** number: \(4 \div 20 = 0.20 = 20\%\).`,
    distractorNotes: {
      A: md`This is the guess as a percent of the actual number. Find how far **off** the guess is first.`,
      C: md`This divides by the guess, 24 (and rounds). Divide by the actual number, 20.`,
      D: md`The guess is off by 4 **grapes**. Compare that to 20 to get a percent.`,
    },
  },
];
