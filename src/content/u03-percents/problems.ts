import type { Problem } from "../../engine/types";
import { md } from "../helpers";

/** NC.7.RP.3: multi-step ratio and percent problems. */
export const problems: Problem[] = [
  {
    id: "7.RP.3-01",
    standard: "NC.7.RP.3",
    type: "mc",
    calculator: false,
    difficulty: 1,
    prompt: md`Dario's haircut costs $29.75. He wants to give the barber a 20% tip. Which is the ***best*** estimate of the tip?`,
    choices: [md`$0.60`, md`$3.00`, md`$6.00`, md`$36.00`],
    answer: "C",
    explanation: md`Round $29.75 to $30. 10% of 30 is 3, so 20% is \(2 \times 3 = 6\). The tip is about $6.00.`,
    distractorNotes: {
      A: md`The decimal point slipped. This is 2% of $30, not 20%.`,
      B: md`This is a 10% tip. Double it to get 20%.`,
      D: md`This is the haircut **plus** the tip. The question asks only for the tip.`,
    },
  },
  {
    id: "7.RP.3-02",
    standard: "NC.7.RP.3",
    type: "numeric",
    calculator: false,
    difficulty: 1,
    prompt: md`A trail mix recipe uses 3 cups of nuts for every 5 cups of cereal. Imani uses 40 cups of cereal to make trail mix for a hiking club. How many cups of nuts does she need?`,
    unit: "cups",
    answer: "24",
    explanation: md`\(40 \div 5 = 8\), so Imani makes 8 times the recipe. She needs \(8 \times 3 = 24\) cups of nuts.`,
  },
  {
    id: "7.RP.3-03",
    standard: "NC.7.RP.3",
    type: "numeric",
    calculator: true,
    difficulty: 1,
    prompt: md`A chess set costs $36.50. Sales tax is 6%. What is the total cost of the chess set, in dollars?`,
    unit: "dollars",
    answer: "38.69",
    explanation: md`The total is 100% + 6% = 106% of the price: \(36.50 \times 1.06 = 38.69\). Or: the tax is \(36.50 \times 0.06 = 2.19\), and \(36.50 + 2.19 = 38.69\).`,
  },
  {
    id: "7.RP.3-04",
    standard: "NC.7.RP.3",
    type: "mc",
    calculator: false,
    difficulty: 1,
    prompt: md`Noor puts $600 in a savings account. The account earns 4% simple interest each year. How much ***interest*** will the account earn in 3 years?`,
    choices: [md`$24`, md`$72`, md`$672`, md`$720`],
    answer: "B",
    explanation: md`One year of interest is \(600 \times 0.04 = 24\). For 3 years, it's \(24 \times 3 = 72\).`,
    distractorNotes: {
      A: md`This is the interest for only 1 year.`,
      C: md`This is the whole balance, $600 + $72. The question asks only for the interest.`,
      D: md`This uses 0.4 for 4%. As a decimal, 4% is 0.04.`,
    },
  },
  {
    id: "7.RP.3-05",
    standard: "NC.7.RP.3",
    type: "mc",
    calculator: false,
    difficulty: 1,
    prompt: md`A robotics club had 40 members last year. This year it has 52 members. What is the percent increase in the number of members?`,
    choices: [md`12%`, md`23%`, md`30%`, md`130%`],
    answer: "C",
    explanation: md`The change is \(52 - 40 = 12\) members. Divide by the starting number: \(12 \div 40 = 0.30 = 30\%\).`,
    distractorNotes: {
      A: md`The club grew by 12 **members**. Compare 12 to the starting number, 40, to get a percent.`,
      B: md`This divides by 52, the new number (and rounds). Divide by the starting number, 40.`,
      D: md`This year's number is 130% **of** last year's. The increase is the part above 100%.`,
    },
  },
  {
    id: "7.RP.3-06",
    standard: "NC.7.RP.3",
    type: "numeric",
    calculator: true,
    difficulty: 1,
    prompt: md`Priya sells kitchen appliances. She earns a 7% commission on her sales. This week she sold $2,450 worth of appliances. How much commission did she earn, in dollars?`,
    unit: "dollars",
    answer: "171.5",
    explanation: md`A commission is a percent of the sales: \(2450 \times 0.07 = 171.50\).`,
  },
  {
    id: "7.RP.3-07",
    standard: "NC.7.RP.3",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`Trucks, vans, and cars are parked in a garage.

- For every 2 trucks, there are 5 vans.
- For every 3 vans, there are 8 cars.

There are 120 cars in the garage. How many trucks are in the garage?`,
    choices: [md`48 trucks`, md`45 trucks`, md`30 trucks`, md`18 trucks`],
    answer: "D",
    explanation: md`Find the vans first, because they are in both ratios. \(120 \div 8 = 15\) groups, and \(15 \times 3 = 45\) vans. Then find the trucks: \(45 \div 5 = 9\) groups, and \(9 \times 2 = 18\) trucks.`,
    distractorNotes: {
      A: md`This uses the 2 to 5 ratio on the 120 **cars**. That ratio compares trucks to **vans**.`,
      B: md`45 is the number of **vans**. There's one more step.`,
      C: md`This uses 2 trucks for every 8 cars. The 2 goes with 5 vans and the 8 goes with 3 vans, so they don't match up.`,
    },
  },
  {
    id: "7.RP.3-08",
    standard: "NC.7.RP.3",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`Sofia is making a necklace.

- The ratio of red beads to blue beads is 2 to 3.
- The ratio of blue beads to green beads is 4 to 5.

What is the ratio of red beads to green beads?`,
    choices: [md`2 to 5`, md`8 to 15`, md`5 to 6`, md`15 to 8`],
    answer: "B",
    explanation: md`Make the number of blue beads match. Scale 2 to 3 up to 8 to 12, and scale 4 to 5 up to 12 to 15. For every 12 blue beads, there are 8 red and 15 green, so red to green is 8 to 15.`,
    distractorNotes: {
      A: md`This takes the 2 and the 5 straight from the ratios. They go with different numbers of blue beads, 3 and 4.`,
      C: md`This multiplies \(\tfrac23 \times \tfrac54\), but \(\tfrac54\) is green to blue. Multiply by blue to green, \(\tfrac45\).`,
      D: md`This is the ratio of **green** to **red**. The order matters.`,
    },
  },
  {
    id: "7.RP.3-09",
    standard: "NC.7.RP.3",
    type: "mc",
    calculator: true,
    difficulty: 2,
    prompt: md`After a 20% discount, a pair of headphones costs $68. What was the original price of the headphones?`,
    choices: [md`$13.60`, md`$54.40`, md`$81.60`, md`$85.00`],
    answer: "D",
    explanation: md`$68 is 100% − 20% = 80% of the original price, so divide: \(68 \div 0.80 = 85\). Check: 20% of 85 is 17, and \(85 - 17 = 68\). ✓`,
    distractorNotes: {
      A: md`This is 20% of $68. The question asks for the original price, and it must be more than $68.`,
      B: md`This takes **another** 20% off. The $68 already includes the discount.`,
      C: md`This adds 20% of the **sale** price. The 20% was taken from the original price.`,
    },
  },
  {
    id: "7.RP.3-10",
    standard: "NC.7.RP.3",
    type: "numeric",
    calculator: false,
    difficulty: 2,
    prompt: md`A shop buys a scooter for $45.

- The shop marks up the price by 60%.
- Later, the shop puts the scooter on sale for 25% off the marked-up price.

What is the sale price of the scooter, in dollars?`,
    unit: "dollars",
    answer: "54",
    explanation: md`Markup: \(45 \times 1.60 = 72\). Then 25% off means you pay 75%: \(72 \times 0.75 = 54\).`,
  },
  {
    id: "7.RP.3-11",
    standard: "NC.7.RP.3",
    type: "numeric",
    calculator: false,
    difficulty: 2,
    prompt: md`The water in a lake was 80 feet deep in the spring. By the fall, the depth had dropped to 68 feet. What was the percent decrease in the depth of the water?`,
    unit: "percent",
    answer: "15",
    explanation: md`The change is \(80 - 68 = 12\) feet. Divide by the starting depth: \(12 \div 80 = 0.15 = 15\%\).`,
  },
  {
    id: "7.RP.3-12",
    standard: "NC.7.RP.3",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`Miguel estimates that there are 230 jelly beans in a jar. The jar actually has 250 jelly beans. What is the percent error of his estimate?`,
    choices: [md`8%`, md`8.7%`, md`20%`, md`92%`],
    answer: "A",
    explanation: md`The estimate is off by \(250 - 230 = 20\) jelly beans. Divide by the **actual** number: \(20 \div 250 = 0.08 = 8\%\).`,
    distractorNotes: {
      B: md`This divides by the estimate, 230 (and rounds). Percent error compares to the **actual** number, 250.`,
      C: md`The estimate is off by 20 **jelly beans**, not 20%.`,
      D: md`The estimate is 92% **of** the actual number. The error is how far that is from 100%.`,
    },
  },
  {
    id: "7.RP.3-13",
    standard: "NC.7.RP.3",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`A nature park had 5,980 visitors in May and 7,790 visitors in June. What was the ***approximate*** percent increase in the number of visitors?`,
    choices: [md`23%`, md`30%`, md`77%`, md`130%`],
    answer: "B",
    explanation: md`Round to 6,000 and 7,800. The change is about 1,800, and \(1800 \div 6000 = 0.30 = 30\%\).`,
    distractorNotes: {
      A: md`This divides the change by the June number. Divide by the **starting** number, about 6,000.`,
      C: md`This is May as a percent of June: \(6000 \div 7800\). Find the change first.`,
      D: md`June's number is about 130% **of** May's. The increase is the part above 100%.`,
    },
  },
  {
    id: "7.RP.3-14",
    standard: "NC.7.RP.3",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`A meal at a restaurant costs \(m\) dollars.

- Sales tax is 7% of the cost of the meal.
- Kenji leaves a tip that is 18% of the cost of the meal, before tax.

Which expression represents the total amount Kenji pays, in dollars?`,
    choices: [md`\(0.25m\)`, md`\(m + 25\)`, md`\((1.07)(1.18)m\)`, md`\(1.25m\)`],
    answer: "D",
    explanation: md`Both percents are taken from the same amount, \(m\), so they can be added: \(m + 0.07m + 0.18m = 1.25m\).`,
    distractorNotes: {
      A: md`This is only the tax and the tip. Kenji pays for the meal too.`,
      B: md`This adds 25 **dollars**. The tax and tip are 25% of \(m\), or \(0.25m\).`,
      C: md`This figures the tip on the meal **plus tax**. The tip here is 18% of the meal before tax.`,
    },
  },
  {
    id: "7.RP.3-15",
    standard: "NC.7.RP.3",
    type: "mc",
    calculator: true,
    difficulty: 2,
    prompt: md`Two stores sell the same sleeping bag. The regular price at both stores is $80.

- Store A takes 30% off the regular price.
- Store B takes 20% off the regular price, and then takes 10% off the sale price.

Which statement is true?`,
    choices: [
      md`The sleeping bag costs $1.60 less at Store A.`,
      md`The sleeping bag costs $1.60 less at Store B.`,
      md`The sleeping bag costs $8.00 less at Store A.`,
      md`The sleeping bag costs the same at both stores.`,
    ],
    answer: "A",
    explanation: md`Store A: \(80 \times 0.70 = 56\). Store B: \(80 \times 0.80 = 64\), and then \(64 \times 0.90 = 57.60\). Store A costs \(57.60 - 56 = 1.60\) dollars less.`,
    distractorNotes: {
      B: md`The difference is right, but the stores are switched. Store A's price is $56.00 and Store B's is $57.60.`,
      C: md`This leaves out Store B's second discount. $64 is not the final price.`,
      D: md`You can't add 20% and 10% here. The 10% is taken from $64, not from $80.`,
    },
  },
  {
    id: "7.RP.3-16",
    standard: "NC.7.RP.3",
    type: "numeric",
    calculator: true,
    difficulty: 2,
    prompt: md`Tyrell put $1,250 in an account that earns simple interest. He made no other deposits or withdrawals. After 4 years, the account had earned $150 in interest. What is the yearly interest rate, as a percent?`,
    unit: "percent",
    answer: "3",
    explanation: md`The interest for one year is \(150 \div 4 = 37.50\). As a percent of the starting amount, that's \(37.50 \div 1250 = 0.03 = 3\%\). Check: \(1250 \times 0.03 \times 4 = 150\). ✓`,
  },
  {
    id: "7.RP.3-17",
    standard: "NC.7.RP.3",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`Omar works at a mattress store.

- He earns $420 each week.
- He also earns a 5% commission on the part of his weekly sales that is over $2,000.

This week, Omar sold $5,600 worth of mattresses. How much did he earn in all this week?`,
    choices: [md`$180`, md`$441`, md`$600`, md`$700`],
    answer: "C",
    explanation: md`The part over $2,000 is \(5600 - 2000 = 3600\). His commission is \(3600 \times 0.05 = 180\). Add his weekly pay: \(420 + 180 = 600\).`,
    distractorNotes: {
      A: md`This is only the commission. He also earns $420 each week.`,
      B: md`This adds 5% of his weekly **pay**. The commission is 5% of his **sales** over $2,000.`,
      D: md`This takes 5% of **all** his sales. The commission is only on the part over $2,000.`,
    },
  },
  {
    id: "7.RP.3-18",
    standard: "NC.7.RP.3",
    type: "numeric",
    calculator: false,
    difficulty: 2,
    prompt: md`A shade of green paint is made by mixing blue, yellow, and white paint in the ratio 3 to 2 to 1. Marta needs 30 quarts of green paint. How many ***gallons*** of blue paint does she need? (1 gallon = 4 quarts)`,
    unit: "gallons",
    answer: "3.75",
    explanation: md`One group has \(3 + 2 + 1 = 6\) parts, and \(30 \div 6 = 5\) quarts for each part. Blue is 3 parts: \(3 \times 5 = 15\) quarts. Change to gallons: \(15 \div 4 = 3.75\) gallons.`,
  },
  {
    id: "7.RP.3-19",
    standard: "NC.7.RP.3",
    type: "mc",
    calculator: false,
    difficulty: 3,
    prompt: md`A flower shop has only roses, tulips, and daisies.

- For every 3 roses, there are 2 tulips.
- For every 5 tulips, there are 4 daisies.

The shop has 132 flowers in all. How many roses does it have?`,
    choices: [md`60 roses`, md`44 roses`, md`40 roses`, md`32 roses`],
    answer: "A",
    explanation: md`Make the tulips match: 3 to 2 is the same as 15 to 10, and 5 to 4 is the same as 10 to 8. So roses to tulips to daisies is 15 to 10 to 8. One group has \(15 + 10 + 8 = 33\) flowers, and \(132 \div 33 = 4\) groups. There are \(4 \times 15 = 60\) roses.`,
    distractorNotes: {
      B: md`This uses 3 to 2 to 4 as the ratio of all three flowers. The number of tulips has to match in both ratios first.`,
      C: md`40 is the number of **tulips**.`,
      D: md`32 is the number of **daisies**.`,
    },
  },
  {
    id: "7.RP.3-20",
    standard: "NC.7.RP.3",
    type: "numeric",
    calculator: true,
    difficulty: 3,
    prompt: md`A store marks up the cost of a backpack by 40%. Then it takes 15% off the marked-up price. The backpack now sells for $59.50. How much did the store pay for the backpack, in dollars?`,
    unit: "dollars",
    answer: "50",
    explanation: md`Work backward. $59.50 is 85% of the marked-up price, so the marked-up price was \(59.50 \div 0.85 = 70\). $70 is 140% of the store's cost, so the cost was \(70 \div 1.40 = 50\). Check: \(50 \times 1.40 = 70\), and \(70 \times 0.85 = 59.50\). ✓`,
  },
];
