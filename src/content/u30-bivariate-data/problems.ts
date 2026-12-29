import type { Problem } from "../../engine/types";
import { md } from "../helpers";
import { choiceTable, grid, scatter, small, twoWay } from "./figures";

/** NC.8.SP.1: construct and interpret scatter plots. */
const sp1: Problem[] = [
  {
    id: "8.SP.1-01",
    standard: "NC.8.SP.1",
    type: "mc",
    calculator: false,
    difficulty: 1,
    prompt: md`Which scatter plot shows a positive linear association?`,
    choices: [
      scatter({ x: [-6, 6], y: [-6, 6], labelEvery: [2, 2], small: true, points: [[-5, 3], [-4, -3], [-3, 1], [-2, 5], [-1, -5], [1, 4], [2, -2], [3, -5], [4, 3], [5, -1]] }),
      scatter({ x: [-6, 6], y: [-6, 6], labelEvery: [2, 2], small: true, points: [[-5, 5], [-4, 3], [-3, 4], [-2, 2], [-1, 1], [1, -1], [2, -2], [3, -2], [4, -4], [5, -5]] }),
      scatter({ x: [-6, 6], y: [-6, 6], labelEvery: [2, 2], small: true, points: [[-5, -3], [-4, -4], [-3, -2], [-2, -2], [-1, -1], [1, 1], [2, 1], [3, 3], [4, 2], [5, 4]] }),
      scatter({ x: [-6, 6], y: [-6, 6], labelEvery: [2, 2], small: true, points: [[-5, 5], [-4, 1], [-3, -2], [-2, -3], [-1, -5], [1, -5], [2, -3], [3, -2], [4, 2], [5, 5]] }),
    ],
    answer: "C",
    explanation: md`In a positive linear association, the points go **up** from left to right and stay close to a straight line. Only the points in choice C do that.`,
    distractorNotes: {
      A: md`These points are scattered with no pattern, so there is no association.`,
      B: md`These points go **down** from left to right. That's a negative association.`,
      D: md`These points go down and then up, along a curve. That's a nonlinear association.`,
    },
  },
  {
    id: "8.SP.1-02",
    standard: "NC.8.SP.1",
    type: "mc",
    calculator: false,
    difficulty: 1,
    prompt: md`Which scatter plot shows ***no*** association between \(x\) and \(y\)?`,
    choices: [
      small([[1, 1], [2, 2], [3, 4], [4, 4], [5, 5], [6, 7], [7, 7], [8, 9], [8, 1]]),
      small([[1, 6], [2, 2], [3, 9], [4, 4], [5, 7], [6, 1], [7, 8], [8, 3], [9, 6]]),
      small([[1, 9], [2, 7], [3, 8], [4, 6], [5, 6], [6, 4], [7, 4], [8, 2], [9, 2]]),
      small([[1, 1], [2, 1], [3, 1], [4, 2], [5, 2], [6, 3], [7, 5], [8, 7], [9, 10]]),
    ],
    answer: "B",
    explanation: md`With no association, knowing \(x\) doesn't help you guess \(y\). In choice B, the points jump up and down all over the grid with no pattern.`,
    distractorNotes: {
      A: md`One point is far from the rest, but all the others go up along a line. That is a positive association with one outlier.`,
      C: md`These points go down from left to right, so there is a negative association.`,
      D: md`These points follow a curve that gets steeper. A curved pattern is still an association.`,
    },
  },
  {
    id: "8.SP.1-03",
    standard: "NC.8.SP.1",
    type: "mc",
    calculator: false,
    difficulty: 1,
    prompt: md`Each point in the scatter plot shows one student. It shows how many hours the student slept and how many mistakes the student made on a puzzle the next day.

${scatter({ x: [0, 11], y: [0, 12], xLabel: "Hours of sleep", yLabel: "Mistakes", points: [[4, 11], [5, 10], [5, 8], [6, 9], [7, 6], [7, 7], [8, 5], [9, 4], [9, 2], [10, 2]] })}

Which choice ***best*** describes the association?`,
    choices: [md`Positive linear association`, md`Negative linear association`, md`Nonlinear association`, md`No association`],
    answer: "B",
    explanation: md`From left to right, the points go **down**, close to a straight line. Students who slept more tended to make fewer mistakes. That is a negative linear association.`,
    distractorNotes: {
      A: md`Fewer mistakes is a good thing, but "positive" doesn't mean "good." It means \(y\) goes **up** as \(x\) goes up.`,
      C: md`The points stay close to one straight line. They don't bend.`,
      D: md`The points don't sit exactly on a line, but they have a clear downward trend.`,
    },
  },
  {
    id: "8.SP.1-04",
    standard: "NC.8.SP.1",
    type: "numeric",
    calculator: false,
    difficulty: 1,
    prompt: md`Each point in the scatter plot shows one piano student.

${scatter({ x: [0, 8], y: [0, 10], xLabel: "Hours of practice each week", yLabel: "Songs learned", points: [[1, 2], [2, 1], [2, 3], [3, 4], [4, 4], [5, 6], [5, 5], [6, 7], [7, 6], [7, 9]] })}

How many of these students practice ***more than*** 4 hours each week?`,
    unit: "students",
    answer: "5",
    explanation: md`Count the points to the **right** of 4 on the hours axis. There are 2 points at 5 hours, 1 at 6 hours, and 2 at 7 hours: \(2 + 1 + 2 = 5\). The student at exactly 4 hours doesn't count.`,
  },
  {
    id: "8.SP.1-05",
    standard: "NC.8.SP.1",
    type: "mc",
    calculator: false,
    difficulty: 1,
    prompt: md`Which two quantities are ***most likely*** to have a negative association?`,
    choices: [
      md`The outside temperature and the number of snow cones a stand sells`,
      md`A student's shoe size and the number of books the student owns`,
      md`The number of miles a car has been driven and the price it can be sold for`,
      md`The number of people at a dinner and the number of plates used`,
    ],
    answer: "C",
    explanation: md`In a negative association, one quantity tends to go **down** as the other goes **up**. A car that has been driven more miles usually sells for less.`,
    distractorNotes: {
      A: md`Stands sell more snow cones on hotter days. Both go up together, so that's a positive association.`,
      B: md`Shoe size doesn't tell you anything about how many books someone owns. That's no association.`,
      D: md`More people use more plates. Both go up together, so that's a positive association.`,
    },
  },
  {
    id: "8.SP.1-06",
    standard: "NC.8.SP.1",
    type: "mc",
    calculator: false,
    difficulty: 1,
    prompt: md`Which point on the scatter plot is an outlier?

${scatter({
  x: [0, 10], y: [0, 10],
  points: [[2, 2], [3, 4], [4, 4], [6, 6], [6, 7], [7, 7], [8, 9]],
  names: [{ at: [1, 2], label: "P", dir: "nw" }, { at: [5, 5], label: "Q", dir: "nw" }, { at: [9, 9], label: "R", dir: "ne" }, { at: [8, 2], label: "S", dir: "ne" }],
})}`,
    choices: [md`Point \(P\)`, md`Point \(Q\)`, md`Point \(R\)`, md`Point \(S\)`],
    answer: "D",
    explanation: md`An outlier is far from the pattern of the other points. Most of the points go up along a line. Point \(S\) at (8, 2) is far below that line.`,
    distractorNotes: {
      A: md`Point \(P\) is the farthest left, but it fits the upward trend.`,
      B: md`Point \(Q\) is in the middle of the trend.`,
      C: md`Point \(R\) is at the end of the trend, but it still follows the same line as the others.`,
    },
  },
  {
    id: "8.SP.1-07",
    standard: "NC.8.SP.1",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`Which scatter plot shows a nonlinear association?`,
    choices: [
      small([[1, 2], [2, 5], [3, 7], [4, 8], [5, 9], [6, 8], [7, 7], [8, 4], [9, 2]]),
      small([[1, 8], [2, 9], [3, 7], [4, 7], [5, 5], [6, 5], [7, 3], [8, 3], [9, 1]]),
      small([[1, 3], [2, 8], [3, 5], [4, 1], [5, 9], [6, 3], [7, 7], [8, 2], [9, 6]]),
      small([[1, 1], [2, 1], [3, 3], [4, 3], [5, 6], [6, 5], [7, 8], [8, 7], [9, 9]]),
    ],
    answer: "A",
    explanation: md`A nonlinear association has a clear pattern, but the pattern isn't a straight line. In choice A, the points go up and then come back down along a curve.`,
    distractorNotes: {
      B: md`These points go down along a straight line. That's a negative **linear** association.`,
      C: md`These points don't follow a line, but they don't follow a curve either. There is no pattern, so there is no association.`,
      D: md`These points wiggle a little, but they go up along a straight line. That's a positive **linear** association.`,
    },
  },
  {
    id: "8.SP.1-08",
    standard: "NC.8.SP.1",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`A hiker measured the air temperature at several heights on a mountain.

${scatter({ x: [0, 9], y: [30, 70], step: [1, 5], breakY: true, xLabel: "Height (thousands of feet)", yLabel: "Temperature (°F)", points: [[0, 66], [1, 64], [2, 58], [3, 57], [4, 52], [5, 50], [6, 44], [7, 43], [8, 38]] })}

Which statement is true?`,
    choices: [
      md`As the height increases, the temperature tends to decrease.`,
      md`As the height increases, the temperature tends to increase.`,
      md`As the height increases, the temperature stays about the same.`,
      md`There is no association, because the points are not exactly on a line.`,
    ],
    answer: "A",
    explanation: md`From left to right, the points go down. Greater heights go with lower temperatures, so the temperature tends to **decrease** as the height increases.`,
    distractorNotes: {
      B: md`That would be true if the points went **up** from left to right. These go down.`,
      C: md`The temperature goes from about 66°F down to about 38°F. That is a big change.`,
      D: md`Real data are almost never exactly on a line. A clear trend is enough for an association.`,
    },
  },
  {
    id: "8.SP.1-09",
    standard: "NC.8.SP.1",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`A scientist measured the length and weight of some fish from a lake.

${scatter({ x: [0, 20], y: [0, 10], step: [2, 1], xLabel: "Length (inches)", yLabel: "Weight (pounds)", points: [[4, 1], [5, 1], [5, 2], [6, 1], [6, 2], [7, 2], [14, 7], [15, 6], [15, 8], [16, 7], [16, 8], [17, 9]] })}

Which statement ***best*** describes the data?`,
    choices: [
      md`There is one cluster of fish that are about 10 inches long.`,
      md`There are two clusters: short, light fish and long, heavy fish.`,
      md`There are two clusters: short, heavy fish and long, light fish.`,
      md`There are no clusters, and the longest fish is an outlier.`,
    ],
    answer: "B",
    explanation: md`A cluster is a group of points close together. One cluster has lengths from 4 to 7 inches and weights of 1 or 2 pounds (short and light). The other has lengths from 14 to 17 inches and weights from 6 to 9 pounds (long and heavy).`,
    distractorNotes: {
      A: md`10 inches is in the **gap** between the two groups. No fish is that long.`,
      C: md`This matches the lengths with the wrong weights. The cluster on the left is low, so those short fish are light.`,
      D: md`The points form two tight groups. The longest fish is close to the others in its group, so it isn't an outlier.`,
    },
  },
  {
    id: "8.SP.1-10",
    standard: "NC.8.SP.1",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`Which scatter plot shows the data in the table?

| \(x\) | 1 | 2 | 4 | 5 | 7 |
|---|---|---|---|---|---|
| \(y\) | 6 | 5 | 5 | 3 | 1 |`,
    choices: [
      scatter({ x: [0, 8], y: [0, 8], small: true, points: [[1, 6], [2, 5], [4, 5], [5, 3], [7, 1]] }),
      scatter({ x: [0, 8], y: [0, 8], small: true, points: [[6, 1], [5, 2], [5, 4], [3, 5], [1, 7]] }),
      scatter({ x: [0, 8], y: [0, 8], small: true, points: [[1, 1], [2, 3], [4, 5], [5, 5], [7, 6]] }),
      scatter({ x: [0, 8], y: [0, 8], small: true, points: [[1, 6], [2, 5], [3, 5], [4, 3], [5, 1]] }),
    ],
    answer: "A",
    explanation: md`Each column of the table is one point \((x, y)\): (1, 6), (2, 5), (4, 5), (5, 3), and (7, 1). Go across to \(x\) and up to \(y\). Choice A has these five points.`,
    distractorNotes: {
      B: md`This switches \(x\) and \(y\). The table's first point is (1, 6), not (6, 1).`,
      C: md`This puts the \(y\)-values in the opposite order. When \(x = 1\), \(y\) should be 6.`,
      D: md`This puts the points at \(x = 1, 2, 3, 4, 5\). The table skips from 2 to 4 and from 5 to 7.`,
    },
  },
  {
    id: "8.SP.1-11",
    standard: "NC.8.SP.1",
    type: "numeric",
    calculator: false,
    difficulty: 2,
    prompt: md`Each point in the scatter plot shows one tomato plant.

${scatter({ x: [0, 10], y: [0, 16], step: [1, 1], labelEvery: [1, 2], xLabel: "Hours of light each day", yLabel: "Height (inches)", points: [[2, 4], [2, 6], [4, 7], [4, 8], [6, 9], [6, 12], [6, 14], [8, 13], [8, 15]] })}

Look at the plants that get 6 hours of light each day. How much taller is the tallest one than the shortest one?`,
    unit: "inches",
    answer: "5",
    explanation: md`The plants with 6 hours of light are the points above 6 on the bottom axis. Their heights are 9, 12, and 14 inches. The difference is \(14 - 9 = 5\) inches.`,
  },
  {
    id: "8.SP.1-12",
    standard: "NC.8.SP.1",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`Each point in the scatter plot shows one basketball player. Each player took 20 free throws.

${scatter({ x: [0, 8], y: [0, 20], step: [1, 2], xLabel: "Hours of practice", yLabel: "Free throws made", points: [[1, 4], [2, 6], [3, 8], [3, 10], [4, 10], [5, 12], [6, 14], [7, 16], [7, 18], [1, 18]] })}

Which statement describes the outlier?`,
    choices: [
      md`The player practiced 18 hours and made 1 free throw.`,
      md`The player practiced 1 hour and made 4 free throws.`,
      md`The player practiced 7 hours and made 18 free throws.`,
      md`The player practiced 1 hour and made 18 free throws.`,
    ],
    answer: "D",
    explanation: md`Most of the points go up along a line. The point at (1, 18) is far above that line. The \(x\)-value is the hours and the \(y\)-value is the free throws, so this player practiced 1 hour and made 18 free throws.`,
    distractorNotes: {
      A: md`This switches the two numbers. Hours are on the bottom axis.`,
      B: md`The point (1, 4) fits the trend. It's the lowest point, but the lowest point isn't always an outlier.`,
      C: md`The point (7, 18) fits the trend. It's high, but so are the points near it.`,
    },
  },
  {
    id: "8.SP.1-13",
    standard: "NC.8.SP.1",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`The scatter plot shows 8 data points.

${scatter({ x: [0, 10], y: [0, 10], points: [[1, 9], [2, 8], [3, 8], [4, 6], [5, 5], [6, 5], [7, 3], [8, 2]] })}

One more point is added. Which point would be an outlier?`,
    choices: [md`(0, 10)`, md`(4, 7)`, md`(8, 9)`, md`(9, 1)`],
    answer: "C",
    explanation: md`The points go down from left to right. Near \(x = 8\), the trend has \(y\)-values close to 2. The point (8, 9) would be far above the trend, so it would be an outlier.`,
    distractorNotes: {
      A: md`(0, 10) would be the highest point, but it continues the trend up to the left.`,
      B: md`(4, 7) would be right next to the point (4, 6), in the middle of the trend.`,
      D: md`(9, 1) would be the lowest point, but it continues the trend down to the right.`,
    },
  },
  {
    id: "8.SP.1-14",
    standard: "NC.8.SP.1",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`A school store tried a different price for a notebook each week. The table shows the results.

| Price (dollars) | 3 | 1 | 5 | 2 | 4 | 6 |
|---|---|---|---|---|---|---|
| Notebooks sold | 31 | 52 | 14 | 41 | 23 | 5 |

Which choice ***best*** describes the association between the price and the number of notebooks sold?`,
    choices: [md`Negative linear association`, md`Positive linear association`, md`Nonlinear association`, md`No association`],
    answer: "A",
    explanation: md`Put the prices in order: 1, 2, 3, 4, 5, 6. The numbers sold are then 52, 41, 31, 23, 14, 5. They go down by about 9 or 10 each time the price goes up by $1. That is a negative linear association.`,
    distractorNotes: {
      B: md`In order of price, the numbers sold go **down**: 52, 41, 31, 23, 14, 5.`,
      C: md`The numbers sold drop by about the **same** amount for each dollar, so the points are close to a line.`,
      D: md`The prices in the table are out of order, so the numbers seem to jump around. Put the prices in order first.`,
    },
  },
  {
    id: "8.SP.1-15",
    standard: "NC.8.SP.1",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`An engineer tested how far a car can go on one gallon of gas at different speeds.

${scatter({ x: [0, 90], y: [0, 40], step: [10, 5], xLabel: "Speed (miles per hour)", yLabel: "Miles per gallon", points: [[10, 15], [20, 24], [30, 31], [40, 35], [50, 36], [60, 32], [70, 26], [80, 20]] })}

Which statement ***best*** describes the data?`,
    choices: [
      md`The association is linear, because the points follow a pattern.`,
      md`There is no association, because the points go both up and down.`,
      md`The association is positive, because the miles per gallon increase at every speed.`,
      md`The association is nonlinear. The miles per gallon increase up to about 50 miles per hour and then decrease.`,
    ],
    answer: "D",
    explanation: md`The points follow a clear curve. They rise until a speed of about 50 miles per hour and then fall. A curved pattern is a **nonlinear** association.`,
    distractorNotes: {
      A: md`There is a pattern, but it isn't a straight line.`,
      B: md`Going up and then down along a smooth curve **is** a pattern, so there is an association.`,
      C: md`The points go up only until about 50 miles per hour. After that, they go down.`,
    },
  },
  {
    id: "8.SP.1-16",
    standard: "NC.8.SP.1",
    type: "mc",
    calculator: false,
    difficulty: 3,
    prompt: md`The scatter plot shows the ages and prices of some used cars.

${scatter({ x: [0, 10], y: [0, 20], step: [1, 1], labelEvery: [1, 2], xLabel: "Age (years)", yLabel: "Price (thousands of dollars)", points: [[1, 18], [2, 16], [3, 15], [4, 13], [5, 9], [6, 11], [7, 7], [8, 6], [9, 4]] })}

Omar says, "The association can't be negative, because the 6-year-old car costs more than the 5-year-old car." Which statement is true?`,
    choices: [
      md`Omar is right. In a negative association, every older car has to cost less.`,
      md`Omar is right. The points are not all on one line, so there is no association.`,
      md`Omar is wrong. An association describes the overall trend, and one pair of points can go against it.`,
      md`Omar is wrong. The association is positive, because the ages go up from left to right.`,
    ],
    answer: "C",
    explanation: md`Look at all of the points together. The prices drop from about $18,000 to about $4,000 as the cars get older, so the overall trend is negative. One pair of cars that goes the other way doesn't change the trend.`,
    distractorNotes: {
      A: md`An association is about what **tends** to happen. It doesn't have to be true for every pair of points.`,
      B: md`The points don't have to be exactly on a line. They only have to show a clear trend.`,
      D: md`The ages on the bottom axis always go up from left to right. What matters is whether the **prices** go up or down.`,
    },
  },
  {
    id: "8.SP.1-17",
    standard: "NC.8.SP.1",
    type: "numeric",
    calculator: false,
    difficulty: 2,
    prompt: md`Nia measured 20 leaves from two kinds of trees. The scatter plot shows her data.

${scatter({ x: [0, 16], y: [0, 14], step: [1, 1], labelEvery: [2, 2], xLabel: "Length (centimeters)", yLabel: "Width (centimeters)", points: [[3, 2], [3, 3], [4, 2], [4, 3], [4, 4], [5, 2], [5, 3], [5, 4], [5, 5], [6, 3], [6, 4], [6, 5], [12, 10], [12, 11], [13, 10], [13, 11], [13, 12], [14, 11], [14, 12], [14, 13]] })}

What percent of the leaves are in the cluster of ***larger*** leaves?`,
    unit: "percent",
    answer: "40",
    explanation: md`The larger leaves are the cluster at the top right. It has 8 points: 2 leaves are 12 centimeters long, 3 are 13 centimeters, and 3 are 14 centimeters. There are 20 leaves in all: \(\tfrac{8}{20} = \tfrac{40}{100} = 40\%\).`,
  },
  {
    id: "8.SP.1-18",
    standard: "NC.8.SP.1",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`Several candles were the same height when they were lit. Each one burned for a different number of hours before it was measured. Which scatter plot ***most likely*** shows the data?`,
    choices: (
      [
        [[1, 1], [2, 2], [3, 2.6], [4, 4], [5, 4.6], [6, 6], [7, 7], [8, 7.6]],
        [[1, 5], [2, 2], [3, 7], [4, 3], [5, 8], [6, 2], [7, 6], [8, 4]],
        [[1, 8], [2, 5.4], [3, 3.4], [4, 2.2], [5, 2.4], [6, 3.6], [7, 5.4], [8, 7.6]],
        [[1, 7.8], [2, 7], [3, 5.8], [4, 5.2], [5, 4], [6, 3.4], [7, 2], [8, 1.4]],
      ] as [number, number][][]
    ).map((points) => scatter({ x: [0, 9], y: [0, 9], small: true, noNumbers: true, xLabel: "Hours burned", yLabel: "Height", points })),
    answer: "D",
    explanation: md`A candle gets shorter as it burns. More hours go with a smaller height, so the points should go down from left to right. The candles burn at about the same speed, so the points stay close to a line.`,
    distractorNotes: {
      A: md`These points go up. That would mean the candles get **taller** as they burn.`,
      B: md`These points have no pattern. But the height does depend on how long the candle has burned.`,
      C: md`These points go down and then back up. A candle that burned longer should be shorter, not taller.`,
    },
  },
  {
    id: "8.SP.1-19",
    standard: "NC.8.SP.1",
    type: "numeric",
    calculator: false,
    difficulty: 3,
    prompt: md`The scatter plot shows the scores of 7 students on a quiz.

${scatter({ x: [0, 8], y: [0, 18], step: [1, 1], labelEvery: [1, 2], xLabel: "Hours of studying", yLabel: "Quiz score", points: [[1, 9], [2, 11], [3, 12], [4, 14], [5, 16], [6, 16], [5, 3]] })}

One of the points is an outlier. What is the mean score of the ***other*** 6 students?`,
    unit: "points",
    answer: "13",
    explanation: md`The point (5, 3) is far below the trend, so it is the outlier. The other scores are 9, 11, 12, 14, 16, and 16. Their sum is 78, and \(78 \div 6 = 13\).`,
  },
  {
    id: "8.SP.1-20",
    standard: "NC.8.SP.1",
    type: "numeric",
    calculator: false,
    difficulty: 2,
    prompt: md`Each point in the scatter plot shows one day at a juice stand.

${scatter({ x: [0, 40], y: [0, 90], step: [5, 10], labelEvery: [10, 10], xLabel: "High temperature (°C)", yLabel: "Drinks sold", points: [[10, 10], [15, 20], [20, 30], [23, 40], [25, 50], [28, 50], [30, 70], [35, 80]] })}

How many more drinks did the stand sell on the day with a high of 30°C than on the day with a high of 20°C?`,
    unit: "drinks",
    answer: "40",
    explanation: md`Find 30 on the bottom axis and go up to the point: 70 drinks. Do the same for 20: 30 drinks. The difference is \(70 - 30 = 40\) drinks.`,
  },
];

