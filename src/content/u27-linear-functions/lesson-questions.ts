import type { LessonQuestion } from "../../engine/types";
import { fig } from "../../visuals/figure";
import type { XY } from "../../visuals/types";
import { md } from "../helpers";
import { choiceTable, lineGraph, table } from "./pictures";

/**
 * Questions for passing each Unit 27 lesson, one skill at a time. They are
 * separate from the authored problems, which are saved for quizzes and checks.
 */

export const slopes: LessonQuestion[] = [
  {
    type: "numeric",
    prompt: md`The table shows a linear function.

${table([1, 2, 3, 4], [6, 11, 16, 21])}

What is the slope?`,
    answer: "5",
    explanation: md`Each time \(x\) goes up by 1, \(y\) goes up by 5. The slope is 5.`,
  },
  {
    type: "mc",
    prompt: md`Which line has a slope of 0?`,
    choices: [
      "A line that goes up from left to right",
      "A line that goes down from left to right",
      "A flat line",
      "A line that goes straight up and down",
    ],
    answer: "C",
    explanation: md`On a flat line, \(y\) never changes. The change in \(y\) is 0, so the slope is 0.`,
    distractorNotes: {
      A: md`Here \(y\) goes up, so the slope is positive.`,
      B: md`Here \(y\) goes down, so the slope is negative.`,
      D: md`Here the change in \(x\) is 0, and you can't divide by 0. The slope is undefined, which is not the same as 0.`,
    },
  },
  {
    type: "numeric",
    prompt: md`A line is graphed.

${lineGraph([-1, 4], [2, -2])}

What is the slope of the line?`,
    answer: "-2",
    explanation: md`From the left dot to the right dot, the line goes **down** 6 and right 3. The slope is \(\dfrac{\ng 6}{3} = \ng 2\).`,
  },
  {
    type: "mc",
    prompt: md`A line passes through the points \((1, 3)\) and \((7, 5)\). What is the slope of the line?`,
    choices: [md`\(\ng \tfrac13\)`, md`\(\tfrac13\)`, md`1`, md`3`],
    answer: "B",
    explanation: md`The change in \(y\) is \(5 - 3 = 2\). The change in \(x\) is \(7 - 1 = 6\). The slope is \(\tfrac26 = \tfrac13\).`,
    distractorNotes: {
      A: md`Subtract in the same order on the top and the bottom: \(5 - 3\) and \(7 - 1\).`,
      C: md`This adds the coordinates: \(\dfrac{5 + 3}{7 + 1}\). Subtract to find a change.`,
      D: md`This is upside down. Put the change in \(y\) on top.`,
    },
  },
  {
    type: "numeric",
    prompt: md`One line has a slope of 4. Another line has a slope of \(\ng 3\). What is the ***greater*** slope?`,
    answer: "4",
    explanation: md`Any positive number is greater than any negative number, so 4 is the greater slope.`,
  },
];

