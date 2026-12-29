import type { LessonCard } from "../../engine/types";
import { md } from "../helpers";
import { compareBoxPlots, compareMeasures, dotPlotMedians, findIqr, findMad, gapInMads } from "./generators";
import { centers, conclusions, deviations, plots, quartiles } from "./lesson-questions";
import { boxPlot, dotPlot } from "./plots";

/** "7.SP.3-01" and so on. */
const sp3 = (...ns: number[]) => ns.map((n) => `7.SP.3-${String(n).padStart(2, "0")}`);
const sp4 = (...ns: number[]) => ns.map((n) => `7.SP.4-${String(n).padStart(2, "0")}`);

export const cards: LessonCard[] = [
  {
    id: "comparing-center-and-range",
    title: "Comparing centers and ranges",
    body: md`
To compare two groups of numbers, ask two questions:

1. **Center:** What is a typical value? Use the **mean** or the **median**.
2. **Spread:** How different are the values from each other? The simplest measure is the **range**.

| Measure | How to find it |
|---|---|
| Mean | Add the values. Divide by how many there are. |
| Median | Put the values in order. Find the middle one. |
| Range | Greatest value − least value |

If there are two middle values, the median is halfway between them.

> Two bowlers each play 5 games.
>
> - Ava: 90, 95, 100, 105, 110
> - Ben: 70, 85, 100, 115, 130

Both means are \(500 \div 5 = 100\). Both medians are 100. But the ranges are different:

- Ava: \(110 - 90 = 20\)
- Ben: \(130 - 70 = 60\)

They have the same center, but Ben's scores are more spread out. Ava is more **consistent**.

**Groups can have different sizes.** Divide each total by the number of values in ***that*** group. Don't compare the totals.

**Watch for outliers.** An outlier is a value far away from the rest. Look what happens when one value changes:

- 4, 5, 6, 7, 8 has mean 6 and median 6.
- 4, 5, 6, 7, 38 has mean 12 and median 6.

The outlier pulled the mean up, but the median didn't move. When there is an outlier, the median is a better picture of a typical value.

**A handy trick:** mean × number of values = total. If 5 values have a mean of 12, their total is \(12 \times 5 = 60\).
`,
    check: {
      type: "numeric",
      prompt: md`Group 1 is 3, 5, 10. Group 2 is 6, 8, 13. How much greater is the ***mean*** of Group 2 than the mean of Group 1?`,
      answer: "3",
      explanation: md`Group 1: \((3 + 5 + 10) \div 3 = 18 \div 3 = 6\). Group 2: \((6 + 8 + 13) \div 3 = 27 \div 3 = 9\). The difference is \(9 - 6 = 3\).`,
    },
    practice: { questions: centers, generators: [compareMeasures], quiz: sp4(3, 4, 10, 11) },
  },
  {
    id: "quartiles-and-iqr",
    title: "Quartiles and the IQR",
    body: md`
The range uses only the two most extreme values, so one outlier can change it a lot. The **interquartile range (IQR)** fixes that. It measures the spread of the ***middle half*** of the data.

**Quartiles** split ordered data into four equal parts.

> 3, 5, 6, 8, 10, 11, 15, 20

1. Put the values in order. (These already are.)
2. Split them into two halves: 3, 5, 6, 8 and 10, 11, 15, 20.
3. **Q1**, the first quartile, is the median of the lower half: \((5 + 6) \div 2 = 5.5\).
4. **Q3**, the third quartile, is the median of the upper half: \((11 + 15) \div 2 = 13\).
5. \(\text{IQR} = Q3 - Q1 = 13 - 5.5 = 7.5\).

The median of all the data is \((8 + 10) \div 2 = 9\). It's also called Q2.

**What if there's an odd number of values?** Our rule: leave the middle value out of both halves.

> 2, 4, 4, 6, 9, 9, 12

The median is 6. The lower half is 2, 4, 4, so Q1 is 4. The upper half is 9, 9, 12, so Q3 is 9. The IQR is \(9 - 4 = 5\).

Some books and computer programs use a slightly different rule for quartiles, so you may see a slightly different answer there.

**What it tells you.** A small IQR means the middle half of the values are close together. A large IQR means they are spread out.

**Outliers barely matter.** If the 20 in the first list were 200, Q1 and Q3 would be the same. The IQR would still be 7.5.
`,
    check: {
      type: "numeric",
      prompt: md`What is the interquartile range (IQR) of the data below?

2, 4, 5, 7, 9, 12`,
      answer: "5",
      explanation: md`The lower half is 2, 4, 5, so Q1 is 4. The upper half is 7, 9, 12, so Q3 is 9. The IQR is \(9 - 4 = 5\).`,
    },
    practice: { questions: quartiles, generators: [findIqr], quiz: sp3(1, 16) },
  },
  {
    id: "mean-absolute-deviation",
    title: "Mean absolute deviation",
    body: md`
The **mean absolute deviation (MAD)** is another way to measure spread. It is the ***average distance from the mean***.

> 3, 5, 8, 12

1. Find the mean: \((3 + 5 + 8 + 12) \div 4 = 28 \div 4 = 7\).
2. Find how far each value is from the mean. A distance is never negative.

| Value | Distance from 7 |
|---|---|
| 3 | 4 |
| 5 | 2 |
| 8 | 1 |
| 12 | 5 |

3. Find the mean of the distances: \((4 + 2 + 1 + 5) \div 4 = 12 \div 4 = 3\).

The MAD is 3. On average, the values are 3 away from the mean.

**What it tells you.** A small MAD means the values stay close to the mean, so they are consistent. A large MAD means they are spread out. A MAD of 0 means that all the values are equal.

**Which measures go together?**

| Center | Spread that goes with it |
|---|---|
| Mean | MAD |
| Median | IQR |

**Outliers.** One extreme value changes the mean, the MAD, and the range. It usually has little or no effect on the median and the IQR.

**Shifting the data.** Add 10 to every value above: 13, 15, 18, 22. The mean goes up by 10, to 17. The distances from the mean are still 4, 2, 1, and 5. So the MAD is still 3. The whole group moved, but it didn't spread out.
`,
    check: {
      type: "numeric",
      prompt: md`What is the mean absolute deviation (MAD) of the data below?

2, 6, 7`,
      answer: "2",
      explanation: md`The mean is \(15 \div 3 = 5\). The distances from 5 are 3, 1, and 2. Their mean is \(6 \div 3 = 2\).`,
    },
    practice: { questions: deviations, generators: [findMad], quiz: [...sp3(3, 4, 5, 9, 11, 14, 15), ...sp4(9, 16)] },
  },
  {
    id: "reading-dot-and-box-plots",
    title: "Reading dot plots and box plots",
    body: md`
**In a dot plot, each dot is one value.** Dots in the same stack have the same value.

${dotPlot({ min: 0, max: 8, axisLabel: "Pets owned", rows: [{ values: [1, 1, 2, 3, 3, 3, 5, 6] }] })}

This plot shows 8 values: 1, 1, 2, 3, 3, 3, 5, 6. Once you have the list, you can find any measure. The two middle dots are both at 3, so the median is 3. The mean is \(24 \div 8 = 3\).

**A box plot shows five numbers.** It splits the data into four parts.

${boxPlot({ min: 0, max: 50, step: 5, labelEvery: 10, axisLabel: "Time (minutes)", rows: [{ five: [5, 15, 20, 30, 45] }] })}

| Part of the plot | What it shows | Here |
|---|---|---|
| End of the left whisker | Least value | 5 |
| Left side of the box | Q1 | 15 |
| Line inside the box | Median | 20 |
| Right side of the box | Q3 | 30 |
| End of the right whisker | Greatest value | 45 |

- The IQR is the length of the ***box***: \(30 - 15 = 15\).
- The range is the length of the ***whole plot***: \(45 - 5 = 40\).

**Each of the four parts holds about 25% of the data.** So about 75% of these times are 15 minutes or more, and about 50% are 20 minutes or more. A longer part doesn't have more values in it. Its values are just more spread out.

A box plot doesn't show the mean or how many values there are.

**Comparing two plots.** Check that you're reading the same scale. Then compare the medians for center. Compare the IQRs or ranges for spread.
`,
    check: {
      type: "numeric",
      prompt: md`The box plot shows the ages of the players on a team. What is the interquartile range (IQR) of the ages, in years?

${boxPlot({ min: 10, max: 30, axisLabel: "Age (years)", labelEvery: 5, rows: [{ five: [12, 15, 18, 22, 28] }] })}`,
      unit: "years",
      answer: "7",
      explanation: md`The box goes from 15 to 22, so the IQR is \(22 - 15 = 7\) years.`,
    },
    practice: {
      questions: plots,
      generators: [dotPlotMedians, compareBoxPlots],
      quiz: [...sp3(2, 6, 12, 13, 17, 18), ...sp4(1, 2, 6, 7, 12, 13, 14, 15, 18, 20)],
    },
  },
  {
    id: "overlap-and-conclusions",
    title: "Overlap and conclusions",
    body: md`
Two groups can have different means and still look a lot alike. To see if a difference is a big deal, look at how much the groups **overlap**.

These two groups overlap a lot. Their means are 5 and 6.

${dotPlot({ min: 0, max: 16, labelEvery: 2, rows: [{ name: "Group A", values: [2, 3, 4, 5, 5, 6, 7, 8] }, { name: "Group B", values: [3, 4, 5, 6, 6, 7, 8, 9] }] })}

These two groups are clearly separated. Their means are 5 and 13.

${dotPlot({ min: 0, max: 16, labelEvery: 2, rows: [{ name: "Group A", values: [2, 3, 4, 5, 5, 6, 7, 8] }, { name: "Group C", values: [10, 11, 12, 13, 13, 14, 15, 16] }] })}

**Measure the gap in MADs.** Divide the difference between the means by the MAD. All three groups have a MAD of 1.5.

- A and B: \((6 - 5) \div 1.5 \approx 0.7\). The gap is less than one MAD.
- A and C: \((13 - 5) \div 1.5 \approx 5.3\). The gap is more than five MADs.

Here is a rule of thumb for groups with about the same MAD:

| Gap between the means | What it means |
|---|---|
| 1 MAD or less | The groups overlap a lot. The difference is small. |
| 2 MADs or more | The groups are clearly separated. The difference is big. |

In between, the groups are partly separated but still overlap.

**Using samples.** If you compare two ***random samples***, you can draw conclusions about the two populations they came from.

- A clear gap between the samples: one population probably **tends to** have greater values.
- A lot of overlap: there is **no clear difference** between the populations.

**Say it carefully.**

- Say "tends to," not "always." Some values in the lower group can still beat some in the higher group.
- Compare typical values, not one extreme value. The tallest person doesn't make a whole team taller.
- Talk only about the populations that were sampled.
`,
    check: {
      type: "numeric",
      prompt: md`Two groups have means of 20 and 32. The MAD of each group is 4. The difference between the means is how many times the MAD?`,
      answer: "3",
      explanation: md`The difference is \(32 - 20 = 12\). Divide by the MAD: \(12 \div 4 = 3\). The gap is 3 MADs, so the groups are clearly separated.`,
    },
    practice: { questions: conclusions, generators: [gapInMads], quiz: [...sp3(7, 8, 10, 19, 20), ...sp4(5, 8, 17, 19)] },
  },
];
