import type { LessonQuestion } from "../../engine/types";
import { md } from "../helpers";
import { boxPlot, dotPlot } from "./plots";

/**
 * Questions for passing each Unit 18 lesson. They are separate from the authored
 * problems, which are saved for quizzes and checks. Numbers are friendly enough
 * to do without a calculator.
 */

export const centers: LessonQuestion[] = [
  {
    type: "numeric",
    prompt: md`What is the ***median*** of the data below?

9, 2, 7, 4, 12`,
    answer: "7",
    explanation: md`Put the values in order: 2, 4, 7, 9, 12. The middle value is 7.`,
  },
  {
    type: "numeric",
    prompt: md`Set 1 is 10, 14, 15, 18. Set 2 is 6, 11, 17, 21. How much greater is the ***range*** of Set 2 than the range of Set 1?`,
    answer: "7",
    explanation: md`Set 1: \(18 - 10 = 8\). Set 2: \(21 - 6 = 15\). The difference is \(15 - 8 = 7\).`,
  },
  {
    type: "mc",
    prompt: md`Two dogs each have a mean walk time of 30 minutes. The range of Rex's times is 5 minutes. The range of Dot's times is 25 minutes. Which statement is true?`,
    choices: [
      md`Rex takes longer walks on average.`,
      md`Dot takes longer walks on average.`,
      md`Rex's walk times are more spread out.`,
      md`Dot's walk times are more spread out.`,
    ],
    answer: "D",
    explanation: md`The means are the same, so the typical walk is the same length. Dot's times have a greater range, so they are more spread out.`,
    distractorNotes: {
      A: md`The mean tells you the average, and both means are 30 minutes.`,
      B: md`A greater range doesn't mean a greater average. Both means are 30 minutes.`,
      C: md`A **smaller** range means the values are closer together.`,
    },
  },
  {
    type: "mc",
    prompt: md`A set of data is 5, 6, 7, 8, 9. The 9 is changed to 90. What happens?`,
    choices: [
      md`The mean goes up, and the median stays the same.`,
      md`The median goes up, and the mean stays the same.`,
      md`Both the mean and the median go up.`,
      md`Both the mean and the median stay the same.`,
    ],
    answer: "A",
    explanation: md`The middle value is still 7, so the median doesn't change. The total is much greater, so the mean goes up.`,
    distractorNotes: {
      B: md`This mixes up the two measures. The median is the middle value, which is still 7.`,
      C: md`The mean goes up, but the middle value is still 7.`,
      D: md`The median stays the same, but the mean uses every value, so a greater total raises it.`,
    },
  },
  {
    type: "numeric",
    prompt: md`Four values have a mean of 6. What is the ***sum*** of the four values?`,
    answer: "24",
    explanation: md`Mean × number of values = total: \(6 \times 4 = 24\).`,
  },
];

export const quartiles: LessonQuestion[] = [
  {
    type: "numeric",
    prompt: md`For a set of data, Q1 is 14 and Q3 is 23. What is the interquartile range (IQR)?`,
    answer: "9",
    explanation: md`\(\text{IQR} = Q3 - Q1 = 23 - 14 = 9\).`,
  },
  {
    type: "numeric",
    prompt: md`The data below are in order. What is the first quartile, Q1?

1, 3, 6, 8, 10, 13, 15, 19`,
    answer: "4.5",
    explanation: md`The lower half is 1, 3, 6, 8. Its median is halfway between 3 and 6: \((3 + 6) \div 2 = 4.5\).`,
  },
  {
    type: "numeric",
    prompt: md`What is the third quartile, Q3, of the data below?

8, 3, 12, 5, 10, 6`,
    answer: "10",
    explanation: md`Put the values in order: 3, 5, 6, 8, 10, 12. The upper half is 8, 10, 12. Its median is 10.`,
  },
  {
    type: "mc",
    prompt: md`What does the interquartile range (IQR) measure?`,
    choices: [
      md`The typical value of the data`,
      md`The spread of the middle half of the data`,
      md`The spread of all the data, from least to greatest`,
      md`The average distance from the mean`,
    ],
    answer: "B",
    explanation: md`The IQR is Q3 − Q1. The middle half of the data lies between those two quartiles.`,
    distractorNotes: {
      A: md`That's a measure of **center**, such as the median. The IQR measures spread.`,
      C: md`That's the **range**.`,
      D: md`The IQR is found from the quartiles. It doesn't use the mean.`,
    },
  },
  {
    type: "numeric",
    prompt: md`What is the interquartile range (IQR) of the data below?

10, 12, 16, 20, 21, 25, 27, 30`,
    answer: "12",
    explanation: md`Lower half: 10, 12, 16, 20, so Q1 is \((12 + 16) \div 2 = 14\). Upper half: 21, 25, 27, 30, so Q3 is \((25 + 27) \div 2 = 26\). The IQR is \(26 - 14 = 12\).`,
  },
];