export const slopeIntercept: LessonQuestion[] = [
  {
    type: "numeric",
    prompt: md`What is the slope of the line \(y = \ng 6x + 2\)?`,
    answer: "-6",
    explanation: md`In \(y = mx + b\), the slope \(m\) is the number multiplied by \(x\). Here it is \(\ng 6\).`,
  },
  {
    type: "numeric",
    prompt: md`A line is graphed.

${lineGraph([0, -4], [3, -2])}

What is the \(y\)-intercept of the line?`,
    answer: "-4",
    explanation: md`The \(y\)-intercept is where the line crosses the \(y\)-axis. This line crosses at \((0, \ng 4)\), so the \(y\)-intercept is \(\ng 4\).`,
  },
  {
    type: "mc",
    prompt: md`A line has a slope of \(\ng 1\) and a \(y\)-intercept of 6. Which equation represents the line?`,
    choices: [md`\(y = \ng x - 6\)`, md`\(y = \ng x + 6\)`, md`\(y = x + 6\)`, md`\(y = 6x - 1\)`],
    answer: "B",
    explanation: md`Put \(m = \ng 1\) and \(b = 6\) into \(y = mx + b\). \(\ng 1x\) is written \(\ng x\), so the equation is \(y = \ng x + 6\).`,
    distractorNotes: {
      A: md`The \(y\)-intercept is positive 6, so add 6.`,
      C: md`\(x\) alone means \(1x\). The slope is \(\ng 1\).`,
      D: md`This swaps the slope and the \(y\)-intercept.`,
    },
  },
  {
    type: "mc",
    prompt: md`What is the \(y\)-intercept of the line \(y = 7x\)?`,
    choices: [md`0`, md`1`, md`7`, md`There isn't one.`],
    answer: "A",
    explanation: md`\(y = 7x\) is the same as \(y = 7x + 0\), so \(b = 0\). The line crosses the \(y\)-axis at \((0, 0)\).`,
    distractorNotes: {
      B: md`Put in \(x = 0\): \(7 \cdot 0 = 0\), not 1.`,
      C: md`7 is the slope.`,
      D: md`Nothing is added, so \(b\) is 0. The line still crosses the \(y\)-axis.`,
    },
  },
  {
    type: "numeric",
    prompt: md`The equation \(y = \dfrac{10x + 15}{5}\) can be written in the form \(y = mx + b\). What is the value of \(m\)?`,
    answer: "2",
    explanation: md`Divide each term on the top by 5: \(\dfrac{10x}{5} = 2x\) and \(\dfrac{15}{5} = 3\). So \(y = 2x + 3\), and \(m = 2\).`,
  },
];

export const fromTables: LessonQuestion[] = [
  {
    type: "numeric",
    prompt: md`The table shows a linear function.

${table([-1, 0, 1], [3, 8, 13])}

What is the \(y\)-intercept?`,
    answer: "8",
    explanation: md`The table shows \(x = 0\). The \(y\)-value there is 8, so the \(y\)-intercept is 8.`,
  },
  {
    type: "numeric",
    prompt: md`The table shows a linear function.

${table([1, 2, 3], [9, 7, 5])}

What is the \(y\)-intercept?`,
    answer: "11",
    explanation: md`\(y\) goes down by 2 each time \(x\) goes up by 1. Go back one step, from \(x = 1\) to \(x = 0\), and \(y\) goes **up** 2: \(9 + 2 = 11\).`,
  },
  {
    type: "numeric",
    prompt: md`A line has a slope of 3 and passes through the point \((2, 10)\). What is the \(y\)-intercept of the line?`,
    answer: "4",
    explanation: md`Put the slope and the point into \(y = mx + b\): \(10 = 3(2) + b\). So \(10 = 6 + b\), and \(b = 4\).`,
  },
  {
    type: "mc",
    prompt: md`The table shows a linear function.

${table([0, 1, 2], [5, 7, 9])}

Which equation represents the function?`,
    choices: [md`\(y = 2x + 5\)`, md`\(y = 2x + 7\)`, md`\(y = 5x + 2\)`, md`\(y = 7x\)`],
    answer: "A",
    explanation: md`At \(x = 0\), \(y = 5\), so \(b = 5\). \(y\) goes up by 2 each time, so \(m = 2\). The equation is \(y = 2x + 5\).`,
    distractorNotes: {
      B: md`7 goes with \(x = 1\). The \(y\)-intercept goes with \(x = 0\).`,
      C: md`This swaps the slope and the \(y\)-intercept.`,
      D: md`This works only for the column \(x = 1\), \(y = 7\). Check the other columns.`,
    },
  },
  {
    type: "numeric",
    prompt: md`The table shows a linear function.

${table([3, 5, 7], [4, 10, md`\(k\)`])}

What is the value of \(k\)?`,
    answer: "16",
    explanation: md`From \(x = 3\) to \(x = 5\), \(y\) goes up by 6. From \(x = 5\) to \(x = 7\) is the same size step, so \(y\) goes up by 6 again: \(10 + 6 = 16\).`,
  },
];

