import type { LessonQuestion } from "../../engine/types";
import { fig } from "../../visuals/figure";
import { md } from "../helpers";

/**
 * Questions for passing each Unit 2 lesson, one skill at a time. They are
 * separate from the authored problems, which are saved for quizzes and checks.
 */

export const unitRates: LessonQuestion[] = [
  {
    type: "numeric",
    prompt: md`A juice bar uses 45 oranges to make 9 cups of juice. How many oranges does it use per cup?`,
    unit: "oranges",
    answer: "5",
    explanation: md`"Per cup" means divide by the number of cups: \(45 \div 9 = 5\) oranges per cup.`,
  },
  {
    type: "mc",
    prompt: md`A crab moves \(\tfrac{1}{2}\) yard in \(\tfrac{1}{5}\) minute. Which expression gives its speed in yards per minute?`,
    choices: [
      md`\(\tfrac{1}{5} \div \tfrac{1}{2}\)`,
      md`\(\tfrac{1}{2} \div \tfrac{1}{5}\)`,
      md`\(\tfrac{1}{2} \times \tfrac{1}{5}\)`,
      md`\(\tfrac{1}{2} - \tfrac{1}{5}\)`,
    ],
    answer: "B",
    explanation: md`Yards **per minute** means yards divided by minutes: \(\tfrac12 \div \tfrac15\). That equals \(\tfrac12 \times 5 = 2\tfrac12\) yards per minute.`,
    distractorNotes: {
      A: md`This gives minutes per yard. The unit after "per" is the one you divide by.`,
      C: md`This multiplies. To find the amount for 1 minute, divide.`,
      D: md`This subtracts. To find the amount for 1 minute, divide.`,
    },
  },
  {
    type: "numeric",
    prompt: md`Mateo peels \(\tfrac{3}{4}\) pound of potatoes in \(\tfrac{1}{12}\) hour. How many pounds does he peel per hour?`,
    unit: "pounds",
    answer: "9",
    explanation: md`Divide pounds by hours: \(\tfrac34 \div \tfrac1{12} = \tfrac34 \times 12 = 9\) pounds per hour.`,
  },
  {
    type: "mc",
    prompt: md`A baker uses \(1\tfrac{1}{2}\) teaspoons of cinnamon for \(\tfrac{3}{4}\) pound of dough. How many teaspoons does she use for each pound of dough?`,
    choices: [md`\(\tfrac{1}{2}\) teaspoon`, md`\(1\tfrac{1}{8}\) teaspoons`, md`2 teaspoons`, md`\(2\tfrac{1}{4}\) teaspoons`],
    answer: "C",
    explanation: md`Divide teaspoons by pounds: \(1\tfrac12 \div \tfrac34 = \tfrac32 \times \tfrac43 = \tfrac{12}{6} = 2\) teaspoons.`,
    distractorNotes: {
      A: md`This divides pounds by teaspoons. It is the pounds of dough for 1 teaspoon.`,
      B: md`This multiplies \(1\tfrac12 \times \tfrac34\). To find the amount for 1 pound, divide.`,
      D: md`This adds \(1\tfrac12 + \tfrac34\). To find the amount for 1 pound, divide.`,
    },
  },
];

