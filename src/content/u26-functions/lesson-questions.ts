import type { LessonQuestion } from "../../engine/types";
import type { XY } from "../../visuals/types";
import { md } from "../helpers";
import { choiceTable, graph, mapping, smallGraph } from "./figures";

/**
 * Questions for passing each Unit 26 lesson, one skill at a time. They are
 * separate from the authored problems, which are saved for quizzes and checks.
 */

export const pairsAndTables: LessonQuestion[] = [
  {
    type: "numeric",
    prompt: md`The table shows \(y\) as a function of \(x\).

| \(x\) | 2 | 5 | 7 | 11 |
|---|---|---|---|---|
| \(y\) | 7 | 0 | 4 | 2 |

What is the output when the input is 7?`,
    answer: "4",
    explanation: md`The input is the \(x\)-value. Find 7 in the \(x\) row. The number below it is 4, so the output is 4.`,
  },
  {
    type: "mc",
    prompt: md`Which statement about functions is true?`,
    choices: [
      md`Each output has exactly one input.`,
      md`Each input has exactly one output.`,
      md`An input can have two different outputs.`,
      md`All the outputs must be different.`,
    ],
    answer: "B",
    explanation: md`This is what "function" means: each input has exactly one output.`,
    distractorNotes: {
      A: md`This is backward. Several inputs can share an output.`,
      C: md`An input with two different outputs is exactly what a function can't have.`,
      D: md`Outputs can repeat. It's the inputs that can't have more than one output.`,
    },
  },
  {
    type: "mc",
    prompt: md`Look at the table.

| \(x\) | 1 | 4 | 4 | 9 |
|---|---|---|---|---|
| \(y\) | 6 | 3 | 8 | 6 |

Why is \(y\) ***not*** a function of \(x\)?`,
    choices: [
      md`The output 6 has two inputs, 1 and 9.`,
      md`The input 1 is less than its output.`,
      md`The input 4 has two outputs, 3 and 8.`,
      md`The outputs are not in order.`,
    ],
    answer: "C",
    explanation: md`The input 4 is listed twice, once with 3 and once with 8. It has two different outputs, so \(y\) is not a function of \(x\).`,
    distractorNotes: {
      A: md`This is true, but it's allowed. Two inputs can share an output.`,
      B: md`An output can be greater than, less than, or equal to its input.`,
      D: md`The numbers can be in any order.`,
    },
  },
  {
    type: "mc",
    prompt: md`Which table shows \(y\) as a function of \(x\)?`,
    choices: [
      choiceTable([1, 2, 3], [9, 9, 9]),
      choiceTable([9, 9, 9], [1, 2, 3]),
      choiceTable([4, 6, 4], [0, 1, 2]),
      choiceTable([5, 8, 8], [2, 3, 7]),
    ],
    answer: "A",
    explanation: md`In table A, the inputs 1, 2, and 3 each have one output. It is 9 every time, and that's fine.`,
    distractorNotes: {
      B: md`The input 9 has three outputs: 1, 2, and 3.`,
      C: md`The input 4 has two outputs, 0 and 2.`,
      D: md`The input 8 has two outputs, 3 and 7.`,
    },
  },
];