export const nonlinear: LessonQuestion[] = [
  {
    type: "mc",
    prompt: md`Which equation is ***not*** linear?`,
    choices: [md`\(y = x - 5\)`, md`\(y = \ng 3x\)`, md`\(y = \tfrac14 x + 2\)`, md`\(y = x^2 + 1\)`],
    answer: "D",
    explanation: md`The \(x^2\) means \(x\) is multiplied by itself. That can't be written as \(mx + b\).`,
    distractorNotes: {
      A: md`This is \(y = 1x + (\ng 5)\), so it is linear.`,
      B: md`This is \(y = \ng 3x + 0\), so it is linear.`,
      C: md`A slope can be a fraction. This is linear.`,
    },
  },
  {
    type: "mc",
    prompt: md`Which table shows a linear function?`,
    choices: [
      choiceTable([0, 1, 2, 3], [4, 9, 14, 19]),
      choiceTable([0, 1, 2, 3], [3, 6, 12, 24]),
      choiceTable([0, 1, 2, 3], [0, 1, 4, 9]),
      choiceTable([0, 1, 2, 3], [7, 8, 10, 13]),
    ],
    answer: "A",
    explanation: md`\(x\) goes up by 1 each time, so \(y\) must change by the same amount each time. In table A, \(y\) always goes up by 5.`,
    distractorNotes: {
      B: md`\(y\) doubles each time. It goes up by 3, then 6, then 12.`,
      C: md`\(y\) goes up by 1, then 3, then 5. This is \(y = x^2\).`,
      D: md`\(y\) goes up by 1, then 2, then 3.`,
    },
  },
  {
    type: "mc",
    prompt: md`The graph of a function is shown.

${fig({
  kind: "plane", x: [-6, 6], y: [-6, 6],
  alt: "A curve. It rises gently on the left, passes through (0, ⁻1) and (2, 1), and gets steeper as it goes right to (4, 5).",
  paths: [{ points: [-4, -2, 0, 1, 2, 3, 4].map((x): XY => [x, 2 ** (x / 2 + 1) - 3]), smooth: true, arrows: "both" }],
})}

Is the function linear?`,
    choices: [
      "Yes, because the graph always goes up.",
      "Yes, because the graph has no gaps.",
      "No, because the graph isn't a straight line.",
      md`No, because the graph doesn't pass through \((0, 0)\).`,
    ],
    answer: "C",
    explanation: md`The graph curves. Its rate of change gets bigger as you go right, so it isn't constant. The function isn't linear.`,
    distractorNotes: {
      A: md`A curve can always go up too. A linear graph goes up at the **same rate** everywhere.`,
      B: md`Curves have no gaps either. Look for a straight line.`,
      D: md`A linear graph can cross the \(y\)-axis anywhere.`,
    },
  },
  {
    type: "mc",
    prompt: md`The table shows a function. What is true about it?

${table([1, 2, 4], [10, 15, 20])}`,
    choices: [
      md`It is linear. The rate of change is 5.`,
      md`It is linear. The rate of change is 10.`,
      md`It is not linear. The rate of change is 5 at first, then 2.5.`,
      md`It is not linear. The rate of change is 5 at first, then 10.`,
    ],
    answer: "C",
    explanation: md`From \(x = 1\) to \(x = 2\), the rate is \(5 \div 1 = 5\). From \(x = 2\) to \(x = 4\), the rate is \(5 \div 2 = 2.5\). The rates are different, so it isn't linear.`,
    distractorNotes: {
      A: md`\(y\) goes up by 5 both times, but \(x\) goes up by 1 and then by 2.`,
      B: md`10 is the first \(y\)-value, not a rate of change.`,
      D: md`For the second step, **divide** 5 by the change in \(x\), which is 2. Don't multiply.`,
    },
  },
  {
    type: "mc",
    prompt: md`Which equation is linear?`,
    choices: [md`\(y = \dfrac{4}{x}\)`, md`\(y = \dfrac{x}{4}\)`, md`\(y = 4^x\)`, md`\(y = 4x^3\)`],
    answer: "B",
    explanation: md`\(\dfrac{x}{4}\) means \(\tfrac14 x\). So the equation is \(y = \tfrac14 x + 0\), which is linear.`,
    distractorNotes: {
      A: md`Here \(x\) is on the bottom of the fraction.`,
      C: md`Here \(x\) is an exponent.`,
      D: md`Here \(x\) has an exponent of 3.`,
    },
  },
];