export const deviations: LessonQuestion[] = [
  {
    type: "numeric",
    prompt: md`The mean of a set of data is 15. One of the values is 9. How far is this value from the mean?`,
    answer: "6",
    explanation: md`\(15 - 9 = 6\). A distance is never negative, even when the value is below the mean.`,
  },
  {
    type: "numeric",
    prompt: md`The distances of 5 values from their mean are 4, 1, 0, 2, and 3. What is the mean absolute deviation (MAD)?`,
    answer: "2",
    explanation: md`The MAD is the mean of the distances: \((4 + 1 + 0 + 2 + 3) \div 5 = 10 \div 5 = 2\). Count the 0 as one of the 5 distances.`,
  },
  {
    type: "mc",
    prompt: md`The table shows the mean and MAD of the daily high temperatures in two cities.

| City | Mean | MAD |
|---|---|---|
| Lowell | 70°F | 3°F |
| Summit | 70°F | 11°F |

Which statement is true?`,
    choices: [
      md`Lowell is usually warmer than Summit.`,
      md`Summit is usually warmer than Lowell.`,
      md`Lowell's temperatures stay closer to 70°F.`,
      md`Summit's temperatures stay closer to 70°F.`,
    ],
    answer: "C",
    explanation: md`The means are equal. Lowell has the smaller MAD, so its temperatures are closer to the mean of 70°F.`,
    distractorNotes: {
      A: md`The means are the same, so neither city is warmer on average.`,
      B: md`A greater MAD means more spread, not warmer days. The means are the same.`,
      D: md`Summit has the **greater** MAD, so its temperatures are farther from 70°F on average.`,
    },
  },
  {
    type: "numeric",
    prompt: md`What is the mean absolute deviation (MAD) of the data below?

6, 8, 12, 14`,
    answer: "3",
    explanation: md`The mean is \(40 \div 4 = 10\). The distances from 10 are 4, 2, 2, and 4. Their mean is \(12 \div 4 = 3\).`,
  },
  {
    type: "mc",
    prompt: md`Every value in a set of data is 8. What is the mean absolute deviation (MAD)?`,
    choices: [md`0`, md`1`, md`8`, md`16`],
    answer: "A",
    explanation: md`The mean is 8, and every value is 0 away from it. So the MAD is 0. There is no spread at all.`,
    distractorNotes: {
      B: md`This divides 8 by 8. The MAD is the average distance from the mean, and every distance is 0.`,
      C: md`8 is the **mean**. The MAD measures how far the values are from it.`,
      D: md`This adds the value and the mean. To find a distance, subtract: \(8 - 8 = 0\).`,
    },
  },
];

