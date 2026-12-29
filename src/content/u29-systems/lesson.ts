import type { LessonCard } from "../../engine/types";
import { fig } from "../../visuals/figure";
import { md } from "../helpers";
import { checkBoth, countCrossings, equalCosts, graphToSolve, readCrossing } from "./generators";
import { line, twoAmounts, twoLines } from "./graphs";
import { checking, counting, graphing, reading, realSituations } from "./lesson-questions";

/** "8.EE.8-01" and so on. */
const ee8 = (...ns: number[]) => ns.map((n) => `8.EE.8-${String(n).padStart(2, "0")}`);

export const cards: LessonCard[] = [
  {
    id: "system-solution-is-the-crossing-point",
    title: "The solution is where the lines cross",
    body: md`
A **system of equations** is two or more equations that you look at together. Here is one:

\[\begin{aligned} y &= x + 1 \\ y &= \ng 2x + 4 \end{aligned}\]

Each equation makes a line. Every point on a line makes **that** equation true. The **solution** to the system is the point that is on ***both*** lines, which is where they **cross**.

${twoLines(line(1, 1), line(-2, 4), { labels: ["p", "q"], mark: [1, 2] })}

These lines cross at \((1, 2)\). So the solution is \((1, 2)\), which means \(x = 1\) and \(y = 2\).

**To read the crossing point,** start at \((0, 0)\). Count left or right first to get \(x\). Then count up or down to get \(y\).

**In a story,** look at what each axis measures. Ana is walking away from a bus stop, and Raj is riding his bike away from it. The graph shows how far each of them is from the stop:

${twoAmounts({ x: 8, y: 16, step: [1, 1], labelEvery: [1, 2], xLabel: "Time (minutes)", yLabel: "Distance (blocks)", a: ["Ana", 3, 1], b: ["Raj", 0, 2], mark: [3, 6] })}

The lines cross at \((3, 6)\). After **3 minutes**, Ana and Raj are ***both*** **6 blocks** from the bus stop.
`,
    check: {
      type: "mc",
      prompt: md`Lines \(p\) and \(q\) show a system of equations.

${twoLines(line(1, 2), line(-1, 4), { labels: ["p", "q"] })}

What is the solution to the system?`,
      choices: [md`\((0, 2)\)`, md`\((0, 4)\)`, md`\((1, 3)\)`, md`\((3, 1)\)`],
      answer: "C",
      explanation: md`The lines cross 1 to the right of the origin and 3 up. The solution is \((1, 3)\).`,
      distractorNotes: {
        A: md`This is where line \(p\) crosses the \(y\)-axis. Look for where the two lines cross each other.`,
        B: md`This is where line \(q\) crosses the \(y\)-axis. Look for where the two lines cross each other.`,
        D: md`The numbers are switched. Left or right comes first, then up or down.`,
      },
    },
    practice: { questions: reading, generators: [readCrossing], quiz: ee8(1, 2, 3, 4) },
  },
  {
    id: "check-a-point-in-both-equations",
    title: "Check a point in both equations",
    body: md`
You can check a solution without a graph. Put the point's \(x\) and \(y\) into **both** equations. A solution makes ***both*** of them true.

Is \((3, 5)\) the solution to this system?

\[\begin{aligned} y &= 2x - 1 \\ y &= \ng x + 8 \end{aligned}\]

Use \(x = 3\) and \(y = 5\):

- First equation: \(2(3) - 1 = 6 - 1 = 5\) ✓
- Second equation: \(\ng 3 + 8 = 5\) ✓

Both are true, so \((3, 5)\) is the solution.

What about \((1, 7)\)? The second equation works, because \(\ng 1 + 8 = 7\) ✓. But in the first equation, \(2(1) - 1 = 1\), not 7 ✗. The point \((1, 7)\) is on only **one** of the lines. It is ***not*** the solution.

**The equations can look different.** Suppose one is \(2x + y = 11\). Put in both numbers: \(2(3) + 5 = 11\) ✓. So \((3, 5)\) is on that line too.

**Finding a missing number.** Say the lines \(y = x + 4\) and \(y = ax - 2\) cross where \(x = 3\).

1. Use the equation you know everything about: \(y = 3 + 4 = 7\). So the lines cross at \((3, 7)\).
2. Put that point into the other equation: \(7 = 3a - 2\).
3. Solve: \(9 = 3a\), so \(a = 3\).
`,
    check: {
      type: "mc",
      prompt: md`Is \((2, 7)\) the solution to the system shown below?

\[\begin{aligned} y &= 3x + 1 \\ y &= x + 5 \end{aligned}\]`,
      choices: [
        md`Yes. It makes both equations true.`,
        md`No. It makes only \(y = 3x + 1\) true.`,
        md`No. It makes only \(y = x + 5\) true.`,
        md`No. It doesn't make either equation true.`,
      ],
      answer: "A",
      explanation: md`\(3(2) + 1 = 7\) ✓ and \(2 + 5 = 7\) ✓. Both equations are true, so \((2, 7)\) is the solution.`,
      distractorNotes: {
        B: md`Check the second equation: \(2 + 5 = 7\) ✓.`,
        C: md`Check the first equation: \(3(2) + 1 = 7\) ✓.`,
        D: md`Use \(x = 2\) and \(y = 7\), not the other way around. Then both equations are true.`,
      },
    },
    practice: { questions: checking, generators: [checkBoth], quiz: ee8(5, 6, 7) },
  },
  {
    id: "solve-a-system-by-graphing",
    title: "Solve a system by graphing",
    body: md`
To solve a system, graph both lines and find where they cross. In \(y = mx + b\), \(b\) is the \(y\)-intercept and \(m\) is the slope.

\[\begin{aligned} y &= \tfrac{1}{2}x + 3 \\ y &= \ng x \end{aligned}\]

1. **First line:** start at \((0, 3)\). The slope is \(\tfrac12\), so go **up 1 and right 2** to the next point. You can also go the other way: down 1 and left 2.
2. **Second line:** the \(y\)-intercept is 0, so start at \((0, 0)\). The slope is \(\ng 1\), so go **down 1 and right 1**, or up 1 and left 1.
3. **Read the crossing point,** then **check** it.

${twoLines(line(1, 3, 2), line(-1, 0), { mark: [-2, 2] })}

The lines cross at \((\ng 2, 2)\). Check: \(\tfrac12(\ng 2) + 3 = 2\) ✓ and \(\ng(\ng 2) = 2\) ✓.

**A line such as \(y = 4\)** has a slope of 0. It is horizontal, and it crosses the \(y\)-axis at 4.

**When the graph is hard to read,** use algebra. At the crossing point, both lines have the same \(y\). So set the two expressions for \(y\) **equal**, as you did in Unit 11. Here is \(y = 1.5x + 2\) and \(y = 0.5x + 4.4\):

\[\begin{aligned} 1.5x + 2 &= 0.5x + 4.4 \\ x + 2 &= 4.4 \\ x &= 2.4 \end{aligned}\]

Now put 2.4 into either equation to find \(y\): \(1.5(2.4) + 2 = 5.6\). The lines cross at \((2.4, 5.6)\).
`,
    check: {
      type: "numeric",
      prompt: md`Graph the two lines shown below on paper.

\[\begin{aligned} y &= 2x - 4 \\ y &= \ng x + 5 \end{aligned}\]

What is the \(x\)-coordinate of the point where they cross?`,
      answer: "3",
      explanation: md`The first line starts at \((0, \ng 4)\) and goes up 2 for every 1 to the right. The second starts at \((0, 5)\) and goes down 1 for every 1 to the right.

${twoLines(line(2, -4), line(-1, 5), { mark: [3, 2] })}

They cross at \((3, 2)\), so the \(x\)-coordinate is 3.`,
    },
    practice: { questions: graphing, generators: [graphToSolve], quiz: ee8(8, 9, 10) },
  },
  {
    id: "count-the-solutions-of-a-system",
    title: "One solution, none, or infinitely many",
    body: md`
Two lines can do three different things.

**1. They cross once: exactly one solution.** The slopes are ***different***.

${twoLines(line(2, 1), line(-1, 1), { small: true })}

**2. They are parallel: no solutions.** The slopes are the ***same***, but the \(y\)-intercepts are ***different***. The lines never meet.

${twoLines(line(1, 3), line(1, -2), { small: true })}

**3. They are the same line: infinitely many solutions.** The slopes ***and*** the \(y\)-intercepts are the ***same***. Every point on the line is a solution.

${fig({
  kind: "plane",
  small: true,
  alt: "A solid line and a dashed line lie on top of each other. Both go through (0, 1) and (2, 5).",
  x: [-6, 6],
  y: [-6, 6],
  lines: [{ through: [[0, 1], [1, 3]] }, { through: [[0, 1], [1, 3]], color: 2, dashed: true }],
})}

| Slopes | \(y\)-intercepts | Solutions |
|---|---|---|
| different | same or different | exactly one |
| same | different | none |
| same | same | infinitely many |

**Get \(y\) by itself first.** You can only compare slopes when both equations look like \(y = mx + b\).

- \(3y = 6x + 12\): divide ***every*** term by 3 to get \(y = 2x + 4\). The slope is 2, not 6.
- \(x + y = 5\): subtract \(x\) from both sides to get \(y = \ng x + 5\). The slope is \(\ng 1\).

So the system \(y = 2x + 4\) and \(3y = 6x + 12\) has infinitely many solutions. The two equations make the same line.
`,
    check: {
      type: "mc",
      prompt: md`How many solutions does the system of equations shown below have?

\[\begin{aligned} y &= 5x + 1 \\ y &= 5x - 3 \end{aligned}\]`,
      choices: ["no solutions", md`exactly one solution, \((0, \ng 3)\)`, md`exactly one solution, \((0, 1)\)`, "infinitely many solutions"],
      answer: "A",
      explanation: md`Both slopes are 5, and the \(y\)-intercepts, 1 and \(\ng 3\), are different. The lines are parallel, so they never cross. There are no solutions.`,
      distractorNotes: {
        B: md`This point is on the second line only.`,
        C: md`This point is on the first line only.`,
        D: md`The slopes match, but the \(y\)-intercepts don't, so these are two different lines.`,
      },
    },
    practice: { questions: counting, generators: [countCrossings], quiz: ee8(11, 12, 13, 14) },
  },
  {
    id: "when-two-amounts-become-equal",
    title: "When two amounts become equal",
    body: md`
Many real questions ask when two costs or amounts are the **same**. That is a system of equations.

> Studio A charges a $15 fee plus $5 for each hour of pottery. Studio B charges a $3 fee plus $9 for each hour. For how many hours do they cost the same?

**Write an equation for each one.** Let \(x\) be the hours and \(y\) be the cost in dollars. The fee is the starting amount, and the price for each hour is the slope.

\[\begin{aligned} y &= 15 + 5x \\ y &= 3 + 9x \end{aligned}\]

**Set the costs equal and solve:**

\[\begin{aligned} 15 + 5x &= 3 + 9x \\ 15 &= 3 + 4x &&\text{subtract } 5x \\ 12 &= 4x &&\text{subtract } 3 \\ 3 &= x &&\text{divide by } 4 \end{aligned}\]

**Find the cost:** \(15 + 5(3) = 30\), and \(3 + 9(3) = 30\) ✓. For 3 hours, both studios cost $30.

${twoAmounts({ x: 8, y: 80, step: [1, 5], labelEvery: [1, 10], xLabel: "Time (hours)", yLabel: "Cost (dollars)", a: ["A", 15, 5], b: ["B", 3, 9], mark: [3, 30] })}

**Which one costs less?** Look for the ***lower*** line.

- For less than 3 hours, Studio B is lower, so it costs less.
- For more than 3 hours, Studio A is lower, so it costs less.

**Some tips**

- If an amount goes **down**, subtract: a tank that starts with 50 gallons and loses 4 gallons each minute has \(50 - 4x\) gallons.
- If you get a table, find the change for each 1 in \(x\). Then work back to \(x = 0\) to find the starting amount.
- Someone who sells things **breaks even** when the money that comes in equals the money spent.
- Read the question again at the end. Does it ask for \(x\) (how many hours) or \(y\) (how much money)?
`,
    check: {
      type: "numeric",
      prompt: md`Two companies rent kayaks.

- River Run charges a $15 fee plus $8 for each hour.
- Blue Heron charges a $3 fee plus $12 for each hour.

For how many hours would the two companies cost the same?`,
      answer: "3",
      unit: "hours",
      explanation: md`Set the costs equal: \(15 + 8h = 3 + 12h\). Subtract \(8h\): \(15 = 3 + 4h\). Subtract 3: \(12 = 4h\). Divide by 4: \(h = 3\). Both cost $39 for 3 hours.`,
    },
    practice: { questions: realSituations, generators: [equalCosts], quiz: ee8(15, 16, 17, 18, 19, 20) },
  },
];
