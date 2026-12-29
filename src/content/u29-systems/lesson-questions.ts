import type { LessonQuestion } from "../../engine/types";
import { fig } from "../../visuals/figure";
import { md } from "../helpers";
import { line, twoAmounts, twoLines } from "./graphs";

/**
 * Questions for passing each Unit 29 lesson, one skill at a time. They are
 * separate from the authored problems, which are saved for quizzes and checks.
 */

export const reading: LessonQuestion[] = [
  {
    type: "numeric",
    prompt: md`Lines \(p\) and \(q\) show a system of equations.

${twoLines(line(-2, 5), line(1, -4), { labels: ["p", "q"] })}

What is the \(y\)-coordinate of the solution to the system?`,
    answer: "-1",
    explanation: md`The lines cross at \((3, \ng 1)\). The \(y\)-coordinate is the second number, \(\ng 1\).`,
  },
  {
    type: "mc",
    prompt: md`Lines \(p\) and \(q\) show a system of equations.

${fig({
  kind: "plane",
  alt: "Solid line p goes through points J (0, 4) and K (2, 2). Dashed line q goes through points L (0, ⁻2) and K (2, 2). Point M is at (4, ⁻3) and is on neither line.",
  x: [-6, 6],
  y: [-6, 6],
  lines: [
    { through: [[0, 4], [2, 2]], label: "p" },
    { through: [[0, -2], [2, 2]], label: "q", color: 2, dashed: true },
  ],
  points: [
    { at: [0, 4], label: "J", dir: "ne" },
    { at: [2, 2], label: "K", dir: "e" },
    { at: [0, -2], label: "L", dir: "se" },
    { at: [4, -3], label: "M", dir: "e" },
  ],
})}

Which point is the solution to the system?`,
    choices: ["point J", "point K", "point L", "point M"],
    answer: "B",
    explanation: md`Point K is the only point that is on **both** lines, so it is the solution.`,
    distractorNotes: {
      A: md`Point J is on line \(p\) but not on line \(q\).`,
      C: md`Point L is on line \(q\) but not on line \(p\).`,
      D: md`Point M isn't on either line.`,
    },
  },
  {
    type: "mc",
    prompt: md`The graphs of two equations cross at \((5, \ng 2)\) and nowhere else. Which statement is true?`,
    choices: [
      md`The solution to the system is \(x = \ng 2\), \(y = 5\).`,
      md`The system has two solutions, \(5\) and \(\ng 2\).`,
      md`The solution to the system is \(x = 0\), \(y = 0\).`,
      md`The solution to the system is \(x = 5\), \(y = \ng 2\).`,
    ],
    answer: "D",
    explanation: md`The solution is the crossing point. In \((5, \ng 2)\), the first number is \(x\) and the second is \(y\).`,
    distractorNotes: {
      A: md`These are switched. The first number in an ordered pair is \(x\).`,
      B: md`There is one crossing point, so there is **one** solution. It takes two numbers to name it.`,
      C: md`\((0, 0)\) is where the **axes** cross. The solution is where the two **lines** cross.`,
    },
  },
  {
    type: "numeric",
    prompt: md`The graph shows the amount of water in two buckets that are being filled.

${twoAmounts({ x: 8, y: 20, step: [1, 2], xLabel: "Time (minutes)", yLabel: "Water (liters)", a: ["Red", 6, 1], b: ["Blue", 0, 2.5] })}

After how many minutes do the buckets have the same amount of water?`,
    answer: "4",
    unit: "minutes",
    explanation: md`The lines cross at \((4, 10)\). The first number is the time, so it happens after 4 minutes. Both buckets have 10 liters then.`,
  },
];

