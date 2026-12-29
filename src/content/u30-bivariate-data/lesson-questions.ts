import type { LessonQuestion } from "../../engine/types";
import { md } from "../helpers";
import { grid, scatter, small, twoWay } from "./figures";

/** Questions for passing each Unit 30 lesson, separate from the unit's problems. No calculator needed. */

export const reading: LessonQuestion[] = [
  {
    type: "mc",
    prompt: md`Each point in the scatter plot shows one puppy. What does the point (3, 7) mean?

${scatter({ x: [0, 6], y: [0, 12], step: [1, 1], labelEvery: [1, 2], xLabel: "Age (months)", yLabel: "Weight (pounds)", points: [[1, 3], [2, 5], [3, 7], [4, 8], [5, 11]] })}`,
    choices: [
      md`A 3-month-old puppy weighs 7 pounds.`,
      md`A 7-month-old puppy weighs 3 pounds.`,
      md`There are 3 puppies that weigh 7 pounds.`,
      md`A puppy gains 7 pounds every 3 months.`,
    ],
    answer: "A",
    explanation: md`The first number is read from the bottom axis: an age of 3 months. The second number is read from the side axis: a weight of 7 pounds.`,
    distractorNotes: {
      B: md`This switches the numbers. The first number goes with the **bottom** axis, which shows age.`,
      C: md`Each point is one puppy. The 3 is an age, not a number of puppies.`,
      D: md`One point describes one puppy at one time. It doesn't tell how fast the weight changes.`,
    },
  },
  {
    type: "mc",
    prompt: md`As \(x\) increases, \(y\) tends to decrease, and the points stay close to a straight line. What kind of association is this?`,
    choices: [md`Positive linear`, md`Negative linear`, md`Nonlinear`, md`No association`],
    answer: "B",
    explanation: md`\(y\) goes **down** as \(x\) goes up, so the association is negative. The points stay close to a straight line, so it is linear.`,
    distractorNotes: {
      A: md`In a positive association, \(y\) goes **up** as \(x\) goes up.`,
      C: md`The points stay close to a **straight** line. Nonlinear means that they follow a curve.`,
      D: md`There is a clear trend, so there is an association.`,
    },
  },
  {
    type: "numeric",
    prompt: md`How many clusters of points does the scatter plot have?

${small([[1, 7], [1, 8], [2, 7], [2, 8], [2, 9], [5, 2], [5, 3], [6, 2], [6, 3], [8, 8], [9, 7], [9, 8], [9, 9]])}`,
    unit: "clusters",
    answer: "3",
    explanation: md`A cluster is a group of points close together. There is one group at the top left, one at the bottom near the middle, and one at the top right. That makes 3.`,
  },
  {
    type: "mc",
    prompt: md`Which of these points is an outlier?

${small([[1, 9], [2, 8], [3, 7], [4, 7], [5, 5], [6, 4], [7, 4], [2, 2]])}`,
    choices: [md`(1, 9)`, md`(2, 2)`, md`(5, 5)`, md`(7, 4)`],
    answer: "B",
    explanation: md`Most of the points go down along a line. The point (2, 2) is far below that line, so it's the outlier.`,
    distractorNotes: {
      A: md`(1, 9) is the highest point, but it fits the downward trend.`,
      C: md`(5, 5) is in the middle of the trend.`,
      D: md`(7, 4) is the farthest right, but it fits the downward trend.`,
    },
  },
];

