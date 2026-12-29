import type { LessonCard } from "../../engine/types";
import type { XY } from "../../visuals/types";
import { fig } from "../../visuals/figure";
import { md } from "../helpers";
import { graph, mapping, pointSet, smallGraph } from "./figures";
import { addAPair, addAPoint, missingInput, readAGraph, removeAnArrow, useARule } from "./generators";
import { graphs, mappingsAndStories, pairsAndTables, rules } from "./lesson-questions";

/** "8.F.1-01" and so on. */
const f1 = (...ns: number[]) => ns.map((n) => `8.F.1-${String(n).padStart(2, "0")}`);
const set = (...ps: XY[]) => md`\(${pointSet(ps)}\)`;

export const cards: LessonCard[] = [
  {
    id: "one-output-for-each-input",
    title: "One output for each input",
    body: md`
Think of a machine. You put in a number, and a number comes out. What goes in is the **input**. What comes out is the **output**.

A **function** is a rule that gives each input **exactly one output**.

In a table or a set of points, \(x\) is the input and \(y\) is the output. When each \(x\) has exactly one \(y\), we say that **\(y\) is a function of \(x\)**.

| \(x\) | 2 | 3 | 6 | 8 |
|---|---|---|---|---|
| \(y\) | 5 | 1 | 5 | 4 |

Here \(y\) **is** a function of \(x\). The inputs 2 and 6 share the output 5, and that's allowed. Each input still has only one output.

| \(x\) | 2 | 3 | 3 | 8 |
|---|---|---|---|---|
| \(y\) | 5 | 1 | 9 | 4 |

Here \(y\) is **not** a function of \(x\). The input 3 has two different outputs, 1 and 9.

**Points work the same way.** In \((3, 9)\), the first number is the input and the second is the output. So look for a repeated **first** number.

**What if a pair is listed twice?** If \((3, 9)\) shows up two times, the input 3 still has just one output, 9. That's fine. It's only a problem when the outputs are **different**.

**What if an input is a letter?** In \(\{(2, 5), (4, 1), (k, 8)\}\), \(k\) stands for a number we don't know. Try a value and look at the inputs.

- If \(k = 4\), the input 4 has two outputs, 1 and 8. So \(y\) is **not** a function of \(x\).
- If \(k = 3\), the inputs are 2, 4, and 3. Each one has exactly one output, so \(y\) **is** a function of \(x\).

**Most common mistake:** saying "it's not a function" because an *output* repeats. Even ${set([1, 7], [2, 7], [3, 7])} is a function. Check the inputs!
`,
    check: {
      type: "mc",
      prompt: md`Which set of points shows \(y\) as a function of \(x\)?`,
      choices: [
        set([1, 2], [1, 5], [3, 4], [6, 2]),
        set([2, 7], [4, 7], [5, 3], [8, 0]),
        set([0, 1], [3, 3], [3, 6], [9, 2]),
        set([5, 1], [6, 4], [7, 2], [5, 8]),
      ],
      answer: "B",
      explanation: md`In choice B, the inputs 2, 4, 5, and 8 are all different, so each one has exactly one output. The output 7 repeats, and that's allowed.`,
      distractorNotes: {
        A: md`The input 1 has two outputs, 2 and 5.`,
        C: md`The input 3 has two outputs, 3 and 6.`,
        D: md`The input 5 has two outputs, 1 and 8.`,
      },
    },
    practice: {
      questions: pairsAndTables,
      generators: [missingInput, addAPair],
      quiz: f1(1, 4, 5, 16, 18),
    },
  },
  {
    id: "function-mappings-and-stories",
    title: "Mapping diagrams and stories",
    body: md`
A **mapping diagram** shows inputs on the left and outputs on the right. Each arrow goes from an input to its output.

${mapping([1, 4, 7], [2, 6], [[1, 6], [4, 2], [7, 6]])}

This **is** a function. Exactly one arrow leaves each input. Two arrows point *to* 6, and that's allowed.

${mapping([1, 4, 7], [2, 6], [[1, 6], [4, 2], [4, 6], [7, 6]])}

This is **not** a function. Two arrows leave the input 4, so it has two outputs.

**Remember:** count the arrows that **leave** each input. Don't count the arrows that arrive at an output.

**Functions in stories.** Inputs and outputs can be any two things, not just numbers. Read the sentence carefully:

> The **price** is a function of the **size**.

The part after "function of" is the input. So the size is the input and the price is the output. If you know the size, you know the price.

**Order matters.** Here are some sandwich prices.

| Size | Small | Medium | Large |
|---|---|---|---|
| Price | $5 | $8 | $8 |

- **Price is a function of size.** Each size has exactly one price.
- **Size is not a function of price.** Now price is the input. A price of $8 could mean medium or large, so $8 has two outputs.
`,
    check: {
      type: "numeric",
      prompt: md`The mapping diagram does ***not*** show a function.

${mapping([3, 5, 9], [1, 4, 8], [[3, 4], [5, 8], [9, 1], [9, 4]])}

Which input has more than one output?`,
      answer: "9",
      explanation: md`Count the arrows that leave each input. One arrow leaves 3 and one leaves 5, but two arrows leave 9. The input 9 has two outputs, 1 and 4.`,
    },
    practice: {
      questions: mappingsAndStories,
      generators: [removeAnArrow],
      quiz: f1(6, 7, 8, 14, 20),
    },
  },
  {
    id: "vertical-line-test",
    title: "Functions on a graph",
    body: md`
On a graph, the input is the \(x\)-value and the output is the \(y\)-value.

**Reading an output.** Start at the input on the \(x\)-axis. Go straight up or down to the graph. Then read the \(y\)-value.

${graph({
  alt: "A line through (0, 1) and (3, 4). The point (3, 4) is marked, and a dashed line goes up to it from 3 on the x-axis.",
  lines: [{ through: [[0, 1], [3, 4]] }],
  paths: [{ points: [[3, 0], [3, 4]], dashed: true, color: 2 }],
  points: [{ at: [3, 4], label: "(3, 4)", dir: "se" }],
})}

When the input is 3, the output is 4.

**Is it a function?** All the points with the same input are on one vertical line. So use the **vertical line test**:

- If **any** vertical line hits the graph more than once, \(y\) is **not** a function of \(x\).
- If **every** vertical line hits the graph at most once, \(y\) **is** a function of \(x\).

${graph({
  alt: "A curve that opens to the right. A dashed vertical line at x = 2 hits it at two marked points, (2, 2) and (2, ⁻2).",
  paths: [{ points: [-3.4, -3, -2, -1, 0, 1, 2, 3, 3.4].map((y): XY => [y * y / 2, y]), smooth: true, arrows: "both" }],
  lines: [{ through: [[2, 0], [2, 1]], dashed: true, color: 2 }],
  points: [
    { at: [2, 2], label: "(2, 2)", dir: "nw" },
    { at: [2, -2], label: "(2, ⁻2)", dir: "sw" },
  ],
})}

The dashed line hits this curve twice. The input 2 has two outputs, 2 and \(\ng 2\), so \(y\) is not a function of \(x\).

**Don't use a horizontal line.** This U-shaped curve **is** a function. A horizontal line can hit it twice, but that only means two inputs share an output.

${smallGraph({
  alt: "A U-shaped curve that opens up from (0, ⁻4) and passes through (⁻2, 0) and (2, 0).",
  paths: [{ points: [-3, -2, -1, 0, 1, 2, 3].map((x): XY => [x, x * x - 4]), smooth: true, arrows: "both" }],
})}

**Finding inputs.** To find the inputs with a certain output, start on the \(y\)-axis and go straight **across**. You may hit the graph more than once.

${fig({
  kind: "plane",
  alt: "A graph of depth in feet against time in hours. Straight pieces connect (0, 1), (3, 7), (6, 1), and (8, 3). A dashed line goes across at a depth of 5 feet and meets the graph at (2, 5) and (4, 5).",
  small: true,
  x: [0, 8],
  y: [0, 8],
  xLabel: "Time (hours)",
  yLabel: "Depth (feet)",
  paths: [
    { points: [[0, 1], [3, 7], [6, 1], [8, 3]] },
    { points: [[0, 5], [8, 5]], dashed: true, color: 2 },
  ],
  points: [{ at: [2, 5] }, { at: [4, 5] }],
})}

The water was 5 feet deep twice, at 2 hours and at 4 hours.
`,
    check: {
      type: "mc",
      prompt: md`Which graph shows \(y\) as a function of \(x\)?`,
      choices: [
        smallGraph({ alt: "A vertical line through (⁻3, 0).", lines: [{ through: [[-3, 0], [-3, 1]] }] }),
        smallGraph({ alt: "A circle centered at (0, 0) that passes through (0, 5), (5, 0), (0, ⁻5), and (⁻5, 0).", ellipses: [{ center: [0, 0], rx: 5, ry: 5 }] }),
        smallGraph({ alt: "A sideways V that opens to the left. Its point is at (4, 0), and it passes through (0, 4) and (0, ⁻4).", paths: [{ points: [[-1, 5], [4, 0], [-1, -5]], arrows: "both" }] }),
        smallGraph({ alt: "A V that opens up. Its point is at (0, ⁻2), and it passes through (⁻4, 2) and (4, 2).", paths: [{ points: [[-6, 4], [0, -2], [6, 4]], arrows: "both" }] }),
      ],
      answer: "D",
      explanation: md`Every vertical line hits the V in graph D exactly once, so each input has exactly one output.`,
      distractorNotes: {
        A: md`A vertical line at \(x = \ng 3\) hits every point on this graph. The input \(\ng 3\) has many outputs.`,
        B: md`A vertical line at \(x = 0\) hits the circle at \((0, 5)\) and \((0, \ng 5)\).`,
        C: md`A vertical line at \(x = 0\) hits the graph at \((0, 4)\) and \((0, \ng 4)\).`,
      },
    },
    practice: {
      questions: graphs,
      generators: [addAPoint, readAGraph],
      quiz: f1(2, 9, 10, 15),
    },
  },
  {
    id: "function-rules",
    title: "Using a function's rule",
    body: md`
The rule for a function is often an equation. In \(y = 4x - 1\), \(x\) is the input and \(y\) is the output. The rule says "multiply the input by 4, then subtract 1."

**From input to output.** Put the input in place of \(x\). Here is the output for the input \(\ng 2\):

\[\begin{aligned} y &= 4(\ng 2) - 1 \\ &= \ng 8 - 1 \\ &= \ng 9 \end{aligned}\]

Some rules use a power. For \(y = x^2 + 2\), square the input **first**. When \(x = \ng 3\), \(y = (\ng 3)^2 + 2 = 9 + 2 = 11\).

**From output to input.** Put the output in place of \(y\), then solve. When does \(y = 4x - 1\) have the output 19?

\[\begin{aligned} 19 &= 4x - 1 \\ 20 &= 4x \\ 5 &= x \end{aligned}\]

**Finding the rule for a table.** The rule must work for **every** pair, not just the first one.

| \(x\) | 1 | 2 | 4 |
|---|---|---|---|
| \(y\) | 5 | 8 | 14 |

- Try \(y = x + 4\). The first pair works, because \(1 + 4 = 5\). But \(2 + 4 = 6\), not 8. ✗
- Try \(y = 3x + 2\). \(3(1) + 2 = 5\), \(3(2) + 2 = 8\), and \(3(4) + 2 = 14\). ✓

**Other letters.** A rule can use letters that fit the story. If \(c = 3t + 10\) gives the cost \(c\) of \(t\) tickets, then the input is \(t\) and the output is \(c\).

**Two rules in a row.** The output of one rule can be the input of the next. Suppose the first rule is "add 6" and the second is "multiply by 2." The input 1 becomes 7, and then 7 becomes 14. To go backward from 14, undo the **last** rule first: \(14 \div 2 = 7\), then \(7 - 6 = 1\).
`,
    check: {
      type: "numeric",
      prompt: md`A function has the rule \(y = 7x + 3\). What is the output when the input is 4?`,
      answer: "31",
      explanation: md`Put 4 in place of \(x\) and multiply first: \(7(4) = 28\). Then add: \(28 + 3 = 31\).`,
    },
    practice: {
      questions: rules,
      generators: [useARule],
      quiz: f1(3, 11, 12, 13, 17, 19),
    },
  },
];