/** The same points for every choice of 8.SP.2-01. */
const fitPoints: [number, number][] = [[1, 3], [2, 3], [3, 5], [4, 5], [5, 7], [6, 7], [7, 9], [8, 9]];

/** NC.8.SP.2: fit a line to a scatter plot and judge the fit. */
const sp2: Problem[] = [
  {
    id: "8.SP.2-01",
    standard: "NC.8.SP.2",
    type: "mc",
    calculator: false,
    difficulty: 1,
    prompt: md`The same data are shown in all four scatter plots. Which line fits the data ***best***?`,
    choices: [
      small(fitPoints, [[0, 6], [10, 6]]),
      small(fitPoints, [[0, 4.5], [5, 9.5]]),
      small(fitPoints, [[0, 1.5], [8, 9.5]]),
      small(fitPoints, [[0, 0], [5, 10]]),
    ],
    answer: "C",
    explanation: md`A good line of fit follows the trend and stays close to all of the points, with about half of them on each side. The line in choice C does this.`,
    distractorNotes: {
      A: md`Half the points are above this line, but it's flat. The data go **up** from left to right.`,
      B: md`This line has the right steepness, but every point is **below** it. It is too high.`,
      D: md`This line is too steep. It is far above the points on the right.`,
    },
  },
  {
    id: "8.SP.2-02",
    standard: "NC.8.SP.2",
    type: "mc",
    calculator: false,
    difficulty: 1,
    prompt: md`Mr. Reyes measured the height and arm span of 8 people. He drew a line of fit.

${scatter({ x: [56, 70], y: [54, 72], step: [2, 2], small: true, breakX: true, breakY: true, xLabel: "Height (inches)", yLabel: "Arm span (inches)", points: [[57, 58], [59, 58], [60, 62], [62, 61], [63, 65], [65, 64], [66, 68], [68, 67]], line: [[56, 56.5], [70, 70.5]] })}

Which statement ***best*** describes the line?`,
    choices: [
      md`It fits the data well, because the points are close to it, with about half on each side.`,
      md`It fits the data well, because it touches the first point and the last point.`,
      md`It does not fit the data well, because it does not go through every point.`,
      md`It does not fit the data well, because some of the points are below it.`,
    ],
    answer: "A",
    explanation: md`All of the points are close to the line, and it goes up the way the points do. Four points are above it and four are below it. That makes it a good fit.`,
    distractorNotes: {
      B: md`The line doesn't touch those points, and it doesn't have to. What matters is how close it is to **all** the points.`,
      C: md`Real data are not perfectly on a line, so a line of fit usually misses most of the points.`,
      D: md`A good line of fit **should** have some points below it and some above it.`,
    },
  },
  {
    id: "8.SP.2-03",
    standard: "NC.8.SP.2",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`Which equation ***best*** models the data in the scatter plot?

${scatter({ x: [0, 10], y: [0, 10], points: [[1, 3], [2, 5], [4, 4], [5, 6], [6, 6], [7, 7], [9, 7]] })}`,
    choices: [md`\(y = \ng \tfrac{1}{2}x + 3\)`, md`\(y = \tfrac{1}{2}x - 3\)`, md`\(y = 3x + \tfrac{1}{2}\)`, md`\(y = \tfrac{1}{2}x + 3\)`],
    answer: "D",
    explanation: md`Follow the trend back to the \(y\)-axis. It meets the axis near 3, so the \(y\)-intercept is about 3. The trend goes up about 1 unit for every 2 units to the right, so the slope is about \(\tfrac12\). The equation is \(y = \tfrac12 x + 3\).`,
    distractorNotes: {
      A: md`A negative slope goes **down** from left to right. These points go up.`,
      B: md`This line would start at \(\ng 3\), below all of the points.`,
      C: md`This switches the slope and the \(y\)-intercept. It would go up 3 units for every 1 unit to the right, which is much too steep.`,
    },
  },
  {
    id: "8.SP.2-04",
    standard: "NC.8.SP.2",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`Which equation ***best*** models the data in the scatter plot?

${scatter({ x: [0, 10], y: [0, 10], points: [[1, 8], [2, 6], [3, 7], [4, 5], [5, 3], [6, 4], [7, 2], [8, 1]] })}`,
    choices: [md`\(y = \ng x + 9\)`, md`\(y = \ng x - 9\)`, md`\(y = \ng 9x + 1\)`, md`\(y = x + 9\)`],
    answer: "A",
    explanation: md`Follow the trend back to the \(y\)-axis. It meets the axis near 9. The points go down about 1 unit for each unit to the right, so the slope is about \(\ng 1\). The equation is \(y = \ng x + 9\).`,
    distractorNotes: {
      B: md`This line starts at \(\ng 9\) and goes down, so it's below all of the points.`,
      C: md`This switches the numbers. A slope of \(\ng 9\) would drop 9 units for each unit to the right.`,
      D: md`This line goes **up** from 9. The points go down.`,
    },
  },
  {
    id: "8.SP.2-05",
    standard: "NC.8.SP.2",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`Eli checked his phone's battery at several times during the day.

${scatter({ x: [0, 9], y: [0, 100], step: [1, 10], labelEvery: [1, 20], xLabel: "Hours of use", yLabel: "Battery (percent)", points: [[1, 92], [2, 78], [3, 72], [4, 58], [5, 52], [6, 39], [7, 31], [8, 19]] })}

Which equation ***best*** models the data?`,
    choices: [md`\(y = \ng 100x + 10\)`, md`\(y = \ng 20x + 100\)`, md`\(y = \ng 10x + 100\)`, md`\(y = 10x + 100\)`],
    answer: "C",
    explanation: md`At 0 hours the trend is near 100 percent. By 8 hours it is near 20 percent. That's a drop of about 80 in 8 hours, or 10 each hour. So the slope is about \(\ng 10\) and the equation is \(y = \ng 10x + 100\).`,
    distractorNotes: {
      A: md`This switches the slope and the \(y\)-intercept. The battery starts near 100 and drops about 10 each hour.`,
      B: md`This drops too fast. It would reach 0 after 5 hours, but the battery was still near 50 percent then.`,
      D: md`This goes **up** 10 each hour. The battery goes down.`,
    },
  },
  {
    id: "8.SP.2-06",
    standard: "NC.8.SP.2",
    type: "mc",
    calculator: false,
    difficulty: 1,
    prompt: md`For which scatter plot does it make sense to draw a line of fit?`,
    choices: [
      small([[1, 1], [2, 1], [3, 1], [4, 1], [5, 2], [6, 3], [7, 5], [8, 8]]),
      small([[1, 9], [2, 7], [3, 7], [4, 5], [5, 6], [6, 4], [7, 2], [8, 2], [9, 1]]),
      small([[1, 5], [2, 9], [3, 2], [4, 7], [5, 1], [6, 8], [7, 3], [8, 7], [9, 4]]),
      small([[1, 1], [2, 5], [3, 7], [4, 9], [5, 9], [6, 9], [7, 7], [8, 4], [9, 1]]),
    ],
    answer: "B",
    explanation: md`A line of fit makes sense when the points have a **linear** association. In choice B, the points go down close to a straight line.`,
    distractorNotes: {
      A: md`These points stay low and then shoot up. That's a curve, so a line would miss the pattern.`,
      C: md`These points have no pattern, so no line describes them.`,
      D: md`These points go up and then down. One line can't do both.`,
    },
  },
  {
    id: "8.SP.2-07",
    standard: "NC.8.SP.2",
    type: "numeric",
    calculator: false,
    difficulty: 2,
    prompt: md`Tia drew a line of fit for data about a sunflower. The line goes through the points (2, 5) and (6, 11).

${scatter({ x: [0, 10], y: [0, 18], step: [1, 1], labelEvery: [1, 2], xLabel: "Weeks", yLabel: "Height (centimeters)", points: [[1, 4], [3, 6], [4, 9], [5, 9], [7, 13], [8, 13], [9, 16]], line: [[2, 5], [6, 11]] })}

What is the slope of the line of fit?`,
    answer: "1.5",
    explanation: md`Slope is the change in \(y\) divided by the change in \(x\): \(\dfrac{11 - 5}{6 - 2} = \dfrac{6}{4} = 1.5\).`,
  },
  {
    id: "8.SP.2-08",
    standard: "NC.8.SP.2",
    type: "numeric",
    calculator: true,
    difficulty: 2,
    prompt: md`A line of fit for a scatter plot goes through the points (4, 30.5) and (10, 47.3). What is the \(y\)-intercept of the line?`,
    answer: "19.3",
    explanation: md`Slope: \(\dfrac{47.3 - 30.5}{10 - 4} = \dfrac{16.8}{6} = 2.8\). Now use \(y = 2.8x + b\) with the point (4, 30.5): \(30.5 = 2.8(4) + b\), so \(30.5 = 11.2 + b\) and \(b = 19.3\).`,
  },
  {
    id: "8.SP.2-09",
    standard: "NC.8.SP.2",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`Lena drew the line shown to fit the data.

${scatter({ x: [0, 10], y: [0, 10], points: [[1, 2], [2, 3], [3, 3], [4, 4], [5, 6], [6, 6], [7, 8], [8, 9]], line: [[0, 5], [10, 5]] })}

Which statement is true?`,
    choices: [
      md`The line is a good fit, because half of the points are above it and half are below it.`,
      md`The line is not a good fit, because it does not follow the upward trend of the points.`,
      md`The line is not a good fit, because it does not go through any of the points.`,
      md`The line is a good fit, because it goes through the middle of the grid.`,
    ],
    answer: "B",
    explanation: md`The points go up from left to right, but the line is flat. The points on the left are all below it and the points on the right are all above it. A good line of fit follows the trend.`,
    distractorNotes: {
      A: md`Four points are above and four are below, but that isn't enough. The line also has to go in the same direction as the points.`,
      C: md`The conclusion is right, but the reason is wrong. A good line of fit can miss every point.`,
      D: md`The middle of the **grid** doesn't matter. The line should follow the **points**.`,
    },
  },
  {
    id: "8.SP.2-10",
    standard: "NC.8.SP.2",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`Which equation ***best*** models the data in the table?

| \(x\) | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| \(y\) | 7 | 11 | 12 | 17 | 18 | 23 |`,
    choices: [md`\(y = x + 6\)`, md`\(y = 3x + 4\)`, md`\(y = 4x + 3\)`, md`\(y = \ng 3x + 10\)`],
    answer: "B",
    explanation: md`From \(x = 1\) to \(x = 6\), \(y\) goes up by 16. That's about 3 for each 1 in \(x\), so the slope is about 3. Try \(y = 3x + 4\): it gives 7, 10, 13, 16, 19, 22. Every value is within 1 of the table.`,
    distractorNotes: {
      A: md`This matches the first point, but it goes up too slowly. At \(x = 6\) it gives 12, not 23.`,
      C: md`This switches the slope and the \(y\)-intercept. It matches the first two points, but at \(x = 6\) it gives 27, not 23.`,
      D: md`This matches the first point, but then it goes **down**. The \(y\)-values go up.`,
    },
  },
  {
    id: "8.SP.2-11",
    standard: "NC.8.SP.2",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`Each point in the scatter plot shows one runner's workout. The time includes a warm-up. A line of fit is drawn.

${scatter({ x: [0, 10], y: [0, 30], step: [1, 2], labelEvery: [1, 4], xLabel: "Laps", yLabel: "Time (minutes)", points: [[1, 9], [2, 9], [3, 13], [4, 13], [5, 17], [6, 19], [7, 19], [8, 23], [9, 23]], line: [[0, 6], [10, 26]] })}

Which equation represents the line of fit?`,
    choices: [md`\(y = \tfrac{1}{2}x + 6\)`, md`\(y = 2x + 6\)`, md`\(y = 2x + 26\)`, md`\(y = 6x + 2\)`],
    answer: "B",
    explanation: md`The line crosses the \(y\)-axis at 6, so the \(y\)-intercept is 6. It goes from (0, 6) to (10, 26), so the slope is \(\dfrac{26 - 6}{10 - 0} = \dfrac{20}{10} = 2\). The equation is \(y = 2x + 6\).`,
    distractorNotes: {
      A: md`This slope is upside down: it divides the change in \(x\) by the change in \(y\).`,
      C: md`26 is the height at the **right** end of the line. The \(y\)-intercept is at the left, where \(x = 0\).`,
      D: md`This switches the slope and the \(y\)-intercept.`,
    },
  },
  {
    id: "8.SP.2-12",
    standard: "NC.8.SP.2",
    type: "numeric",
    calculator: false,
    difficulty: 2,
    prompt: md`Each point in the scatter plot shows one beekeeper. A line of fit is drawn.

${scatter({ x: [0, 9], y: [0, 20], step: [1, 1], labelEvery: [1, 2], xLabel: "Hives", yLabel: "Honey (gallons)", points: [[2, 7], [3, 7], [4, 11], [5, 11], [6, 17], [7, 15], [8, 17]], line: [[0, 2], [8, 18]] })}

One beekeeper has 6 hives. How many more gallons of honey did this beekeeper get than the line of fit predicts?`,
    unit: "gallons",
    answer: "3",
    explanation: md`The point for 6 hives is at (6, 17), so this beekeeper got 17 gallons. At 6 hives, the line is at 14. The difference is \(17 - 14 = 3\) gallons.`,
  },
  {
    id: "8.SP.2-13",
    standard: "NC.8.SP.2",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`Each scatter plot has a line of fit. Which line fits its data ***most closely***?`,
    choices: [
      small([[1, 4], [2, 1], [3, 6], [4, 3], [5, 8], [6, 5], [7, 10], [8, 7]], [[0, 1], [8, 9]]),
      small([[1, 5], [2, 9], [3, 5], [4, 7], [5, 2], [6, 6], [7, 1], [8, 3]], [[0, 8], [8, 2]]),
      small([[1, 1], [2, 5], [3, 2], [4, 6], [5, 3], [6, 7], [7, 5], [8, 8]], [[0, 2], [10, 8]]),
      small([[1, 8], [2, 7], [3, 7], [4, 6], [5, 5], [6, 5], [7, 4], [8, 3]], [[0, 8.7], [10, 1.9]]),
    ],
    answer: "D",
    explanation: md`Look at how far the points are from each line. In choice D, every point is on the line or very close to it. In the other plots, many points are far from the line.`,
    distractorNotes: {
      A: md`The line goes in the right direction, but every point is about 2 units above or below it.`,
      B: md`The line goes in the right direction, but some of the points are more than 2 units away from it.`,
      C: md`The line goes in the right direction, but many of the points are about 2 units away from it.`,
    },
  },
  {
    id: "8.SP.2-14",
    standard: "NC.8.SP.2",
    type: "mc",
    calculator: false,
    difficulty: 3,
    prompt: md`Kai drew the line \(y = x\) to fit the data in the scatter plot.

${scatter({ x: [0, 11], y: [0, 11], points: [[0, 3], [1, 5], [2, 4], [3, 6], [4, 8], [5, 7], [6, 9], [7, 10]], line: [[0, 0], [10, 10]] })}

How should Kai change his line to make it fit the data better?`,
    choices: [
      md`Keep the slope the same and make the \(y\)-intercept greater.`,
      md`Keep the slope the same and make the \(y\)-intercept less.`,
      md`Keep the \(y\)-intercept the same and make the slope negative.`,
      md`Keep the \(y\)-intercept the same and make the slope closer to 0.`,
    ],
    answer: "A",
    explanation: md`The points go up about as fast as the line does, so the slope is fine. But every point is about 3 units **above** the line. Moving the whole line up by 3 fixes this, and that makes the \(y\)-intercept greater: \(y = x + 3\).`,
    distractorNotes: {
      B: md`This moves the line down, even farther from the points.`,
      C: md`A line with a negative slope goes down. These points go up.`,
      D: md`This makes the line flatter, so it falls even farther below the points on the right.`,
    },
  },
  {
    id: "8.SP.2-15",
    standard: "NC.8.SP.2",
    type: "mc",
    calculator: false,
    difficulty: 1,
    prompt: md`Which choice ***best*** describes a good line of fit for a scatter plot?`,
    choices: [
      md`It goes through the first point and the last point.`,
      md`It goes through the origin and the highest point.`,
      md`It is above all of the points.`,
      md`It follows the trend and is close to all of the points.`,
    ],
    answer: "D",
    explanation: md`A line of fit shows the overall trend. It should be as close as it can be to all of the points, with about as many above it as below it. It doesn't need to go through any special point.`,
    distractorNotes: {
      A: md`The first and last points might not follow the trend well. Look at **all** of the points.`,
      B: md`A line of fit doesn't have to go through the origin, and the highest point might be an outlier.`,
      C: md`A line above every point is too high. About half of the points should be above it.`,
    },
  },
  {
    id: "8.SP.2-16",
    standard: "NC.8.SP.2",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`The scatter plot has one outlier.

${scatter({ x: [0, 10], y: [0, 20], step: [1, 2], xLabel: "x", yLabel: "y", points: [[1, 4], [2, 4], [3, 8], [4, 8], [5, 12], [6, 12], [7, 16], [8, 16], [9, 2]] })}

Which equation ***best*** models the trend of the other points?`,
    choices: [md`\(y = x + 2\)`, md`\(y = \ng 2x + 20\)`, md`\(y = 2x + 1\)`, md`\(y = 2x + 10\)`],
    answer: "C",
    explanation: md`Leave out the outlier at (9, 2). The other points go up by about 2 for each 1 in \(x\), and the trend meets the \(y\)-axis near 1. The line \(y = 2x + 1\) is within 1 unit of all 8 of those points.`,
    distractorNotes: {
      A: md`This line is too flat. At \(x = 8\) it gives 10, but the point there is at 16. Don't let the outlier pull the line down.`,
      B: md`This line goes **down** to the outlier at (9, 2). The other points go up.`,
      D: md`This line has the right slope, but it starts too high. It's above all of the points.`,
    },
  },
  {
    id: "8.SP.2-17",
    standard: "NC.8.SP.2",
    type: "numeric",
    calculator: true,
    difficulty: 3,
    prompt: md`Jo uses the equation \(y = 3.7x + 10.4\) to model the data in the table.

| \(x\) | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| \(y\) | 15.3 | 16.9 | 22.7 | 24.1 | 28.9 |

To judge the fit, she finds how far each \(y\)-value in the table is from the value her equation predicts. She writes each distance as a positive number or 0. What is the sum of the five distances?`,
    answer: "4.4",
    explanation: md`The equation predicts 14.1, 17.8, 21.5, 25.2, and 28.9. The distances from the real values are:

- \(15.3 - 14.1 = 1.2\)
- \(17.8 - 16.9 = 0.9\)
- \(22.7 - 21.5 = 1.2\)
- \(25.2 - 24.1 = 1.1\)
- \(28.9 - 28.9 = 0\)

The sum is \(1.2 + 0.9 + 1.2 + 1.1 + 0 = 4.4\).`,
  },
  {
    id: "8.SP.2-18",
    standard: "NC.8.SP.2",
    type: "numeric",
    calculator: false,
    difficulty: 1,
    prompt: md`The scatter plot shows some data and a line of fit.

${scatter({ x: [0, 11], y: [0, 11], points: [[1, 3], [2, 2], [3, 5], [4, 4], [5, 6], [6, 8], [7, 7], [8, 10]], line: [[0, 1], [10, 11]] })}

How many of the points are ***above*** the line?`,
    unit: "points",
    answer: "4",
    explanation: md`The points above the line are (1, 3), (3, 5), (6, 8), and (8, 10). The point (5, 6) is on the line, and the other 3 points are below it.`,
  },
  {
    id: "8.SP.2-19",
    standard: "NC.8.SP.2",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`The scatter plot shows the monthly rent for some apartments. The line of fit goes through (0, 1400) and (8, 1000).

${scatter({ x: [0, 10], y: [800, 1500], step: [1, 100], small: true, breakY: true, xLabel: "Distance from downtown (miles)", yLabel: "Rent (dollars)", points: [[1, 1380], [2, 1270], [3, 1280], [4, 1170], [5, 1180], [6, 1070], [7, 1080], [9, 930]], line: [[0, 1400], [8, 1000]] })}

Which equation represents the line of fit?`,
    choices: [md`\(y = \ng 400x + 1{,}400\)`, md`\(y = \ng 50x + 800\)`, md`\(y = \ng 50x + 1{,}400\)`, md`\(y = 50x + 1{,}400\)`],
    answer: "C",
    explanation: md`The line meets the \(y\)-axis at 1,400. Its slope is \(\dfrac{1{,}000 - 1{,}400}{8 - 0} = \dfrac{\ng 400}{8} = \ng 50\). The equation is \(y = \ng 50x + 1{,}400\).`,
    distractorNotes: {
      A: md`The line drops 400 dollars over **8** miles. Divide by 8 to get the slope.`,
      B: md`800 is where the numbers on the \(y\)-axis begin, not where the line crosses it.`,
      D: md`This slope is positive, but the line goes **down**.`,
    },
  },
  {
    id: "8.SP.2-20",
    standard: "NC.8.SP.2",
    type: "mc",
    calculator: false,
    difficulty: 1,
    prompt: md`The scatter plot has no numbers on its axes. The axes meet at (0, 0).

${scatter({ x: [0, 10], y: [0, 10], noNumbers: true, small: true, xLabel: "x", yLabel: "y", points: [[1, 8], [2, 7.6], [3, 6], [4, 6], [5, 4.4], [6, 4.2], [7, 2.8], [8, 2.6]] })}

Which equation could be a line of fit for the data?`,
    choices: [md`\(y = 2x + 30\)`, md`\(y = \ng 2x + 30\)`, md`\(y = 2x - 30\)`, md`\(y = \ng 2x - 30\)`],
    answer: "B",
    explanation: md`The points go **down** from left to right, so the slope is negative. The trend meets the \(y\)-axis **above** 0, so the \(y\)-intercept is positive. Only \(y = \ng 2x + 30\) has both.`,
    distractorNotes: {
      A: md`This slope is positive, so the line goes up. The points go down.`,
      C: md`Both signs are wrong. This line starts below 0 and goes up.`,
      D: md`The slope is negative, but this line starts **below** 0. The points are all above the \(x\)-axis.`,
    },
  },
];