export const proportionalTables: LessonQuestion[] = [
  {
    type: "mc",
    prompt: md`The table shows the cost of bus tickets.

| Tickets | 2 | 4 | 7 |
|---|---|---|---|
| Cost | $5 | $10 | $17.50 |

Is the cost proportional to the number of tickets?`,
    choices: [
      md`Yes, because the cost divided by the number of tickets is always $2.50.`,
      md`Yes, because the cost is always $3 more than the number of tickets.`,
      md`No, because the cost doesn't go up by the same amount in each column.`,
      md`No, because $17.50 is not a whole number of dollars.`,
    ],
    answer: "A",
    explanation: md`Divide in every column: \(5 \div 2 = 2.5\), \(10 \div 4 = 2.5\), and \(17.5 \div 7 = 2.5\). The ratio is always the same, so the cost is proportional.`,
    distractorNotes: {
      B: md`That is true only in the first column. Also, proportional means multiplying, not adding.`,
      C: md`The number of tickets doesn't go up evenly either. Compare the **ratios**, not the jumps.`,
      D: md`The ratio can be any number. It doesn't have to be whole, and neither does the cost.`,
    },
  },
  {
    type: "numeric",
    prompt: md`The table shows a proportional relationship.

| \(x\) | 4 | 6 | 9 |
|---|---|---|---|
| \(y\) | 28 | 42 | ? |

What is the missing value of \(y\)?`,
    answer: "63",
    explanation: md`The constant of proportionality is \(28 \div 4 = 7\). So the missing value is \(7 \times 9 = 63\).`,
  },
  {
    type: "mc",
    prompt: md`The table shows the number of tomatoes and jars used to make salsa.

| Jars, \(x\) | 2 | 5 | 6 |
|---|---|---|---|
| Tomatoes, \(y\) | 16 | 40 | 48 |

What does the constant of proportionality, 8, mean?`,
    choices: [
      md`8 jars are made in all.`,
      md`8 jars are made from each tomato.`,
      md`8 more tomatoes than jars are used.`,
      md`8 tomatoes are used for each jar.`,
    ],
    answer: "D",
    explanation: md`The constant is tomatoes divided by jars: \(16 \div 2 = 8\). So it is 8 tomatoes per jar.`,
    distractorNotes: {
      A: md`The number of jars is \(x\), and it changes. The 8 is a ratio that stays the same.`,
      B: md`This swaps the units. 8 is tomatoes divided by jars, so it is tomatoes **per jar**.`,
      C: md`The constant tells you what to **multiply** by, not what to add. \(2 + 8\) isn't 16.`,
    },
  },
];

export const equationsAndPoints: LessonQuestion[] = [
  {
    type: "mc",
    prompt: md`Which equation represents a proportional relationship?`,
    choices: [md`\(y = x + 9\)`, md`\(y = 9x + 1\)`, md`\(y = 9x\)`, md`\(y = 9 - x\)`],
    answer: "C",
    explanation: md`A proportional relationship has the form \(y = kx\). In \(y = 9x\), \(k = 9\). When \(x = 0\), \(y = 0\).`,
    distractorNotes: {
      A: md`This adds 9 to \(x\). A proportional relationship multiplies \(x\) by a number.`,
      B: md`The \(+ 1\) spoils it. When \(x = 0\), \(y\) is 1, not 0.`,
      D: md`This subtracts \(x\) from 9. When \(x = 0\), \(y\) is 9, not 0.`,
    },
  },
  {
    type: "numeric",
    prompt: md`The equation \(s = 12b\) gives the number of stickers, \(s\), in \(b\) books. How many books have a total of 96 stickers?`,
    unit: "books",
    answer: "8",
    explanation: md`Put 96 in for \(s\): \(96 = 12b\). Divide both sides by 12: \(b = 8\).`,
  },
  {
    type: "mc",
    prompt: md`The graph shows the number of laps Amara swims over time.

${fig({
  kind: "plane",
  alt: "A graph with time in minutes on the x-axis and laps on the y-axis. A straight line starts at (0, 0). Points are marked at (0, 0), (1, 2), and (5, 10).",
  x: [0, 6],
  y: [0, 12],
  xLabel: "Time (minutes)",
  yLabel: "Laps",
  lines: [{ through: [[0, 0], [5, 10]], ray: true }],
  points: [{ at: [0, 0] }, { at: [1, 2] }, { at: [5, 10] }],
})}

Which point on the graph shows that she swims 2 laps per minute?`,
    choices: [md`\((0, 0)\)`, md`\((1, 2)\)`, md`\((2, 1)\)`, md`\((5, 10)\)`],
    answer: "B",
    explanation: md`At \((1, 2)\), the time is 1 minute and the number of laps is 2. That is the unit rate: 2 laps in 1 minute.`,
    distractorNotes: {
      A: md`This point means 0 laps in 0 minutes. It doesn't show the rate.`,
      C: md`This swaps the coordinates. \(x\) is minutes and \(y\) is laps, so 1 minute goes first.`,
      D: md`This point means 10 laps in 5 minutes. You would still need to divide to get the unit rate.`,
    },
  },
  {
    type: "numeric",
    prompt: md`The weight of a stack of bricks is proportional to the number of bricks. A stack of 6 bricks weighs 27 pounds. The equation is \(w = kn\), where \(w\) is the weight in pounds and \(n\) is the number of bricks. What is the value of \(k\)?`,
    answer: "4.5",
    explanation: md`Divide the weight by the number of bricks: \(k = \tfrac{w}{n} = 27 \div 6 = 4.5\). Each brick weighs 4.5 pounds.`,
  },
];
