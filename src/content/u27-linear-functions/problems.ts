import type { Problem } from "../../engine/types";
import { fig } from "../../visuals/figure";
import type { XY } from "../../visuals/types";
import { md } from "../helpers";
import { choiceTable, lineGraph, table } from "./pictures";

const small = (p: XY, q: XY) => lineGraph(p, q, { small: true });

/** NC.8.F.2: compare two linear functions shown in different ways. */
const f2: Problem[] = [
  {
    id: "8.F.2-01",
    standard: "NC.8.F.2",
    type: "mc",
    calculator: false,
    difficulty: 1,
    prompt: md`Which graph shows the line with the greatest slope?`,
    choices: [small([0, 2], [2, 4]), small([0, 1], [1, -2]), small([0, 1], [4, 3]), small([0, -3], [2, 1])],
    answer: "D",
    explanation: md`Use the two dots on each line to find rise over run.

- A: up 2, right 2. The slope is 1.
- B: down 3, right 1. The slope is \(\ng 3\).
- C: up 2, right 4. The slope is \(\tfrac12\).
- D: up 4, right 2. The slope is 2.

The greatest slope is 2.`,
    distractorNotes: {
      A: md`This line crosses the \(y\)-axis at the highest point, but its slope is only 1. Where a line sits doesn't change its slope.`,
      B: md`This line is the steepest, but it goes **down**. Its slope is \(\ng 3\), and \(\ng 3\) is less than 2.`,
      C: md`This is run over rise: \(4 \div 2 = 2\). The slope is rise over run: \(2 \div 4 = \tfrac12\).`,
    },
  },
  {
    id: "8.F.2-02",
    standard: "NC.8.F.2",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`A line passes through the points \((\ng 2, 5)\) and \((4, \ng 7)\). Each table shows a linear function. Which one has the same slope as this line?`,
    choices: [
      choiceTable([1, 3, 5], [9, 5, 1]),
      choiceTable([1, 3, 5], [6, 4, 2]),
      choiceTable([1, 3, 5], [4, 3, 2]),
      choiceTable([1, 3, 5], [3, 7, 11]),
    ],
    answer: "A",
    explanation: md`The slope of the line is \(\dfrac{\ng 7 - 5}{4 - (\ng 2)} = \dfrac{\ng 12}{6} = \ng 2\).

In table A, \(y\) changes by \(\ng 4\) when \(x\) goes up by 2. The slope is \(\dfrac{\ng 4}{2} = \ng 2\), so it matches.`,
    distractorNotes: {
      B: md`This slope is \(\ng 1\). You get that if you add the coordinates, \(\dfrac{\ng 7 + 5}{4 + (\ng 2)}\), instead of subtracting.`,
      C: md`This slope is \(\ng \tfrac12\). That is run over rise, which is upside down.`,
      D: md`This slope is 2. The sign got lost: the line goes down from left to right.`,
    },
  },
  {
    id: "8.F.2-03",
    standard: "NC.8.F.2",
    type: "mc",
    calculator: false,
    difficulty: 1,
    prompt: md`Two linear functions are shown.

**Function P**

${table([0, 2, 4], [1, 9, 17])}

**Function Q**

${lineGraph([0, 2], [1, 5])}

How does the slope of Function P compare to the slope of Function Q?`,
    choices: [
      "The slope of Function P is 1 less.",
      md`The slope of Function P is \(\tfrac{1}{12}\) less.`,
      "The slope of Function P is 1 greater.",
      "The slope of Function P is 5 greater.",
    ],
    answer: "C",
    explanation: md`**Function P:** \(y\) goes up 8 when \(x\) goes up 2. The slope is \(8 \div 2 = 4\).

**Function Q:** the line goes up 3 and right 1. The slope is 3.

\(4 - 3 = 1\), so the slope of Function P is 1 greater.`,
    distractorNotes: {
      A: md`This compares the \(y\)-values at \(x = 0\), which are 1 and 2. The question is about slope.`,
      B: md`This uses run over rise: \(\tfrac14\) and \(\tfrac13\). Slope is rise over run.`,
      D: md`This compares only the changes in \(y\): \(8 - 3 = 5\). Divide by the change in \(x\) first.`,
    },
  },
  {
    id: "8.F.2-04",
    standard: "NC.8.F.2",
    type: "numeric",
    calculator: false,
    difficulty: 2,
    prompt: md`Two linear functions are shown.

**Function A**

${table([4, 6, 10], [7, 10, 16])}

**Function B**

${lineGraph([-4, -1], [4, 1])}

How much greater is the rate of change of Function A than the rate of change of Function B?`,
    answer: "5/4",
    explanation: md`**Function A:** \(\dfrac{10 - 7}{6 - 4} = \dfrac32\).

**Function B:** the line goes up 2 and right 8, so the rate of change is \(\dfrac28 = \dfrac14\).

Subtract: \(\tfrac32 - \tfrac14 = \tfrac64 - \tfrac14 = \tfrac54\).`,
  },
  {
    id: "8.F.2-05",
    standard: "NC.8.F.2",
    type: "mc",
    calculator: false,
    difficulty: 1,
    prompt: md`A linear function is graphed.

${lineGraph([0, -2], [2, 4])}

Which equation has a slope greater than the slope of the graphed line?`,
    choices: [md`\(y = \ng 5x + 1\)`, md`\(y = x + 8\)`, md`\(y = 3x + 6\)`, md`\(y = 4x - 5\)`],
    answer: "D",
    explanation: md`From dot to dot, the line goes up 6 and right 2. Its slope is \(6 \div 2 = 3\). In \(y = 4x - 5\), the slope is 4, which is greater than 3.`,
    distractorNotes: {
      A: md`This line is steeper, but its slope is negative. \(\ng 5\) is less than 3.`,
      B: md`This has the greatest \(y\)-intercept, 8. Its slope is only 1.`,
      C: md`This slope is 3. It is **equal** to the slope of the graphed line, not greater.`,
    },
  },
  {
    id: "8.F.2-06",
    standard: "NC.8.F.2",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`Two linear functions are shown.

**Function F:** \(y = 4 - 3x\)

**Function G**

${lineGraph([0, 2], [2, 0])}

Which statement is true?`,
    choices: [
      md`Function F has the greater slope and the greater \(y\)-intercept.`,
      md`Function F has the greater slope, and Function G has the greater \(y\)-intercept.`,
      md`Function G has the greater slope, and Function F has the greater \(y\)-intercept.`,
      md`Function G has the greater slope and the greater \(y\)-intercept.`,
    ],
    answer: "C",
    explanation: md`**Function F** is \(y = \ng 3x + 4\). The slope is \(\ng 3\) and the \(y\)-intercept is 4.

**Function G** goes down 2 and right 2, so its slope is \(\ng 1\). It crosses the \(y\)-axis at 2.

\(\ng 1\) is greater than \(\ng 3\), so G has the greater slope. 4 is greater than 2, so F has the greater \(y\)-intercept.`,
    distractorNotes: {
      A: md`Function F is steeper, but its slope is \(\ng 3\). That is **less** than \(\ng 1\).`,
      B: md`This reads \(4 - 3x\) as if 4 were the slope and \(\ng 3\) were the \(y\)-intercept. The slope is the number multiplied by \(x\).`,
      D: md`The slope part is right. But F crosses the \(y\)-axis at 4, and G crosses it at 2.`,
    },
  },
  {
    id: "8.F.2-07",
    standard: "NC.8.F.2",
    type: "numeric",
    calculator: false,
    difficulty: 1,
    prompt: md`Two linear functions are shown.

**Function H:** \(y = 5x - 8\)

**Function K**

${lineGraph([0, 4], [3, 3])}

How much greater is the \(y\)-intercept of Function K than the \(y\)-intercept of Function H?`,
    answer: "12",
    explanation: md`The \(y\)-intercept of H is \(\ng 8\). The graph of K crosses the \(y\)-axis at 4. Subtract: \(4 - (\ng 8) = 12\).`,
  },
  {
    id: "8.F.2-08",
    standard: "NC.8.F.2",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`A linear function is graphed.

${lineGraph([0, -2], [4, 1])}

Another line has a slope that is ***four times*** as great. Which equation could represent the other line?`,
    choices: [md`\(y = \tfrac{3}{16} x - 2\)`, md`\(y = \tfrac34 x - 8\)`, md`\(y = 3x + 5\)`, md`\(y = \tfrac{16}{3} x - 2\)`],
    answer: "C",
    explanation: md`The graphed line goes up 3 and right 4, so its slope is \(\tfrac34\). Four times that is \(4 \cdot \tfrac34 = 3\). The equation with a slope of 3 is \(y = 3x + 5\). Its \(y\)-intercept doesn't matter here.`,
    distractorNotes: {
      A: md`This divides \(\tfrac34\) by 4. "Four times" means multiply.`,
      B: md`This multiplies the \(y\)-intercept by 4 and leaves the slope the same.`,
      D: md`This uses run over rise, \(\tfrac43\), and multiplies it by 4. The slope of the graphed line is \(\tfrac34\).`,
    },
  },
  {
    id: "8.F.2-09",
    standard: "NC.8.F.2",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`Each table shows a linear function. Which function's graph crosses the \(y\)-axis at the same point as the line \(y = \ng 2x + 5\)?`,
    choices: [
      choiceTable([2, 4, 6], [5, 9, 13]),
      choiceTable([2, 4, 6], [11, 17, 23]),
      choiceTable([2, 4, 6], [3, -1, -5]),
      choiceTable([2, 4, 6], [8, 18, 28]),
    ],
    answer: "B",
    explanation: md`The \(y\)-intercept of the equation is 5. None of the tables shows \(x = 0\), so go back one more step of 2 in each table.

- A: \(5 - 4 = 1\)
- B: \(11 - 6 = 5\)
- C: \(3 + 4 = 7\)
- D: \(8 - 10 = \ng 2\)

Table B has a \(y\)-intercept of 5.`,
    distractorNotes: {
      A: md`5 is the first \(y\)-value here, but it goes with \(x = 2\). The \(y\)-intercept goes with \(x = 0\).`,
      C: md`This table has the same **slope** as the equation, \(\ng 2\). Its \(y\)-intercept is 7.`,
      D: md`5 is the **slope** of this table. Its \(y\)-intercept is \(\ng 2\).`,
    },
  },
  {
    id: "8.F.2-10",
    standard: "NC.8.F.2",
    type: "numeric",
    calculator: false,
    difficulty: 2,
    prompt: md`Two linear functions are described.

- The graph of Function P passes through the points \((3, 10)\) and \((5, 16)\).
- Some values of Function Q are shown in the table.

${table([-4, -2, 2], [9, 8, 6])}

How much greater is the \(y\)-intercept of Function Q than the \(y\)-intercept of Function P?`,
    answer: "6",
    explanation: md`**Function P:** the slope is \(\dfrac{16 - 10}{5 - 3} = 3\). At \((3, 10)\): \(10 = 3(3) + b\), so \(b = 1\).

**Function Q:** \(y\) goes down 1 each time \(x\) goes up 2. Go from \(x = \ng 2\) to \(x = 0\), and \(y\) goes from 8 to 7. So \(b = 7\).

Subtract: \(7 - 1 = 6\).`,
  },
  {
    id: "8.F.2-11",
    standard: "NC.8.F.2",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`Four linear functions are shown in different ways. Which function has the greatest \(y\)-intercept?`,
    choices: [
      md`\(y = 6x + 2\)`,
      choiceTable([2, 3, 4], [3, 1, -1]),
      small([0, 4], [2, 5]),
      md`The line with a slope of 1 that passes through \((4, 9)\)`,
    ],
    answer: "B",
    explanation: md`Find each \(y\)-intercept.

- A: 2
- B: the slope is \(\ng 2\). Going back from \(x = 2\) to \(x = 0\) adds 4, so \(b = 3 + 4 = 7\).
- C: the line crosses the \(y\)-axis at 4.
- D: \(9 = 1(4) + b\), so \(b = 5\).

The greatest is 7.`,
    distractorNotes: {
      A: md`6 is the slope. The \(y\)-intercept is only 2.`,
      C: md`This \(y\)-intercept is 4. Every \(y\)-value shown in table B is less than that, but the table doesn't show \(x = 0\). Walk back to \(x = 0\), and \(y\) is 7.`,
      D: md`9 is the \(y\)-value at \(x = 4\). At \(x = 0\), \(y = 5\).`,
    },
  },
  {
    id: "8.F.2-12",
    standard: "NC.8.F.2",
    type: "mc",
    calculator: true,
    difficulty: 2,
    prompt: md`The equation \(y = 52.5x + 10\) gives the distance \(y\), in miles, between the Red Train and Charlotte after \(x\) hours. Each table shows the same information for another train. All the trains are moving away from Charlotte at constant speeds. Which train is ***faster*** than the Red Train?`,
    choices: [
      choiceTable([2, 6], [130, 336]),
      choiceTable([2, 6], [110, 322]),
      choiceTable([2, 6], [120, 330]),
      choiceTable([2, 6], [160, 364]),
    ],
    answer: "B",
    explanation: md`The speed is the slope. The Red Train goes 52.5 miles per hour. In each table, divide the change in miles by the change in hours, \(6 - 2 = 4\).

- A: \((336 - 130) \div 4 = 51.5\)
- B: \((322 - 110) \div 4 = 53\)
- C: \((330 - 120) \div 4 = 52.5\)
- D: \((364 - 160) \div 4 = 51\)

Only train B is faster than 52.5 miles per hour.`,
    distractorNotes: {
      A: md`\(130 \div 2 = 65\) is not the speed, because the train didn't start at 0 miles. Use the **change** in miles: \(206 \div 4 = 51.5\).`,
      C: md`This train goes 52.5 miles per hour. That is the **same** speed, not faster.`,
      D: md`This train is the farthest from Charlotte, but it is the slowest: \(204 \div 4 = 51\) miles per hour.`,
    },
  },
  {
    id: "8.F.2-13",
    standard: "NC.8.F.2",
    type: "numeric",
    calculator: false,
    difficulty: 1,
    prompt: md`Two linear functions are shown.

**Function A:** \(y = 9 - 6x\)

**Function B**

${table([0, 1, 2], [-4, 3, 10])}

How much greater is the slope of Function B than the slope of Function A?`,
    answer: "13",
    explanation: md`The slope of A is the number multiplied by \(x\), which is \(\ng 6\). In the table, \(y\) goes up 7 each time \(x\) goes up 1, so the slope of B is 7. Subtract: \(7 - (\ng 6) = 13\).`,
  },
  {
    id: "8.F.2-14",
    standard: "NC.8.F.2",
    type: "mc",
    calculator: true,
    difficulty: 2,
    prompt: md`Two candles are lit at the same time. Each one burns down at a constant rate.

- The height of Candle A, in centimeters, after \(x\) hours is \(y = 20.5 - 1.65x\).
- The table shows the height of Candle B.

${table([1.5, 4, 6.5], [16.2, 11.7, 7.2], "Time (hours)", "Height (centimeters)")}

Which statement is true?`,
    choices: [
      "Candle A was taller when it was lit, and it burns down faster.",
      "Candle A was taller when it was lit, but Candle B burns down faster.",
      "Candle B was taller when it was lit, but Candle A burns down faster.",
      "Candle B was taller when it was lit, and it burns down faster.",
    ],
    answer: "B",
    explanation: md`**Candle A:** it was 20.5 centimeters tall, and it loses 1.65 centimeters per hour.

**Candle B:** the slope is \(\dfrac{11.7 - 16.2}{4 - 1.5} = \dfrac{\ng 4.5}{2.5} = \ng 1.8\), so it loses 1.8 centimeters per hour. After 1.5 hours it had lost \(1.5 \times 1.8 = 2.7\) centimeters. When it was lit, it was \(16.2 + 2.7 = 18.9\) centimeters tall.

20.5 is greater than 18.9, so A was taller. Losing 1.8 is faster than losing 1.65, so B burns down faster.`,
    distractorNotes: {
      A: md`\(\ng 1.65\) is the greater number, but B loses more height each hour: 1.8 centimeters instead of 1.65.`,
      C: md`Both parts are backward. A started at 20.5 centimeters and B at 18.9. B loses 1.8 centimeters per hour and A loses 1.65.`,
      D: md`The second part is right. But B was 18.9 centimeters tall when it was lit, and A was 20.5.`,
    },
  },
  {
    id: "8.F.2-15",
    standard: "NC.8.F.2",
    type: "mc",
    calculator: true,
    difficulty: 2,
    prompt: md`Two pottery studios each charge an entry fee plus the same amount for each mug you paint.

- At Studio 1, the total cost in dollars for \(x\) mugs is \(y = 3.75x + 12\).
- The table shows the total cost at Studio 2.

${table([2, 5, 8], ["$24.10", "$37.15", "$50.20"], "Mugs", "Total cost")}

Which statement about Studio 2 is true?`,
    choices: [
      "It charges $0.60 more per mug, and its entry fee is $3.40 more.",
      "It charges $0.60 more per mug, and its entry fee is $12.10 more.",
      "It charges $3.40 more per mug, and its entry fee is $0.60 more.",
      "It charges $9.30 more per mug, and its entry fee is $3.40 more.",
    ],
    answer: "A",
    explanation: md`**Studio 1:** $3.75 per mug and a $12 fee.

**Studio 2:** 3 more mugs cost \(37.15 - 24.10 = 13.05\) dollars more. That is \(13.05 \div 3 = 4.35\) dollars per mug. Two mugs cost \(2 \times 4.35 = 8.70\) dollars, so the fee is \(24.10 - 8.70 = 15.40\) dollars.

Compare: \(4.35 - 3.75 = 0.60\) and \(15.40 - 12 = 3.40\).`,
    distractorNotes: {
      B: md`$24.10 is the cost of 2 mugs, not the entry fee. Take away the cost of the mugs first.`,
      C: md`This swaps the two differences. The per-mug cost is the slope, and the fee is the \(y\)-intercept.`,
      D: md`$13.05 is the cost of **3** more mugs. Divide by 3 before you compare it with $3.75.`,
    },
  },
  {
    id: "8.F.2-16",
    standard: "NC.8.F.2",
    type: "numeric",
    calculator: true,
    difficulty: 2,
    prompt: md`Two water tanks are being drained. Each one loses water at a constant rate.

- The table shows the amount of water in Tank A.
- The amount of water in Tank B, in gallons, after \(x\) minutes is \(y = 500 - 12.4x\).

${table([5, 15, 30], [412, 256, 22], "Time (minutes)", "Water (gallons)")}

How many more gallons ***per minute*** does Tank A lose than Tank B?`,
    unit: "gallons per minute",
    answer: "3.2",
    explanation: md`**Tank A:** \(\dfrac{256 - 412}{15 - 5} = \dfrac{\ng 156}{10} = \ng 15.6\), so it loses 15.6 gallons per minute.

**Tank B:** the slope is \(\ng 12.4\), so it loses 12.4 gallons per minute.

Subtract: \(15.6 - 12.4 = 3.2\).`,
  },
  {
    id: "8.F.2-17",
    standard: "NC.8.F.2",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`Point P is at \((\ng 1, 8)\), and point Q is at \((5, \ng 1)\). Which equation represents a line with the same slope as the line through P and Q?`,
    choices: [md`\(y = \ng \tfrac32 x + 4\)`, md`\(y = \ng \tfrac23 x + 8\)`, md`\(y = \tfrac32 x - 1\)`, md`\(y = \tfrac74 x + 6\)`],
    answer: "A",
    explanation: md`The slope of the line through P and Q is \(\dfrac{\ng 1 - 8}{5 - (\ng 1)} = \dfrac{\ng 9}{6} = \ng \dfrac32\). In \(y = \ng \tfrac32 x + 4\), the number multiplied by \(x\) is \(\ng \tfrac32\).`,
    distractorNotes: {
      B: md`This slope is upside down. Put the change in \(y\) on top: \(\dfrac{\ng 9}{6}\), not \(\dfrac{6}{\ng 9}\).`,
      C: md`The sign is wrong. \(y\) goes down from 8 to \(\ng 1\) as \(x\) goes up, so the slope is negative.`,
      D: md`This ignores the raised minus signs: \(\dfrac{8 - 1}{5 - 1} = \dfrac74\).`,
    },
  },
  {
    id: "8.F.2-18",
    standard: "NC.8.F.2",
    type: "numeric",
    calculator: false,
    difficulty: 3,
    prompt: md`Function A is graphed. Some values of Function B, which is also linear, are in the table.

**Function A**

${lineGraph([-3, -1], [3, 3])}

**Function B**

${table([2, 4, 7], [3, -1, -7])}

Function C is a linear function with the same slope as Function A and the same \(y\)-intercept as Function B. What is the value of Function C when \(x = 6\)?`,
    answer: "11",
    explanation: md`**Slope of A:** the line goes up 4 and right 6, so the slope is \(\tfrac46 = \tfrac23\).

**\(y\)-intercept of B:** the slope is \(\dfrac{\ng 1 - 3}{4 - 2} = \ng 2\). Going back from \(x = 2\) to \(x = 0\) adds 4, so \(b = 3 + 4 = 7\).

**Function C** is \(y = \tfrac23 x + 7\). When \(x = 6\), \(y = \tfrac23(6) + 7 = 4 + 7 = 11\).`,
  },
  {
    id: "8.F.2-19",
    standard: "NC.8.F.2",
    type: "mc",
    calculator: false,
    difficulty: 3,
    prompt: md`Three linear functions are shown.

**Function P:** \(y = \dfrac{5 - 4x}{2}\)

**Function Q**

${table([3, 6, 12], [8, 7, 5])}

**Function R**

${lineGraph([0, 1], [4, 3])}

Which list shows the functions in order from ***least*** slope to ***greatest*** slope?`,
    choices: ["R, Q, P", "Q, R, P", "Q, P, R", "P, Q, R"],
    answer: "D",
    explanation: md`**P:** divide each term by 2: \(y = \tfrac52 - 2x\). The slope is \(\ng 2\).

**Q:** \(\dfrac{7 - 8}{6 - 3} = \ng \dfrac13\).

**R:** the line goes up 2 and right 4, so the slope is \(\tfrac24 = \tfrac12\).

In order: \(\ng 2\), \(\ng \tfrac13\), \(\tfrac12\). That is P, Q, R.`,
    distractorNotes: {
      A: md`This goes from greatest to least. The question asks for least first.`,
      B: md`This orders them by how steep they are and ignores the negative signs. \(\ng 2\) is the least.`,
      C: md`This uses run over rise for Q and R, which gives \(\ng 3\) and 2. The slopes are \(\ng \tfrac13\) and \(\tfrac12\).`,
    },
  },
  {
    id: "8.F.2-20",
    standard: "NC.8.F.2",
    type: "numeric",
    calculator: false,
    difficulty: 1,
    prompt: md`Two bamboo plants grow at constant rates.

- The graph shows the height of Plant A.
- The height of Plant B, in centimeters, after \(x\) days is \(y = 2.4x + 14.5\).

${fig({
  kind: "plane",
  alt: "A graph of height in centimeters against time in days. A straight line starts at (0, 10) and passes through (5, 25).",
  title: "Plant A",
  x: [0, 8],
  y: [0, 40],
  step: [1, 5],
  xLabel: "Time (days)",
  yLabel: "Height (centimeters)",
  lines: [{ through: [[0, 10], [5, 25]], ray: true }],
  points: [{ at: [0, 10] }, { at: [5, 25] }],
})}

How many more centimeters ***per day*** does Plant A grow than Plant B?`,
    unit: "centimeters per day",
    answer: "0.6",
    explanation: md`Plant A grows from 10 centimeters to 25 centimeters in 5 days: \(\dfrac{25 - 10}{5} = 3\) centimeters per day. Plant B grows 2.4 centimeters per day. Subtract: \(3 - 2.4 = 0.6\).`,
  },
];