export const fitting: LessonQuestion[] = [
  {
    type: "numeric",
    prompt: md`A line of fit is drawn on the scatter plot. What is the \(y\)-intercept of the line?

${scatter({ x: [0, 10], y: [0, 10], points: [[1, 6], [2, 5], [3, 8], [4, 7], [5, 9]], line: [[0, 4], [5, 9]] })}`,
    answer: "4",
    explanation: md`The \(y\)-intercept is where the line crosses the \(y\)-axis. It crosses at (0, 4), so the \(y\)-intercept is 4.`,
  },
  {
    type: "numeric",
    prompt: md`A line of fit goes through (0, 2) and (4, 14). What is the slope of the line?`,
    answer: "3",
    explanation: md`Divide the change in \(y\) by the change in \(x\): \(\dfrac{14 - 2}{4 - 0} = \dfrac{12}{4} = 3\).`,
  },
  {
    type: "mc",
    prompt: md`The points on a scatter plot go up from left to right. Every point is ***below*** the line that Ivan drew. What is wrong with his line?`,
    choices: [md`It is too high.`, md`It is too low.`, md`It should go through every point.`, md`Nothing is wrong with it.`],
    answer: "A",
    explanation: md`If every point is below the line, the line is above all of the data. It should be moved down so that about half of the points are on each side.`,
    distractorNotes: {
      B: md`A line that is too low has the points **above** it.`,
      C: md`A line of fit doesn't have to go through every point. It should have points on both sides.`,
      D: md`A good line has about half of the points above it and half below it.`,
    },
  },
  {
    type: "mc",
    prompt: md`A scatter plot has a trend that starts near 8 on the \(y\)-axis and goes ***down*** about 2 units for each unit to the right. Which equation fits the trend?`,
    choices: [md`\(y = 2x + 8\)`, md`\(y = 8x - 2\)`, md`\(y = \ng 2x + 8\)`, md`\(y = \ng 8x + 2\)`],
    answer: "C",
    explanation: md`The \(y\)-intercept is 8. Going down 2 for each unit to the right is a slope of \(\ng 2\). So \(y = \ng 2x + 8\).`,
    distractorNotes: {
      A: md`A slope of 2 goes **up** 2 for each unit to the right.`,
      B: md`This switches the slope and the \(y\)-intercept.`,
      D: md`This starts at 2 and goes down 8 each time. The numbers are switched.`,
    },
  },
];

export const modeling: LessonQuestion[] = [
  {
    type: "numeric",
    prompt: md`The equation \(y = 5x + 12\) models the number of stickers, \(y\), a child has after \(x\) weeks of collecting. How many stickers does the model predict after 6 weeks?`,
    unit: "stickers",
    answer: "42",
    explanation: md`Substitute 6 for \(x\): \(y = 5(6) + 12 = 30 + 12 = 42\).`,
  },
  {
    type: "mc",
    prompt: md`The equation \(y = 2x + 9\) models the depth, \(y\), in inches, of the snow \(x\) hours after a storm began. What does the 9 mean?`,
    choices: [
      md`About 9 inches of snow fell each hour.`,
      md`There were about 9 inches of snow when the storm began.`,
      md`The storm lasted about 9 hours.`,
      md`There were about 9 inches of snow when the storm ended.`,
    ],
    answer: "B",
    explanation: md`9 is the \(y\)-intercept, the value of \(y\) when \(x = 0\). At 0 hours, when the storm began, there were about 9 inches of snow already on the ground.`,
    distractorNotes: {
      A: md`The amount that fell each hour is the **slope**, 2 inches.`,
      C: md`The 9 is a value of \(y\), so it's a number of **inches**, not hours.`,
      D: md`\(x = 0\) is the **beginning** of the storm.`,
    },
  },
  {
    type: "numeric",
    prompt: md`The equation \(y = \ng 4x + 60\) models the number of pages, \(y\), left in a book after \(x\) days of reading. After how many days does the model predict that 20 pages will be left?`,
    unit: "days",
    answer: "10",
    explanation: md`Substitute 20 for \(y\): \(20 = \ng 4x + 60\). Subtract 60 from both sides: \(\ng 40 = \ng 4x\). Divide by \(\ng 4\): \(x = 10\).`,
  },
  {
    type: "mc",
    prompt: md`Data about babies who were 1 to 12 months old were used to write a linear model for a baby's length. Which prediction is ***most*** likely to be close to the real length?`,
    choices: [md`A person who is 7 months old`, md`A person who is 5 years old`, md`A person who is 15 years old`, md`A person who is 40 years old`],
    answer: "A",
    explanation: md`A model works best in the range of its data. 7 months is between 1 and 12 months. The other ages are far outside the data, and people don't keep growing at the same speed.`,
    distractorNotes: {
      B: md`5 years is 60 months, far past the 12 months in the data.`,
      C: md`15 years is far outside the data. Teenagers don't grow as fast as babies.`,
      D: md`40 years is far outside the data. Adults have stopped growing.`,
    },
  },
];