export const plots: LessonQuestion[] = [
  {
    type: "numeric",
    prompt: md`The dot plot shows the number of siblings each student in a club has. Each dot is one student. What is the ***median*** number of siblings?

${dotPlot({ min: 0, max: 6, axisLabel: "Siblings", rows: [{ values: [0, 1, 1, 2, 2, 3, 5] }] })}`,
    unit: "siblings",
    answer: "2",
    explanation: md`The values are 0, 1, 1, 2, 2, 3, 5. There are 7 values, so the median is the 4th one: 2.`,
  },
  {
    type: "numeric",
    prompt: md`The box plot shows the prices of the games at a store. What is the ***range*** of the prices, in dollars?

${boxPlot({ min: 0, max: 60, step: 5, labelEvery: 10, axisLabel: "Price (dollars)", rows: [{ five: [10, 20, 25, 40, 55] }] })}`,
    unit: "dollars",
    answer: "45",
    explanation: md`The range is the length of the whole plot. The whiskers end at 10 and 55: \(55 - 10 = 45\) dollars.`,
  },
  {
    type: "mc",
    prompt: md`The box plots show the lengths, in minutes, of the songs on two albums. How do the medians compare?

${boxPlot({ min: 0, max: 10, axisLabel: "Length (minutes)", rows: [{ name: "Album 1", five: [2, 3, 5, 6, 9] }, { name: "Album 2", five: [1, 3, 4, 7, 8] }] })}`,
    choices: [
      md`The median for Album 1 is 1 minute greater.`,
      md`The median for Album 2 is 1 minute greater.`,
      md`The median for Album 1 is 2 minutes greater.`,
      md`The medians are the same.`,
    ],
    answer: "A",
    explanation: md`The line inside the box is the median. It's at 5 for Album 1 and at 4 for Album 2. \(5 - 4 = 1\) minute.`,
    distractorNotes: {
      B: md`This compares the right sides of the boxes, 6 and 7. The median is the line **inside** the box.`,
      C: md`This compares the line in Album 1's box, 5, with the **left side** of Album 2's box, 3. Compare line to line.`,
      D: md`The **left sides** of the boxes match at 3. The lines inside the boxes don't match.`,
    },
  },
  {
    type: "mc",
    prompt: md`The box plot shows the points a player scored in each game. In about what percent of the games did the player score 8 points or more?

${boxPlot({ min: 0, max: 24, step: 2, labelEvery: 4, axisLabel: "Points", rows: [{ five: [2, 8, 12, 16, 22] }] })}`,
    choices: [md`25%`, md`50%`, md`75%`, md`100%`],
    answer: "C",
    explanation: md`8 is the left side of the box, or Q1. Each of the four parts holds about 25% of the data, and three of them are at 8 or more: \(3 \times 25\% = 75\%\).`,
    distractorNotes: {
      A: md`About 25% of the games are **below** 8 points.`,
      B: md`About 50% of the games are inside the box. The games in the right whisker count, too.`,
      D: md`The left whisker shows that some games had fewer than 8 points.`,
    },
  },
  {
    type: "mc",
    prompt: md`The dot plots show the number of goals two players scored in 6 games. Each dot is one game. Which statement is true?

${dotPlot({ min: 0, max: 8, axisLabel: "Goals", rows: [{ name: "Lia", values: [2, 3, 3, 3, 3, 4] }, { name: "Max", values: [0, 1, 3, 3, 5, 6] }] })}`,
    choices: [
      md`Lia has a greater median than Max.`,
      md`Max has a greater median than Lia.`,
      md`The ranges are the same.`,
      md`Max has a greater range than Lia.`,
    ],
    answer: "D",
    explanation: md`Both medians are 3 goals. Lia's range is \(4 - 2 = 2\), and Max's range is \(6 - 0 = 6\).`,
    distractorNotes: {
      A: md`Lia has a taller stack at 3, but a tall stack doesn't raise the median. Both medians are 3.`,
      B: md`Max has the greatest single value, 6. But the median is the middle, and both medians are 3.`,
      C: md`It's the **medians** that are the same. Max's dots are spread out more.`,
    },
  },
];