/** NC.8.SP.3: use a linear model, and interpret its slope and intercept. */
const sp3: Problem[] = [
  {
    id: "8.SP.3-01",
    standard: "NC.8.SP.3",
    type: "mc",
    calculator: false,
    difficulty: 1,
    prompt: md`Zoe collected data about the length of a spring. The equation \(y = 3x + 14\) models the length, \(y\), in centimeters, when \(x\) weights hang from it. What is the meaning of the slope of the model?`,
    choices: [
      md`The spring gets about 3 centimeters longer for each weight added.`,
      md`The spring gets about 14 centimeters longer for each weight added.`,
      md`The spring is about 3 centimeters long with no weights.`,
      md`The spring is about 14 centimeters long with no weights.`,
    ],
    answer: "A",
    explanation: md`The slope is the number multiplied by \(x\), which is 3. It tells how much \(y\) changes when \(x\) goes up by 1. So each weight makes the spring about 3 centimeters longer.`,
    distractorNotes: {
      B: md`14 is the \(y\)-intercept. The slope is the number multiplied by \(x\).`,
      C: md`This describes the \(y\)-intercept, but with the wrong number.`,
      D: md`This is the meaning of the \(y\)-intercept, not the slope.`,
    },
  },
  {
    id: "8.SP.3-02",
    standard: "NC.8.SP.3",
    type: "mc",
    calculator: false,
    difficulty: 1,
    prompt: md`The equation \(y = \ng 2x + 84\) models the temperature, \(y\), in degrees Celsius, of a bowl of soup during the first 10 minutes after it is served, where \(x\) is the number of minutes. What is the meaning of the \(y\)-intercept of the model?`,
    choices: [
      md`The soup cools about 84 degrees each minute.`,
      md`The soup cools about 2 degrees each minute.`,
      md`The soup was about 84 degrees when it was served.`,
      md`The soup was about 2 degrees when it was served.`,
    ],
    answer: "C",
    explanation: md`The \(y\)-intercept is the value of \(y\) when \(x = 0\): \(y = \ng 2(0) + 84 = 84\). At 0 minutes, when the soup was served, it was about 84 degrees.`,
    distractorNotes: {
      A: md`84 is the right number, but the \(y\)-intercept is a starting value. It doesn't tell how the temperature changes.`,
      B: md`This is the meaning of the **slope**, \(\ng 2\).`,
      D: md`2 comes from the slope. When \(x = 0\), \(y = 84\).`,
    },
  },
  {
    id: "8.SP.3-03",
    standard: "NC.8.SP.3",
    type: "numeric",
    calculator: false,
    difficulty: 1,
    prompt: md`A theater club puts up posters before each show. The equation \(y = 4x + 15\) models the number of tickets, \(y\), it sells when it puts up \(x\) posters. How many tickets does the model predict for 9 posters?`,
    unit: "tickets",
    answer: "51",
    explanation: md`Substitute 9 for \(x\): \(y = 4(9) + 15 = 36 + 15 = 51\).`,
  },
  {
    id: "8.SP.3-04",
    standard: "NC.8.SP.3",
    type: "numeric",
    calculator: false,
    difficulty: 1,
    prompt: md`The equation \(y = \ng 2x + 50\) models the number of cups of hot chocolate, \(y\), a stand sells on a day when the high temperature is \(x\) degrees Celsius. How many cups does the model predict for a day with a high of 12 degrees?`,
    unit: "cups",
    answer: "26",
    explanation: md`Substitute 12 for \(x\): \(y = \ng 2(12) + 50 = \ng 24 + 50 = 26\).`,
  },
  {
    id: "8.SP.3-05",
    standard: "NC.8.SP.3",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`The scatter plot shows how long the batteries of some used laptops last. The equation \(y = \ng 1.5x + 14\) is a good model for the data.

${scatter({ x: [0, 8], y: [0, 16], step: [1, 1], labelEvery: [1, 2], xLabel: "Age (years)", yLabel: "Battery life (hours)", points: [[1, 13], [2, 10], [3, 10], [4, 7], [5, 7], [6, 5], [7, 4]], line: [[0, 14], [8, 2]] })}

What is the meaning of the slope of the model?`,
    choices: [
      md`A battery tends to lose about 1 hour of life every 1.5 years.`,
      md`A battery tends to lose about 1.5 hours of life every year.`,
      md`A battery tends to lose about 14 hours of life every year.`,
      md`A new laptop's battery tends to last about 1.5 hours.`,
    ],
    answer: "B",
    explanation: md`The slope is \(\ng 1.5\). It is the change in \(y\) (hours of battery life) when \(x\) (age in years) goes up by 1. So for each year of age, the battery lasts about 1.5 hours less.`,
    distractorNotes: {
      A: md`This switches the units. The 1.5 goes with \(y\), the hours, for each 1 year.`,
      C: md`14 is the \(y\)-intercept. It's about how long a **new** battery lasts.`,
      D: md`A new laptop has \(x = 0\), so its battery lasts about 14 hours. The slope tells how the battery life changes.`,
    },
  },
  {
    id: "8.SP.3-06",
    standard: "NC.8.SP.3",
    type: "numeric",
    calculator: false,
    difficulty: 2,
    prompt: md`A cook uses the equation \(y = 3x + 6\) to model the number of rolls, \(y\), eaten at a picnic with \(x\) guests. The cook has 66 rolls. For how many guests does the model predict that exactly 66 rolls will be eaten?`,
    unit: "guests",
    answer: "20",
    explanation: md`Here you know \(y\), not \(x\). Substitute 66 for \(y\): \(66 = 3x + 6\). Subtract 6: \(60 = 3x\). Divide by 3: \(x = 20\).`,
  },
  {
    id: "8.SP.3-07",
    standard: "NC.8.SP.3",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`A vet measured many adult dogs that were 12 to 30 inches tall. The equation \(y = 4x - 36\) models the weight, \(y\), in pounds, of a dog that is \(x\) inches tall. Which statement about the \(y\)-intercept of the model is true?`,
    choices: [
      md`It means that a dog weighs 36 pounds less for each inch of height.`,
      md`It means that the smallest dog weighed 4 pounds.`,
      md`It does not have a real meaning here, because no dog is 0 inches tall or weighs ⁻36 pounds.`,
      md`It does not have a real meaning here, because the slope is positive.`,
    ],
    answer: "C",
    explanation: md`The \(y\)-intercept is \(\ng 36\). It would be the weight of a dog that is 0 inches tall, and a weight can't be negative. The model only makes sense for dogs about as tall as the ones that were measured.`,
    distractorNotes: {
      A: md`A change for each inch is the **slope**, and the slope is 4, not \(\ng 36\).`,
      B: md`4 is the slope: about 4 more pounds for each inch. The model predicts \(4(12) - 36 = 12\) pounds for the shortest dogs.`,
      D: md`The conclusion is right, but the reason is wrong. Many models with a positive slope have a \(y\)-intercept that makes sense.`,
    },
  },
  {
    id: "8.SP.3-08",
    standard: "NC.8.SP.3",
    type: "numeric",
    calculator: false,
    difficulty: 2,
    prompt: md`The equation \(y = 1.5x + 20\) models the number of push-ups, \(y\), a student can do after \(x\) weeks of training. Ana has trained for 6 more weeks than Ben. How many more push-ups does the model predict for Ana than for Ben?`,
    unit: "push-ups",
    answer: "9",
    explanation: md`The slope tells you that each extra week goes with 1.5 more push-ups. For 6 extra weeks, that's \(6 \times 1.5 = 9\) more push-ups. The 20 is the same for both students, so it doesn't matter.`,
  },
  {
    id: "8.SP.3-09",
    standard: "NC.8.SP.3",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`Marisol is a server. The scatter plot shows her tips for several shifts, with a line of fit.

${scatter({ x: [0, 9], y: [0, 60], step: [1, 5], labelEvery: [1, 10], xLabel: "Hours worked", yLabel: "Tips (dollars)", points: [[2, 23], [3, 22], [4, 33], [5, 32], [6, 43], [7, 42], [8, 50]], line: [[0, 10], [8, 50]] })}

Based on the line of fit, about how much do her tips go up for each hour she works?`,
    choices: [md`$0.20`, md`$5.00`, md`$10.00`, md`$50.00`],
    answer: "B",
    explanation: md`The question asks for the slope of the line. The line goes from (0, 10) to (8, 50), so the slope is \(\dfrac{50 - 10}{8 - 0} = \dfrac{40}{8} = 5\). Her tips go up about $5.00 for each hour.`,
    distractorNotes: {
      A: md`This is the slope upside down: \(\tfrac{8}{40} = 0.20\). Divide dollars by hours.`,
      C: md`10 is the \(y\)-intercept, where the line starts. It doesn't tell how the tips change.`,
      D: md`$50.00 is the **total** the line predicts for 8 hours.`,
    },
  },
  {
    id: "8.SP.3-10",
    standard: "NC.8.SP.3",
    type: "numeric",
    calculator: true,
    difficulty: 2,
    prompt: md`The equation \(y = 0.62x + 4.35\) models the cost, \(y\), in dollars, to deliver a package \(x\) miles. What cost, in dollars, does the model predict for a distance of 18.5 miles?`,
    unit: "dollars",
    answer: "15.82",
    explanation: md`Substitute 18.5 for \(x\): \(y = 0.62(18.5) + 4.35 = 11.47 + 4.35 = 15.82\).`,
  },
  {
    id: "8.SP.3-11",
    standard: "NC.8.SP.3",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`A museum collected data about its ads and its visitors.

- When the museum runs no ads, about 120 people visit each day.
- For each ad it runs, about 15 more people visit each day.

Which equation models the number of visitors, \(y\), on a day when the museum runs \(x\) ads?`,
    choices: [md`\(y = 15x + 120\)`, md`\(y = 15x - 120\)`, md`\(y = 120x + 15\)`, md`\(y = \ng 15x + 120\)`],
    answer: "A",
    explanation: md`With 0 ads there are about 120 visitors, so the \(y\)-intercept is 120. For each ad, there are about 15 more visitors, so the slope is 15. The equation is \(y = 15x + 120\).`,
    distractorNotes: {
      B: md`With 0 ads, this gives \(\ng 120\) visitors. The starting value is **positive** 120.`,
      C: md`This switches the numbers. It says that 120 more people visit for each ad.`,
      D: md`This says that 15 **fewer** people visit for each ad.`,
    },
  },
  {
    id: "8.SP.3-12",
    standard: "NC.8.SP.3",
    type: "mc",
    calculator: true,
    difficulty: 2,
    prompt: md`The equation \(y = 2.6x + 31.8\) models the typing speed, \(y\), in words per minute, of a student after \(x\) weeks of a typing class. After 14 weeks, Sam types 61.5 words per minute. How does Sam's speed compare with the speed the model predicts?`,
    choices: [
      md`It is 6.7 words per minute less.`,
      md`It is 6.7 words per minute more.`,
      md`It is 25.1 words per minute more.`,
      md`It is 29.7 words per minute more.`,
    ],
    answer: "A",
    explanation: md`The model predicts \(2.6(14) + 31.8 = 36.4 + 31.8 = 68.2\) words per minute. Sam types 61.5, and \(68.2 - 61.5 = 6.7\). Sam's speed is 6.7 words per minute **less** than the model predicts.`,
    distractorNotes: {
      B: md`The difference is 6.7, but Sam's 61.5 is **less** than the predicted 68.2.`,
      C: md`This leaves out the 31.8: \(61.5 - 2.6(14) = 25.1\). The prediction is \(2.6(14) + 31.8\).`,
      D: md`This compares 61.5 with the \(y\)-intercept, 31.8. First find the prediction for 14 weeks.`,
    },
  },
  {
    id: "8.SP.3-13",
    standard: "NC.8.SP.3",
    type: "numeric",
    calculator: true,
    difficulty: 2,
    prompt: md`The equation \(y = \ng 1.8x + 74.5\) models the temperature, \(y\), in degrees Celsius, of a loaf of bread \(x\) minutes after it is put on a cooling rack. At 12.5 minutes, the real temperature of the loaf was 49.6 degrees. How many degrees ***below*** the predicted temperature was this?`,
    unit: "degrees",
    answer: "2.4",
    explanation: md`Prediction: \(y = \ng 1.8(12.5) + 74.5 = \ng 22.5 + 74.5 = 52\). The real temperature was 49.6, and \(52 - 49.6 = 2.4\) degrees below the prediction.`,
  },
  {
    id: "8.SP.3-14",
    standard: "NC.8.SP.3",
    type: "mc",
    calculator: false,
    difficulty: 1,
    prompt: md`The equation \(y = 6x + 35\) models the cost, \(y\), in dollars, of a pizza party for \(x\) children. Which number tells how much the cost changes for each child, and why?`,
    choices: [
      md`6, because it is multiplied by the number of children`,
      md`6, because it is the cost when there are 0 children`,
      md`35, because it is added to the rest of the cost`,
      md`35, because it is multiplied by the number of children`,
    ],
    answer: "A",
    explanation: md`The change for each child is the slope. The slope is the number multiplied by \(x\), and \(x\) is the number of children. So the cost goes up about $6 for each child.`,
    distractorNotes: {
      B: md`6 is the right number, but the cost when there are 0 children is $35.`,
      C: md`The 35 is added only once. It stays the same no matter how many children come.`,
      D: md`35 is the \(y\)-intercept. It isn't multiplied by \(x\).`,
    },
  },
  {
    id: "8.SP.3-15",
    standard: "NC.8.SP.3",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`Theo measured a corn plant each week for 8 weeks.

${scatter({ x: [0, 9], y: [0, 40], step: [1, 5], labelEvery: [1, 10], xLabel: "Week", yLabel: "Height (inches)", points: [[1, 7], [2, 13], [3, 15], [4, 22], [5, 24], [6, 31], [7, 32], [8, 38]], line: [[0, 4], [8, 38]] })}

He used the line of fit to predict the plant's height at four different times. Which prediction is ***least*** likely to be close to the real height?`,
    choices: [md`Halfway through week 3`, md`Halfway through week 5`, md`Week 9`, md`Week 52`],
    answer: "D",
    explanation: md`The data are from weeks 1 to 8. A model works best inside or near the range of its data. Week 52 is far outside it, and a corn plant won't keep growing at the same speed for a whole year.`,
    distractorNotes: {
      A: md`Week 3.5 is inside the range of the data, where the line fits well.`,
      B: md`Week 5.5 is inside the range of the data, where the line fits well.`,
      C: md`Week 9 is just past the data, so the prediction could be a little off. But another time is much farther away.`,
    },
  },
  {
    id: "8.SP.3-16",
    standard: "NC.8.SP.3",
    type: "numeric",
    calculator: true,
    difficulty: 3,
    prompt: md`A scatter plot shows how many game tokens some families bought at a fair and how much they spent there in all. The line of fit goes through (4, 37.4) and (10, 60.2), where \(x\) is the number of tokens and \(y\) is the total in dollars. How much money, in dollars, does the line predict for a family that bought 15 tokens?`,
    unit: "dollars",
    answer: "79.2",
    explanation: md`Slope: \(\dfrac{60.2 - 37.4}{10 - 4} = \dfrac{22.8}{6} = 3.8\). Use (4, 37.4) to find the \(y\)-intercept: \(37.4 = 3.8(4) + b\), so \(b = 37.4 - 15.2 = 22.2\). The equation is \(y = 3.8x + 22.2\). For 15 tokens: \(y = 3.8(15) + 22.2 = 57 + 22.2 = 79.2\) dollars.`,
  },
  {
    id: "8.SP.3-17",
    standard: "NC.8.SP.3",
    type: "mc",
    calculator: false,
    difficulty: 3,
    prompt: md`Priya models the heights of two plants. In both equations, \(y\) is the height in centimeters after \(x\) weeks.

- Fern: \(y = 1.5x + 12\)
- Ivy: \(y = 2.5x + 6\)

Which statement is true, based on the models?`,
    choices: [
      md`The ivy was taller than the fern when Priya started.`,
      md`The fern grows faster than the ivy.`,
      md`The ivy is taller than the fern after 4 weeks.`,
      md`The two plants are the same height after 6 weeks.`,
    ],
    answer: "D",
    explanation: md`After 6 weeks, the fern is \(1.5(6) + 12 = 9 + 12 = 21\) centimeters. The ivy is \(2.5(6) + 6 = 15 + 6 = 21\) centimeters. They are the same height.`,
    distractorNotes: {
      A: md`The \(y\)-intercepts are the starting heights: 12 for the fern and 6 for the ivy. The **fern** was taller.`,
      B: md`The slopes are the growth each week: 1.5 for the fern and 2.5 for the ivy. The **ivy** grows faster.`,
      C: md`After 4 weeks, the fern is \(1.5(4) + 12 = 18\) and the ivy is \(2.5(4) + 6 = 16\). The fern is still taller.`,
    },
  },
  {
    id: "8.SP.3-18",
    standard: "NC.8.SP.3",
    type: "numeric",
    calculator: true,
    difficulty: 2,
    prompt: md`The equation \(y = 2.35x + 17.4\) models the total weight, \(y\), in pounds, of a crate with \(x\) melons in it. For how many melons does the model predict a total weight of 55 pounds?`,
    unit: "melons",
    answer: "16",
    explanation: md`Substitute 55 for \(y\): \(55 = 2.35x + 17.4\). Subtract 17.4: \(37.6 = 2.35x\). Divide by 2.35: \(x = 16\).`,
  },
  {
    id: "8.SP.3-19",
    standard: "NC.8.SP.3",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`After a big storm, a ranger measured the depth of a creek every hour. The scatter plot has a line of fit.

${scatter({ x: [0, 10], y: [0, 12], xLabel: "Hours after the rain stopped", yLabel: "Depth (feet)", points: [[1, 8.7], [2, 7.8], [3, 7.7], [4, 6.8], [5, 6.7], [6, 5.8], [7, 5.7], [8, 5]], line: [[0, 9], [8, 5]] })}

What is the meaning of the \(y\)-intercept of the line?`,
    choices: [
      md`The creek's depth goes down about 9 feet each hour.`,
      md`The creek's depth goes down about 0.5 foot each hour.`,
      md`The creek was about 9 feet deep when the rain stopped.`,
      md`The creek will be dry about 9 hours after the rain stopped.`,
    ],
    answer: "C",
    explanation: md`The line meets the \(y\)-axis at (0, 9). There, \(x = 0\) hours, which is when the rain stopped, and \(y = 9\) feet. So the creek was about 9 feet deep when the rain stopped.`,
    distractorNotes: {
      A: md`9 is the right number, but it's a depth at one time, not a change each hour.`,
      B: md`This is the meaning of the **slope**: \(\dfrac{5 - 9}{8 - 0} = \ng 0.5\).`,
      D: md`This reads the 9 as hours. On the \(y\)-axis, the numbers are **feet**.`,
    },
  },
  {
    id: "8.SP.3-20",
    standard: "NC.8.SP.3",
    type: "numeric",
    calculator: false,
    difficulty: 1,
    prompt: md`The equation \(y = 80 - 2.5x\) models the height, \(y\), in centimeters, of an ice sculpture after \(x\) hours at a party. By how many centimeters does the height go down each hour?`,
    unit: "centimeters",
    answer: "2.5",
    explanation: md`The slope is the number multiplied by \(x\), even when it's written last. Here it is \(\ng 2.5\), so the height goes down about 2.5 centimeters each hour. The 80 is the starting height.`,
  },
];