/** NC.8.F.3: linear functions in tables, equations and graphs. */
const f3: Problem[] = [
  {
    id: "8.F.3-01",
    standard: "NC.8.F.3",
    type: "numeric",
    calculator: false,
    difficulty: 1,
    prompt: md`The table shows a linear function.

${table([3, 7, 11], [5, 3, 1])}

What is the rate of change of the function?`,
    answer: "-1/2",
    explanation: md`From the first column to the second, \(y\) changes by \(3 - 5 = \ng 2\) and \(x\) changes by \(7 - 3 = 4\). The rate of change is \(\dfrac{\ng 2}{4} = \ng \dfrac12\). The last two columns give the same rate: \(\dfrac{1 - 3}{11 - 7} = \ng \dfrac12\).`,
  },
  {
    id: "8.F.3-02",
    standard: "NC.8.F.3",
    type: "numeric",
    calculator: false,
    difficulty: 1,
    prompt: md`A linear function is graphed.

${lineGraph([-2, -5], [4, 4])}

What is the slope of the line?`,
    answer: "3/2",
    explanation: md`Go from the left dot, \((\ng 2, \ng 5)\), to the right dot, \((4, 4)\). The line goes up 9 and right 6. The slope is \(\dfrac96 = \dfrac32\).`,
  },
  {
    id: "8.F.3-03",
    standard: "NC.8.F.3",
    type: "numeric",
    calculator: false,
    difficulty: 1,
    prompt: md`What is the slope of the line \(y = 7 - 4x\)?`,
    answer: "-4",
    explanation: md`Put the \(x\)-term first: \(y = \ng 4x + 7\). This is \(y = mx + b\), and \(m\) is the number multiplied by \(x\). The slope is \(\ng 4\).`,
  },
  {
    id: "8.F.3-04",
    standard: "NC.8.F.3",
    type: "mc",
    calculator: false,
    difficulty: 1,
    prompt: md`Which equation represents the line shown on the graph?

${lineGraph([0, 3], [4, 1])}`,
    choices: [md`\(y = \ng 2x + 3\)`, md`\(y = \ng \tfrac12 x + 3\)`, md`\(y = \tfrac12 x + 3\)`, md`\(y = 3x - \tfrac12\)`],
    answer: "B",
    explanation: md`The line crosses the \(y\)-axis at 3, so \(b = 3\). From dot to dot it goes down 2 and right 4, so \(m = \dfrac{\ng 2}{4} = \ng \dfrac12\). The equation is \(y = \ng \tfrac12 x + 3\).`,
    distractorNotes: {
      A: md`This slope is upside down. The line goes down 2 and right **4**, so divide 2 by 4.`,
      C: md`The line goes down from left to right, so the slope must be negative.`,
      D: md`This swaps the slope and the \(y\)-intercept.`,
    },
  },
  {
    id: "8.F.3-05",
    standard: "NC.8.F.3",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`Which graph represents the function \(y = 2x - 3\)?`,
    choices: [small([0, 2], [1, -1]), small([0, 3], [1, 5]), small([0, -3], [2, 1]), small([0, -3], [1, -5])],
    answer: "C",
    explanation: md`The \(y\)-intercept is \(\ng 3\), so the line crosses the \(y\)-axis at \((0, \ng 3)\). The slope is 2, so the line goes up 2 for every 1 to the right. Only graph C does both.`,
    distractorNotes: {
      A: md`This swaps the numbers. It is \(y = \ng 3x + 2\).`,
      B: md`The slope is right, but this line crosses the \(y\)-axis at 3. The 3 is subtracted, so the \(y\)-intercept is \(\ng 3\).`,
      D: md`The \(y\)-intercept is right, but this line goes **down** 2 for every 1 to the right. Its slope is \(\ng 2\).`,
    },
  },
  {
    id: "8.F.3-06",
    standard: "NC.8.F.3",
    type: "numeric",
    calculator: false,
    difficulty: 2,
    prompt: md`What is the \(y\)-intercept of the line \(y = \dfrac{6x - 10}{4}\)?`,
    answer: "-5/2",
    explanation: md`Divide **each** term on the top by 4: \(y = \tfrac64 x - \tfrac{10}{4} = \tfrac32 x - \tfrac52\). The \(y\)-intercept is \(\ng \tfrac52\). You can check by putting in \(x = 0\): \(y = \dfrac{0 - 10}{4} = \ng \dfrac52\).`,
  },
  {
    id: "8.F.3-07",
    standard: "NC.8.F.3",
    type: "numeric",
    calculator: true,
    difficulty: 2,
    prompt: md`A linear function passes through the points in the table.

${table([14, 8, 3], [15.8, 29.6, 41.1])}

What is the \(y\)-intercept of the function?`,
    answer: "48",
    explanation: md`First find the slope: \(\dfrac{29.6 - 15.8}{8 - 14} = \dfrac{13.8}{\ng 6} = \ng 2.3\). Then use the point \((3, 41.1)\) in \(y = mx + b\):

\[\begin{aligned} 41.1 &= \ng 2.3(3) + b \\ 41.1 &= \ng 6.9 + b \\ 48 &= b \end{aligned}\]`,
  },
  {
    id: "8.F.3-08",
    standard: "NC.8.F.3",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`The table shows a linear function.

${table([-2, 2, 6], [3, 5, 7])}

Which equation represents the function?`,
    choices: [md`\(y = \tfrac12 x + 3\)`, md`\(y = \tfrac12 x + 4\)`, md`\(y = 2x + 7\)`, md`\(y = 4x + \tfrac12\)`],
    answer: "B",
    explanation: md`The slope is \(\dfrac{5 - 3}{2 - (\ng 2)} = \dfrac24 = \dfrac12\). At \(x = 2\), \(y = 5\): \(5 = \tfrac12(2) + b\), so \(b = 4\). The equation is \(y = \tfrac12 x + 4\). Check another column: \(\tfrac12(6) + 4 = 7\).`,
    distractorNotes: {
      A: md`3 is the first \(y\)-value, but it goes with \(x = \ng 2\). The \(y\)-intercept goes with \(x = 0\).`,
      C: md`This slope is upside down. It fits \((\ng 2, 3)\), but at \(x = 2\) it gives 11, not 5.`,
      D: md`This swaps the slope and the \(y\)-intercept.`,
    },
  },
  {
    id: "8.F.3-09",
    standard: "NC.8.F.3",
    type: "numeric",
    calculator: false,
    difficulty: 2,
    prompt: md`The graph of a linear function passes through the points \((2, 9)\) and \((5, 21)\). What is the value of \(y\) when \(x = 10\)?`,
    answer: "41",
    explanation: md`The slope is \(\dfrac{21 - 9}{5 - 2} = \dfrac{12}{3} = 4\). At \((2, 9)\): \(9 = 4(2) + b\), so \(b = 1\). The rule is \(y = 4x + 1\). When \(x = 10\), \(y = 4(10) + 1 = 41\).`,
  },
  {
    id: "8.F.3-10",
    standard: "NC.8.F.3",
    type: "mc",
    calculator: false,
    difficulty: 1,
    prompt: md`Which of these equations is linear?`,
    choices: [md`\(y = \dfrac{6}{x}\)`, md`\(y = 3^x\)`, md`\(y = x(x + 2)\)`, md`\(y = 9 - \dfrac{x}{3}\)`],
    answer: "D",
    explanation: md`\(\dfrac{x}{3}\) is the same as \(\tfrac13 x\), so \(y = 9 - \dfrac{x}{3}\) is \(y = \ng \tfrac13 x + 9\). That is \(y = mx + b\).`,
    distractorNotes: {
      A: md`Here \(x\) is on the bottom of the fraction. That can't be written as \(mx + b\).`,
      B: md`Here \(x\) is an exponent. This is \(3 \cdot 3 \cdot 3 \cdots\), not \(3 \cdot x\).`,
      C: md`Distribute and you get \(x^2 + 2x\). The \(x^2\) makes it nonlinear.`,
    },
  },
  {
    id: "8.F.3-11",
    standard: "NC.8.F.3",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`Which graph shows \(y\) as a linear function of \(x\)?`,
    choices: [
      fig({
        kind: "plane", small: true, x: [-6, 6], y: [-6, 6],
        alt: "A V shape. It goes down from (⁻5, 3) to (0, ⁻2), then up to (5, 3).",
        paths: [{ points: [[-5, 3], [0, -2], [5, 3]], arrows: "both" }],
      }),
      fig({
        kind: "plane", small: true, x: [-6, 6], y: [-6, 6],
        alt: "A U-shaped curve with its lowest point at (0, ⁻3).",
        paths: [{ points: [-4, -3, -2, -1, 0, 1, 2, 3, 4].map((x): XY => [x, (x * x) / 2 - 3]), smooth: true, arrows: "both" }],
      }),
      fig({ kind: "plane", small: true, x: [-6, 6], y: [-6, 6], alt: "A flat line where y is always 2.", lines: [{ through: [[0, 2], [1, 2]] }] }),
      fig({ kind: "plane", small: true, x: [-6, 6], y: [-6, 6], alt: "A straight up-and-down line where x is always 3.", lines: [{ through: [[3, 0], [3, 1]] }] }),
    ],
    answer: "C",
    explanation: md`The graph of a linear function is one straight line that isn't vertical. Graph C is \(y = 2\), which is \(y = 0x + 2\). Its rate of change is always 0.`,
    distractorNotes: {
      A: md`Each half is straight, but the slope changes from \(\ng 1\) to 1. The whole graph isn't one line.`,
      B: md`This graph curves, so its rate of change isn't constant.`,
      D: md`This is a straight line, but it isn't a function. The input 3 has more than one output.`,
    },
  },
  {
    id: "8.F.3-12",
    standard: "NC.8.F.3",
    type: "mc",
    calculator: true,
    difficulty: 2,
    prompt: md`Which table represents a linear function?`,
    choices: [
      choiceTable([2, 5, 9, 14], [4.2, 9.3, 16.1, 24.6]),
      choiceTable([2, 5, 9, 14], [4.2, 9.3, 14.4, 19.5]),
      choiceTable([2, 5, 9, 14], [3.1, 7.9, 14.3, 22.7]),
      choiceTable([2, 5, 9, 14], [2.5, 5, 10, 20]),
    ],
    answer: "A",
    explanation: md`Divide each change in \(y\) by the change in \(x\). The changes in \(x\) are 3, 4 and 5. In table A:

- \((9.3 - 4.2) \div 3 = 1.7\)
- \((16.1 - 9.3) \div 4 = 1.7\)
- \((24.6 - 16.1) \div 5 = 1.7\)

The rate of change is always 1.7, so table A is linear.`,
    distractorNotes: {
      B: md`\(y\) goes up by 5.1 each time, but \(x\) goes up by 3, then 4, then 5. So the rate of change isn't constant.`,
      C: md`The first two rates are both 1.6, but the last one is \(8.4 \div 5 = 1.68\). Check every pair of columns.`,
      D: md`Here \(y\) doubles each time. The rates are different: \(2.5 \div 3\) and \(5 \div 4\).`,
    },
  },
  {
    id: "8.F.3-13",
    standard: "NC.8.F.3",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`Which equation does ***not*** represent a linear function?`,
    choices: [md`\(y = 3(x - 2) + 5x\)`, md`\(y = \dfrac{4 - x}{7}\)`, md`\(y = 8\)`, md`\(y = \dfrac{5}{x} + 1\)`],
    answer: "D",
    explanation: md`In \(y = \dfrac5x + 1\), \(x\) is on the bottom of a fraction. It can't be written as \(y = mx + b\), so it isn't linear.

The others can: \(y = 8x - 6\), \(y = \ng \tfrac17 x + \tfrac47\), and \(y = 0x + 8\).`,
    distractorNotes: {
      A: md`Distribute and combine like terms: \(3x - 6 + 5x = 8x - 6\). This is linear.`,
      B: md`Here \(x\) is on the **top**. Divide each term by 7: \(y = \tfrac47 - \tfrac17 x\). This is linear.`,
      C: md`This is \(y = 0x + 8\). Its graph is a flat line, so it is linear.`,
    },
  },
  {
    id: "8.F.3-14",
    standard: "NC.8.F.3",
    type: "numeric",
    calculator: true,
    difficulty: 2,
    prompt: md`The table shows a linear function.

${table([2, 5, 9, 16], [8.45, 14.6, md`\(k\)`, 37.15])}

What is the value of \(k\)?`,
    answer: "22.8",
    explanation: md`Find the slope from the first two columns: \(\dfrac{14.6 - 8.45}{5 - 2} = \dfrac{6.15}{3} = 2.05\). From \(x = 5\) to \(x = 9\), \(x\) goes up by 4. So \(y\) goes up by \(4 \times 2.05 = 8.2\), and \(k = 14.6 + 8.2 = 22.8\).`,
  },
  {
    id: "8.F.3-15",
    standard: "NC.8.F.3",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`The table shows a function.

${table([0, 2, 3, 6], [1, 7, 10, 19])}

Which statement about the function is true?`,
    choices: [
      md`It is linear, because \(y\) goes up 3 for every 1 that \(x\) goes up.`,
      md`It is linear, because the \(y\)-values always go up.`,
      md`It is not linear, because the \(y\)-values go up by different amounts.`,
      md`It is not linear, because \(y \div x\) is not the same in every column.`,
    ],
    answer: "A",
    explanation: md`Divide each change in \(y\) by the change in \(x\): \(\dfrac{6}{2} = 3\), \(\dfrac{3}{1} = 3\), and \(\dfrac{9}{3} = 3\). The rate of change is always 3, so the function is linear.`,
    distractorNotes: {
      B: md`The function is linear, but this isn't the reason. The values \(1, 2, 4, 8\) always go up too, and they can come from a nonlinear function.`,
      C: md`The \(y\)-values go up by 6, 3 and 9, but the \(x\)-values go up by 2, 1 and 3. The **rate** is always 3.`,
      D: md`That is the test for a **proportional** relationship. A linear function can have a \(y\)-intercept that isn't 0.`,
    },
  },
  {
    id: "8.F.3-16",
    standard: "NC.8.F.3",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`Which relationship is a linear function?`,
    choices: [
      md`The area of a square, \(y\), as a function of its side length, \(x\)`,
      md`The perimeter of a square, \(y\), as a function of its side length, \(x\)`,
      md`The volume of a cube, \(y\), as a function of its edge length, \(x\)`,
      md`The time to drive 60 miles, \(y\), as a function of the speed, \(x\)`,
    ],
    answer: "B",
    explanation: md`Write each one as an equation.

- Area: \(y = x^2\)
- Perimeter: \(y = 4x\)
- Volume: \(y = x^3\)
- Time: \(y = \dfrac{60}{x}\)

Only \(y = 4x\) has the form \(y = mx + b\), with \(m = 4\) and \(b = 0\).`,
    distractorNotes: {
      A: md`The area is \(x \cdot x = x^2\). An \(x^2\) makes it nonlinear.`,
      C: md`The volume is \(x \cdot x \cdot x = x^3\). An \(x^3\) makes it nonlinear.`,
      D: md`Time is distance divided by speed, \(\dfrac{60}{x}\). With \(x\) on the bottom, it isn't linear.`,
    },
  },
  {
    id: "8.F.3-17",
    standard: "NC.8.F.3",
    type: "numeric",
    calculator: true,
    difficulty: 3,
    prompt: md`Devon copied this table of a linear function from the board. He copied exactly one of the \(y\)-values wrong.

${table([1, 3, 4, 8], [3.25, 7.95, 10.6, 19.7])}

What should that \(y\)-value be?`,
    answer: "10.3",
    explanation: md`Find the rate of change between neighbors.

- From \(x = 1\) to \(x = 3\): \(4.7 \div 2 = 2.35\)
- From \(x = 3\) to \(x = 4\): \(2.65 \div 1 = 2.65\)
- From \(x = 4\) to \(x = 8\): \(9.1 \div 4 = 2.275\)

The two rates that don't match 2.35 both use the point at \(x = 4\). Skip that point and check: from \(x = 3\) to \(x = 8\), \(11.75 \div 5 = 2.35\). So the other three points are on one line, and the 10.6 is wrong. It should be \(7.95 + 2.35 = 10.3\).`,
  },
  {
    id: "8.F.3-18",
    standard: "NC.8.F.3",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`The graph of a function is shown.

${fig({
  kind: "plane", x: [-6, 6], y: [-6, 6],
  alt: "A graph made of two straight pieces. One goes from (⁻5, ⁻3) to (0, 2). The other goes from (0, 2) to (4, 4). Both ends keep going.",
  paths: [{ points: [[-5, -3], [0, 2], [4, 4]], arrows: "both" }],
  points: [{ at: [0, 2] }],
})}

Which statement about the function is true?`,
    choices: [
      "It is linear, because every piece of the graph is straight.",
      md`It is linear, because each \(x\)-value has exactly one \(y\)-value.`,
      md`It is not linear, because the graph doesn't pass through \((0, 0)\).`,
      "It is not linear, because the rate of change is not the same everywhere.",
    ],
    answer: "D",
    explanation: md`On the left piece, the graph goes up 5 and right 5, so the slope is 1. On the right piece, it goes up 2 and right 4, so the slope is \(\tfrac12\). The rate of change isn't the same everywhere, so the function isn't linear.`,
    distractorNotes: {
      A: md`The pieces have different slopes, 1 and \(\tfrac12\). A linear function is **one** straight line.`,
      B: md`That shows it is a function. A linear function also needs a constant rate of change.`,
      C: md`A linear function doesn't have to pass through \((0, 0)\). For example, \(y = x + 2\) doesn't.`,
    },
  },
  {
    id: "8.F.3-19",
    standard: "NC.8.F.3",
    type: "numeric",
    calculator: false,
    difficulty: 3,
    prompt: md`In the equation \(y = kx^2 - 4x^2 + 7x + 1\), \(k\) is a number. For what value of \(k\) is \(y\) a linear function of \(x\)?`,
    answer: "4",
    explanation: md`A linear function has no \(x^2\) term. The \(x^2\) terms are \(kx^2\) and \(\ng 4x^2\), and they have to add up to 0. That happens when \(k = 4\): \(4x^2 - 4x^2 + 7x + 1 = 7x + 1\), which is linear.`,
  },
  {
    id: "8.F.3-20",
    standard: "NC.8.F.3",
    type: "mc",
    calculator: false,
    difficulty: 1,
    prompt: md`Which table represents a linear function?`,
    choices: [
      choiceTable([1, 2, 3, 4], [10, 7, 4, 1]),
      choiceTable([1, 2, 3, 4], [2, 4, 8, 16]),
      choiceTable([1, 2, 3, 4], [1, 3, 6, 10]),
      choiceTable([1, 2, 3, 4], [5, 5, 6, 6]),
    ],
    answer: "A",
    explanation: md`In every table, \(x\) goes up by 1 each time. So \(y\) must change by the same amount each time. In table A, \(y\) goes down by 3 every time. The rate of change is always \(\ng 3\), so it is linear.`,
    distractorNotes: {
      B: md`\(y\) goes up by 2, then 4, then 8. It is **multiplied** by the same number each time, which isn't a constant rate of change.`,
      C: md`\(y\) goes up by 2, then 3, then 4. The amounts follow a pattern, but they aren't the same.`,
      D: md`\(y\) changes by 0, then 1, then 0. The rate of change isn't the same.`,
    },
  },
];

export const problems: Problem[] = [...f2, ...f3];
