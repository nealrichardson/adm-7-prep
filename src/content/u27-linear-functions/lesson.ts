import type { LessonCard } from "../../engine/types";
import { fig } from "../../visuals/figure";
import type { XY } from "../../visuals/types";
import { md } from "../helpers";
import {
  equationFromGraph,
  howMuchGreater,
  interceptFromTable,
  linearOrNot,
  missingValue,
  readEquation,
  slopeFromGraph,
  slopeFromPoints,
  tableWithGreaterSlope,
} from "./generators";
import { comparing, fromTables, nonlinear, slopeIntercept, slopes } from "./lesson-questions";
import { lineGraph, table } from "./pictures";

/** "8.F.2-01" and so on. */
const f2 = (...ns: number[]) => ns.map((n) => `8.F.2-${String(n).padStart(2, "0")}`);
const f3 = (...ns: number[]) => ns.map((n) => `8.F.3-${String(n).padStart(2, "0")}`);

export const cards: LessonCard[] = [
  {
    id: "slope-as-rate-of-change",
    title: "Slope: the rate of change",
    body: md`
A **linear function** is a function whose graph is a straight line. What makes a line straight? It always climbs, or falls, at the same rate. That rate is called the **slope**, or the **rate of change**.

The slope tells you how much \(y\) changes when \(x\) goes up by 1.

\[\text{slope} = \frac{\text{change in } y}{\text{change in } x} = \frac{\text{rise}}{\text{run}}\]

**From a graph.** Pick two points where the line crosses the corners of the grid. Go from left to right.

${fig({
  kind: "plane",
  alt: "A line through (⁻2, ⁻2) and (4, 2). A dashed path goes right 6 from the first point, then up 4 to the second.",
  x: [-6, 6],
  y: [-6, 6],
  lines: [{ through: [[-2, -2], [4, 2]] }],
  paths: [{ points: [[-2, -2], [4, -2], [4, 2]], dashed: true, color: 2 }],
  points: [{ at: [-2, -2], label: "(⁻2, ⁻2)", dir: "nw" }, { at: [4, 2], label: "(4, 2)", dir: "nw" }],
})}

The line goes up 4 and right 6. The slope is \(\tfrac46 = \tfrac23\). That means \(y\) goes up \(\tfrac23\) each time \(x\) goes up by 1.

**From two points.** Subtract the \(y\)'s and subtract the \(x\)'s, **in the same order**. For \((\ng 1, 7)\) and \((3, \ng 5)\):

\[\frac{\ng 5 - 7}{3 - (\ng 1)} = \frac{\ng 12}{4} = \ng 3\]

**From a table.** Every column is a point, so pick any two columns.

${table([1, 3, 8], [4, 10, 25])}

\(\dfrac{10 - 4}{3 - 1} = \dfrac62 = 3\). Any other two columns also give 3: \(\dfrac{25 - 10}{8 - 3} = \dfrac{15}{5} = 3\).

**The sign of the slope:**
- The line goes **up** from left to right: the slope is **positive**.
- The line goes **down** from left to right: the slope is **negative**.
- The line is **flat**: the slope is **0**.
- The line goes **straight up and down**: the slope is **undefined**, because the change in \(x\) is 0 and you can't divide by 0. It isn't a function either.

**Watch out:**
- The change in \(y\) goes on top. In the graph above, \(\tfrac64\) would be upside down.
- "Greater slope" means the greater **number**. A slope of \(\ng 5\) is steep, but it is less than a slope of 1.
`,
    check: {
      type: "mc",
      prompt: md`A line goes up 5 for every 2 it goes to the right. What is the slope of the line?`,
      choices: [md`\(\ng \tfrac52\)`, md`\(\tfrac25\)`, md`\(\tfrac52\)`, md`\(3\)`],
      answer: "C",
      explanation: md`The change in \(y\) is 5 and the change in \(x\) is 2. The slope is \(\tfrac52\).`,
      distractorNotes: {
        A: md`The line goes **up** from left to right, so the slope is positive.`,
        B: md`This is upside down. The change in \(y\) goes on top.`,
        D: md`This subtracts \(5 - 2\). To find the slope, divide.`,
      },
    },
    practice: {
      questions: slopes,
      generators: [slopeFromPoints, slopeFromGraph],
      quiz: [...f3(1, 2), ...f2(1, 2, 3, 4)],
    },
  },
  {
    id: "y-equals-mx-plus-b",
    title: "The y-intercept and y = mx + b",
    body: md`
The **\(y\)-intercept** is where a line crosses the \(y\)-axis. It is the value of \(y\) when \(x = 0\).

Every linear function can be written as

\[y = mx + b\]

- \(m\) is the **slope**. It is the number multiplied by \(x\).
- \(b\) is the **\(y\)-intercept**. It is the number added at the end.

For example, in \(y = 2x + 3\), the slope is 2 and the \(y\)-intercept is 3. Why does that work? When \(x = 0\), \(y = 2(0) + 3 = 3\). Then each time \(x\) goes up by 1, \(y\) goes up by 2.

**From a graph to an equation.**

${lineGraph([0, 4], [2, 1], { labels: true })}

1. The line crosses the \(y\)-axis at 4, so \(b = 4\).
2. From \((0, 4)\) to \((2, 1)\), the line goes down 3 and right 2, so \(m = \ng \tfrac32\).
3. The equation is \(y = \ng \tfrac32 x + 4\).

**Equations in disguise.** First rewrite the equation as \(y = mx + b\).

- \(y = 5 - 2x\) is \(y = \ng 2x + 5\). The slope is \(\ng 2\), and the \(y\)-intercept is 5. The minus sign goes with the 2.
- \(y = x - 6\) is \(y = 1x + (\ng 6)\). The slope is 1, and the \(y\)-intercept is \(\ng 6\).
- \(y = \dfrac{4x + 1}{2}\): divide **both** terms by 2 to get \(y = 2x + \tfrac12\).
- \(y = 3(x - 2) + 1\): distribute, then combine to get \(y = 3x - 5\).

**Watch out:** the slope isn't always the first number you see. Look for the number **multiplied by \(x\)**.
`,
    check: {
      type: "mc",
      prompt: md`What are the slope and the \(y\)-intercept of the line \(y = 4x - 9\)?`,
      choices: [
        md`The slope is 4, and the \(y\)-intercept is \(\ng 9\).`,
        md`The slope is 4, and the \(y\)-intercept is 9.`,
        md`The slope is \(\ng 9\), and the \(y\)-intercept is 4.`,
        md`The slope is 9, and the \(y\)-intercept is 4.`,
      ],
      answer: "A",
      explanation: md`The number multiplied by \(x\) is 4, so the slope is 4. Subtracting 9 is the same as adding \(\ng 9\), so the \(y\)-intercept is \(\ng 9\).`,
      distractorNotes: {
        B: md`The 9 is subtracted, so \(b = \ng 9\).`,
        C: md`These are swapped. The slope is the number multiplied by \(x\).`,
        D: md`These are swapped, and the 9 is subtracted, so it should be \(\ng 9\).`,
      },
    },
    practice: {
      questions: slopeIntercept,
      generators: [readEquation, equationFromGraph],
      quiz: [...f3(3, 4, 5, 6), ...f2(5, 7, 8, 17)],
    },
  },
  {
    id: "equation-from-a-table",
    title: "Finding y = mx + b from a table",
    body: md`
You can find the \(y\)-intercept even when a table doesn't show \(x = 0\).

${table([2, 5, 7], [11, 20, 26])}

**Step 1: find the slope.** Use any two columns.

\[m = \frac{20 - 11}{5 - 2} = \frac93 = 3\]

**Step 2: find \(b\).** Pick one column and put its numbers into \(y = mx + b\). At \(x = 2\), \(y = 11\):

\[\begin{aligned} 11 &= 3(2) + b \\ 11 &= 6 + b \\ 5 &= b \end{aligned}\]

**Step 3: write the equation.** \(y = 3x + 5\)

**Step 4: check a column you haven't used.** At \(x = 7\): \(3(7) + 5 = 26\). It matches.

**Another way to find \(b\): walk back to 0.** At \(x = 2\), \(y = 11\). To get to \(x = 0\), go back 2 steps. Each step back takes away 3, so \(y = 11 - 6 = 5\).

If the slope is **negative**, \(y\) goes **up** when you walk back. If the slope is \(\ng 4\) and \(y = 10\) at \(x = 2\), then at \(x = 0\), \(y = 10 + 8 = 18\).

**From two points.** Use the same steps. Two points are just like two columns of a table.

**Finding a missing value.** Once you have the equation, you can find \(y\) for any \(x\). When \(x = 10\), \(y = 3(10) + 5 = 35\).

**Watch out:** the first number in the \(y\) row isn't always the \(y\)-intercept. It is only if the \(x\)-value above it is 0.
`,
    check: {
      type: "mc",
      prompt: md`The table shows a linear function.

${table([1, 2, 3], [7, 11, 15])}

What is the \(y\)-intercept of the function?`,
      choices: ["3", "4", "7", "11"],
      answer: "A",
      explanation: md`\(y\) goes up by 4 each time \(x\) goes up by 1. Walk back one step from \(x = 1\) to \(x = 0\): \(7 - 4 = 3\).`,
      distractorNotes: {
        B: md`4 is the slope.`,
        C: md`7 goes with \(x = 1\). The \(y\)-intercept goes with \(x = 0\).`,
        D: md`This adds 4 to 7. To go back to \(x = 0\), subtract 4.`,
      },
    },
    practice: {
      questions: fromTables,
      generators: [interceptFromTable],
      quiz: [...f3(7, 8, 9, 14), ...f2(9, 10, 11)],
    },
  },
  {
    id: "linear-or-nonlinear",
    title: "Linear or not?",
    body: md`
A function is **linear** if its rate of change is the same everywhere. If it isn't, the function is **nonlinear**.

**Graphs.** A linear function's graph is **one straight line**. A curve isn't linear, and neither is a graph that bends.

${fig({
  kind: "plane",
  alt: "A solid straight line and a dashed curve. The line is steady, and the curve goes down, then turns and goes up.",
  x: [-6, 6],
  y: [-6, 6],
  lines: [{ through: [[-4, 0], [4, 4]], label: "linear" }],
  paths: [{ points: [-3, -2, -1, 0, 1, 2, 3].map((x): XY => [x, x * x - 5]), smooth: true, dashed: true, color: 2, arrows: "both" }],
})}

A **flat** line is linear too. \(y = 2\) is the same as \(y = 0x + 2\).

**Equations.** A function is linear if you can write it as \(y = mx + b\). Simplify first if you need to.

| Linear | Not linear |
|---|---|
| \(y = 7 - x\) | \(y = x^2 + 7\) (\(x\) has an exponent) |
| \(y = \dfrac{x}{5}\), which is \(\tfrac15 x\) | \(y = \dfrac{5}{x}\) (\(x\) is on the bottom) |
| \(y = 2(x + 1) - 6x\) | \(y = 2^x\) (\(x\) **is** the exponent) |
| \(y = 8\) | \(y = x(x + 1)\), which is \(x^2 + x\) |

Sometimes an \(x^2\) cancels. \(y = x^2 + 3x - x^2\) is just \(y = 3x\), so it is linear.

**Tables.** Divide the change in \(y\) by the change in \(x\) for **every** pair of neighbors.

${table([1, 2, 4, 7], [5, 8, 14, 23])}

\(\dfrac31 = 3\), \(\dfrac62 = 3\), \(\dfrac93 = 3\). The rate is always 3, so this is linear.

${table([1, 2, 4, 7], [5, 8, 11, 14])}

\(\dfrac31 = 3\), \(\dfrac32 = 1.5\), \(\dfrac33 = 1\). The rate changes, so this is **not** linear.

**Watch out:** in the second table, \(y\) goes up by 3 every time. That looks linear, but \(x\) doesn't go up evenly. Always check **both** rows.

**Stories.** Write an equation. If one book is 2 cm thick, a stack of \(x\) books is \(y = 2x\) cm tall, which is linear. The area of a square with side \(x\) is \(y = x \cdot x = x^2\), which isn't.
`,
    check: {
      type: "mc",
      prompt: md`Which equation represents a linear function?`,
      choices: [md`\(y = x^2 - 3\)`, md`\(y = 6 - 5x\)`, md`\(y = \dfrac{2}{x}\)`, md`\(y = 5^x\)`],
      answer: "B",
      explanation: md`\(y = 6 - 5x\) can be written as \(y = \ng 5x + 6\), so it has the form \(y = mx + b\).`,
      distractorNotes: {
        A: md`The \(x\) has an exponent of 2, so this isn't linear.`,
        C: md`The \(x\) is on the bottom of a fraction, so this isn't linear.`,
        D: md`The \(x\) is an exponent, so this isn't linear.`,
      },
    },
    practice: {
      questions: nonlinear,
      generators: [linearOrNot, missingValue],
      quiz: f3(10, 11, 12, 13, 15, 16, 17, 18, 19, 20),
    },
  },
  {
    id: "compare-linear-functions",
    title: "Comparing linear functions",
    body: md`
To compare functions shown in different ways, get the **same two numbers** from each one: the slope and the \(y\)-intercept.

| | Slope | \(y\)-intercept |
|---|---|---|
| Equation | the number multiplied by \(x\) | the number added |
| Graph | rise over run | where it crosses the \(y\)-axis |
| Table or points | change in \(y\) over change in \(x\) | \(y\) when \(x = 0\) (walk back if you need to) |

**Example**

**Function A:** \(y = 6 - 2x\)

**Function B**

${lineGraph([0, 1], [3, 5], { labels: true })}

**Function C**

${table([2, 4, 6], [1, 0, -1])}

- **A:** the slope is \(\ng 2\), and the \(y\)-intercept is 6.
- **B:** the slope is \(\tfrac43\), and the \(y\)-intercept is 1.
- **C:** the slope is \(\dfrac{\ng 1}{2}\). Walk back from \(x = 2\) to \(x = 0\): the \(y\)-intercept is \(1 + 1 = 2\).

Slopes from least to greatest: \(\ng 2\), \(\ng \tfrac12\), \(\tfrac43\). So the order is A, C, B. Function A has the greatest \(y\)-intercept.

**Greater or steeper?** A has the **least** slope, because \(\ng 2\) is the least number. But A's line is the **steepest**. To see which line is steepest, ignore the minus signs.

**In a story,** the slope is the amount **per** hour, week, mile, and so on. The \(y\)-intercept is the amount at the **start**.

> Tank 1 has \(y = 80 - 3x\) gallons after \(x\) minutes. Tank 2 loses 5 gallons per minute and starts with 60 gallons.

Tank 1 starts with more, because 80 is greater than 60. Tank 2 drains **faster**, because losing 5 gallons per minute is faster than losing 3.

**Watch out:**
- Read the question. Does it ask about the slope, or about the \(y\)-intercept?
- **Equal** isn't greater. If you want a slope greater than 4, a slope of 4 doesn't count.
- Big \(y\)-values don't mean a big slope. Look at how fast \(y\) **changes**.
`,
    check: {
      type: "mc",
      prompt: md`Function A is \(y = 3x + 7\). Function B is shown in the table.

${table([0, 1, 2], [2, 7, 12])}

Which statement is true?`,
      choices: [
        md`Function A has the greater slope and the greater \(y\)-intercept.`,
        md`Function A has the greater slope, and Function B has the greater \(y\)-intercept.`,
        md`Function B has the greater slope, and Function A has the greater \(y\)-intercept.`,
        md`Function B has the greater slope and the greater \(y\)-intercept.`,
      ],
      answer: "C",
      explanation: md`Function A has a slope of 3 and a \(y\)-intercept of 7. Function B goes up 5 each time, so its slope is 5. At \(x = 0\), it is 2. So B has the greater slope, and A has the greater \(y\)-intercept.`,
      distractorNotes: {
        A: md`The slope of B is 5, because \(y\) goes up by 5 each time. That is greater than 3.`,
        B: md`This is backward. The slopes are 3 and 5, and the \(y\)-intercepts are 7 and 2.`,
        D: md`B is 2 when \(x = 0\). That is less than 7.`,
      },
    },
    practice: {
      questions: comparing,
      generators: [howMuchGreater, tableWithGreaterSlope],
      quiz: f2(6, 12, 13, 14, 15, 16, 18, 19, 20),
    },
  },
];