export const mappingsAndStories: LessonQuestion[] = [
  {
    type: "numeric",
    prompt: md`The mapping diagram shows a function.

${mapping([1, 3, 6, 8], [2, 5, 10], [[1, 5], [3, 10], [6, 2], [8, 5]])}

What is the output when the input is 3?`,
    answer: "10",
    explanation: md`Start at 3 in the input box and follow its arrow. It points to 10.`,
  },
  {
    type: "mc",
    prompt: md`At a farm stand, the cost of apples is a function of their weight. What are the input and the output?`,
    choices: [
      md`The input is the cost, and the output is the weight.`,
      md`The input is the weight, and the output is the cost.`,
      md`The input is the apples, and the output is the farm stand.`,
      md`The input is the cost, and the output is the apples.`,
    ],
    answer: "B",
    explanation: md`"Cost is a function of weight" means that the weight tells you the cost. So the weight is the input, and the cost is the output.`,
    distractorNotes: {
      A: md`This is backward. The quantity after "function of" is the input.`,
      C: md`The two quantities are the cost and the weight.`,
      D: md`The cost is what you find out, so it is the output. The other quantity is the weight.`,
    },
  },
  {
    type: "mc",
    prompt: md`The table shows four music students and their instruments.

| Student | Instrument |
|---|---|
| Dev | flute |
| Mia | drums |
| Noah | flute |
| Zoe | violin |

Which statement is true?`,
    choices: [
      md`The student is a function of the instrument, because each student is different.`,
      md`The student is a function of the instrument, because drums has one student.`,
      md`The instrument is ***not*** a function of the student, because flute is listed twice.`,
      md`The instrument is a function of the student, because each student has one instrument.`,
    ],
    answer: "D",
    explanation: md`For "instrument is a function of student," the student is the input. Each student has exactly one instrument, so it is a function. Dev and Noah share an output, and that's allowed.`,
    distractorNotes: {
      A: md`Here the instrument is the input. Flute has two outputs, Dev and Noah.`,
      B: md`**Every** input needs exactly one output. Flute has two, Dev and Noah.`,
      C: md`Flute is an output here, and outputs can repeat.`,
    },
  },
  {
    type: "mc",
    prompt: md`Which mapping diagram does ***not*** show a function?`,
    choices: [
      mapping([1, 2, 3], [4, 7], [[1, 7], [2, 4], [3, 7]]),
      mapping([0, 5, 9], [2, 3, 6], [[0, 3], [5, 2], [9, 6]]),
      mapping([2, 4], [1, 6, 8], [[2, 1], [2, 8], [4, 6]]),
      mapping([3, 6, 7], [5], [[3, 5], [6, 5], [7, 5]]),
    ],
    answer: "C",
    explanation: md`In diagram C, two arrows leave the input 2. It has two outputs, 1 and 8, so the diagram doesn't show a function.`,
    distractorNotes: {
      A: md`Two arrows point **to** 7, but only one arrow leaves each input.`,
      B: md`The arrows cross, but only one arrow leaves each input.`,
      D: md`All the inputs share an output, but only one arrow leaves each input.`,
    },
  },
];

export const graphs: LessonQuestion[] = [
  {
    type: "numeric",
    prompt: md`The graph shows a relationship between \(x\) and \(y\).

${graph({
  alt: "A curve that opens to the right. It passes through (5, 3), (0, 2), (⁻3, 1), (⁻4, 0), (⁻3, ⁻1), (0, ⁻2), and (5, ⁻3). A dashed vertical line is drawn at x = 3.",
  paths: [{ points: [-3, -2, -1, 0, 1, 2, 3].map((y): XY => [y * y - 4, y]), smooth: true, arrows: "both" }],
  lines: [{ through: [[3, 0], [3, 1]], dashed: true, color: 2 }],
})}

At how many points does the dashed vertical line hit the curve?`,
    unit: "points",
    answer: "2",
    explanation: md`The dashed line hits the curve once above the \(x\)-axis and once below it. That's 2 points, so the input 3 has two outputs. This means that \(y\) is not a function of \(x\).`,
  },
  {
    type: "numeric",
    prompt: md`The graph shows \(y\) as a function of \(x\).

${graph({
  alt: "A graph made of straight pieces that connect (⁻5, 3), (⁻2, ⁻3), (1, 0), and (5, 4).",
  paths: [{ points: [[-5, 3], [-2, -3], [1, 0], [5, 4]] }],
})}

What is the output when the input is 3?`,
    answer: "2",
    explanation: md`Find 3 on the \(x\)-axis and go straight up to the graph. You reach it at \((3, 2)\), so the output is 2.`,
  },
  {
    type: "mc",
    prompt: md`Four points are shown on the graph.

${graph({
  alt: "Point P at (⁻4, 2), point Q at (⁻1, 4), point R at (3, 2), and point S at (3, ⁻3).",
  points: [
    { at: [-4, 2], label: "P" },
    { at: [-1, 4], label: "Q", dir: "nw" },
    { at: [3, 2], label: "R" },
    { at: [3, -3], label: "S" },
  ],
})}

Which two points show that \(y\) is ***not*** a function of \(x\)?`,
    choices: [md`P and Q`, md`P and R`, md`Q and S`, md`R and S`],
    answer: "D",
    explanation: md`R is at \((3, 2)\) and S is at \((3, \ng 3)\). They are on the same vertical line, so the input 3 has two outputs.`,
    distractorNotes: {
      A: md`P and Q have different inputs, \(\ng 4\) and \(\ng 1\).`,
      B: md`P and R are on the same **horizontal** line. They share an output, and that's allowed.`,
      C: md`Q and S have different inputs, \(\ng 1\) and 3.`,
    },
  },
  {
    type: "mc",
    prompt: md`Which graph does ***not*** show \(y\) as a function of \(x\)?`,
    choices: [
      smallGraph({ alt: "A line that goes up from left to right through (0, ⁻1) and (2, 1).", lines: [{ through: [[0, -1], [2, 1]] }] }),
      smallGraph({
        alt: "A U-shaped curve that opens up. It passes through (⁻2, 1), (0, ⁻3), and (2, 1).",
        paths: [{ points: [-2.8, -2, -1, 0, 1, 2, 2.8].map((x): XY => [x, x * x - 3]), smooth: true, arrows: "both" }],
      }),
      smallGraph({ alt: "An oval that passes through (0, 5), (3, 0), (0, ⁻5), and (⁻3, 0).", ellipses: [{ center: [0, 0], rx: 3, ry: 5 }] }),
      smallGraph({ alt: "A horizontal line through (0, ⁻2).", lines: [{ through: [[0, -2], [1, -2]] }] }),
    ],
    answer: "C",
    explanation: md`A vertical line at \(x = 0\) hits the oval twice, at \((0, 5)\) and \((0, \ng 5)\). So \(y\) is not a function of \(x\).`,
    distractorNotes: {
      A: md`Every vertical line hits this line only once.`,
      B: md`A **horizontal** line can hit the U twice, but every **vertical** line hits it only once.`,
      D: md`Every input has the output \(\ng 2\). That's one output for each input.`,
    },
  },
];