export const checking: LessonQuestion[] = [
  {
    type: "mc",
    prompt: md`Dana says that \((4, 5)\) is the solution to the system shown below.

\[\begin{aligned} y &= 2x - 3 \\ y &= x + 2 \end{aligned}\]

Is she correct?`,
    choices: [
      md`Yes. The point makes both equations true.`,
      md`Yes. The point makes \(y = 2x - 3\) true, and that is enough.`,
      md`No. The point does not make \(y = 2x - 3\) true.`,
      md`No. The point does not make \(y = x + 2\) true.`,
    ],
    answer: "D",
    explanation: md`First equation: \(2(4) - 3 = 5\) ✓. Second equation: \(4 + 2 = 6\), not 5 ✗. The point is on only one of the lines, so it isn't the solution.`,
    distractorNotes: {
      A: md`Check the second equation: \(4 + 2 = 6\), not 5.`,
      B: md`A solution to a system has to make **both** equations true.`,
      C: md`It does: \(2(4) - 3 = 8 - 3 = 5\).`,
    },
  },
  {
    type: "numeric",
    prompt: md`The solution to the system shown below is \((4, k)\).

\[\begin{aligned} y &= 3x - 5 \\ y &= \ng x + 11 \end{aligned}\]

What is the value of \(k\)?`,
    answer: "7",
    explanation: md`Put 4 in for \(x\) in either equation: \(3(4) - 5 = 7\). The other one agrees: \(\ng 4 + 11 = 7\). ✓`,
  },
  {
    type: "mc",
    prompt: md`The point \((1, 5)\) is on the graph of \(y = x + 4\). Which equation goes with \(y = x + 4\) to make a system whose solution is \((1, 5)\)?`,
    choices: [md`\(y = 5x\)`, md`\(y = x - 4\)`, md`\(y = 4x + 5\)`, md`\(y = \ng x + 4\)`],
    answer: "A",
    explanation: md`The second equation must be true for \((1, 5)\) too. Put 1 in for \(x\): \(5(1) = 5\) ✓.`,
    distractorNotes: {
      B: md`This works for \((5, 1)\), with the numbers switched. When \(x = 1\), \(1 - 4 = \ng 3\).`,
      C: md`This line has a \(y\)-intercept of 5, so it goes through \((0, 5)\). When \(x = 1\), \(4(1) + 5 = 9\).`,
      D: md`This line has the same \(y\)-intercept, so the lines meet at \((0, 4)\). When \(x = 1\), \(\ng 1 + 4 = 3\).`,
    },
  },
  {
    type: "mc",
    prompt: md`Which ordered pair is the solution to the system of equations \(x + y = 10\) and \(x - y = 4\)?`,
    choices: [md`\((3, 7)\)`, md`\((5, 5)\)`, md`\((7, 3)\)`, md`\((9, 5)\)`],
    answer: "C",
    explanation: md`\(7 + 3 = 10\) ✓ and \(7 - 3 = 4\) ✓. Both equations are true.`,
    distractorNotes: {
      A: md`These are switched: \(3 - 7 = \ng 4\), not 4.`,
      B: md`\(5 + 5 = 10\) works, but \(5 - 5 = 0\), not 4.`,
      D: md`\(9 - 5 = 4\) works, but \(9 + 5 = 14\), not 10.`,
    },
  },
];

