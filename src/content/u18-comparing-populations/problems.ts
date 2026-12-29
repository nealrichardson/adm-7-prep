import type { Problem } from "../../engine/types";
import { md } from "../helpers";
import { boxPlot, dotPlot } from "./plots";

/** NC.7.SP.3: measures of variability, and how much two groups overlap. */
const sp3: Problem[] = [
  {
    id: "7.SP.3-01",
    standard: "NC.7.SP.3",
    type: "numeric",
    calculator: false,
    difficulty: 1,
    prompt: md`The ages, in years, of 8 dogs at a dog park are shown.

3, 11, 5, 8, 6, 2, 9, 4

What is the interquartile range (IQR) of the ages, in years?`,
    unit: "years",
    answer: "5",
    explanation: md`Put the ages in order: 2, 3, 4, 5, 6, 8, 9, 11.

- Lower half: 2, 3, 4, 5. Q1 is \((3 + 4) \div 2 = 3.5\).
- Upper half: 6, 8, 9, 11. Q3 is \((8 + 9) \div 2 = 8.5\).

The IQR is \(8.5 - 3.5 = 5\) years.`,
  },
  {
    id: "7.SP.3-02",
    standard: "NC.7.SP.3",
    type: "mc",
    calculator: false,
    difficulty: 1,
    prompt: md`The box plot shows the number of minutes that some students practiced piano.

${boxPlot({ min: 0, max: 80, step: 5, labelEvery: 10, axisLabel: "Practice time (minutes)", rows: [{ five: [10, 20, 35, 45, 70] }] })}

What is the interquartile range (IQR) of the times?`,
    choices: [md`15 minutes`, md`25 minutes`, md`35 minutes`, md`60 minutes`],
    answer: "B",
    explanation: md`The IQR is the length of the box. The box goes from 20 to 45, so the IQR is \(45 - 20 = 25\) minutes.`,
    distractorNotes: {
      A: md`This is the distance from Q1 to the **median**: \(35 - 20\). Go all the way across the box, to Q3.`,
      C: md`35 is the **median**, the line inside the box.`,
      D: md`This is the **range**, the length of the whole plot: \(70 - 10\).`,
    },
  },
  {
    id: "7.SP.3-03",
    standard: "NC.7.SP.3",
    type: "mc",
    calculator: false,
    difficulty: 1,
    prompt: md`Elena timed her walk to school every day for a month. The mean time was 14 minutes. The mean absolute deviation (MAD) was 2 minutes. What does the MAD tell her?`,
    choices: [
      md`On average, her times were 2 minutes away from 14 minutes.`,
      md`Every one of her times was between 12 and 16 minutes.`,
      md`Her longest time was 2 minutes more than her shortest time.`,
      md`The middle half of her times covered 2 minutes.`,
    ],
    answer: "A",
    explanation: md`The MAD is the average distance from the mean. The mean is 14 minutes, so her times were 2 minutes away from 14 minutes on average.`,
    distractorNotes: {
      B: md`The MAD is an **average** distance. Some times can be farther than 2 minutes from the mean.`,
      C: md`This describes the **range**.`,
      D: md`This describes the **IQR**.`,
    },
  },
  {
    id: "7.SP.3-04",
    standard: "NC.7.SP.3",
    type: "numeric",
    calculator: false,
    difficulty: 1,
    prompt: md`The numbers of shells that 5 children found at a beach are shown.

4, 7, 9, 10, 15

What is the mean absolute deviation (MAD) of the numbers of shells?`,
    unit: "shells",
    answer: "2.8",
    explanation: md`The mean is \(45 \div 5 = 9\). The distances from 9 are 5, 2, 0, 1, and 6. The mean of the distances is \(14 \div 5 = 2.8\) shells.`,
  },
  {
    id: "7.SP.3-05",
    standard: "NC.7.SP.3",
    type: "mc",
    calculator: true,
    difficulty: 2,
    prompt: md`The table shows the number of minutes that 6 choir members and 6 band members practiced on Saturday.

| Choir | Band |
|---|---|
| 45 | 38 |
| 31 | 47 |
| 38 | 43 |
| 49 | 41 |
| 42 | 50 |
| 35 | 45 |

Find the mean and the mean absolute deviation (MAD) for each group. Which statement is true?`,
    choices: [
      md`The choir has a higher mean and a higher MAD.`,
      md`The choir has a higher mean and a lower MAD.`,
      md`The choir has a lower mean and a lower MAD.`,
      md`The choir has a lower mean and a higher MAD.`,
    ],
    answer: "D",
    explanation: md`Find the mean of each group, then the mean distance from it.

- Choir: the mean is \(240 \div 6 = 40\). The distances are 5, 9, 2, 9, 2, 5. The MAD is \(32 \div 6 \approx 5.3\).
- Band: the mean is \(264 \div 6 = 44\). The distances are 6, 3, 1, 3, 6, 1. The MAD is \(20 \div 6 \approx 3.3\).

The choir has a lower mean and a higher MAD.`,
    distractorNotes: {
      A: md`The MAD part is right, but the means are backward: 40 for the choir and 44 for the band.`,
      B: md`Both parts are backward. This describes the **band** compared with the choir.`,
      C: md`A lower mean doesn't make the MAD lower. The choir's times are farther from their mean.`,
    },
  },
  {
    id: "7.SP.3-06",
    standard: "NC.7.SP.3",
    type: "numeric",
    calculator: false,
    difficulty: 2,
    prompt: md`The dot plot shows the number of goals a water polo team scored in each of its 12 games. Each dot is one game.

${dotPlot({ min: 0, max: 8, axisLabel: "Goals", rows: [{ values: [0, 1, 1, 2, 2, 2, 3, 3, 4, 5, 5, 6] }] })}

What is the interquartile range (IQR) of the number of goals?`,
    unit: "goals",
    answer: "3",
    explanation: md`List the values: 0, 1, 1, 2, 2, 2, 3, 3, 4, 5, 5, 6. Split them into two halves of 6.

- Lower half: 0, 1, 1, 2, 2, 2. Q1 is \((1 + 2) \div 2 = 1.5\).
- Upper half: 3, 3, 4, 5, 5, 6. Q3 is \((4 + 5) \div 2 = 4.5\).

The IQR is \(4.5 - 1.5 = 3\) goals.`,
  },
  {
    id: "7.SP.3-07",
    standard: "NC.7.SP.3",
    type: "numeric",
    calculator: false,
    difficulty: 2,
    prompt: md`A gardener measures the lengths of cucumbers from two gardens.

- The mean length in Garden 1 is 18.5 centimeters.
- The mean length in Garden 2 is 14 centimeters.
- The mean absolute deviation (MAD) for each garden is 1.5 centimeters.

The difference between the means is how many times the MAD?`,
    answer: "3",
    explanation: md`The difference is \(18.5 - 14 = 4.5\) centimeters. Divide by the MAD: \(4.5 \div 1.5 = 3\). The gap is 3 MADs, so the two groups are clearly separated.`,
  },
  {
    id: "7.SP.3-08",
    standard: "NC.7.SP.3",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`Which box plots show two groups with the ***least*** overlap?`,
    choices: [
      boxPlot({ min: 0, max: 40, step: 2, labelEvery: 10, rows: [{ name: "Group 1", five: [4, 10, 16, 22, 30] }, { name: "Group 2", five: [8, 14, 20, 26, 34] }] }),
      boxPlot({ min: 0, max: 40, step: 2, labelEvery: 10, rows: [{ name: "Group 1", five: [6, 12, 18, 24, 32] }, { name: "Group 2", five: [4, 8, 18, 28, 38] }] }),
      boxPlot({ min: 0, max: 40, step: 2, labelEvery: 10, rows: [{ name: "Group 1", five: [2, 6, 8, 12, 16] }, { name: "Group 2", five: [20, 24, 28, 30, 36] }] }),
      boxPlot({ min: 0, max: 40, step: 2, labelEvery: 10, rows: [{ name: "Group 1", five: [2, 8, 14, 18, 26] }, { name: "Group 2", five: [12, 16, 22, 28, 34] }] }),
    ],
    answer: "C",
    explanation: md`In choice C, the greatest value in Group 1 is 16 and the least value in Group 2 is 20. The two groups don't overlap at all. In the other choices, the boxes share part of the number line.`,
    distractorNotes: {
      A: md`The boxes share the values from 14 to 22, so these groups overlap a lot.`,
      B: md`The plots have different lengths, but Group 1 is completely inside Group 2's range. That's a lot of overlap.`,
      D: md`The medians are 8 apart, but the boxes still share the values from 16 to 18, and the whiskers overlap more.`,
    },
  },
  {
    id: "7.SP.3-09",
    standard: "NC.7.SP.3",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`Priya types the number of visitors a small museum had on each of 8 days.

12, 15, 18, 20, 22, 25, 28, 300

The last number should be 30, not 300. Which measure stays the same when she fixes the mistake?`,
    choices: [md`Mean`, md`Range`, md`Interquartile range (IQR)`, md`Mean absolute deviation (MAD)`],
    answer: "C",
    explanation: md`Q1 is \((15 + 18) \div 2 = 16.5\), and Q3 is \((25 + 28) \div 2 = 26.5\). The greatest value isn't used for either one. So the IQR is 10 before and after the fix.`,
    distractorNotes: {
      A: md`The mean uses the **total**, which drops by 270.`,
      B: md`The range uses the greatest value. It changes from \(300 - 12\) to \(30 - 12\).`,
      D: md`The MAD uses the distance of **every** value from the mean, so one extreme value changes it a lot.`,
    },
  },
  {
    id: "7.SP.3-10",
    standard: "NC.7.SP.3",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`The table shows the heights of the sunflowers in two fields.

| Field | Mean | MAD |
|---|---|---|
| East | 150 centimeters | 10 centimeters |
| West | 152 centimeters | 10 centimeters |

Dot plots of the two sets of heights are drawn on the same scale. Which statement ***best*** describes the dot plots?`,
    choices: [
      md`They overlap a lot, because the gap between the means is much smaller than the MAD.`,
      md`They overlap a little, because the gap between the means is 5 times the MAD.`,
      md`They do not overlap, because the means are different.`,
      md`They match exactly, because the MADs are the same.`,
    ],
    answer: "A",
    explanation: md`The gap between the means is \(152 - 150 = 2\) centimeters. That's only \(2 \div 10 = 0.2\) of the MAD. The heights in each field vary much more than that, so the plots overlap a lot.`,
    distractorNotes: {
      B: md`This divides the wrong way: \(10 \div 2 = 5\). The gap is \(2 \div 10 = 0.2\) times the MAD.`,
      C: md`Groups can have different means and still overlap. Compare the gap with the MAD.`,
      D: md`Equal MADs mean the same amount of **spread**. The centers are still different.`,
    },
  },
  {
    id: "7.SP.3-11",
    standard: "NC.7.SP.3",
    type: "numeric",
    calculator: true,
    difficulty: 2,
    prompt: md`A swimmer's times in 5 races, in seconds, are shown.

31.3, 32.4, 30.6, 33.5, 32.2

What is the mean absolute deviation (MAD) of the times, in seconds?`,
    unit: "seconds",
    answer: "0.84",
    explanation: md`The mean is \(160 \div 5 = 32\) seconds. The distances from 32 are 0.7, 0.4, 1.4, 1.5, and 0.2. The mean of the distances is \(4.2 \div 5 = 0.84\) seconds.`,
  },
  {
    id: "7.SP.3-12",
    standard: "NC.7.SP.3",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`The box plots show the number of minutes riders waited for two bus lines.

${boxPlot({ min: 0, max: 32, step: 2, labelEvery: 4, axisLabel: "Wait time (minutes)", rows: [{ name: "Line 1", five: [2, 8, 12, 18, 24] }, { name: "Line 2", five: [4, 10, 12, 14, 30] }] })}

For which bus line do the wait times in the ***middle half*** of the data vary less, and why?`,
    choices: [
      md`Line 1, because its range is smaller`,
      md`Line 1, because its box is longer`,
      md`Line 2, because its median is smaller`,
      md`Line 2, because its IQR is smaller`,
    ],
    answer: "D",
    explanation: md`The IQR measures the spread of the middle half of the data.

- Line 1: \(18 - 8 = 10\) minutes
- Line 2: \(14 - 10 = 4\) minutes

Line 2 has the smaller IQR, so the middle half of its wait times vary less.`,
    distractorNotes: {
      A: md`Line 1 does have a smaller range, but the range measures **all** the data. The question asks about the middle half.`,
      B: md`A longer box means the middle half varies **more**.`,
      C: md`Both medians are 12 minutes. The median also measures center, not spread.`,
    },
  },
  {
    id: "7.SP.3-13",
    standard: "NC.7.SP.3",
    type: "numeric",
    calculator: false,
    difficulty: 2,
    prompt: md`The dot plots show the number of baskets two friends made in each round of a game. Each dot is one round.

${dotPlot({ min: 0, max: 12, labelEvery: 2, axisLabel: "Baskets made", rows: [{ name: "Jade", values: [2, 4, 6, 8, 10] }, { name: "Rosa", values: [5, 5, 6, 7, 7] }] })}

How much greater is the mean absolute deviation (MAD) for Jade than the MAD for Rosa?`,
    unit: "baskets",
    answer: "1.6",
    explanation: md`Both means are \(30 \div 5 = 6\) baskets.

- Jade: the distances from 6 are 4, 2, 0, 2, 4. The MAD is \(12 \div 5 = 2.4\).
- Rosa: the distances from 6 are 1, 1, 0, 1, 1. The MAD is \(4 \div 5 = 0.8\).

The difference is \(2.4 - 0.8 = 1.6\) baskets.`,
  },
  {
    id: "7.SP.3-14",
    standard: "NC.7.SP.3",
    type: "numeric",
    calculator: false,
    difficulty: 3,
    prompt: md`Five students counted the birds they saw on a walk.

- The mean number of birds was 12.
- Four of the students saw 8, 10, 13, and 15 birds.

What is the mean absolute deviation (MAD) of the five numbers?`,
    unit: "birds",
    answer: "2.4",
    explanation: md`First find the missing number. The total is \(12 \times 5 = 60\), and \(8 + 10 + 13 + 15 = 46\). So the fifth student saw \(60 - 46 = 14\) birds.

The distances from 12 are 4, 2, 1, 3, and 2. The MAD is \(12 \div 5 = 2.4\) birds.`,
  },
  {
    id: "7.SP.3-15",
    standard: "NC.7.SP.3",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`The workers at a bakery have different hourly pay. Every worker gets a raise of $2 per hour. What happens to the mean and the mean absolute deviation (MAD) of their hourly pay?`,
    choices: [
      md`The mean goes up by $2, and the MAD goes up by $2.`,
      md`The mean goes up by $2, and the MAD stays the same.`,
      md`The mean stays the same, and the MAD goes up by $2.`,
      md`The mean stays the same, and the MAD stays the same.`,
    ],
    answer: "B",
    explanation: md`Every value goes up by $2, so the mean goes up by $2, too. Each worker's pay is still the same distance from the mean, so the MAD doesn't change. Try it: 10, 12, 14 has mean 12, and 12, 14, 16 has mean 14. The distances are 2, 0, 2 both times.`,
    distractorNotes: {
      A: md`The values move together with the mean, so their **distances** from the mean don't change.`,
      C: md`This mixes up the two measures. The center moves, and the spread doesn't.`,
      D: md`The spread stays the same, but the workers now earn more, so the mean must go up.`,
    },
  },
  {
    id: "7.SP.3-16",
    standard: "NC.7.SP.3",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`The numbers of minutes that 8 customers waited at each of two repair shops are shown.

- Shop A: 12, 14, 15, 17, 18, 20, 23, 27
- Shop B: 8, 13, 16, 17, 18, 19, 22, 29

Which shop has the greater interquartile range (IQR), and by how much?`,
    choices: [
      md`Shop A, by 1 minute`,
      md`Shop A, by 7 minutes`,
      md`Shop B, by 1 minute`,
      md`Shop B, by 6 minutes`,
    ],
    answer: "A",
    explanation: md`Split each list into halves of 4 values.

- Shop A: Q1 is \((14 + 15) \div 2 = 14.5\), and Q3 is \((20 + 23) \div 2 = 21.5\). The IQR is 7.
- Shop B: Q1 is \((13 + 16) \div 2 = 14.5\), and Q3 is \((19 + 22) \div 2 = 20.5\). The IQR is 6.

Shop A's IQR is greater by \(7 - 6 = 1\) minute.`,
    distractorNotes: {
      B: md`7 minutes is Shop A's IQR. To find how much greater it is, subtract Shop B's IQR.`,
      C: md`The difference is 1 minute, but the shops are switched. The IQR is 7 for Shop A and 6 for Shop B.`,
      D: md`This compares the **ranges**: \(21 - 15 = 6\). The IQR uses the quartiles, not the least and greatest values.`,
    },
  },
  {
    id: "7.SP.3-17",
    standard: "NC.7.SP.3",
    type: "numeric",
    calculator: false,
    difficulty: 1,
    prompt: md`The box plots show how long it took people to get to a stadium by train and by car.

${boxPlot({ min: 0, max: 70, step: 5, labelEvery: 10, axisLabel: "Travel time (minutes)", rows: [{ name: "Train", five: [10, 20, 35, 45, 60] }, { name: "Car", five: [5, 15, 20, 30, 55] }] })}

How much greater is the interquartile range (IQR) for the train than the IQR for the car, in minutes?`,
    unit: "minutes",
    answer: "10",
    explanation: md`The IQR is the length of the box.

- Train: \(45 - 20 = 25\) minutes
- Car: \(30 - 15 = 15\) minutes

The difference is \(25 - 15 = 10\) minutes.`,
  },
  {
    id: "7.SP.3-18",
    standard: "NC.7.SP.3",
    type: "mc",
    calculator: false,
    difficulty: 1,
    prompt: md`Each dot plot shows 8 values. Which dot plot shows the ***least*** variability?`,
    choices: [
      dotPlot({ min: 0, max: 10, rows: [{ values: [1, 2, 3, 4, 6, 7, 8, 9] }] }),
      dotPlot({ min: 0, max: 10, rows: [{ values: [0, 0, 1, 1, 9, 9, 10, 10] }] }),
      dotPlot({ min: 0, max: 10, rows: [{ values: [0, 3, 4, 5, 5, 6, 7, 10] }] }),
      dotPlot({ min: 0, max: 10, rows: [{ values: [6, 7, 7, 7, 8, 8, 8, 9] }] }),
    ],
    answer: "D",
    explanation: md`Least variability means the values are closest together. In choice D, every value is from 6 to 9, and most are at 7 or 8. The other plots spread across most of the number line.`,
    distractorNotes: {
      A: md`This plot is flat, but flat doesn't mean the values are close together. They go all the way from 1 to 9.`,
      B: md`This plot has only a few different values, but they are at opposite ends. That's a lot of variability.`,
      C: md`Many dots are near the middle, but the values go all the way from 0 to 10.`,
    },
  },
  {
    id: "7.SP.3-19",
    standard: "NC.7.SP.3",
    type: "mc",
    calculator: false,
    difficulty: 3,
    prompt: md`Two farms grow apples and plums. The table shows the weights of the fruit from each farm. For each fruit, the MAD is the same at both farms.

| Fruit | Mean at Farm 1 | Mean at Farm 2 | MAD at each farm |
|---|---|---|---|
| Apples | 150 grams | 162 grams | 12 grams |
| Plums | 40 grams | 48 grams | 2 grams |

For which fruit are the weights from the two farms more clearly separated, and why?`,
    choices: [
      md`Apples, because the gap between the means is 12 grams, not 8 grams`,
      md`Apples, because the MAD is greater`,
      md`Plums, because the gap between the means is 4 times the MAD`,
      md`Plums, because they weigh less than apples`,
    ],
    answer: "C",
    explanation: md`Compare each gap with the MAD.

- Apples: \((162 - 150) \div 12 = 12 \div 12 = 1\) MAD
- Plums: \((48 - 40) \div 2 = 8 \div 2 = 4\) MADs

The gap for plums is more MADs, so the plum weights overlap much less.`,
    distractorNotes: {
      A: md`The gap in grams is greater for apples, but apple weights also vary much more. Divide each gap by the MAD.`,
      B: md`A greater MAD means more spread, which makes the two groups overlap **more**.`,
      D: md`Weighing less doesn't separate the farms. What matters is the gap compared with the MAD.`,
    },
  },
  {
    id: "7.SP.3-20",
    standard: "NC.7.SP.3",
    type: "numeric",
    calculator: true,
    difficulty: 2,
    prompt: md`The table shows the heart rates of two groups of adults, in beats per minute.

| Group | Mean | MAD |
|---|---|---|
| Runners | 64.3 | 2.88 |
| Non-runners | 71.5 | 2.88 |

The difference between the means is how many times the MAD?`,
    answer: "2.5",
    explanation: md`The difference between the means is \(71.5 - 64.3 = 7.2\). Divide by the MAD: \(7.2 \div 2.88 = 2.5\). That's more than 2 MADs, so the groups are clearly separated.`,
  },
];

