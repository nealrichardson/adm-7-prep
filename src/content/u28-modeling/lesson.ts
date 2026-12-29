import type { LessonCard } from "../../engine/types";
import { fig } from "../../visuals/figure";
import { md } from "../helpers";
import { feeFromTable, functionFromStory, matchStoryGraph, meaningInModel, readGraphPieces, tableSlopeOrIntercept } from "./generators";
import { sketch } from "./graphs";
import { building, fromValues, meaning, reading, stories } from "./lesson-questions";

const ids = (standard: string) => (...ns: number[]) => ns.map((n) => `${standard}-${String(n).padStart(2, "0")}`);
const f4 = ids("8.F.4");
const f5 = ids("8.F.5");

export const cards: LessonCard[] = [
  {
    id: "model-from-a-story",
    title: "From a story to a function",
    body: md`
Many real situations start at some value and then change by the same amount again and again. A linear function, \(y = mx + b\), **models** them.

- **b** is the **starting value**: the amount when \(x = 0\).
- **m** is the **rate of change**: how much \(y\) changes each time \(x\) goes up by 1.

> A snowbank is 50 inches deep. It melts 4 inches every day. Write a function for the depth, \(y\), after \(x\) days.

The starting value is 50. The depth goes **down** 4 each day, so the rate is \(\ng 4\). The function is \(y = \ng 4x + 50\), which is the same as \(y = 50 - 4x\).

**Look for the number that repeats.** Words like "each," "every," and "per" go with the rate. A one-time fee or a beginning amount is the starting value.

**The rate is for one.** If a plant grows 5 inches every 2 weeks, its rate is \(5 \div 2 = 2.5\) inches per week.

**Using the function.** After 6 days, the depth is \(50 - 4(6) = 26\) inches. To find when the depth is 10 inches, work backward: it has lost \(50 - 10 = 40\) inches, and \(40 \div 4 = 10\) days.
`,
    check: {
      type: "mc",
      prompt: md`A jar has 12 marbles in it. Sasha adds 5 marbles every day. Which function gives the number of marbles, \(y\), after \(x\) days?`,
      choices: [md`\(y = 5x + 12\)`, md`\(y = 12x + 5\)`, md`\(y = 5x - 12\)`, md`\(y = 17x\)`],
      answer: "A",
      explanation: md`The starting value is 12. The number that repeats is 5, so it multiplies \(x\). The amount goes up, so \(y = 5x + 12\).`,
      distractorNotes: {
        B: md`This swaps the numbers. The 5 marbles repeat every day, so 5 multiplies \(x\).`,
        C: md`The jar starts **with** 12 marbles, so add 12.`,
        D: md`This adds both numbers every day. The 12 counts only once.`,
      },
    },
    practice: { questions: building, generators: [functionFromStory], quiz: f4(1, 2, 3, 4, 5, 6) },
  },
  {
    id: "meaning-of-rate-and-start",
    title: "What do the rate and the start mean?",
    body: md`
Test questions often ask what the slope or the y-intercept **means**. Answer with the story, not just the number.

> The function \(c = 7n + 10\) gives the cost, \(c\), in dollars, to rent a boat for \(n\) hours.

- **Slope, 7:** the cost goes up $7 for **each hour**.
- **y-intercept, 10:** the cost is $10 at **0 hours**. It's a fee you pay before the time starts.

If the slope is negative, the amount goes **down**. In \(g = 14 - 2h\), the slope is \(\ng 2\), so \(g\) goes down 2 for each hour.

**On a graph,** the starting value is where the line meets the vertical axis. The rate is the change up or down divided by the change across.

${fig({
  kind: "plane", x: [0, 6], y: [0, 60], step: [1, 5], labelEvery: [1, 10], xLabel: "Hours", yLabel: "Cost (dollars)",
  lines: [{ through: [[0, 10], [5, 45]], ray: true }], points: [{ at: [0, 10], label: "(0, 10)", dir: "se" }, { at: [5, 45], label: "(5, 45)", dir: "nw" }],
  alt: "The boat cost as a straight line that starts at (0, 10) and goes through (5, 45).",
})}

The line starts at (0, 10). From there to (5, 45), it goes up \(45 - 10 = 35\) dollars in 5 hours. The rate is \(35 \div 5 = 7\) dollars per hour.

**Read the numbers on both axes.** One grid square may stand for 5 or 10, not 1.

**A point is a fact.** The first number goes with the horizontal axis and the second with the vertical axis. (5, 45) means that 5 hours cost $45. If a line that shows an amount **left** reaches 0, that's when the amount runs out.
`,
    check: {
      type: "mc",
      prompt: md`The function \(d = 3w + 20\) gives the number of dollars, \(d\), Ivy has after \(w\) weeks. What does the 3 mean?`,
      choices: [
        md`Ivy starts with $3.`,
        md`Ivy gets $3 more each week.`,
        md`Ivy gets $20 more each week.`,
        md`Ivy has $3 less each week.`,
      ],
      answer: "B",
      explanation: md`3 multiplies \(w\), so it's the slope. The amount goes up 3 dollars for each week.`,
      distractorNotes: {
        A: md`The starting value is the number that's added once, which is 20.`,
        C: md`20 is the starting value. The amount that repeats is 3.`,
        D: md`The slope is positive, so the amount goes up.`,
      },
    },
    practice: { questions: meaning, generators: [meaningInModel], quiz: f4(7, 8, 9, 10, 11, 12, 13) },
  },
  {
    id: "model-from-two-values",
    title: "Building a function from two values",
    body: md`
Sometimes you aren't told the rate or the starting value. **Any two pairs of values are enough** to find both.

> A skating rink charges a one-time fee and a price for each lesson. In all, 4 lessons cost $41 and 6 lessons cost $59. Find the function for the total cost, \(y\), of \(x\) lessons.

1. **Find the rate.** The cost goes up \(59 - 41 = 18\) dollars for \(6 - 4 = 2\) more lessons. The rate is \(18 \div 2 = 9\) dollars per lesson.
2. **Find the starting value.** Four lessons by themselves cost \(4 \times 9 = 36\) dollars. The other \(41 - 36 = 5\) dollars is the fee.
3. **Write the function:** \(y = 9x + 5\).
4. **Check with the other pair:** \(9(6) + 5 = 59\). ✓

A **table** works the same way. Pick any two rows. The rows can be in any order, and the \(x\)-values can skip.

| \(x\) | \(y\) |
|---|---|
| 7 | ⁻2 |
| 4 | 4 |
| 3 | 6 |

From \(x = 3\) to \(x = 4\), \(y\) goes from 6 to 4, so the slope is \(\ng 2\). Put \(x = 3\) and \(y = 6\) into \(y = mx + b\): \(6 = \ng 2(3) + b\), so \(6 = \ng 6 + b\) and \(b = 12\). The function is \(y = \ng 2x + 12\).

**The first row usually isn't the start.** The y-intercept is the value at \(x = 0\). If the table doesn't show \(x = 0\), work back to it.
`,
    check: {
      type: "numeric",
      prompt: md`A plant grows at a constant rate. It is 14 inches tall after 2 weeks and 23 inches tall after 5 weeks. How many inches does it grow each week?`,
      unit: "inches",
      answer: "3",
      explanation: md`The height goes up \(23 - 14 = 9\) inches in \(5 - 2 = 3\) weeks. \(9 \div 3 = 3\) inches each week.`,
    },
    practice: { questions: fromValues, generators: [tableSlopeOrIntercept, feeFromTable], quiz: f4(14, 15, 16, 17, 18, 19, 20) },
  },
  {
    id: "reading-graph-features",
    title: "Increasing, decreasing, constant",
    body: md`
You can describe a graph without any equation. **Always read from left to right.**

- **Increasing:** the graph goes up.
- **Decreasing:** the graph goes down.
- **Constant:** the graph is level. The value stays the same.
- **Linear:** a straight piece. The value changes at a constant rate.
- **Nonlinear:** a curve. The rate keeps changing.

${fig({
  kind: "plane", x: [0, 10], y: [0, 10], xLabel: "Time (minutes)", yLabel: "Water (gallons)",
  paths: [{ points: [[0, 2], [2, 8], [5, 8]] }, { points: [[5, 8], [6, 5.9], [7, 4.4], [8, 3.3], [9, 2.5], [10, 2]], smooth: true }],
  points: [{ at: [2, 8] }, { at: [5, 8] }, { at: [10, 2] }],
  alt: "A straight piece from (0, 2) up to (2, 8), a level piece to (5, 8), then a curve down to (10, 2) that is steep at first and then flatter.",
})}

- From 0 to 2 minutes, the water is **increasing** and **linear**.
- From 2 to 5 minutes, it is **constant** at 8 gallons.
- From 5 to 10 minutes, it is **decreasing** and **nonlinear**.

**Steeper means faster.** To compare two pieces, look at which is steeper, not which is longer. You can also find each rate: from 0 to 2 minutes, the water goes up \(8 - 2 = 6\) gallons in 2 minutes, or 3 gallons per minute.

**Name the piece by the numbers on the horizontal axis.** Say "from 2 to 5 minutes," not "at 8 gallons."

**High, low, or negative values don't matter.** A graph can be below the x-axis and still be increasing. Look only at which way it goes.

**In a table,** check how much \(y\) changes each time \(x\) goes up by 1. If \(y\) goes 5, 8, 11, 14, it adds 3 each time, so it could be linear. If \(y\) goes 1, 4, 9, 16, the changes are 3, 5, and 7, so it's nonlinear.
`,
    check: {
      type: "mc",
      prompt: md`The graph shows the height of a kite.

${fig({
  kind: "plane", x: [0, 9], y: [0, 9], xLabel: "Time (minutes)", yLabel: "Height (meters)",
  paths: [{ points: [[0, 1], [2, 6], [5, 6], [7, 3], [9, 8]] }], points: [[2, 6], [5, 6], [7, 3], [9, 8]].map(([x, y]) => ({ at: [x!, y!] as const })),
  alt: "Straight pieces connect these points in order: (0, 1), (2, 6), (5, 6), (7, 3), (9, 8).",
})}

During which time is the height ***decreasing***?`,
      choices: [md`From 0 to 2 minutes`, md`From 2 to 5 minutes`, md`From 5 to 7 minutes`, md`From 7 to 9 minutes`],
      answer: "C",
      explanation: md`Read from left to right. The graph goes down from (5, 6) to (7, 3), so the height is decreasing from 5 to 7 minutes.`,
      distractorNotes: {
        A: md`The graph goes up here, so the height is increasing.`,
        B: md`The graph is level here, so the height is constant.`,
        D: md`The graph goes up here. It starts low, but the height is increasing.`,
      },
    },
    practice: { questions: reading, generators: [readGraphPieces], quiz: f5(1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 20) },
  },
  {
    id: "graphs-that-tell-stories",
    title: "Graphs that tell stories",
    body: md`
To match a story to a graph, go through the story **one part at a time**. For each part, ask: Is the value going up, going down, or staying the same? Is it changing fast or slowly?

> Dana walks from home to a park. She sits on a bench. Then she runs home.

${sketch([[0, 0], [4, 4], [7, 4], [9, 0]], "Distance from home", { small: false })}

- Walking away: her distance from home goes up.
- Sitting: her distance stays the same, so the graph is **level**. It does **not** fall to 0.
- Running home: her distance goes down to 0. Running is faster, so this piece is **steeper**.

**Read the vertical axis first.** The same trip looks different when the graph shows speed.

| | Distance from home | Speed |
|---|---|---|
| Stopped | level | at 0 |
| Moving away at a constant speed | straight line going up | level, above 0 |
| Speeding up while moving away | curve that gets steeper | going up |

**A graph isn't a picture.** A line that goes down doesn't mean someone went down a hill. On a distance graph, it means they were getting closer.

**Distance from home isn't the same as distance walked.** If you go 5 blocks away and come back, your distance from home is 0, but you walked \(5 + 5 = 10\) blocks.

**Curves show a changing rate.** Suppose a pan heats quickly at first and then more slowly. Its graph starts steep and gets flatter.

**Filling a container.** If water pours in at a constant rate, the height rises quickly where the container is narrow and slowly where it is wide.
`,
    check: {
      type: "mc",
      prompt: md`A graph shows Miguel's distance from home. One piece of the graph is level, at 3 miles. What was Miguel doing during that time?`,
      choices: [
        md`Walking on flat ground`,
        md`Going home`,
        md`Moving at 3 miles per hour`,
        md`Staying at a place 3 miles from home`,
      ],
      answer: "D",
      explanation: md`Level means that his distance from home didn't change. It stayed at 3 miles, so he was staying at a place 3 miles from home.`,
      distractorNotes: {
        A: md`The graph isn't a picture of the ground. It shows his distance from home.`,
        B: md`If he were going home, the graph would go down.`,
        C: md`The vertical axis is distance, not speed.`,
      },
    },
    practice: { questions: stories, generators: [matchStoryGraph], quiz: f5(11, 12, 13, 14, 15, 16, 17, 18, 19) },
  },
];