export const counting: LessonQuestion[] = [
  {
    type: "numeric",
    prompt: md`The two-way table shows the bikes in a shop. How many of the bikes are red kids' bikes?

${twoWay(["Kids' bikes", "Adult bikes"], ["Red", "Blue"], [[13, 9], [21, 17]])}`,
    unit: "bikes",
    answer: "13",
    explanation: md`Find the "Kids' bikes" row and the "Red" column. They meet at 13.`,
  },
  {
    type: "numeric",
    prompt: md`The two-way table shows the campers in two cabins. What number belongs in the cell with the question mark?

${grid(["Cabin 1", "Cabin 2"], ["New", "Returning"], [[7, 11, 18], [9, 6, 15], ["**?**", 17, 33]])}`,
    answer: "16",
    explanation: md`The cell is the total for the "New" column: \(7 + 9 = 16\). Check with the bottom row: \(33 - 17 = 16\). ✓`,
  },
  {
    type: "mc",
    prompt: md`There are 50 people in a choir. 20 of them sing solos, and 8 of the people who sing solos also play the piano. Where does the 8 go in a two-way table?`,
    choices: [
      md`In the cell for "sings solos" and "plays piano"`,
      md`In the cell for "sings solos" and "doesn't play piano"`,
      md`In the total for "sings solos"`,
      md`In the total for "plays piano"`,
    ],
    answer: "A",
    explanation: md`The 8 people do **both** things, so 8 goes where the "sings solos" row and the "plays piano" column meet.`,
    distractorNotes: {
      B: md`These 8 people **do** play the piano. The other 12 solo singers go in this cell.`,
      C: md`The total for "sings solos" is 20.`,
      D: md`Some people who don't sing solos might play the piano too, so 8 might not be the total.`,
    },
  },
  {
    type: "numeric",
    prompt: md`There are 30 students in a class. 18 of them have a brother, and the rest don't. 5 of the students who do ***not*** have a brother have a sister. How many students have no brother and no sister?`,
    unit: "students",
    answer: "7",
    explanation: md`There are \(30 - 18 = 12\) students with no brother. 5 of them have a sister, so \(12 - 5 = 7\) have neither.`,
  },
];

export const relative: LessonQuestion[] = [
  {
    type: "numeric",
    prompt: md`The two-way table shows how some hikers got to a trail.

${twoWay(["Saturday", "Sunday"], ["Drove", "Biked"], [[16, 4], [15, 15]])}

What percent of the ***Saturday*** hikers biked?`,
    unit: "percent",
    answer: "20",
    explanation: md`The question is about Saturday, so divide by the total for that row, 20: \(\tfrac{4}{20} = \tfrac{20}{100} = 20\%\).`,
  },
  {
    type: "mc",
    prompt: md`The two-way table shows the shirts a store sold.

${twoWay(["Small", "Large"], ["Plain", "Striped"], [[10, 15], [30, 45]])}

Which fraction gives the part of the ***striped*** shirts that were small?`,
    choices: [md`\(\tfrac{15}{100}\)`, md`\(\tfrac{15}{60}\)`, md`\(\tfrac{15}{45}\)`, md`\(\tfrac{15}{25}\)`],
    answer: "B",
    explanation: md`The question is about striped shirts, so the bottom number is the total for the "Striped" column, 60. Of those, 15 were small.`,
    distractorNotes: {
      A: md`100 is the total for **all** of the shirts.`,
      C: md`45 is the number of large striped shirts. The bottom number should count **all** of the striped shirts: \(15 + 45 = 60\).`,
      D: md`25 is the total for the **small** shirts. The question is about striped shirts.`,
    },
  },
  {
    type: "mc",
    prompt: md`In a survey, 70% of the people who live near a pool can swim, and 70% of the people who live far from a pool can swim. What does this show?`,
    choices: [
      md`There is an association, because 70% is more than half.`,
      md`There is an association, because 70% and 70% add up to more than 100%.`,
      md`There is no association, because the percents are the same.`,
      md`There is no association, because 70% is less than 100%.`,
    ],
    answer: "C",
    explanation: md`People who live near a pool are just as likely to be able to swim as people who live far from one: 70% of each group can. When the percents are the same, there is no association.`,
    distractorNotes: {
      A: md`What matters is how the two percents **compare with each other**, not with 50%.`,
      B: md`The percents are for two different groups, so there's no reason to add them.`,
      D: md`The conclusion is right, but the reason is wrong. Compare the two percents with each other.`,
    },
  },
  {
    type: "numeric",
    prompt: md`Of the 50 students in a band, 9 are drummers who also sing. What percent of ***all*** the students in the band are drummers who also sing?`,
    unit: "percent",
    answer: "18",
    explanation: md`Divide by the total number of students: \(\tfrac{9}{50} = \tfrac{18}{100} = 18\%\).`,
  },
];
