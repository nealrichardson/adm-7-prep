import type { Problem } from "../../engine/types";
import type { XY } from "../../visuals/types";
import { fig } from "../../visuals/figure";
import { md } from "../helpers";
import { choiceTable, graph, mapping, pointSet, smallGraph } from "./figures";

const set = (...ps: XY[]) => md`\(${pointSet(ps)}\)`;

/** NC.8.F.1: a function is a rule that assigns exactly one output to each input. */
export const problems: Problem[] = [
  {
    id: "8.F.1-01",
    standard: "NC.8.F.1",
    type: "mc",
    calculator: false,
    difficulty: 1,
    prompt: md`Four tables are shown below. Which one shows \(y\) as a function of \(x\)?`,
    choices: [
      choiceTable([3, 5, 5, 8], [2, 4, 7, 9]),
      choiceTable([1, 1, 6, 9], [3, 8, 3, 5]),
      choiceTable([2, 4, 7, 10], [6, 1, 6, 1]),
      choiceTable([0, 4, 7, 0], [5, 6, 7, 8]),
    ],
    answer: "C",
    explanation: md`Check that no input has two different outputs. In table C, the inputs 2, 4, 7, and 10 are all different, so each one has exactly one output. The outputs 6 and 1 repeat, and that's allowed.`,
    distractorNotes: {
      A: md`The input 5 has two outputs, 4 and 7.`,
      B: md`The input 1 has two outputs, 3 and 8.`,
      D: md`The input 0 has two outputs, 5 and 8. Repeated inputs aren't always next to each other.`,
    },
  },
  {
    id: "8.F.1-02",
    standard: "NC.8.F.1",
    type: "mc",
    calculator: false,
    difficulty: 1,
    prompt: md`One of these graphs does ***not*** show \(y\) as a function of \(x\). Which one is it?`,
    choices: [
      smallGraph({ alt: "A horizontal line through (0, 3).", lines: [{ through: [[0, 3], [1, 3]] }] }),
      smallGraph({
        alt: "A curve that opens to the left. It passes through (⁻5, 3), (0, 2), (3, 1), (4, 0), (3, ⁻1), (0, ⁻2), and (⁻5, ⁻3).",
        paths: [{ points: [-3, -2, -1, 0, 1, 2, 3].map((y): XY => [4 - y * y, y]), smooth: true, arrows: "both" }],
      }),
      smallGraph({
        alt: "A curve that rises from left to right the whole way. It passes through (⁻4, ⁻4), (⁻2, ⁻0.5), (0, 0), (2, 0.5), and (4, 4).",
        paths: [{ points: [-4.4, -4, -3, -2, -1, 0, 1, 2, 3, 4, 4.4].map((x): XY => [x, x ** 3 / 16]), smooth: true, arrows: "both" }],
      }),
      smallGraph({ alt: "An upside-down V with its top at (1, 5). It passes through (⁻3, 1) and (5, 1).", paths: [{ points: [[-6, -2], [1, 5], [6, 0]], arrows: "both" }] }),
    ],
    answer: "B",
    explanation: md`Use the vertical line test. In graph B, a vertical line at \(x = 0\) hits the graph twice, at \((0, 2)\) and \((0, \ng 2)\). The input 0 has two outputs, so \(y\) is not a function of \(x\). In the other graphs, every vertical line hits the graph only once.`,
    distractorNotes: {
      A: md`Every input has the same output, 3. That's still one output for each input.`,
      C: md`The graph bends, but every vertical line hits it only once.`,
      D: md`A **horizontal** line can hit this graph twice, but every **vertical** line hits it only once.`,
    },
  },
  {
    id: "8.F.1-03",
    standard: "NC.8.F.1",
    type: "numeric",
    calculator: false,
    difficulty: 1,
    prompt: md`A function has the rule \(y = 5x - 8\), where \(x\) is the input and \(y\) is the output. What is the output when the input is \(\ng 3\)?`,
    answer: "-23",
    explanation: md`Put \(\ng 3\) in place of \(x\): \(y = 5(\ng 3) - 8\). Multiply first: \(5(\ng 3) = \ng 15\). Then \(\ng 15 - 8 = \ng 23\).`,
  },
  {
    id: "8.F.1-04",
    standard: "NC.8.F.1",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`In which set of points is \(y\) ***not*** a function of \(x\)?`,
    choices: [
      set([-4, 1], [-1, 1], [3, 1], [5, 1]),
      set([-2, -2], [0, 0], [4, 4], [7, 7]),
      set([1, 5], [2, -3], [5, 1], [6, 5]),
      set([-3, 6], [2, 0], [6, -3], [2, 8]),
    ],
    answer: "D",
    explanation: md`The first number in each pair is the input. In choice D, the input 2 is in two pairs, \((2, 0)\) and \((2, 8)\). It has two different outputs, so \(y\) is not a function of \(x\).`,
    distractorNotes: {
      A: md`All the outputs are 1, but each input still has exactly one output.`,
      B: md`An output can equal its input. The four inputs are all different, so this is a function.`,
      C: md`The **output** 5 is used twice, but the inputs 1, 2, 5, and 6 are all different.`,
    },
  },
  {
    id: "8.F.1-05",
    standard: "NC.8.F.1",
    type: "numeric",
    calculator: false,
    difficulty: 2,
    prompt: md`In the table below, \(y\) is ***not*** a function of \(x\).

| \(x\) | 6 | 2 | 9 | 4 | 2 | 6 |
|---|---|---|---|---|---|---|
| \(y\) | 5 | 8 | 5 | 1 | 8 | 3 |

Which value of \(x\) has more than one output?`,
    answer: "6",
    explanation: md`Two inputs are listed more than once. The input 2 has the output 8 both times, so it has only one output. The input 6 has two different outputs, 5 and 3. So the answer is 6.`,
  },
  {
    id: "8.F.1-06",
    standard: "NC.8.F.1",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`The table shows information about the four students in a pottery club.

| Student | Age | Grade | Bowls made |
|---|---|---|---|
| Ivy | 12 | 7 | 9 |
| Sam | 13 | 7 | 6 |
| Lena | 12 | 7 | 4 |
| Omar | 14 | 8 | 6 |

Which statement about these four students is true?`,
    choices: [
      md`Grade is a function of age.`,
      md`Age is a function of grade.`,
      md`Bowls made is a function of age.`,
      md`Age is a function of bowls made.`,
    ],
    answer: "A",
    explanation: md`"Grade is a function of age" means age is the input and grade is the output. Age 12 goes with grade 7 both times, age 13 goes with grade 7, and age 14 goes with grade 8. Each age has exactly one grade, so the statement is true.`,
    distractorNotes: {
      B: md`Here grade is the input. Grade 7 has two outputs, 12 and 13.`,
      C: md`Here age is the input. Age 12 has two outputs, 9 bowls and 4 bowls.`,
      D: md`Here the number of bowls is the input. The input 6 has two outputs, 13 and 14.`,
    },
  },
  {
    id: "8.F.1-07",
    standard: "NC.8.F.1",
    type: "mc",
    calculator: false,
    difficulty: 1,
    prompt: md`Which mapping diagram shows a function?`,
    choices: [
      mapping([2, 3, 7], [1, 5, 8], [[2, 1], [3, 5], [3, 8], [7, 8]]),
      mapping([1, 4, 6], [3, 9], [[1, 9], [4, 9], [6, 3]]),
      mapping([5], [2, 4, 7], [[5, 2], [5, 4], [5, 7]]),
      mapping([0, 2, 8], [3, 4, 6], [[0, 6], [2, 4], [8, 3], [8, 4]]),
    ],
    answer: "B",
    explanation: md`In a function, exactly one arrow leaves each input. In diagram B, one arrow leaves 1, one leaves 4, and one leaves 6. Two arrows point to the output 9, and that's allowed.`,
    distractorNotes: {
      A: md`Two arrows leave the input 3, so it has two outputs, 5 and 8.`,
      C: md`Three arrows leave the input 5, so it has three outputs.`,
      D: md`Two arrows leave the input 8, so it has two outputs, 3 and 4.`,
    },
  },
  {
    id: "8.F.1-08",
    standard: "NC.8.F.1",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`A mapping diagram is shown below.

${mapping([-2, 0, 3, 5], [1, 4], [[-2, 4], [0, 1], [3, 4], [5, 4]])}

Which statement about the diagram is true?`,
    choices: [
      md`It shows a function, because each input has exactly one output.`,
      md`It shows a function, because there are more inputs than outputs.`,
      md`It does not show a function, because the output 4 has three arrows.`,
      md`It does not show a function, because there are 4 inputs and only 2 outputs.`,
    ],
    answer: "A",
    explanation: md`Count the arrows that leave each input. Exactly one arrow leaves \(\ng 2\), 0, 3, and 5. Each input has exactly one output, so the diagram shows a function.`,
    distractorNotes: {
      B: md`It is a function, but not for this reason. A diagram can have more inputs than outputs and still give one input two arrows.`,
      C: md`Several inputs can share an output. Only the arrows that **leave** each input matter.`,
      D: md`The number of inputs and the number of outputs don't have to match, because inputs can share an output.`,
    },
  },
  {
    id: "8.F.1-09",
    standard: "NC.8.F.1",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`In which graph is \(y\) a function of \(x\)?`,
    choices: [
      smallGraph({ alt: "A vertical line through (2, 0).", lines: [{ through: [[2, 0], [2, 1]] }] }),
      smallGraph({ alt: "A sideways V that opens to the right. Its point is at (⁻3, 0), and it passes through (1, 2) and (1, ⁻2).", paths: [{ points: [[5, 4], [-3, 0], [5, -4]], arrows: "both" }] }),
      smallGraph({ alt: "A W shape that connects (⁻5, 4), (⁻3, ⁻2), (0, 3), (3, ⁻2), and (5, 4).", paths: [{ points: [[-5, 4], [-3, -2], [0, 3], [3, -2], [5, 4]] }] }),
      smallGraph({ alt: "A circle centered at (0, 0) that passes through (0, 4), (4, 0), (0, ⁻4), and (⁻4, 0).", ellipses: [{ center: [0, 0], rx: 4, ry: 4 }] }),
    ],
    answer: "C",
    explanation: md`Use the vertical line test. The W in graph C goes up and down, but no vertical line hits it more than once. Each input has only one output, so \(y\) is a function of \(x\).`,
    distractorNotes: {
      A: md`The input 2 has many outputs. A vertical line at \(x = 2\) hits every point on the graph.`,
      B: md`A vertical line at \(x = 1\) hits the graph at \((1, 2)\) and \((1, \ng 2)\).`,
      D: md`A vertical line at \(x = 0\) hits the circle at \((0, 4)\) and \((0, \ng 4)\).`,
    },
  },
  {
    id: "8.F.1-10",
    standard: "NC.8.F.1",
    type: "numeric",
    calculator: false,
    difficulty: 2,
    prompt: md`The graph shows the height of a kite as a function of time.

${fig({
  kind: "plane",
  alt: "A graph of height in meters against time in minutes. Straight pieces connect (0, 0), (2, 6), (4, 2), (7, 5), (9, 1), and (10, 0).",
  x: [0, 10],
  y: [0, 8],
  xLabel: "Time (minutes)",
  yLabel: "Height (meters)",
  labelEvery: [1, 1],
  paths: [{ points: [[0, 0], [2, 6], [4, 2], [7, 5], [9, 1], [10, 0]] }],
})}

How many times was the kite exactly 3 meters high?`,
    unit: "times",
    answer: "4",
    explanation: md`Height is the output, so find 3 on the height axis and go straight across. The graph is at that height 4 times: at 1 minute, 3.5 minutes, 5 minutes, and 8 minutes. The graph still shows a function, because the kite had only one height at each time.`,
  },
  {
    id: "8.F.1-11",
    standard: "NC.8.F.1",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`The table shows some inputs and outputs of a function.

| Input, \(x\) | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| Output, \(y\) | 3 | 4 | 7 | 12 |

Which equation could be the rule for the function?`,
    choices: [md`\(y = x + 3\)`, md`\(y = 2x + 3\)`, md`\(y = 3x + 3\)`, md`\(y = x^2 + 3\)`],
    answer: "D",
    explanation: md`The rule has to work for **every** pair in the table. Try \(y = x^2 + 3\): \(0 + 3 = 3\), \(1 + 3 = 4\), \(4 + 3 = 7\), and \(9 + 3 = 12\). All four outputs match.`,
    distractorNotes: {
      A: md`This works for 0 and 1, but \(2 + 3 = 5\), not 7.`,
      B: md`This works for 0 and 2, but \(2(1) + 3 = 5\), not 4.`,
      C: md`This works for 0 and 3, but \(3(1) + 3 = 6\), not 4.`,
    },
  },
  {
    id: "8.F.1-12",
    standard: "NC.8.F.1",
    type: "numeric",
    calculator: true,
    difficulty: 1,
    prompt: md`A shop prints photos and mails them. The rule \(c = 0.29p + 4.75\) gives the total cost, \(c\), in dollars, for \(p\) photos. What is the total cost, in dollars, for 48 photos?`,
    unit: "dollars",
    answer: "18.67",
    explanation: md`The input is the number of photos, so put 48 in place of \(p\). Multiply first: \(0.29 \times 48 = 13.92\). Then add: \(13.92 + 4.75 = 18.67\).`,
  },
  {
    id: "8.F.1-13",
    standard: "NC.8.F.1",
    type: "numeric",
    calculator: true,
    difficulty: 2,
    prompt: md`A candle burns down at a steady rate. The rule \(h = 23.5 - 1.35t\) gives its height, \(h\), in centimeters, after it has burned for \(t\) hours. After how many hours is the candle 12.7 centimeters tall?`,
    unit: "hours",
    answer: "8",
    explanation: md`The height is the output, so put 12.7 in place of \(h\): \(12.7 = 23.5 - 1.35t\). The candle has lost \(23.5 - 12.7 = 10.8\) centimeters. It loses 1.35 centimeters each hour, so \(t = 10.8 \div 1.35 = 8\). Check: \(23.5 - 1.35(8) = 23.5 - 10.8 = 12.7\).`,
  },
  {
    id: "8.F.1-14",
    standard: "NC.8.F.1",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`The sign shows the cost to park in a garage.

| Time parked | Cost |
|---|---|
| up to 1 hour | $3 |
| more than 1 hour, up to 3 hours | $6 |
| more than 3 hours, up to 8 hours | $10 |

Which statement is true?`,
    choices: [
      md`Cost is a function of time, and time is a function of cost.`,
      md`Cost is a function of time, but time is ***not*** a function of cost.`,
      md`Time is a function of cost, but cost is ***not*** a function of time.`,
      md`Cost is ***not*** a function of time, and time is ***not*** a function of cost.`,
    ],
    answer: "B",
    explanation: md`Use time as the input. Any time up to 8 hours has exactly one cost, so cost is a function of time. Now use cost as the input. A cost of $6 could mean 2 hours or 3 hours, so one input has more than one output. Time is not a function of cost.`,
    distractorNotes: {
      A: md`The second part is false. A cost of $6 could mean 2 hours or 3 hours.`,
      C: md`This is backward. Each time has one cost, but each cost goes with many times.`,
      D: md`The first part is false. Many times share a cost, but each time still has only one cost.`,
    },
  },
  {
    id: "8.F.1-15",
    standard: "NC.8.F.1",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`The graph shows a relationship between \(x\) and \(y\).

${graph({
  alt: "A diamond with corners at (⁻3, 0), (1, 3), (5, 0), and (1, ⁻3).",
  paths: [{ points: [[-3, 0], [1, 3], [5, 0], [1, -3], [-3, 0]] }],
})}

Which two points on the graph show that \(y\) is ***not*** a function of \(x\)?`,
    choices: [
      md`\((\ng 3, 0)\) and \((1, 3)\)`,
      md`\((\ng 3, 0)\) and \((5, 0)\)`,
      md`\((1, 3)\) and \((1, \ng 3)\)`,
      md`\((1, 3)\) and \((5, 0)\)`,
    ],
    answer: "C",
    explanation: md`To show that \(y\) is not a function of \(x\), find one input with two outputs. The points \((1, 3)\) and \((1, \ng 3)\) have the same input, 1, but different outputs. They are on the same vertical line.`,
    distractorNotes: {
      A: md`These points have different inputs, \(\ng 3\) and 1. A function can have both of them.`,
      B: md`These points have the same **output**, 0. Two inputs can share an output.`,
      D: md`These points have different inputs, 1 and 5. A function can have both of them.`,
    },
  },
  {
    id: "8.F.1-16",
    standard: "NC.8.F.1",
    type: "mc",
    calculator: false,
    difficulty: 3,
    prompt: md`A set of points is shown below.

\[\{(8, 3), (k + 2, 3), (2k, 9), (5, 10)\}\]

For which value of \(k\) is \(y\) a function of \(x\)?`,
    choices: [md`2`, md`3`, md`4`, md`6`],
    answer: "D",
    explanation: md`Put each value of \(k\) into the points and look for an input with two different outputs.

- \(k = 2\): the points include \((4, 3)\) and \((4, 9)\). Not a function.
- \(k = 3\): the points include \((5, 3)\) and \((5, 10)\). Not a function.
- \(k = 4\): the points include \((8, 3)\) and \((8, 9)\). Not a function.
- \(k = 6\): the points are \((8, 3)\), \((8, 3)\), \((12, 9)\), and \((5, 10)\). The input 8 is listed twice, but its output is 3 both times. Each input has exactly one output, so this is a function.`,
    distractorNotes: {
      A: md`When \(k = 2\), both \(k + 2\) and \(2k\) equal 4. The input 4 has two outputs, 3 and 9.`,
      B: md`When \(k = 3\), \(k + 2 = 5\). The input 5 has two outputs, 3 and 10.`,
      C: md`When \(k = 4\), \(2k = 8\). The input 8 has two outputs, 3 and 9.`,
    },
  },
  {
    id: "8.F.1-17",
    standard: "NC.8.F.1",
    type: "numeric",
    calculator: false,
    difficulty: 3,
    prompt: md`Two number machines each follow a rule.

- Machine P uses the rule \(y = 3x + 2\).
- Machine Q uses the rule \(y = 40 - 2x\).

Rosa puts a number into Machine P. Then she puts the output of Machine P into Machine Q. The output of Machine Q is 6. What number did Rosa put into Machine P?`,
    answer: "5",
    explanation: md`Work backward, one machine at a time.

- Machine Q: \(6 = 40 - 2x\), so \(2x = 34\) and \(x = 17\). The number that went into Machine Q was 17.
- That 17 came out of Machine P: \(17 = 3x + 2\), so \(3x = 15\) and \(x = 5\).

Check: \(3(5) + 2 = 17\), and \(40 - 2(17) = 6\).`,
  },
  {
    id: "8.F.1-18",
    standard: "NC.8.F.1",
    type: "numeric",
    calculator: false,
    difficulty: 2,
    prompt: md`In the table below, \(y\) is a function of \(x\).

| \(x\) | 4 | 7 | 1 | 4 |
|---|---|---|---|---|
| \(y\) | 9 | 2 | 5 | \(n\) |

What is the value of \(n\)?`,
    answer: "9",
    explanation: md`The input 4 is listed twice. In a function, an input has exactly one output, so 4 must have the same output both times. The first time, its output is 9. So \(n = 9\).`,
  },
  {
    id: "8.F.1-19",
    standard: "NC.8.F.1",
    type: "mc",
    calculator: true,
    difficulty: 2,
    prompt: md`A function has this rule: multiply the input by 0.35, then add 1.2. Which table fits the rule?`,
    choices: [
      choiceTable([4, 10, 18], [2.6, 4.7, 7.5]),
      choiceTable([4, 10, 18], [1.4, 3.5, 6.3]),
      choiceTable([4, 10, 18], [1.82, 3.92, 6.72]),
      choiceTable([4, 10, 18], [5.15, 12.35, 21.95]),
    ],
    answer: "A",
    explanation: md`Use the rule on each input.

- \(0.35 \times 4 + 1.2 = 1.4 + 1.2 = 2.6\)
- \(0.35 \times 10 + 1.2 = 3.5 + 1.2 = 4.7\)
- \(0.35 \times 18 + 1.2 = 6.3 + 1.2 = 7.5\)`,
    distractorNotes: {
      B: md`This multiplies by 0.35 but forgets to add 1.2.`,
      C: md`This adds 1.2 first and then multiplies. The rule says to multiply first.`,
      D: md`This switches the two numbers: it multiplies by 1.2 and adds 0.35.`,
    },
  },
  {
    id: "8.F.1-20",
    standard: "NC.8.F.1",
    type: "mc",
    calculator: false,
    difficulty: 1,
    prompt: md`Four snack machines each have buttons 1, 2, and 3. For which machine is the snack ***not*** a function of the button?`,
    choices: [
      md`All three buttons give pretzels.`,
      md`Buttons 1 and 2 give raisins. Button 3 gives crackers.`,
      md`Button 1 gives popcorn on some days and trail mix on other days. Buttons 2 and 3 give raisins.`,
      md`Button 1 gives crackers, button 2 gives popcorn, and button 3 gives pretzels.`,
    ],
    answer: "C",
    explanation: md`The button is the input, and the snack is the output. In choice C, button 1 can give popcorn or trail mix. One input has two outputs, so the snack is not a function of the button.`,
    distractorNotes: {
      A: md`Every button has the same output, but each button still has exactly one.`,
      B: md`Buttons 1 and 2 share an output. That's allowed, because each button gives only one snack.`,
      D: md`Each button gives exactly one snack, so this is a function.`,
    },
  },
];