export const rules: LessonQuestion[] = [
  {
    type: "mc",
    prompt: md`A function has this rule: multiply the input by 6, then subtract 5. Which equation shows the rule?`,
    choices: [md`\(y = 5x - 6\)`, md`\(y = 6x - 5\)`, md`\(y = 6x + 5\)`, md`\(y = 6(x - 5)\)`],
    answer: "B",
    explanation: md`Multiplying the input by 6 gives \(6x\). Then subtracting 5 gives \(6x - 5\). So the rule is \(y = 6x - 5\).`,
    distractorNotes: {
      A: md`This switches the numbers. It multiplies by 5 and subtracts 6.`,
      C: md`This adds 5. The rule says to subtract it.`,
      D: md`This subtracts 5 **first** and then multiplies by 6.`,
    },
  },
  {
    type: "numeric",
    prompt: md`A function has the rule \(y = x + 9\). For what input is the output 15?`,
    answer: "6",
    explanation: md`The output is \(y\), so \(15 = x + 9\). Subtract 9 from both sides: \(x = 6\). Check: \(6 + 9 = 15\).`,
  },
  {
    type: "mc",
    prompt: md`The table shows some inputs and outputs of a function.

| \(x\) | 1 | 2 | 5 |
|---|---|---|---|
| \(y\) | 4 | 8 | 20 |

Which equation could be the rule for the function?`,
    choices: [md`\(y = 4x\)`, md`\(y = 6x - 4\)`, md`\(y = x + 3\)`, md`\(y = x + 15\)`],
    answer: "A",
    explanation: md`The rule must work for every pair. Try \(y = 4x\): \(4(1) = 4\), \(4(2) = 8\), and \(4(5) = 20\). All three match.`,
    distractorNotes: {
      B: md`This works for 2, because \(6(2) - 4 = 8\). But \(6(1) - 4 = 2\), not 4.`,
      C: md`This works only for the first pair. \(2 + 3 = 5\), not 8.`,
      D: md`This works only for the last pair. \(1 + 15 = 16\), not 4.`,
    },
  },
  {
    type: "numeric",
    prompt: md`A function has the rule \(y = x^2 - 1\). What is the output when the input is \(\ng 5\)?`,
    answer: "24",
    explanation: md`Put \(\ng 5\) in place of \(x\). Square first: \((\ng 5)^2 = 25\). Then subtract: \(25 - 1 = 24\).`,
  },
];