export const comparing: LessonQuestion[] = [
  {
    type: "mc",
    prompt: md`Which function has the greatest slope?`,
    choices: [md`\(y = x + 9\)`, md`\(y = 2x - 4\)`, md`\(y = 5x + 1\)`, md`\(y = \ng 7x + 3\)`],
    answer: "C",
    explanation: md`The slopes are 1, 2, 5 and \(\ng 7\). The greatest is 5.`,
    distractorNotes: {
      A: md`9 is the \(y\)-intercept. The slope is 1.`,
      B: md`The slope here is 2, which is less than 5.`,
      D: md`This is the steepest line, but \(\ng 7\) is less than 5.`,
    },
  },
  {
    type: "numeric",
    prompt: md`Two linear functions are shown.

**Function A:** \(y = 6x + 1\)

**Function B**

${table([0, 1, 2], [3, 7, 11])}

How much greater is the slope of Function A than the slope of Function B?`,
    answer: "2",
    explanation: md`The slope of A is 6. In the table, \(y\) goes up 4 each time \(x\) goes up 1, so the slope of B is 4. \(6 - 4 = 2\).`,
  },
  {
    type: "mc",
    prompt: md`Two linear functions are shown.

**Function A:** \(y = 2x + 3\)

**Function B**

${lineGraph([0, 5], [1, 3])}

Which statement is true?`,
    choices: [
      md`Function A has the greater \(y\)-intercept.`,
      md`Function B has the greater \(y\)-intercept.`,
      "The functions have the same slope.",
      "Function B has the greater slope.",
    ],
    answer: "B",
    explanation: md`The \(y\)-intercept of A is 3. The graph of B crosses the \(y\)-axis at 5. 5 is greater than 3.`,
    distractorNotes: {
      A: md`The \(y\)-intercept of A is 3, and the graph of B crosses the \(y\)-axis at 5.`,
      C: md`The slope of A is 2. The line for B goes **down** 2 for each 1 to the right, so its slope is \(\ng 2\).`,
      D: md`The slope of B is \(\ng 2\), which is less than 2.`,
    },
  },
  {
    type: "mc",
    prompt: md`Mia and Theo each save the same amount every week. Mia's savings, in dollars, after \(x\) weeks are \(y = 15x + 40\). The table shows Theo's savings.

${table([0, 1, 2], ["$60", "$70", "$80"], "Weeks", "Savings")}

Who saves more ***each week***?`,
    choices: [
      "Mia. She saves $15 each week, and Theo saves $10.",
      "Mia. She saves $40 each week, and Theo saves $10.",
      "Theo. He saves $60 each week, and Mia saves $40.",
      "Theo. He saves $20 each week, and Mia saves $15.",
    ],
    answer: "A",
    explanation: md`"Each week" means the slope. Mia's slope is 15. Theo's savings go up by $10 each week, so his slope is 10. Mia saves more each week.`,
    distractorNotes: {
      B: md`$40 is what Mia started with. The number multiplied by \(x\) is what she saves each week.`,
      C: md`$60 and $40 are what they **started** with.`,
      D: md`Theo's savings go up by $20 in **2** weeks. That is $10 each week.`,
    },
  },
  {
    type: "numeric",
    prompt: md`Two pools are being drained. The water in Pool A, in gallons, after \(x\) minutes is \(y = 900 - 8x\). The water in Pool B is \(y = 700 - 11x\). How many gallons per minute does the ***faster*** pool lose?`,
    unit: "gallons per minute",
    answer: "11",
    explanation: md`Pool A loses 8 gallons per minute. Pool B loses 11 gallons per minute. Pool B drains faster.`,
  },
];