/** NC.8.SP.4: two-way tables and relative frequencies. */
const sp4: Problem[] = [
  {
    id: "8.SP.4-01",
    standard: "NC.8.SP.4",
    type: "numeric",
    calculator: false,
    difficulty: 1,
    prompt: md`The two-way table shows how the students in two clubs voted on a field trip.

${grid(["Art club", "Chess club"], ["Zoo", "Museum"], [[24, "**?**", 60], [17, 28, 45], [41, 64, 105]])}

How many students in the art club voted for the museum?`,
    unit: "students",
    answer: "36",
    explanation: md`The numbers in the art club's row add up to 60. So the missing number is \(60 - 24 = 36\). Check with the museum column: \(64 - 28 = 36\). ✓`,
  },
  {
    id: "8.SP.4-02",
    standard: "NC.8.SP.4",
    type: "mc",
    calculator: false,
    difficulty: 1,
    prompt: md`A library asked some visitors which kind of book they like best.

${twoWay(["Children", "Adults"], ["Mystery", "Science"], [[26, 18], [31, 25]])}

What does the number 18 represent?`,
    choices: [
      md`The number of children who were asked`,
      md`The number of children who like science books best`,
      md`The number of adults who like science books best`,
      md`The number of visitors who like science books best`,
    ],
    answer: "B",
    explanation: md`The 18 is in the "Children" row and the "Science" column. So it counts the people who are in both groups: children who like science books best.`,
    distractorNotes: {
      A: md`The number of children who were asked is the row **total**, 44.`,
      C: md`That number is in the "Adults" row. It's 25.`,
      D: md`The number of all visitors who like science books best is the column **total**, 43.`,
    },
  },
  {
    id: "8.SP.4-03",
    standard: "NC.8.SP.4",
    type: "numeric",
    calculator: false,
    difficulty: 1,
    prompt: md`The two-way table shows the pets at a shelter.

${grid(["Dogs", "Cats"], ["Young", "Adult"], [[14, 26, ""], [31, 19, ""], ["", "", ""]])}

How many pets are at the shelter in all?`,
    unit: "pets",
    answer: "90",
    explanation: md`Add the four counts: \(14 + 26 + 31 + 19 = 90\). Or add the row totals: \(40 + 50 = 90\).`,
  },
  {
    id: "8.SP.4-04",
    standard: "NC.8.SP.4",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`A school asked 200 students about their pets.

- 90 students have a dog.
- 60 students have a cat.
- 22 of the students who have a cat also have a dog.

Which two-way table represents the data?`,
    choices: [
      choiceTable(["Cat", "No cat", "Total"], [["Dog", 38, 52, 90], ["No dog", 22, 88, 110], ["Total", 60, 140, 200]]),
      choiceTable(["Cat", "No cat", "Total"], [["Dog", 90, 22, 112], ["No dog", 110, 38, 148], ["Total", 200, 60, 260]]),
      choiceTable(["Cat", "No cat", "Total"], [["Dog", 22, 38, 60], ["No dog", 68, 72, 140], ["Total", 90, 110, 200]]),
      choiceTable(["Cat", "No cat", "Total"], [["Dog", 22, 68, 90], ["No dog", 38, 72, 110], ["Total", 60, 140, 200]]),
    ],
    answer: "D",
    explanation: md`The 200, 90, and 60 are totals. The 22 students have **both** pets, so 22 goes in the "Dog" row and "Cat" column. Then \(90 - 22 = 68\) have only a dog, \(60 - 22 = 38\) have only a cat, and \(110 - 38 = 72\) have neither.`,
    distractorNotes: {
      A: md`The 22 is in the "No dog" row. Those students have a cat **and** a dog.`,
      B: md`90 and 200 are totals, so they don't belong inside the table. The grand total should be 200.`,
      C: md`The totals are switched. 90 students have a **dog**, so 90 is the total of the "Dog" row.`,
    },
  },
  {
    id: "8.SP.4-05",
    standard: "NC.8.SP.4",
    type: "numeric",
    calculator: false,
    difficulty: 2,
    prompt: md`There are 120 campers at a summer camp.

- 70 campers signed up for swimming.
- 45 campers signed up for archery.
- 30 campers signed up for both.

How many campers did ***not*** sign up for either one? Making a two-way table may help.`,
    unit: "campers",
    answer: "35",
    explanation: md`Fill in what you know, then subtract.

${twoWay(["Swimming", "No swimming"], ["Archery", "No archery"], [[30, 40], [15, 35]])}

There are \(120 - 70 = 50\) campers who didn't pick swimming. Of those, \(45 - 30 = 15\) picked archery. So \(50 - 15 = 35\) picked neither.`,
  },
  {
    id: "8.SP.4-06",
    standard: "NC.8.SP.4",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`The two-way table shows how some people like to shop.

${twoWay(["Teens", "Adults"], ["Online", "In a store"], [[36, 14], [24, 46]])}

What percent of the ***teens*** like to shop online?`,
    choices: [md`28%`, md`30%`, md`60%`, md`72%`],
    answer: "D",
    explanation: md`The question is about teens, so divide by the total for the "Teens" row, 50. \(\tfrac{36}{50} = \tfrac{72}{100} = 72\%\).`,
    distractorNotes: {
      A: md`This is \(\tfrac{14}{50}\), the percent of teens who like to shop **in a store**.`,
      B: md`This is \(\tfrac{36}{120}\). The 120 counts everyone, but the question is about teens only.`,
      C: md`This is \(\tfrac{36}{60}\), the percent of **online shoppers** who are teens. Divide by the number of teens.`,
    },
  },
  {
    id: "8.SP.4-07",
    standard: "NC.8.SP.4",
    type: "mc",
    calculator: true,
    difficulty: 2,
    prompt: md`The two-way table shows how some students get home.

${twoWay(["7th grade", "8th grade"], ["Bus", "Car"], [[34, 41], [47, 39]])}

About what percent of the students who ***take the bus*** are in 8th grade?`,
    choices: [md`58%`, md`55%`, md`42%`, md`29%`],
    answer: "A",
    explanation: md`The question is about students who take the bus, so divide by the total for the "Bus" column, 81. \(47 \div 81 \approx 0.580\), which is about 58%.`,
    distractorNotes: {
      B: md`This is \(47 \div 86\), the percent of **8th graders** who take the bus. Divide by the number of students on the bus.`,
      C: md`This is \(34 \div 81\), the percent of bus riders who are in **7th** grade.`,
      D: md`This is \(47 \div 161\). The 161 counts all of the students, but the question is about bus riders only.`,
    },
  },
  {
    id: "8.SP.4-08",
    standard: "NC.8.SP.4",
    type: "mc",
    calculator: false,
    difficulty: 1,
    prompt: md`The two-way table shows how many students play an instrument.

${twoWay(["7th grade", "8th grade"], ["Plays", "Does not play"], [[12, 18], [20, 30]])}

What fraction of ***all*** the students are 7th graders who play an instrument?`,
    choices: [md`\(\tfrac{3}{20}\)`, md`\(\tfrac{1}{4}\)`, md`\(\tfrac{3}{8}\)`, md`\(\tfrac{2}{5}\)`],
    answer: "A",
    explanation: md`There are 12 students in 7th grade who play an instrument. "All the students" means the grand total, 80. \(\tfrac{12}{80} = \tfrac{3}{20}\).`,
    distractorNotes: {
      B: md`This is \(\tfrac{20}{80}\), the fraction who are **8th** graders who play.`,
      C: md`This is \(\tfrac{12}{32}\). The 32 counts only the students who play an instrument.`,
      D: md`This is \(\tfrac{12}{30}\). The 30 counts only the 7th graders.`,
    },
  },
  {
    id: "8.SP.4-09",
    standard: "NC.8.SP.4",
    type: "numeric",
    calculator: true,
    difficulty: 2,
    prompt: md`The two-way table shows how some people spent a Saturday.

${twoWay(["Has a dog", "Does not have a dog"], ["Went for a walk", "Did not walk"], [[47, 36], [29, 58]])}

To the ***nearest whole percent***, what percent of the people who have a dog went for a walk?`,
    unit: "percent",
    answer: "57",
    explanation: md`Divide by the total for the people who have a dog, 83. \(47 \div 83 \approx 0.566\), which is about 57%.`,
  },
  {
    id: "8.SP.4-10",
    standard: "NC.8.SP.4",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`The two-way table shows whether some families have a garden and whether they compost.

${twoWay(["Garden", "No garden"], ["Composts", "Does not compost"], [[45, 15], [24, 56]])}

Which statement is ***best*** supported by the data?`,
    choices: [
      md`There is no association, because the number of families in each row is different.`,
      md`There is an association. 75% of families with a garden compost, but only 30% of families without a garden do.`,
      md`There is an association. 75% of families without a garden compost, but only 30% of families with a garden do.`,
      md`There is no association, because some families without a garden compost.`,
    ],
    answer: "B",
    explanation: md`Compare the percent that compost in each row. With a garden: \(\tfrac{45}{60} = 75\%\). Without a garden: \(\tfrac{24}{80} = 30\%\). The percents are very different, so there is an association. Families with a garden are more likely to compost.`,
    distractorNotes: {
      A: md`The rows don't need the same total. That's why we compare **percents**.`,
      C: md`This switches the rows. The 75% comes from the "Garden" row: \(\tfrac{45}{60}\).`,
      D: md`An association is about what is more **likely**. It can still have exceptions.`,
    },
  },
  {
    id: "8.SP.4-11",
    standard: "NC.8.SP.4",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`Some students were asked if they like a new school logo.

${twoWay(["7th grade", "8th grade"], ["Likes it", "Does not like it"], [[30, 20], [48, 32]])}

Which statement is true?`,
    choices: [
      md`8th graders are more likely to like the logo, because 48 is greater than 30.`,
      md`7th graders are more likely to like the logo, because 20 is less than 32.`,
      md`There is no association between grade and liking the logo, because 60% of each grade likes it.`,
      md`There is no association between grade and liking the logo, because the two grades have different totals.`,
    ],
    answer: "C",
    explanation: md`7th grade: \(\tfrac{30}{50} = 60\%\). 8th grade: \(\tfrac{48}{80} = 60\%\). The percents are the same, so knowing a student's grade doesn't tell you anything about whether the student likes the logo. There is no association.`,
    distractorNotes: {
      A: md`More 8th graders were asked, so their counts are bigger. Compare percents, not counts.`,
      B: md`Fewer 7th graders were asked, so their counts are smaller. Compare percents, not counts.`,
      D: md`The conclusion is right, but the reason is wrong. What matters is that the **percents** are the same.`,
    },
  },
  {
    id: "8.SP.4-12",
    standard: "NC.8.SP.4",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`The two-way table shows the lunches that students chose.

${twoWay(["6th grade", "7th grade"], ["Pizza", "Salad"], [[20, 30], [30, 10]])}

Which table shows the relative frequencies ***by row***?`,
    choices: [
      choiceTable(["Pizza", "Salad", "Total"], [["6th", "20%", "30%", "50%"], ["7th", "30%", "10%", "40%"]]),
      choiceTable(["Pizza", "Salad", "Total"], [["6th", "40%", "60%", "100%"], ["7th", "75%", "25%", "100%"]]),
      choiceTable(["Pizza", "Salad"], [["6th", "40%", "75%"], ["7th", "60%", "25%"], ["Total", "100%", "100%"]]),
      choiceTable(["Pizza", "Salad", "Total"], [["6th", "60%", "40%", "100%"], ["7th", "25%", "75%", "100%"]]),
    ],
    answer: "B",
    explanation: md`Divide each count by its **row** total. 6th grade: \(\tfrac{20}{50} = 40\%\) and \(\tfrac{30}{50} = 60\%\). 7th grade: \(\tfrac{30}{40} = 75\%\) and \(\tfrac{10}{40} = 25\%\). Each row adds up to 100%.`,
    distractorNotes: {
      A: md`This just writes a percent sign after each count. Divide each count by its row total.`,
      C: md`These are relative frequencies by **column**. Each count was divided by its column total.`,
      D: md`The pizza and salad percents are switched in each row. For 6th grade pizza, \(\tfrac{20}{50} = 40\%\).`,
    },
  },
  {
    id: "8.SP.4-13",
    standard: "NC.8.SP.4",
    type: "numeric",
    calculator: true,
    difficulty: 2,
    prompt: md`A café kept track of 325 orders. The table shows the relative frequencies for ***all*** of the orders.

${grid(["Morning", "Afternoon"], ["Coffee", "Tea"], [["0.36", "0.16", "0.52"], ["0.28", "0.20", "0.48"], ["0.64", "0.36", "1.00"]])}

How many of the orders were for tea in the morning?`,
    unit: "orders",
    answer: "52",
    explanation: md`Tea in the morning is 0.16 of all the orders, so multiply by the number of orders: \(0.16 \times 325 = 52\).`,
  },
  {
    id: "8.SP.4-14",
    standard: "NC.8.SP.4",
    type: "mc",
    calculator: false,
    difficulty: 3,
    prompt: md`Four schools asked students in two grades a yes-or-no question. Which table shows ***no*** association between a student's grade and the answer?`,
    choices: [
      choiceTable(["Yes", "No", "Total"], [["7th", 30, 20, 50], ["8th", 30, 70, 100]]),
      choiceTable(["Yes", "No", "Total"], [["7th", 40, 10, 50], ["8th", 10, 40, 50]]),
      choiceTable(["Yes", "No", "Total"], [["7th", 20, 30, 50], ["8th", 40, 60, 100]]),
      choiceTable(["Yes", "No", "Total"], [["7th", 25, 25, 50], ["8th", 20, 60, 80]]),
    ],
    answer: "C",
    explanation: md`With no association, the percent who said yes is the same in both grades. In choice C, it's \(\tfrac{20}{50} = 40\%\) for 7th grade and \(\tfrac{40}{100} = 40\%\) for 8th grade.`,
    distractorNotes: {
      A: md`The **number** who said yes is the same, but the percents aren't: \(\tfrac{30}{50} = 60\%\) and \(\tfrac{30}{100} = 30\%\).`,
      B: md`The grades have the same total, but 80% of 7th graders said yes and only 20% of 8th graders did. That's a strong association.`,
      D: md`7th grade is split evenly, but 8th grade isn't: \(\tfrac{25}{50} = 50\%\) and \(\tfrac{20}{80} = 25\%\).`,
    },
  },
  {
    id: "8.SP.4-15",
    standard: "NC.8.SP.4",
    type: "numeric",
    calculator: true,
    difficulty: 3,
    prompt: md`A survey asked students if they walk to school.

- 150 students are in 7th grade, and 42% of them walk.
- 250 students are in 8th grade, and 34% of them walk.

How many of the students who were asked do ***not*** walk to school?`,
    unit: "students",
    answer: "252",
    explanation: md`7th graders who walk: \(0.42 \times 150 = 63\). 8th graders who walk: \(0.34 \times 250 = 85\). There are \(150 + 250 = 400\) students, and \(63 + 85 = 148\) walk. So \(400 - 148 = 252\) do not walk.`,
  },
  {
    id: "8.SP.4-16",
    standard: "NC.8.SP.4",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`The two-way table shows whether some workers bring their own lunch.

${twoWay(["Day shift", "Night shift"], ["Brings lunch", "Buys lunch"], [[40, 60], [30, 20]])}

Ray says, "Day workers are more likely to bring lunch, because 40 is more than 30." Which statement is true?`,
    choices: [
      md`Ray is correct, because more day workers than night workers bring lunch.`,
      md`Ray is not correct. 40% of day workers bring lunch, but 60% of night workers do.`,
      md`Ray is not correct. 60% of day workers bring lunch, but only 40% of night workers do.`,
      md`Ray is correct, because more than half of the people who bring lunch are day workers.`,
    ],
    answer: "B",
    explanation: md`There are twice as many day workers in the survey, so compare percents. Day shift: \(\tfrac{40}{100} = 40\%\). Night shift: \(\tfrac{30}{50} = 60\%\). Night workers are more likely to bring lunch.`,
    distractorNotes: {
      A: md`The day shift has a bigger count because it has more **people**. "More likely" means a bigger percent.`,
      C: md`This switches the percents. \(\tfrac{40}{100} = 40\%\) is for the day shift. Also, these numbers would make Ray correct.`,
      D: md`\(\tfrac{40}{70}\) of the people who bring lunch are day workers, but that's only because there are more day workers. Divide by each **shift's** total.`,
    },
  },
  {
    id: "8.SP.4-17",
    standard: "NC.8.SP.4",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`The two-way table shows the tickets sold for a play.

${twoWay(["Afternoon show", "Evening show"], ["Child", "Adult"], [[24, 36], [16, 64]])}

Which question is answered by the fraction \(\tfrac{24}{60}\)?`,
    choices: [
      md`What fraction of all the tickets were child tickets for the afternoon show?`,
      md`What fraction of the child tickets were for the afternoon show?`,
      md`What fraction of the tickets for the afternoon show were child tickets?`,
      md`What fraction of all the tickets were for the afternoon show?`,
    ],
    answer: "C",
    explanation: md`The bottom number, 60, is the total for the "Afternoon show" row, so the question is about tickets for the afternoon show. The top number, 24, counts the child tickets in that row.`,
    distractorNotes: {
      A: md`"All the tickets" means the grand total, so this fraction is \(\tfrac{24}{140}\).`,
      B: md`"The child tickets" means the total for the "Child" column, so this fraction is \(\tfrac{24}{40}\).`,
      D: md`The 60 afternoon tickets would be on **top**: \(\tfrac{60}{140}\).`,
    },
  },
  {
    id: "8.SP.4-18",
    standard: "NC.8.SP.4",
    type: "numeric",
    calculator: true,
    difficulty: 2,
    prompt: md`Imani planted seeds in two kinds of soil. The two-way table shows how many sprouted.

${twoWay(["Soil A", "Soil B"], ["Sprouted", "Did not sprout"], [[57, 19], [51, 34]])}

Imani finds the percent of the seeds in each soil that sprouted. How many percentage points higher is the percent for Soil A than the percent for Soil B?`,
    unit: "percentage points",
    answer: "15",
    explanation: md`Soil A: \(57 \div 76 = 0.75 = 75\%\). Soil B: \(51 \div 85 = 0.60 = 60\%\). The difference is \(75 - 60 = 15\) percentage points.`,
  },
  {
    id: "8.SP.4-19",
    standard: "NC.8.SP.4",
    type: "numeric",
    calculator: false,
    difficulty: 1,
    prompt: md`The two-way table shows what 120 people ordered at a bakery.

${twoWay(["Tea", "Juice"], ["Muffin", "Bagel"], [[30, 42], [18, 30]])}

What percent of ***all*** the people ordered tea and a muffin?`,
    unit: "percent",
    answer: "25",
    explanation: md`30 people ordered tea and a muffin. The question asks about all of the people, so divide by the grand total: \(\tfrac{30}{120} = \tfrac14 = 25\%\).`,
  },
  {
    id: "8.SP.4-20",
    standard: "NC.8.SP.4",
    type: "mc",
    calculator: true,
    difficulty: 2,
    prompt: md`The two-way table shows the books borrowed from a library in one day.

${twoWay(["Teens", "Adults"], ["E-book", "Printed book"], [[43, 88], [75, 96]])}

About what percent of the ***e-books*** were borrowed by adults?`,
    choices: [md`64%`, md`44%`, md`36%`, md`25%`],
    answer: "A",
    explanation: md`The question is about e-books, so divide by the total for the "E-book" column, 118. \(75 \div 118 \approx 0.636\), which is about 64%.`,
    distractorNotes: {
      B: md`This is \(75 \div 171\), the percent of the **adults'** books that were e-books.`,
      C: md`This is \(43 \div 118\), the percent of the e-books that **teens** borrowed.`,
      D: md`This is \(75 \div 302\). The 302 counts all of the books, but the question is about e-books only.`,
    },
  },
];

export const problems: Problem[] = [...sp1, ...sp2, ...sp3, ...sp4];
