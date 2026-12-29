import type { Problem } from "../../engine/types";
import { md } from "../helpers";
import { line, twoAmounts, twoLines } from "./graphs";

/** NC.8.EE.8: solve systems of linear equations by graphing and interpret the solutions. */
export const problems: Problem[] = [
  {
    id: "8.EE.8-01",
    standard: "NC.8.EE.8",
    type: "mc",
    calculator: false,
    difficulty: 1,
    prompt: md`Lines \(p\) and \(q\) show a system of equations.

${twoLines(line(1, 4, 2), line(-2, -1), { labels: ["p", "q"] })}

What is the solution to the system?`,
    choices: [md`\((\ng 2, 3)\)`, md`\((0, \ng 1)\)`, md`\((0, 4)\)`, md`\((3, \ng 2)\)`],
    answer: "A",
    explanation: md`The solution is the point where the lines cross. From the origin, that is 2 to the left and 3 up: \((\ng 2, 3)\).`,
    distractorNotes: {
      B: md`This is where line \(q\) crosses the \(y\)-axis. It isn't on line \(p\).`,
      C: md`This is where line \(p\) crosses the \(y\)-axis. It isn't on line \(q\).`,
      D: md`The numbers are switched. The \(x\)-coordinate, \(\ng 2\), goes first.`,
    },
  },
  {
    id: "8.EE.8-02",
    standard: "NC.8.EE.8",
    type: "numeric",
    calculator: false,
    difficulty: 1,
    prompt: md`The graph shows the heights of two plants.

${twoAmounts({ x: 10, y: 32, step: [1, 2], labelEvery: [1, 4], xLabel: "Time (weeks)", yLabel: "Height (inches)", a: ["Bean", 2, 3], b: ["Fern", 10, 1] })}

After how many weeks are the two plants the same height?`,
    unit: "weeks",
    answer: "4",
    explanation: md`The lines cross at \((4, 14)\). The first number is the time, so the plants are the same height after 4 weeks. (The second number, 14, is that height in inches.)`,
  },
  {
    id: "8.EE.8-03",
    standard: "NC.8.EE.8",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`Nia and Luis are each saving money. The graph shows how much each of them has saved.

${twoAmounts({ x: 10, y: 120, step: [1, 10], labelEvery: [1, 20], xLabel: "Time (weeks)", yLabel: "Savings (dollars)", a: ["Nia", 10, 10], b: ["Luis", 30, 5] })}

What does the point where the lines cross mean?`,
    choices: [
      md`After 50 weeks, Nia and Luis will each have $4.`,
      md`After 4 weeks, Nia and Luis will have $50 altogether.`,
      md`After 4 weeks, Nia and Luis will each have $50.`,
      md`Nia and Luis each save $50 every 4 weeks.`,
    ],
    answer: "C",
    explanation: md`The lines cross at \((4, 50)\). The first number is the time in weeks, and the second is the savings in dollars. After 4 weeks, each of them has $50.`,
    distractorNotes: {
      A: md`The numbers are switched. Time is on the \(x\)-axis, so 4 is the number of weeks.`,
      B: md`Each line shows **one** person's savings. They each have $50, so together they have $100.`,
      D: md`The point shows how much they **have** after 4 weeks, not how much they saved in that time. Both of them already had money at week 0.`,
    },
  },
  {
    id: "8.EE.8-04",
    standard: "NC.8.EE.8",
    type: "mc",
    calculator: false,
    difficulty: 1,
    prompt: md`Which graph shows a system of equations with the solution \((2, \ng 1)\)?`,
    choices: [
      twoLines(line(1, 3), line(-2, 0), { small: true }),
      twoLines(line(1, 3), line(-1, -1), { small: true }),
      twoLines(line(1, -1), line(-1, 3), { small: true }),
      twoLines(line(1, -3), line(-2, 3), { small: true }),
    ],
    answer: "D",
    explanation: md`The solution is where the lines cross. To find \((2, \ng 1)\), go 2 to the right and 1 down from the origin. Only the lines in choice D cross there.`,
    distractorNotes: {
      A: md`These lines cross at \((\ng 1, 2)\). The numbers are switched.`,
      B: md`These lines cross at \((\ng 2, 1)\). Both signs are wrong.`,
      C: md`These lines cross at \((2, 1)\). The \(y\)-coordinate should be \(\ng 1\), which is **below** the \(x\)-axis.`,
    },
  },
  {
    id: "8.EE.8-05",
    standard: "NC.8.EE.8",
    type: "mc",
    calculator: false,
    difficulty: 1,
    prompt: md`Which ordered pair is the solution to the system of equations shown below?

\[\begin{aligned} y &= 3x - 7 \\ y &= \ng x + 5 \end{aligned}\]`,
    choices: [md`\((1, 4)\)`, md`\((2, 3)\)`, md`\((3, 2)\)`, md`\((5, 8)\)`],
    answer: "C",
    explanation: md`The solution makes both equations true. Try \((3, 2)\): \(3(3) - 7 = 2\) ✓ and \(\ng 3 + 5 = 2\) ✓.`,
    distractorNotes: {
      A: md`This works in \(y = \ng x + 5\) only. In the first equation, \(3(1) - 7 = \ng 4\), not 4.`,
      B: md`The numbers are switched. In the first equation, \(3(2) - 7 = \ng 1\), not 3.`,
      D: md`This works in \(y = 3x - 7\) only. In the second equation, \(\ng 5 + 5 = 0\), not 8.`,
    },
  },
  {
    id: "8.EE.8-06",
    standard: "NC.8.EE.8",
    type: "numeric",
    calculator: false,
    difficulty: 2,
    prompt: md`In the system of equations shown below, \(a\) is a constant.

\[\begin{aligned} y &= 4x - 5 \\ y &= ax + 13 \end{aligned}\]

The \(x\)-coordinate of the solution to the system is 3. What is the value of \(a\)?`,
    answer: "-2",
    explanation: md`Put 3 in for \(x\) in the first equation: \(y = 4(3) - 5 = 7\). So the solution is \((3, 7)\). It must make the second equation true too: \(7 = 3a + 13\). Subtract 13: \(\ng 6 = 3a\). Divide by 3: \(a = \ng 2\).`,
  },
  {
    id: "8.EE.8-07",
    standard: "NC.8.EE.8",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`Which ordered pair is the solution to the system of equations shown below?

\[\begin{aligned} 2x + y &= 4 \\ x - y &= 5 \end{aligned}\]`,
    choices: [md`\((6, 1)\)`, md`\((3, \ng 2)\)`, md`\((2, 0)\)`, md`\((\ng 2, 3)\)`],
    answer: "B",
    explanation: md`Try \((3, \ng 2)\) in both equations. First: \(2(3) + (\ng 2) = 6 - 2 = 4\) ✓. Second: \(3 - (\ng 2) = 3 + 2 = 5\) ✓. Both are true, so it is the solution.`,
    distractorNotes: {
      A: md`This works in \(x - y = 5\) only. In the first equation, \(2(6) + 1 = 13\), not 4.`,
      C: md`This works in \(2x + y = 4\) only. In the second equation, \(2 - 0 = 2\), not 5.`,
      D: md`The numbers are switched. In the first equation, \(2(\ng 2) + 3 = \ng 1\), not 4.`,
    },
  },
  {
    id: "8.EE.8-08",
    standard: "NC.8.EE.8",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`Which graph shows the system of equations below?

\[\begin{aligned} y &= 2x - 3 \\ y &= \ng x + 3 \end{aligned}\]`,
    choices: [
      twoLines(line(2, -3), line(-1, 3), { small: true }),
      twoLines(line(-2, -3), line(1, 3), { small: true }),
      twoLines(line(2, 3), line(-1, -3), { small: true }),
      twoLines(line(-3, 2), line(3, -1), { small: true }),
    ],
    answer: "A",
    explanation: md`The first line crosses the \(y\)-axis at \(\ng 3\) and goes **up** 2 for every 1 to the right. The second crosses the \(y\)-axis at 3 and goes **down** 1 for every 1 to the right. Choice A shows both. The lines cross at \((2, 1)\).`,
    distractorNotes: {
      B: md`The \(y\)-intercepts are right, but the slopes have the wrong signs. The line through \((0, \ng 3)\) should go **up** to the right.`,
      C: md`The slopes are right, but the \(y\)-intercepts have the wrong signs. The line with slope 2 should cross the \(y\)-axis at \(\ng 3\).`,
      D: md`This switches the slope and the \(y\)-intercept in each equation. In \(y = 2x - 3\), the slope is 2 and the \(y\)-intercept is \(\ng 3\).`,
    },
  },
  {
    id: "8.EE.8-09",
    standard: "NC.8.EE.8",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`Lines \(p\) and \(q\) show a system of equations.

${twoLines(line(1, -2, 2), line(-2, 3), { labels: ["p", "q"] })}

Which system of equations do the lines show?`,
    choices: [
      md`\(y = 2x - 2\) and \(y = \ng \tfrac{1}{2}x + 3\)`,
      md`\(y = \ng \tfrac{1}{2}x - 2\) and \(y = 2x + 3\)`,
      md`\(y = \tfrac{1}{2}x + 3\) and \(y = \ng 2x - 2\)`,
      md`\(y = \tfrac{1}{2}x - 2\) and \(y = \ng 2x + 3\)`,
    ],
    answer: "D",
    explanation: md`Line \(p\) crosses the \(y\)-axis at \(\ng 2\) and goes up 1 for every 2 to the right, so it is \(y = \tfrac12x - 2\). Line \(q\) crosses the \(y\)-axis at 3 and goes down 2 for every 1 to the right, so it is \(y = \ng 2x + 3\). Check with the crossing point, \((2, \ng 1)\): \(\tfrac12(2) - 2 = \ng 1\) ✓ and \(\ng 2(2) + 3 = \ng 1\) ✓.`,
    distractorNotes: {
      A: md`These slopes are run over rise. Slope is **rise over run**: line \(p\) goes up 1 and right 2, so its slope is \(\tfrac12\).`,
      B: md`The signs of the slopes are wrong. Line \(p\) goes up to the right, so its slope is positive.`,
      C: md`The \(y\)-intercepts are on the wrong lines. Line \(p\) crosses the \(y\)-axis at \(\ng 2\), not 3.`,
    },
  },
  {
    id: "8.EE.8-10",
    standard: "NC.8.EE.8",
    type: "numeric",
    calculator: true,
    difficulty: 2,
    prompt: md`The two equations shown below are graphed on the same coordinate plane.

\[\begin{aligned} y &= 0.35x + 1.6 \\ y &= \ng 0.4x + 7.9 \end{aligned}\]

What is the \(y\)-coordinate of the point where the lines cross?`,
    answer: "4.54",
    explanation: md`These numbers are hard to read from a graph, so set the expressions for \(y\) equal: \(0.35x + 1.6 = \ng 0.4x + 7.9\). Add \(0.4x\) to both sides: \(0.75x + 1.6 = 7.9\). Subtract 1.6: \(0.75x = 6.3\). Divide by 0.75: \(x = 8.4\).

The question asks for \(y\): \(0.35(8.4) + 1.6 = 2.94 + 1.6 = 4.54\). Check: \(\ng 0.4(8.4) + 7.9 = \ng 3.36 + 7.9 = 4.54\) ✓.`,
  },
  {
    id: "8.EE.8-11",
    standard: "NC.8.EE.8",
    type: "mc",
    calculator: false,
    difficulty: 1,
    prompt: md`Lines \(p\) and \(q\) are parallel. They show a system of equations.

${twoLines(line(1, 3, 2), line(1, -2, 2), { labels: ["p", "q"] })}

How many solutions does the system have?`,
    choices: ["no solutions", "exactly one solution", "exactly two solutions", "infinitely many solutions"],
    answer: "A",
    explanation: md`A solution is a point that is on both lines. Parallel lines never cross, so there is no such point. The system has no solutions.`,
    distractorNotes: {
      B: md`One solution means the lines cross once. Parallel lines never cross, even outside the part of the grid you can see.`,
      C: md`This counts the lines, or the two points where they cross the \(y\)-axis. Count the points that are on **both** lines.`,
      D: md`That happens when the two equations make the **same** line. These are two different lines.`,
    },
  },
  {
    id: "8.EE.8-12",
    standard: "NC.8.EE.8",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`Which system of equations has infinitely many solutions?`,
    choices: [
      md`\(y = 3x - 2\) and \(y = 3x + 2\)`,
      md`\(y = 3x - 2\) and \(y = \ng 3x - 2\)`,
      md`\(y = 3x - 2\) and \(3y = 9x - 6\)`,
      md`\(y = 3x - 2\) and \(2y = 6x - 2\)`,
    ],
    answer: "C",
    explanation: md`Infinitely many solutions means that both equations make the **same line**. In choice C, divide every term of \(3y = 9x - 6\) by 3: \(y = 3x - 2\). That is the same as the first equation.`,
    distractorNotes: {
      A: md`The slopes are the same, but the \(y\)-intercepts are \(\ng 2\) and 2. The lines are parallel, so there are no solutions.`,
      B: md`The \(y\)-intercepts are the same, but the slopes are 3 and \(\ng 3\). The lines cross once, at \((0, \ng 2)\).`,
      D: md`Divide **every** term by 2: \(2y = 6x - 2\) becomes \(y = 3x - 1\). The \(y\)-intercepts are different, so there are no solutions.`,
    },
  },
  {
    id: "8.EE.8-13",
    standard: "NC.8.EE.8",
    type: "numeric",
    calculator: false,
    difficulty: 2,
    prompt: md`The system of equations shown below has no solutions.

\[\begin{aligned} y &= ax + 5 \\ 2y &= 8x - 6 \end{aligned}\]

What number does \(a\) stand for?`,
    answer: "4",
    explanation: md`Divide every term of the second equation by 2: \(y = 4x - 3\). A system with no solutions has parallel lines, so the slopes must be the same: \(a = 4\). The \(y\)-intercepts, 5 and \(\ng 3\), are different, so the lines really are parallel and not the same line.`,
  },
  {
    id: "8.EE.8-14",
    standard: "NC.8.EE.8",
    type: "mc",
    calculator: false,
    difficulty: 3,
    prompt: md`In the system of equations shown below, \(a\) and \(b\) are constants.

\[\begin{aligned} y &= ax + b \\ 3y &= 6x + 12 \end{aligned}\]

For which values of \(a\) and \(b\) does the system have no solutions?`,
    choices: [
      md`\(a = 6\) and \(b = 4\)`,
      md`\(a = 2\) and \(b = 12\)`,
      md`\(a = 2\) and \(b = 4\)`,
      md`\(a = \ng 2\) and \(b = 4\)`,
    ],
    answer: "B",
    explanation: md`Divide every term of the second equation by 3: \(y = 2x + 4\). For no solutions, the lines must be parallel: the **same** slope and **different** \(y\)-intercepts. So \(a\) must be 2, and \(b\) can be anything except 4. Only \(a = 2\) and \(b = 12\) fits.`,
    distractorNotes: {
      A: md`This uses 6 as the slope, but 6 has to be divided by 3 as well. The slopes would be 6 and 2, so the lines would cross once.`,
      C: md`This makes the first equation \(y = 2x + 4\), which is the **same line** as the second. There would be infinitely many solutions.`,
      D: md`Parallel lines have the same slope, not opposite slopes. These lines would cross at \((0, 4)\).`,
    },
  },
  {
    id: "8.EE.8-15",
    standard: "NC.8.EE.8",
    type: "mc",
    calculator: true,
    difficulty: 2,
    prompt: md`A family is choosing between two photographers.

- Ms. Alvarez charges a $118.50 fee plus $42.75 for each hour.
- Mr. Dunn charges a $61.50 fee plus $61.75 for each hour.

For a certain number of hours, the two photographers charge the same total cost. What is that cost?`,
    choices: ["$57.00", "$180.00", "$246.75", "$493.50"],
    answer: "C",
    explanation: md`Let \(h\) be the number of hours. Set the costs equal: \(118.50 + 42.75h = 61.50 + 61.75h\). Subtract \(42.75h\): \(118.50 = 61.50 + 19h\). Subtract 61.50: \(57 = 19h\). So \(h = 3\) hours.

Now find the cost: \(118.50 + 42.75(3) = 118.50 + 128.25 = 246.75\). Check: \(61.50 + 61.75(3) = 61.50 + 185.25 = 246.75\) ✓.`,
    distractorNotes: {
      A: md`This is the difference between the two fees. It is a step toward finding the hours, not the total cost.`,
      B: md`This adds the two fees. Find the number of hours first, then the cost for **one** photographer.`,
      D: md`This is the cost of hiring **both** photographers for 3 hours. Each one costs half of this.`,
    },
  },
  {
    id: "8.EE.8-16",
    standard: "NC.8.EE.8",
    type: "mc",
    calculator: false,
    difficulty: 1,
    prompt: md`Maya and Ben are hiking on the same mountain trail.

- Maya starts at 4,800 feet and goes down 700 feet each hour.
- Ben starts at 1,200 feet and goes up 500 feet each hour.
- Let \(y\) represent the height, in feet, after \(x\) hours.

Which system of equations can be used to find when Maya and Ben are at the same height?`,
    choices: [
      md`\(y = 4{,}800 + 700x\) and \(y = 1{,}200 + 500x\)`,
      md`\(y = 4{,}800 - 700x\) and \(y = 1{,}200 + 500x\)`,
      md`\(y = 4{,}800 + 700x\) and \(y = 1{,}200 - 500x\)`,
      md`\(y = 700 - 4{,}800x\) and \(y = 500 + 1{,}200x\)`,
    ],
    answer: "B",
    explanation: md`The starting height is the number by itself, and the change each hour goes with \(x\). Maya goes **down**, so \(y = 4{,}800 - 700x\). Ben goes **up**, so \(y = 1{,}200 + 500x\). (They are both at 2,700 feet after 3 hours.)`,
    distractorNotes: {
      A: md`Maya is going down, so her height gets smaller. Subtract \(700x\).`,
      C: md`The signs are switched. Maya goes down (subtract) and Ben goes up (add).`,
      D: md`This switches the starting heights and the hourly changes. The change **each hour** is multiplied by \(x\).`,
    },
  },
  {
    id: "8.EE.8-17",
    standard: "NC.8.EE.8",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`A city pool has two plans. The graph shows the total cost of each plan for one month.

${twoAmounts({ x: 8, y: 72, step: [1, 6], labelEvery: [1, 12], xLabel: "Number of visits", yLabel: "Total cost (dollars)", a: ["Plan A", 24, 3], b: ["Plan B", 0, 9] })}

For which numbers of visits does Plan A cost less than Plan B?`,
    choices: ["fewer than 4 visits", "exactly 4 visits", "more than 36 visits", "more than 4 visits"],
    answer: "D",
    explanation: md`The lines cross at \((4, 36)\), so the plans cost the same for 4 visits. To the right of that point, the line for Plan A is **lower**, so Plan A costs less for more than 4 visits. For example, 6 visits cost \(24 + 3(6) = 42\) dollars with Plan A and \(9(6) = 54\) dollars with Plan B.`,
    distractorNotes: {
      A: md`To the left of the crossing point, Plan A's line is **higher**, so Plan A costs more there.`,
      B: md`At exactly 4 visits, the two plans cost the same.`,
      C: md`36 is the cost, in dollars, where the lines cross. The number of visits is on the \(x\)-axis.`,
    },
  },
  {
    id: "8.EE.8-18",
    standard: "NC.8.EE.8",
    type: "numeric",
    calculator: true,
    difficulty: 2,
    prompt: md`Two taxi companies charge for each ride.

- City Cab charges a $3.75 fee plus $1.85 for each mile.
- Green Cab charges a $6.15 fee plus $1.45 for each mile.

How many miles long is a ride that costs the same with both companies?`,
    unit: "miles",
    answer: "6",
    explanation: md`Let \(m\) be the number of miles. Set the costs equal: \(3.75 + 1.85m = 6.15 + 1.45m\). Subtract \(1.45m\): \(3.75 + 0.40m = 6.15\). Subtract 3.75: \(0.40m = 2.40\). Divide by 0.40: \(m = 6\). Check: both rides cost $14.85.`,
  },
  {
    id: "8.EE.8-19",
    standard: "NC.8.EE.8",
    type: "numeric",
    calculator: true,
    difficulty: 2,
    prompt: md`The science club is selling smoothies at a fair.

- The club spends $64.80 to rent a blender and a table.
- It also spends $0.85 on ingredients for each smoothie.
- It sells each smoothie for $3.25.

How many smoothies does the club need to sell so that the money it takes in equals the money it spends?`,
    unit: "smoothies",
    answer: "27",
    explanation: md`Let \(s\) be the number of smoothies. The club spends \(64.80 + 0.85s\) and takes in \(3.25s\). Set them equal: \(64.80 + 0.85s = 3.25s\). Subtract \(0.85s\): \(64.80 = 2.40s\). Divide by 2.40: \(s = 27\). Check: \(3.25(27) = 87.75\) and \(64.80 + 0.85(27) = 87.75\) ✓.`,
  },
  {
    id: "8.EE.8-20",
    standard: "NC.8.EE.8",
    type: "numeric",
    calculator: false,
    difficulty: 3,
    prompt: md`Two phones are playing videos. Each phone's battery level goes down at a constant rate.

The table shows the battery level of Phone A.

| Time (hours) | Battery level (percent) |
|---|---|
| 1 | 93 |
| 2 | 86 |
| 3 | 79 |

Phone B starts at 82 percent and loses 4 percentage points each hour.

What will the battery level be, in percent, when both phones have the same level?`,
    unit: "percent",
    answer: "58",
    explanation: md`**Phone A:** the table goes down 7 each hour. One hour before 93, the level was \(93 + 7 = 100\). So the level is \(y = 100 - 7x\) after \(x\) hours.

**Phone B:** \(y = 82 - 4x\).

Set them equal: \(100 - 7x = 82 - 4x\). Add \(7x\) to both sides: \(100 = 82 + 3x\). Subtract 82: \(18 = 3x\). So \(x = 6\) hours.

The question asks for the battery level: \(100 - 7(6) = 58\) percent. Check: \(82 - 4(6) = 58\) ✓.`,
  },
];