export const graphing: LessonQuestion[] = [
  {
    type: "mc",
    prompt: md`Which steps graph the line \(y = \ng 2x + 3\)?`,
    choices: [
      md`Start at \((0, 3)\). Then go down 2 and right 1.`,
      md`Start at \((0, 3)\). Then go up 2 and right 1.`,
      md`Start at \((0, \ng 2)\). Then go up 3 and right 1.`,
      md`Start at \((3, 0)\). Then go down 2 and right 1.`,
    ],
    answer: "A",
    explanation: md`The \(y\)-intercept is 3, so start at \((0, 3)\). The slope is \(\ng 2\), so go **down** 2 for every 1 to the right.`,
    distractorNotes: {
      B: md`The slope is ***negative*** 2, so the line goes down to the right.`,
      C: md`This switches the slope and the \(y\)-intercept. The number by itself, 3, is the \(y\)-intercept.`,
      D: md`The \(y\)-intercept is on the \(y\)-axis. That point is \((0, 3)\), not \((3, 0)\).`,
    },
  },
  {
    type: "mc",
    prompt: md`The graph shows the line \(y = 2x - 5\).

${fig({ kind: "plane", alt: "A line goes through (0, ⁻5) and (5, 5).", x: [-6, 6], y: [-6, 6], lines: [{ through: [[0, -5], [1, -3]] }] })}

Where will the line \(y = \ng x + 4\) cross it? You can sketch the second line on paper.`,
    choices: [md`\((0, 4)\)`, md`\((1, 3)\)`, md`\((3, 1)\)`, md`\((4, 3)\)`],
    answer: "C",
    explanation: md`Start the second line at \((0, 4)\) and go down 1 for every 1 to the right: \((1, 3)\), \((2, 2)\), \((3, 1)\). The point \((3, 1)\) is on the first line too: \(2(3) - 5 = 1\) ✓.`,
    distractorNotes: {
      A: md`This is where the new line crosses the \(y\)-axis. It isn't on the line in the graph.`,
      B: md`The numbers are switched. \((1, 3)\) is on the new line, but it isn't on the line in the graph.`,
      D: md`This is on the line in the graph, but when \(x = 4\), the new line is at \(\ng 4 + 4 = 0\).`,
    },
  },
  {
    type: "numeric",
    prompt: md`The line \(y = 4\) is horizontal. What is the \(x\)-coordinate of the point where it crosses the line \(y = x - 1\)?`,
    answer: "5",
    explanation: md`Every point on the line \(y = 4\) has a \(y\)-coordinate of 4. On the other line, \(y = 4\) when \(4 = x - 1\), so \(x = 5\). The lines cross at \((5, 4)\).`,
  },
  {
    type: "numeric",
    prompt: md`Two lines, \(y = 2x + 1\) and \(y = x + 6\), are graphed on the same coordinate plane. At the crossing point, \(2x + 1 = x + 6\). What is the \(x\)-coordinate of the crossing point?`,
    answer: "5",
    explanation: md`Subtract \(x\) from both sides: \(x + 1 = 6\). Subtract 1: \(x = 5\). Both lines are at \(y = 11\) there: \(2(5) + 1 = 11\) and \(5 + 6 = 11\) ✓.`,
  },
];

export const counting: LessonQuestion[] = [
  {
    type: "mc",
    prompt: md`Lines \(p\) and \(q\) show a system of equations.

${twoLines(line(1, 2), line(1, 2, 3), { labels: ["p", "q"] })}

How many solutions does the system have?`,
    choices: ["none, because the slopes are different", "exactly one, because the lines cross once", "exactly two, because there are two lines", "infinitely many, because the lines never end"],
    answer: "B",
    explanation: md`The lines cross at one point, \((0, 2)\). They are straight and have different slopes, so they never meet again. There is exactly one solution.`,
    distractorNotes: {
      A: md`Lines with different slopes always cross. Systems with no solutions have lines with the **same** slope.`,
      C: md`Count the points where the lines cross, not the lines.`,
      D: md`The lines do go on forever, but they share only one point.`,
    },
  },
  {
    type: "mc",
    prompt: md`Which equation is equivalent to \(2y = 6x + 10\)?`,
    choices: [md`\(y = 3x + 10\)`, md`\(y = 3x + 5\)`, md`\(y = 6x + 5\)`, md`\(y = 4x + 8\)`],
    answer: "B",
    explanation: md`Divide **every** term by 2: \(2y \div 2 = y\), \(6x \div 2 = 3x\), and \(10 \div 2 = 5\). So \(y = 3x + 5\).`,
    distractorNotes: {
      A: md`Divide the 10 by 2 as well.`,
      C: md`Divide the \(6x\) by 2 as well.`,
      D: md`This subtracts 2 from each number. The 2 multiplies \(y\), so divide by 2 instead.`,
    },
  },
  {
    type: "mc",
    prompt: md`The equation \(x + y = 6\) can be rewritten as \(y = \ng x + 6\). How many solutions does the system shown below have?

\[\begin{aligned} x + y &= 6 \\ y &= \ng x + 6 \end{aligned}\]`,
    choices: ["no solutions", md`exactly one solution, \((0, 6)\)`, md`exactly one solution, \((6, 0)\)`, "infinitely many solutions"],
    answer: "D",
    explanation: md`Both equations make the ***same line***, so every point on that line is a solution. There are infinitely many.`,
    distractorNotes: {
      A: md`No solutions means the lines never touch. These two are the same line, so they touch everywhere.`,
      B: md`\((0, 6)\) works, but so do \((1, 5)\), \((2, 4)\), and every other point on the line.`,
      C: md`\((6, 0)\) works, but so do \((5, 1)\), \((4, 2)\), and every other point on the line.`,
    },
  },
  {
    type: "mc",
    prompt: md`Which line is parallel to \(y = 4x + 1\)?`,
    choices: [md`\(y = \ng 4x + 1\)`, md`\(y = x + 4\)`, md`\(y = 4x - 6\)`, md`\(y = \tfrac{1}{4}x + 1\)`],
    answer: "C",
    explanation: md`Parallel lines have the **same slope** and different \(y\)-intercepts. \(y = 4x - 6\) also has a slope of 4.`,
    distractorNotes: {
      A: md`The slope is \(\ng 4\), not 4. These lines cross at \((0, 1)\).`,
      B: md`Here 4 is the \(y\)-intercept. The slope is 1.`,
      D: md`The slope is \(\tfrac14\), not 4. These lines cross at \((0, 1)\).`,
    },
  },
];