export const conclusions: LessonQuestion[] = [
  {
    type: "mc",
    prompt: md`Which dot plots show two groups that overlap the ***most***?`,
    choices: [
      dotPlot({ min: 0, max: 12, labelEvery: 2, rows: [{ name: "Group 1", values: [0, 1, 1, 2, 3] }, { name: "Group 2", values: [9, 10, 11, 11, 12] }] }),
      dotPlot({ min: 0, max: 12, labelEvery: 2, rows: [{ name: "Group 1", values: [3, 4, 5, 5, 7] }, { name: "Group 2", values: [3, 4, 5, 6, 7] }] }),
      dotPlot({ min: 0, max: 12, labelEvery: 2, rows: [{ name: "Group 1", values: [1, 2, 3, 3, 4] }, { name: "Group 2", values: [6, 7, 7, 8, 9] }] }),
      dotPlot({ min: 0, max: 12, labelEvery: 2, rows: [{ name: "Group 1", values: [2, 3, 4, 4, 5] }, { name: "Group 2", values: [5, 6, 7, 7, 8] }] }),
    ],
    answer: "B",
    explanation: md`In choice B, both groups go from 3 to 7, so they cover the same part of the number line.`,
    distractorNotes: {
      A: md`These groups are the farthest apart. That's the **least** overlap.`,
      C: md`Every dot in Group 1 is to the left of every dot in Group 2, so there is no overlap.`,
      D: md`These groups share only the value 5.`,
    },
  },
  {
    type: "numeric",
    prompt: md`Two samples have means of 45 minutes and 60 minutes. Each sample has a MAD of 5 minutes. The difference between the means is how many times the MAD?`,
    answer: "3",
    explanation: md`The difference is \(60 - 45 = 15\) minutes, and \(15 \div 5 = 3\).`,
  },
  {
    type: "mc",
    prompt: md`Two groups each have a MAD of 6. For which pair of means are the groups the most clearly separated?`,
    choices: [md`50 and 52`, md`50 and 56`, md`50 and 60`, md`50 and 74`],
    answer: "D",
    explanation: md`The MAD is the same each time, so the greatest gap gives the clearest separation. \(74 - 50 = 24\), which is 4 MADs.`,
    distractorNotes: {
      A: md`This gap is the smallest. It's only 2, which is less than one MAD, so the groups overlap a lot.`,
      B: md`This gap equals the MAD, but the question asks for the **most** separation. A gap of 1 MAD still means a lot of overlap.`,
      C: md`This gap is 10, which is less than 2 MADs.`,
    },
  },
  {
    type: "mc",
    prompt: md`Random samples of cats and rabbits at a shelter are weighed. The cats have a mean of 9 pounds, and the rabbits have a mean of 4 pounds. The MAD of each sample is 1 pound. Which conclusion is ***best*** supported?`,
    choices: [
      md`Every cat at the shelter weighs more than every rabbit.`,
      md`The rabbits at the shelter tend to weigh more than the cats.`,
      md`The cats at the shelter tend to weigh more than the rabbits.`,
      md`There is no clear difference between the weights.`,
    ],
    answer: "C",
    explanation: md`The gap is \(9 - 4 = 5\) pounds, or 5 MADs. That's a clear difference, so the cats tend to weigh more.`,
    distractorNotes: {
      A: md`"Every" goes too far. A sample can't tell you about each animal.`,
      B: md`This is backward. The cats have the greater mean.`,
      D: md`The gap is 5 times the MAD, which is a clear difference.`,
    },
  },
  {
    type: "mc",
    prompt: md`Random samples of students from two schools have mean bus rides of 21 minutes and 22 minutes. The MAD of each sample is 5 minutes. Which conclusion is ***best*** supported?`,
    choices: [
      md`There is no clear difference between the bus rides at the two schools.`,
      md`Bus rides at the second school are much longer.`,
      md`All the bus rides at the two schools are the same length.`,
      md`Bus rides at the first school tend to be longer.`,
    ],
    answer: "A",
    explanation: md`The gap is only 1 minute, which is much less than the MAD of 5 minutes. The two samples overlap a lot.`,
    distractorNotes: {
      B: md`The second mean is only 1 minute greater. That's small next to a MAD of 5 minutes.`,
      C: md`A MAD of 5 minutes means the bus rides are **not** all the same length.`,
      D: md`The first school has the **smaller** mean, and the gap is tiny.`,
    },
  },
];