/** NC.7.SP.4: comparing two populations with random samples. */
const sp4: Problem[] = [
  {
    id: "7.SP.4-01",
    standard: "NC.7.SP.4",
    type: "mc",
    calculator: false,
    difficulty: 1,
    prompt: md`The box plots show the prices of random samples of jackets at two stores.

${boxPlot({ min: 0, max: 100, step: 5, labelEvery: 20, axisLabel: "Price (dollars)", rows: [{ name: "Store P", five: [20, 40, 50, 60, 90] }, { name: "Store Q", five: [25, 35, 55, 70, 85] }] })}

Which statement about the samples is true?`,
    choices: [
      md`The range is less for Store P than for Store Q.`,
      md`The two stores have equal ranges.`,
      md`The interquartile range is less for Store Q than for Store P.`,
      md`The interquartile range is greater for Store Q than for Store P.`,
    ],
    answer: "D",
    explanation: md`The interquartile range is the length of the box.

- Store P: \(60 - 40 = 20\) dollars
- Store Q: \(70 - 35 = 35\) dollars

So Store Q has the greater interquartile range. The ranges are \(90 - 20 = 70\) dollars for Store P and \(85 - 25 = 60\) dollars for Store Q.`,
    distractorNotes: {
      A: md`This compares the boxes instead of the whole plots. The range for Store P is 70 dollars, and the range for Store Q is 60 dollars.`,
      B: md`The plots look almost the same length, but the ranges are 70 and 60 dollars.`,
      C: md`This compares the whole plots instead of the boxes. Store Q's box is longer.`,
    },
  },
  {
    id: "7.SP.4-02",
    standard: "NC.7.SP.4",
    type: "numeric",
    calculator: false,
    difficulty: 1,
    prompt: md`The dot plots show the number of movies watched last month by random samples of students in two grades. Each dot is one student.

${dotPlot({ min: 0, max: 10, axisLabel: "Movies watched", rows: [{ name: "Grade 6", values: [1, 2, 2, 3, 3, 4, 4, 5, 6] }, { name: "Grade 7", values: [3, 4, 5, 5, 6, 6, 7, 8, 8] }] })}

How much greater is the ***median*** for the Grade 7 sample than the median for the Grade 6 sample?`,
    unit: "movies",
    answer: "3",
    explanation: md`Each plot has 9 dots, so the median is the 5th dot from the left.

- Grade 6: 1, 2, 2, 3, **3**, 4, 4, 5, 6. The median is 3.
- Grade 7: 3, 4, 5, 5, **6**, 6, 7, 8, 8. The median is 6.

The difference is \(6 - 3 = 3\) movies.`,
  },
  {
    id: "7.SP.4-03",
    standard: "NC.7.SP.4",
    type: "mc",
    calculator: true,
    difficulty: 2,
    prompt: md`Mr. Okafor can drive to work on two different routes. The table shows the number of minutes he waited in traffic on 8 random trips for each route.

| Trip | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| Route 1 | 22 | 5 | 23 | 12 | 25 | 20 | 23 | 22 |
| Route 2 | 18 | 31 | 15 | 22 | 12 | 24 | 17 | 21 |

Which statement is true?`,
    choices: [
      md`Route 1 has a greater mean and a greater median than Route 2.`,
      md`Route 1 has a greater mean but a smaller median than Route 2.`,
      md`Route 1 has a smaller mean but a greater median than Route 2.`,
      md`Route 1 has a smaller mean and a smaller median than Route 2.`,
    ],
    answer: "C",
    explanation: md`Find both measures for each route.

- Route 1: the mean is \(152 \div 8 = 19\). In order: 5, 12, 20, 22, 22, 23, 23, 25. The median is 22.
- Route 2: the mean is \(160 \div 8 = 20\). In order: 12, 15, 17, 18, 21, 22, 24, 31. The median is \((18 + 21) \div 2 = 19.5\).

Route 1 has a smaller mean (19 < 20) but a greater median (22 > 19.5).`,
    distractorNotes: {
      A: md`The median part is right. But the two short waits, 5 and 12, pull Route 1's mean below Route 2's.`,
      B: md`Both parts are backward. This describes Route 2 compared with Route 1.`,
      D: md`A smaller mean doesn't always come with a smaller median. Put each list in order to find the medians.`,
    },
  },
  {
    id: "7.SP.4-04",
    standard: "NC.7.SP.4",
    type: "mc",
    calculator: true,
    difficulty: 2,
    prompt: md`The weights, in pounds, of random samples of seals from two beaches are shown.

- Beach 1: 118, 94, 87, 129, 102
- Beach 2: 113, 148, 96, 125, 107, 131

How much greater is the ***mean*** weight of the Beach 2 sample than the mean weight of the Beach 1 sample?`,
    choices: [md`10 pounds`, md`14 pounds`, md`17 pounds`, md`190 pounds`],
    answer: "B",
    explanation: md`Divide each total by the number of seals in that sample.

- Beach 1: \(530 \div 5 = 106\) pounds
- Beach 2: \(720 \div 6 = 120\) pounds

The difference is \(120 - 106 = 14\) pounds.`,
    distractorNotes: {
      A: md`This is the difference between the **ranges**: \(52 - 42\).`,
      C: md`This is the difference between the **medians**: \(119 - 102\).`,
      D: md`This is the difference between the **totals**: \(720 - 530\). Divide each total by the number of seals first.`,
    },
  },
  {
    id: "7.SP.4-05",
    standard: "NC.7.SP.4",
    type: "mc",
    calculator: false,
    difficulty: 1,
    prompt: md`Random samples of 6th graders and 8th graders at Pine Middle School were asked how long they sleep each night.

| Grade | Mean | MAD |
|---|---|---|
| 6th | 8.6 hours | 0.4 hour |
| 8th | 7.4 hours | 0.4 hour |

Which conclusion is ***best*** supported by the samples?`,
    choices: [
      md`6th graders at the school tend to sleep longer than 8th graders at the school.`,
      md`8th graders at the school tend to sleep longer than 6th graders at the school.`,
      md`Every 6th grader at the school sleeps longer than every 8th grader.`,
      md`6th graders and 8th graders at the school sleep about the same amount.`,
    ],
    answer: "A",
    explanation: md`The gap between the means is \(8.6 - 7.4 = 1.2\) hours, which is \(1.2 \div 0.4 = 3\) MADs. That's a clear difference, so 6th graders at the school tend to sleep longer.`,
    distractorNotes: {
      B: md`This is backward. The 6th-grade sample has the greater mean.`,
      C: md`"Every" goes too far. The samples show what students **tend** to do.`,
      D: md`The gap of 1.2 hours may look small, but it's 3 times the MAD.`,
    },
  },
  {
    id: "7.SP.4-06",
    standard: "NC.7.SP.4",
    type: "mc",
    calculator: false,
    difficulty: 3,
    prompt: md`The box plots show the heights of random samples of 40 pine trees and 40 oak trees in a forest.

${boxPlot({ min: 20, max: 90, step: 5, labelEvery: 10, axisLabel: "Height (feet)", rows: [{ name: "Pine", five: [30, 45, 50, 60, 75] }, { name: "Oak", five: [35, 55, 65, 70, 80] }] })}

Which statement about the samples is true?`,
    choices: [
      md`Every oak is taller than every pine.`,
      md`Only about half of the oaks are 55 feet or taller.`,
      md`At least 75% of the oaks are taller than the median height of the pines.`,
      md`More than 25% of the pines are taller than the median height of the oaks.`,
    ],
    answer: "C",
    explanation: md`The median height of the pines is 50 feet. For the oaks, Q1 is 55 feet, so at least 75% of the oaks are 55 feet or taller. All of those oaks are taller than 50 feet.`,
    distractorNotes: {
      A: md`The medians are different, but the plots overlap. The shortest oak is 35 feet, and the tallest pine is 75 feet.`,
      B: md`55 feet is Q1 for the oaks, not the median. About **75%** of the oaks are 55 feet or taller.`,
      D: md`The median for the oaks is 65 feet. Q3 for the pines is only 60 feet, so no more than 25% of the pines are taller than 65 feet.`,
    },
  },
  {
    id: "7.SP.4-07",
    standard: "NC.7.SP.4",
    type: "numeric",
    calculator: false,
    difficulty: 2,
    prompt: md`The dot plots show the number of phone calls made in one day by random samples of 10 workers at two companies. Each dot is one worker.

${dotPlot({ min: 0, max: 8, axisLabel: "Phone calls", rows: [{ name: "Company 1", values: [1, 2, 2, 3, 3, 3, 3, 4, 4, 5] }, { name: "Company 2", values: [2, 4, 5, 5, 5, 6, 6, 6, 6, 7] }] })}

How much greater is the ***mean*** number of calls for the Company 2 sample than for the Company 1 sample?`,
    unit: "calls",
    answer: "2.2",
    explanation: md`Add up the values, one for each dot. Multiply to add a stack quickly.

- Company 1: \(1 + 2(2) + 4(3) + 2(4) + 5 = 30\). The mean is \(30 \div 10 = 3\).
- Company 2: \(2 + 4 + 3(5) + 4(6) + 7 = 52\). The mean is \(52 \div 10 = 5.2\).

The difference is \(5.2 - 3 = 2.2\) calls.`,
  },
  {
    id: "7.SP.4-08",
    standard: "NC.7.SP.4",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`A magazine tests random samples of batteries from two brands.

- The mean life of the Brand X batteries is 40.2 hours.
- The mean life of the Brand Y batteries is 40.6 hours.
- The mean absolute deviation (MAD) of each sample is 3 hours.

Which conclusion is ***best*** supported by the samples?`,
    choices: [
      md`Every Brand Y battery lasts longer than every Brand X battery.`,
      md`Brand Y batteries tend to last much longer than Brand X batteries.`,
      md`Brand X batteries tend to last longer than Brand Y batteries.`,
      md`There is no clear difference between how long the two brands last.`,
    ],
    answer: "D",
    explanation: md`The gap between the means is \(40.6 - 40.2 = 0.4\) hour. That's much less than the MAD of 3 hours, so the two samples overlap a lot. The samples don't show a clear difference.`,
    distractorNotes: {
      A: md`The means can't tell you about every battery. With a MAD of 3 hours, the samples overlap a lot.`,
      B: md`Brand Y's mean is greater, but only by 0.4 hour. That's small next to a MAD of 3 hours.`,
      C: md`Brand X has the **smaller** mean, and the gap is too small to matter.`,
    },
  },
  {
    id: "7.SP.4-09",
    standard: "NC.7.SP.4",
    type: "mc",
    calculator: false,
    difficulty: 1,
    prompt: md`Two machines fill bottles with juice. The table shows the results for random samples of 50 bottles from each machine.

| Machine | Mean | MAD |
|---|---|---|
| 1 | 16.0 ounces | 0.1 ounce |
| 2 | 16.0 ounces | 0.4 ounce |

Which machine fills bottles more consistently, and why?`,
    choices: [
      md`Machine 1, because its MAD is smaller`,
      md`Machine 1, because its mean is smaller`,
      md`Machine 2, because its MAD is greater`,
      md`Neither machine, because the means are the same`,
    ],
    answer: "A",
    explanation: md`"Consistent" means the amounts are close to each other. Machine 1 has the smaller MAD, so its bottles are closer to the mean of 16.0 ounces.`,
    distractorNotes: {
      B: md`The means are equal. Besides, the mean tells you about center, not about how consistent the amounts are.`,
      C: md`A greater MAD means the amounts vary **more**.`,
      D: md`The means are the same, but the spreads are different. Use the MAD to compare spread.`,
    },
  },
  {
    id: "7.SP.4-10",
    standard: "NC.7.SP.4",
    type: "mc",
    calculator: false,
    difficulty: 1,
    prompt: md`The ages, in years, of random samples of visitors to two trampoline parks are shown.

- Park 1: 8, 9, 9, 10, 11, 12, 13, 75
- Park 2: 10, 11, 12, 12, 13, 14, 15, 16

Nora wants to compare the ***typical*** ages at the two parks. Which measure should she use, and why?`,
    choices: [
      md`Mean, because it is always the best measure of center`,
      md`Median, because the 75-year-old visitor hardly changes it`,
      md`Range, because it includes the youngest and oldest visitors`,
      md`Greatest value, because it shows how old visitors can be`,
    ],
    answer: "B",
    explanation: md`The 75 is an outlier. It pulls the mean for Park 1 up to \(147 \div 8 \approx 18.4\), even though 7 of the 8 visitors are 13 or younger. The median for Park 1 is 10.5 years, which is a better picture of a typical visitor.`,
    distractorNotes: {
      A: md`The mean isn't always best. Here the 75 pulls it above the ages of 7 of the 8 visitors.`,
      C: md`The range measures **spread**. It doesn't tell you a typical age.`,
      D: md`One extreme value doesn't tell you about a typical visitor.`,
    },
  },
  {
    id: "7.SP.4-11",
    standard: "NC.7.SP.4",
    type: "numeric",
    calculator: true,
    difficulty: 2,
    prompt: md`Tomas records the cost of 5 random lunch orders at each of two cafés.

- Café 1: $8.25, $9.40, $7.95, $10.60, $8.80
- Café 2: $10.15, $11.30, $9.85, $12.45, $10.50

How much greater is the ***mean*** cost of the orders at Café 2 than at Café 1, in dollars?`,
    unit: "dollars",
    answer: "1.85",
    explanation: md`Find each mean.

- Café 1: \(45.00 \div 5 = 9.00\)
- Café 2: \(54.25 \div 5 = 10.85\)

The difference is \(10.85 - 9.00 = 1.85\), or $1.85.`,
  },
  {
    id: "7.SP.4-12",
    standard: "NC.7.SP.4",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`The numbers of hours that a random sample of 8 students volunteered last year are shown.

11, 2, 16, 8, 6, 19, 9, 14

Which box plot represents the data?`,
    choices: [
      boxPlot({ min: 0, max: 20, labelEvery: 5, rows: [{ five: [2, 6, 10, 16, 19] }] }),
      boxPlot({ min: 0, max: 20, labelEvery: 5, rows: [{ five: [2, 8, 10, 14, 19] }] }),
      boxPlot({ min: 0, max: 20, labelEvery: 5, rows: [{ five: [2, 7, 10, 15, 19] }] }),
      boxPlot({ min: 0, max: 20, labelEvery: 5, rows: [{ five: [2, 7, 11, 15, 19] }] }),
    ],
    answer: "C",
    explanation: md`Put the values in order: 2, 6, 8, 9, 11, 14, 16, 19.

- Least value: 2. Greatest value: 19.
- Median: \((9 + 11) \div 2 = 10\)
- Q1: \((6 + 8) \div 2 = 7\)
- Q3: \((14 + 16) \div 2 = 15\)

So the box goes from 7 to 15, with a line at 10.`,
    distractorNotes: {
      A: md`This uses the 2nd value, 6, and the 7th value, 16, for the quartiles. Each half has 4 values, so go halfway between its two middle values.`,
      B: md`This uses the 3rd value, 8, and the 6th value, 14, for the quartiles. Each half has 4 values, so go halfway between its two middle values.`,
      D: md`This uses the 5th value, 11, for the median. With 8 values, the median is halfway between the 4th and 5th values.`,
    },
  },
  {
    id: "7.SP.4-13",
    standard: "NC.7.SP.4",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`The box plots show the number of text messages sent in one day by random samples of 7th graders and 9th graders.

${boxPlot({ min: 0, max: 70, step: 5, labelEvery: 10, axisLabel: "Text messages", rows: [{ name: "7th graders", five: [5, 15, 20, 35, 55] }, { name: "9th graders", five: [15, 25, 40, 55, 60] }] })}

How does the 9th-grade sample compare with the 7th-grade sample?`,
    choices: [
      md`It has a greater median and a greater interquartile range.`,
      md`It has a greater median but a smaller interquartile range.`,
      md`It has a smaller median but a greater interquartile range.`,
      md`It has the same median and a greater interquartile range.`,
    ],
    answer: "A",
    explanation: md`Compare the medians: 40 for 9th graders and 20 for 7th graders. Then compare the lengths of the boxes.

- 7th graders: \(35 - 15 = 20\)
- 9th graders: \(55 - 25 = 30\)

The 9th-grade sample has the greater median and the greater interquartile range.`,
    distractorNotes: {
      B: md`This compares the **ranges**, 45 for 9th graders and 50 for 7th graders, instead of the interquartile ranges. Look at the lengths of the boxes.`,
      C: md`The medians are backward: 40 for 9th graders and 20 for 7th graders.`,
      D: md`The medians are the lines **inside** the boxes, at 40 and 20. They aren't the same.`,
    },
  },
  {
    id: "7.SP.4-14",
    standard: "NC.7.SP.4",
    type: "numeric",
    calculator: false,
    difficulty: 2,
    prompt: md`The box plots show how long random samples of 60 members at each of two gyms stayed on Monday.

${boxPlot({ min: 0, max: 100, step: 5, labelEvery: 10, axisLabel: "Time (minutes)", rows: [{ name: "Gym A", five: [20, 30, 40, 50, 80] }, { name: "Gym B", five: [35, 50, 60, 75, 90] }] })}

About how many ***more*** people in the Gym B sample than in the Gym A sample stayed longer than 50 minutes?`,
    unit: "people",
    answer: "30",
    explanation: md`Each of the four parts of a box plot holds about 25% of the data.

- Gym A: 50 is Q3, so about 25% stayed longer than 50 minutes. \(0.25 \times 60 = 15\) people.
- Gym B: 50 is Q1, so about 75% stayed longer than 50 minutes. \(0.75 \times 60 = 45\) people.

The difference is \(45 - 15 = 30\) people.`,
  },
  {
    id: "7.SP.4-15",
    standard: "NC.7.SP.4",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`Seeds are planted in two kinds of soil. The dot plots show the heights of random samples of the plants after two weeks. Each dot is one plant.

${dotPlot({ min: 0, max: 10, axisLabel: "Height (centimeters)", rows: [{ name: "Soil 1", values: [2, 3, 3, 4, 4, 4, 5, 5, 6] }, { name: "Soil 2", values: [5, 6, 6, 7, 7, 7, 8, 8, 9] }] })}

Which statement is true?`,
    choices: [
      md`The medians are the same, and the ranges are the same.`,
      md`The median for Soil 2 is greater, and the ranges are the same.`,
      md`The median for Soil 2 is greater, and the range for Soil 2 is greater.`,
      md`The medians are the same, and the range for Soil 2 is greater.`,
    ],
    answer: "B",
    explanation: md`Each plot has 9 dots, so the median is the 5th dot: 4 centimeters for Soil 1 and 7 centimeters for Soil 2. The ranges are \(6 - 2 = 4\) and \(9 - 5 = 4\) centimeters. The plants in Soil 2 are taller, but the spread is the same.`,
    distractorNotes: {
      A: md`The two plots have the same **shape**, but Soil 2's is farther to the right. Its median is 7, not 4.`,
      C: md`Soil 2 has greater **heights**, but its range is \(9 - 5 = 4\), the same as Soil 1's.`,
      D: md`This is backward. The medians are different, and the ranges are the same.`,
    },
  },
  {
    id: "7.SP.4-16",
    standard: "NC.7.SP.4",
    type: "numeric",
    calculator: true,
    difficulty: 3,
    prompt: md`A coach times 5 random sprints by each of two runners. The times, in seconds, are shown.

- Ana: 12.1, 12.9, 13.4, 12.5, 14.1
- Bea: 12.8, 13.1, 12.9, 13.2, 13.0

The mean absolute deviation (MAD) of Ana's times is how many times the MAD of Bea's times?`,
    answer: "5",
    explanation: md`Both means are \(65 \div 5 = 13\) seconds.

- Ana: the distances from 13 are 0.9, 0.1, 0.4, 0.5, and 1.1. The MAD is \(3 \div 5 = 0.6\) second.
- Bea: the distances from 13 are 0.2, 0.1, 0.1, 0.2, and 0. The MAD is \(0.6 \div 5 = 0.12\) second.

Divide: \(0.6 \div 0.12 = 5\). Bea is much more consistent.`,
  },
  {
    id: "7.SP.4-17",
    standard: "NC.7.SP.4",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`Random samples of students from three schools were asked how much time they spend on homework each night. The table shows the results.

| School | Mean | MAD |
|---|---|---|
| Oak | 30 minutes | 4 minutes |
| Birch | 31 minutes | 4 minutes |
| Elm | 44 minutes | 4 minutes |

Which conclusion is ***best*** supported by the samples?`,
    choices: [
      md`Students at all three schools tend to spend about the same time on homework.`,
      md`Students at Birch tend to spend much more time on homework than students at Oak.`,
      md`Homework times at Elm vary more than homework times at the other two schools.`,
      md`Students at Elm tend to spend more time on homework than students at the other two schools.`,
    ],
    answer: "D",
    explanation: md`Compare each gap with the MAD of 4 minutes.

- Birch and Oak: \(31 - 30 = 1\) minute, much less than one MAD. There is no clear difference.
- Elm and Birch: \(44 - 31 = 13\) minutes, more than 3 MADs. That's a clear difference.

So Elm students tend to spend more time on homework than students at the other two schools.`,
    distractorNotes: {
      A: md`The MADs are the same, but the means aren't. Elm's mean is more than 3 MADs above the others.`,
      B: md`The gap is only 1 minute, which is much less than the MAD of 4 minutes.`,
      C: md`The MAD tells how much the times vary, and all three MADs are 4 minutes. Elm has a greater **mean**.`,
    },
  },
  {
    id: "7.SP.4-18",
    standard: "NC.7.SP.4",
    type: "numeric",
    calculator: false,
    difficulty: 1,
    prompt: md`The box plots show the quiz scores of random samples of students from a morning class and an afternoon class.

${boxPlot({ min: 40, max: 100, step: 5, labelEvery: 10, axisLabel: "Quiz score (points)", rows: [{ name: "Morning", five: [50, 60, 70, 85, 95] }, { name: "Afternoon", five: [55, 65, 80, 90, 100] }] })}

How much greater is the ***median*** score for the afternoon sample than for the morning sample, in points?`,
    unit: "points",
    answer: "10",
    explanation: md`The median is the line inside the box. It's at 80 for the afternoon and at 70 for the morning. \(80 - 70 = 10\) points.`,
  },
  {
    id: "7.SP.4-19",
    standard: "NC.7.SP.4",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`The box plots show the lengths of random samples of fish from two lakes.

${boxPlot({ min: 0, max: 40, step: 2, labelEvery: 10, axisLabel: "Length (inches)", rows: [{ name: "North Lake", five: [8, 14, 16, 18, 34] }, { name: "South Lake", five: [12, 20, 22, 26, 30] }] })}

Kai says, "Fish in North Lake tend to be longer, because the longest fish came from North Lake." Which is the ***best*** response to Kai?`,
    choices: [
      md`Kai is right, because the longest fish shows which lake has longer fish.`,
      md`Kai is right, because the North Lake sample has the greater range.`,
      md`Kai is wrong, because every fish in South Lake is longer than every fish in North Lake.`,
      md`Kai is wrong, because the median and both quartiles are greater for South Lake.`,
    ],
    answer: "D",
    explanation: md`One very long fish doesn't tell you what is typical. The median is 22 inches for South Lake and 16 inches for North Lake. Q1 and Q3 are also greater for South Lake. So the fish in South Lake tend to be longer.`,
    distractorNotes: {
      A: md`This uses one extreme value. Compare the **centers** to see which fish tend to be longer.`,
      B: md`A greater range means the lengths are more spread out. It doesn't mean the fish are longer.`,
      C: md`Kai is wrong, but "every" isn't true. The longest fish did come from North Lake.`,
    },
  },
  {
    id: "7.SP.4-20",
    standard: "NC.7.SP.4",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`Random samples are taken from two groups. The Group 2 sample has a ***greater*** median and a ***smaller*** interquartile range than the Group 1 sample. Which box plots could show the samples?`,
    choices: [
      boxPlot({ min: 0, max: 40, step: 2, labelEvery: 10, rows: [{ name: "Group 1", five: [2, 8, 14, 22, 30] }, { name: "Group 2", five: [6, 16, 20, 24, 34] }] }),
      boxPlot({ min: 0, max: 40, step: 2, labelEvery: 10, rows: [{ name: "Group 1", five: [6, 16, 20, 24, 34] }, { name: "Group 2", five: [2, 8, 14, 22, 30] }] }),
      boxPlot({ min: 0, max: 40, step: 2, labelEvery: 10, rows: [{ name: "Group 1", five: [4, 10, 14, 18, 24] }, { name: "Group 2", five: [4, 12, 22, 28, 36] }] }),
      boxPlot({ min: 0, max: 40, step: 2, labelEvery: 10, rows: [{ name: "Group 1", five: [2, 12, 24, 28, 36] }, { name: "Group 2", five: [8, 12, 16, 20, 30] }] }),
    ],
    answer: "A",
    explanation: md`In choice A, the medians are 14 for Group 1 and 20 for Group 2, so Group 2's is greater. The interquartile ranges are \(22 - 8 = 14\) and \(24 - 16 = 8\), so Group 2's is smaller.`,
    distractorNotes: {
      B: md`The groups are switched. Here Group **1** has the greater median and the smaller interquartile range.`,
      C: md`Group 2 has the greater median, but its box is longer, so its interquartile range is **greater**.`,
      D: md`Group 2 has the smaller interquartile range, but its median, 16, is **less** than 24.`,
    },
  },
];

export const problems: Problem[] = [...sp3, ...sp4];