export const realSituations: LessonQuestion[] = [
  {
    type: "mc",
    prompt: md`Iris and Marco are reading the same book.

- Iris has read 40 pages and reads 15 more each day.
- Marco has read 100 pages and reads 10 more each day.

Which equation can be used to find \(d\), the number of days until they have read the same number of pages?`,
    choices: [md`\(55d = 110d\)`, md`\(40d + 15 = 100d + 10\)`, md`\(40 + 15d = 100 + 10d\)`, md`\(40 + 10d = 100 + 15d\)`],
    answer: "C",
    explanation: md`After \(d\) days, Iris has read \(40 + 15d\) pages and Marco has read \(100 + 10d\) pages. Set the two amounts equal. (They match after 12 days.)`,
    distractorNotes: {
      A: md`This adds the starting pages to the daily pages. Only the daily pages are multiplied by \(d\).`,
      B: md`This multiplies the starting pages by \(d\). The pages read **each day** go with \(d\).`,
      D: md`The daily pages are switched. Iris is the one who reads 15 pages a day.`,
    },
  },
  {
    type: "numeric",
    prompt: md`The graph shows the heights of two hot-air balloons.

${twoAmounts({ x: 10, y: 80, step: [1, 5], labelEvery: [1, 10], xLabel: "Time (minutes)", yLabel: "Height (meters)", a: ["Balloon 1", 60, -5], b: ["Balloon 2", 10, 5] })}

At what height, in meters, are the balloons when they are at the same height?`,
    answer: "35",
    unit: "meters",
    explanation: md`The lines cross at \((5, 35)\). The first number is the time and the second is the height. After 5 minutes, both balloons are at 35 meters.`,
  },
  {
    type: "mc",
    prompt: md`Two dog walkers charge the same amount for 5 walks a week.

- Kim charges $10 a week plus $4 for each walk.
- Ty charges $6 for each walk and has no weekly fee.

Who costs less for 8 walks a week?`,
    choices: ["Kim costs less.", "Ty costs less.", "They cost the same.", "There is not enough information."],
    answer: "A",
    explanation: md`Kim: \(10 + 4(8) = 42\), so $42. Ty: \(6(8) = 48\), so $48. After 5 walks, the person who charges less for each walk costs less in total.`,
    distractorNotes: {
      B: md`Having no fee helps Ty for **fewer** than 5 walks. For 8 walks, he costs $48 and Kim costs $42.`,
      C: md`They cost the same only for exactly 5 walks.`,
      D: md`You can find both costs by putting in 8 for the number of walks.`,
    },
  },
];
