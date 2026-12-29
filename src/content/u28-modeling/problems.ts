import type { Problem } from "../../engine/types";
import { fig } from "../../visuals/figure";
import type { PlaneSpec, XY } from "../../visuals/types";
import { md } from "../helpers";
import { describePath, sketch } from "./graphs";

/** Money graph for choices: weeks across, dollars up. */
const moneyGraph = (a: XY, b: XY) =>
  fig({
    kind: "plane", small: true, x: [0, 6], y: [0, 80], step: [1, 8], labelEvery: [1, 16], xLabel: "Weeks", yLabel: "Dollars",
    paths: [{ points: [a, b] }], alt: `A straight line from (${a.join(", ")}) to (${b.join(", ")}).`,
  });

/** Small numbered first-quadrant graph of a function, for choices. */
const functionGraph = (points: XY[], smooth: boolean, alt: string) =>
  fig({ kind: "plane", small: true, x: [0, 8], y: [0, 8], paths: [{ points, smooth }], alt });

const FROM_HOME = "Distance from home";
const speedGraph = (points: XY[]) => sketch(points, "Speed");
const waterGraph = (points: XY[]) => sketch(points, "Amount of water");
const heightGraph = (points: XY[]) => sketch(points, "Height of water");
const curve = (points: XY[], alt: string) =>
  sketch(points, "Temperature", { paths: [{ points, smooth: true }], alt });

const timeGraph = (spec: Pick<PlaneSpec, "x" | "y" | "step" | "xLabel" | "yLabel"> & { labelEvery?: PlaneSpec["labelEvery"] }, points: XY[]) =>
  fig({
    kind: "plane", ...spec, paths: [{ points }], points: points.filter(([x]) => x !== 0).map((at) => ({ at })), // a dot on the axis would cover its number
    alt: `Straight pieces connect these points in order: ${points.map((p) => `(${p.join(", ")})`).join(", ").replace(/-/g, "⁻")}.`,
  });

/** NC.8.F.4: construct and interpret linear functions to model relationships. */
const f4: Problem[] = [
  {
    id: "8.F.4-01", standard: "NC.8.F.4", type: "mc", calculator: false, difficulty: 1,
    prompt: md`A block of ice is 24 centimeters tall. As it melts, its height goes down 3 centimeters every hour. Which function gives the height, \(h\), in centimeters, of the ice after \(t\) hours?`,
    choices: [md`\(h = 24 + 3t\)`, md`\(h = 24 - 3t\)`, md`\(h = 3t - 24\)`, md`\(h = 3 - 24t\)`],
    answer: "B",
    explanation: md`The starting value is 24. The height goes **down** 3 every hour, so the rate is \(\ng 3\). Start with 24 and subtract 3 for each hour: \(h = 24 - 3t\).`,
    distractorNotes: {
      A: md`This height goes up. Melting ice gets shorter, so subtract.`,
      C: md`This subtracts in the wrong order. Start with 24 and take \(3t\) away.`,
      D: md`This swaps the two numbers. 24 is the starting height, and 3 is the change each hour.`,
    },
  },
  {
    id: "8.F.4-02", standard: "NC.8.F.4", type: "numeric", calculator: true, difficulty: 1,
    prompt: md`A pool has 162.5 gallons of water in it. A hose adds 11.8 gallons of water every minute. How many gallons of water are in the pool after 15 minutes?`,
    unit: "gallons",
    answer: "339.5",
    explanation: md`The function is \(w = 11.8m + 162.5\). Put in \(m = 15\): \(11.8 \times 15 = 177\), and \(177 + 162.5 = 339.5\) gallons.`,
  },
  {
    id: "8.F.4-03", standard: "NC.8.F.4", type: "mc", calculator: false, difficulty: 2,
    prompt: md`A vine is 8 inches long. It grows 3 inches every 2 weeks at a constant rate. Which function gives the length, \(L\), in inches, of the vine after \(w\) weeks?`,
    choices: [md`\(L = 8w + 1.5\)`, md`\(L = 3w + 8\)`, md`\(L = \tfrac{2}{3}w + 8\)`, md`\(L = 1.5w + 8\)`],
    answer: "D",
    explanation: md`The slope is the change for **one** week: \(3 \div 2 = 1.5\) inches. The starting value is 8. So \(L = 1.5w + 8\).`,
    distractorNotes: {
      A: md`The rate is right, but the numbers are swapped. The vine starts at 8 inches, so 8 is added once.`,
      B: md`The vine grows 3 inches in **2** weeks. Divide to find the change for one week.`,
      C: md`This divides the wrong way. Inches per week is \(3 \div 2\), not \(2 \div 3\).`,
    },
  },
  {
    id: "8.F.4-04", standard: "NC.8.F.4", type: "numeric", calculator: true, difficulty: 2,
    prompt: md`A swim club has these costs.

- A sign-up fee of $45.50 is paid once.
- Each month costs $28.75.

What is the total cost, in dollars, of joining the club and swimming for 7 months?`,
    unit: "dollars",
    answer: "246.75",
    explanation: md`The function is \(c = 28.75m + 45.50\). For 7 months: \(28.75 \times 7 = 201.25\), and \(201.25 + 45.50 = 246.75\).`,
  },
  {
    id: "8.F.4-05", standard: "NC.8.F.4", type: "mc", calculator: false, difficulty: 2,
    prompt: md`Which situation can be modeled by the function \(y = 40 - 5x\)?`,
    choices: [
      md`A jar has 40 ounces of honey. A baker uses 5 ounces each day. \(y\) is the number of ounces ***left*** after \(x\) days.`,
      md`A jar has 40 ounces of honey. A baker uses 5 ounces each day. \(y\) is the number of ounces ***used*** after \(x\) days.`,
      md`A jar has 40 ounces of honey. A baker adds 5 ounces each day. \(y\) is the number of ounces in the jar after \(x\) days.`,
      md`A jar has 5 ounces of honey. A baker adds 40 ounces each day. \(y\) is the number of ounces in the jar after \(x\) days.`,
    ],
    answer: "A",
    explanation: md`In \(y = 40 - 5x\), the value starts at 40 and goes down 5 each time \(x\) goes up by 1. That fits the honey **left** in a jar that starts with 40 ounces and loses 5 each day.`,
    distractorNotes: {
      B: md`The amount **used** starts at 0 and goes up. That is \(y = 5x\).`,
      C: md`Adding honey makes the amount go up. That is \(y = 40 + 5x\).`,
      D: md`This swaps the starting value and the rate, and it goes up. That is \(y = 5 + 40x\).`,
    },
  },
  {
    id: "8.F.4-06", standard: "NC.8.F.4", type: "numeric", calculator: true, difficulty: 2,
    prompt: md`Amara has a gift card worth $62.40. She uses it only to buy smoothies that cost $4.35 each. How many smoothies has she bought when the card has $14.55 left?`,
    unit: "smoothies",
    answer: "11",
    explanation: md`The amount left after \(s\) smoothies is \(62.40 - 4.35s\). She has spent \(62.40 - 14.55 = 47.85\) dollars. Then \(47.85 \div 4.35 = 11\) smoothies.`,
  },
  {
    id: "8.F.4-07", standard: "NC.8.F.4", type: "mc", calculator: false, difficulty: 2,
    prompt: md`The function \(P = 88 - 11h\) gives the charge, \(P\), in percent, of a tablet's battery after it has been used for \(h\) hours. What is the meaning of the slope of the function?`,
    choices: [
      md`The battery has a charge of 11% before the tablet is used.`,
      md`The battery has a charge of 88% before the tablet is used.`,
      md`The charge goes down 11 percentage points for each hour of use.`,
      md`The charge goes down 88 percentage points for each hour of use.`,
    ],
    answer: "C",
    explanation: md`The slope is the number that multiplies \(h\), which is \(\ng 11\). The charge changes by \(\ng 11\) for each hour, so it goes **down** 11 percentage points every hour.`,
    distractorNotes: {
      A: md`11 is the right number, but it tells about the change each hour, not the start.`,
      B: md`This is the meaning of the **y-intercept**, the value when \(h = 0\).`,
      D: md`88 is the starting charge. The slope is the number that multiplies \(h\).`,
    },
  },
  {
    id: "8.F.4-08", standard: "NC.8.F.4", type: "mc", calculator: false, difficulty: 1,
    prompt: md`Rowan sets up a workspace and then makes bracelets. The function \(T = 6n + 15\) gives the total time, \(T\), in minutes, to set up and make \(n\) bracelets. What is the meaning of the y-intercept of the function?`,
    choices: [
      md`It takes 6 minutes to make each bracelet.`,
      md`It takes 15 minutes to make each bracelet.`,
      md`It takes 6 minutes to set up before the first bracelet.`,
      md`It takes 15 minutes to set up before the first bracelet.`,
    ],
    answer: "D",
    explanation: md`The y-intercept is the value when \(n = 0\): \(T = 6(0) + 15 = 15\). Before Rowan makes any bracelets, 15 minutes have gone by, and that is the setup time.`,
    distractorNotes: {
      A: md`This is the meaning of the **slope**, the number that multiplies \(n\).`,
      B: md`15 is added only once, so it isn't the time for each bracelet.`,
      C: md`This is the right idea with the wrong number. 6 is the slope.`,
    },
  },
  {
    id: "8.F.4-09", standard: "NC.8.F.4", type: "numeric", calculator: false, difficulty: 1,
    prompt: md`The graph shows the amount of water in a fish tank as it is filled.

${fig({
  kind: "plane", x: [0, 8], y: [0, 80], step: [1, 10], xLabel: "Time (minutes)", yLabel: "Water (liters)",
  lines: [{ through: [[0, 20], [4, 50]], ray: true }], points: [{ at: [0, 20] }, { at: [4, 50] }],
  alt: "A straight line that starts at (0, 20) and goes through (4, 50).",
})}

What is the rate of change, in liters per minute?`,
    unit: "liters per minute",
    answer: "7.5",
    explanation: md`Use the two marked points, (0, 20) and (4, 50). The water goes up \(50 - 20 = 30\) liters in 4 minutes. The rate is \(30 \div 4 = 7.5\) liters per minute.`,
  },
  {
    id: "8.F.4-10", standard: "NC.8.F.4", type: "mc", calculator: false, difficulty: 2,
    prompt: md`The graph shows the total cost to paint pottery at a studio.

${fig({
  kind: "plane", x: [0, 6], y: [0, 48], step: [1, 6], xLabel: "Pieces painted", yLabel: "Total cost (dollars)",
  lines: [{ through: [[0, 12], [3, 30]], ray: true }], points: [{ at: [0, 12], label: "(0, 12)", dir: "se" }],
  alt: "A straight line that starts at (0, 12) and goes through (3, 30). The point (0, 12) is labeled.",
})}

What does the point (0, 12) mean?`,
    choices: [
      md`The studio charges $12 before any pieces are painted.`,
      md`The studio charges $12 for each piece that is painted.`,
      md`The total cost to paint 1 piece is $12.`,
      md`The total cost to paint 12 pieces is $0.`,
    ],
    answer: "A",
    explanation: md`In (0, 12), the 0 is the number of pieces and the 12 is the cost. So the cost is $12 when 0 pieces have been painted. It is a fee that every customer pays.`,
    distractorNotes: {
      B: md`The cost for each piece is the **slope**. The line goes up \(30 - 12 = 18\) dollars for 3 pieces, which is $6 per piece.`,
      C: md`The first number in the point is 0, not 1. One piece costs $18 in all.`,
      D: md`This swaps the coordinates. The number of pieces comes first.`,
    },
  },
  {
    id: "8.F.4-11", standard: "NC.8.F.4", type: "mc", calculator: false, difficulty: 2,
    prompt: md`Ty has $40. He spends $8 of the money each week. Which graph shows the amount of money Ty has ***left***?`,
    choices: [moneyGraph([0, 0], [5, 40]), moneyGraph([0, 40], [5, 80]), moneyGraph([0, 40], [5, 0]), moneyGraph([0, 40], [6, 16])],
    answer: "C",
    explanation: md`Ty starts with $40, so the graph starts at (0, 40). He has $8 less each week: 32, 24, 16, 8, 0. The money is gone after 5 weeks, so the line reaches (5, 0).`,
    distractorNotes: {
      A: md`This shows the money he has **spent**, which starts at 0 and goes up.`,
      B: md`This adds $8 each week. He is spending, so the line should go down.`,
      D: md`This line goes down $8 every **2** weeks: from 40 at week 0 to 32 at week 2. Check the numbers on both axes.`,
    },
  },
  {
    id: "8.F.4-12", standard: "NC.8.F.4", type: "mc", calculator: false, difficulty: 2,
    prompt: md`The graph shows the depth of the snow on a field as it melts.

${fig({
  kind: "plane", x: [0, 8], y: [0, 21], step: [1, 3], xLabel: "Time (days)", yLabel: "Depth of snow (inches)",
  paths: [{ points: [[0, 18], [6, 0]] }], points: [{ at: [0, 18] }, { at: [6, 0] }], alt: "A straight line from (0, 18) down to (6, 0).",
})}

Which function gives the depth, \(s\), in inches, of the snow after \(d\) days?`,
    choices: [md`\(s = 18 - 6d\)`, md`\(s = 18 - 3d\)`, md`\(s = 18 + 3d\)`, md`\(s = 6 - 18d\)`],
    answer: "B",
    explanation: md`The line starts at 18, so the starting value is 18. The depth goes down 18 inches in 6 days, and \(18 \div 6 = 3\) inches each day. So \(s = 18 - 3d\).`,
    distractorNotes: {
      A: md`6 is the number of days until the snow is gone, not the inches lost each day. Divide 18 by 6.`,
      C: md`The line goes **down** from left to right, so the slope is negative.`,
      D: md`This uses the places where the line meets the axes as the two numbers, in the wrong order. Find the slope from the change between the points.`,
    },
  },
  {
    id: "8.F.4-13", standard: "NC.8.F.4", type: "mc", calculator: false, difficulty: 3,
    prompt: md`A family drives to the beach at a constant speed. The function \(d = 240 - 60t\) gives the distance, \(d\), in miles, that they have ***left*** to drive after \(t\) hours. Which statement is true?`,
    choices: [
      md`The family starts the trip 60 miles from the beach.`,
      md`The family gets to the beach after 4 hours.`,
      md`The family has driven 60 miles after 3 hours.`,
      md`The distance left to drive goes up 60 miles each hour.`,
    ],
    answer: "B",
    explanation: md`The family is at the beach when the distance left is 0. After 4 hours, \(d = 240 - 60(4) = 240 - 240 = 0\). So they get there after 4 hours.`,
    distractorNotes: {
      A: md`At \(t = 0\), \(d = 240\). They start 240 miles away. 60 is the number of miles they drive each hour.`,
      C: md`After 3 hours, \(d = 240 - 180 = 60\). That is the distance **left**. They have driven 180 miles.`,
      D: md`The slope is \(\ng 60\), so the distance left goes **down** 60 miles each hour.`,
    },
  },
  {
    id: "8.F.4-14", standard: "NC.8.F.4", type: "numeric", calculator: false, difficulty: 1,
    prompt: md`The table shows some values of a linear function.

| \(x\) | \(y\) |
|---|---|
| 3 | 11 |
| 5 | 16 |
| 9 | 26 |

What is the slope of the function?`,
    answer: "2.5",
    explanation: md`Divide the change in \(y\) by the change in \(x\): \(\dfrac{16 - 11}{5 - 3} = \dfrac{5}{2} = 2.5\). Check with the last two rows: \(\dfrac{26 - 16}{9 - 5} = \dfrac{10}{4} = 2.5\).`,
  },
  {
    id: "8.F.4-15", standard: "NC.8.F.4", type: "numeric", calculator: false, difficulty: 1,
    prompt: md`The table shows some values of a linear function. The rows are not in order.

| \(x\) | \(y\) |
|---|---|
| 2 | 9 |
| 8 | ⁻9 |
| 3 | 6 |
| 6 | ⁻3 |

What is the y-intercept of the function?`,
    answer: "15",
    explanation: md`From \(x = 2\) to \(x = 3\), \(y\) goes from 9 to 6, so the slope is \(\ng 3\). Put the point (2, 9) into \(y = mx + b\): \(9 = \ng 3(2) + b\), so \(9 = \ng 6 + b\) and \(b = 15\).`,
  },
  {
    id: "8.F.4-16", standard: "NC.8.F.4", type: "numeric", calculator: true, difficulty: 2,
    prompt: md`A restaurant charges the same price for every pizza. It also adds one delivery fee to each order, no matter how many pizzas are in it. Here are three orders.

| Pizzas ordered | Amount charged |
|---|---|
| 2 | $29.25 |
| 4 | $54.25 |
| 7 | $91.75 |

How much is the delivery fee, in dollars?`,
    unit: "dollars",
    answer: "4.25",
    explanation: md`From 2 to 4 pizzas, the cost goes up \(54.25 - 29.25 = 25\) dollars, so each pizza costs \(25 \div 2 = 12.50\) dollars. Two pizzas cost \(2 \times 12.50 = 25\) dollars. The rest is the fee: \(29.25 - 25 = 4.25\) dollars.`,
  },
  {
    id: "8.F.4-17", standard: "NC.8.F.4", type: "mc", calculator: true, difficulty: 2,
    prompt: md`A hot-air balloon is rising at a constant rate.

- 4 minutes after a timer is started, the balloon is 132 feet high.
- 9 minutes after the timer is started, the balloon is 200 feet high.

Which function gives the height, \(h\), in feet, of the balloon \(m\) minutes after the timer is started?`,
    choices: [md`\(h = 13.6m + 77.6\)`, md`\(h = 13.6m + 132\)`, md`\(h = 17m + 64\)`, md`\(h = 77.6m + 13.6\)`],
    answer: "A",
    explanation: md`The balloon rises \(200 - 132 = 68\) feet in \(9 - 4 = 5\) minutes, so the slope is \(68 \div 5 = 13.6\). Put (4, 132) into \(h = 13.6m + b\): \(132 = 54.4 + b\), so \(b = 77.6\). The function is \(h = 13.6m + 77.6\).`,
    distractorNotes: {
      B: md`132 is the height at 4 minutes, not at 0 minutes. Work back to \(m = 0\).`,
      C: md`This divides 68 by 4. The time between the two heights is \(9 - 4 = 5\) minutes.`,
      D: md`This swaps the slope and the starting height.`,
    },
  },
  {
    id: "8.F.4-18", standard: "NC.8.F.4", type: "numeric", calculator: true, difficulty: 2,
    prompt: md`From noon to 5 p.m. one day, the temperature fell at a constant rate. At 2 p.m. it was 61.4°F. At 5 p.m. it was 50.9°F. What was the temperature, in degrees Fahrenheit, at noon?`,
    unit: "°F",
    answer: "68.4",
    explanation: md`The temperature fell \(61.4 - 50.9 = 10.5\) degrees in 3 hours, which is \(10.5 \div 3 = 3.5\) degrees each hour. Noon is 2 hours before 2 p.m., so it was \(2 \times 3.5 = 7\) degrees warmer: \(61.4 + 7 = 68.4\).`,
  },
  {
    id: "8.F.4-19", standard: "NC.8.F.4", type: "mc", calculator: false, difficulty: 2,
    prompt: md`Priya had some money and then saved the same amount each week. The table shows how much money she had.

| Weeks | Money |
|---|---|
| 1 | $62 |
| 3 | $96 |
| 6 | $147 |

Which statement is true?`,
    choices: [
      md`Priya started with $17 and saved $45 each week.`,
      md`Priya started with $28 and saved $34 each week.`,
      md`Priya started with $45 and saved $17 each week.`,
      md`Priya started with $62 and saved $17 each week.`,
    ],
    answer: "C",
    explanation: md`From week 1 to week 3, the money goes up \(96 - 62 = 34\) dollars in 2 weeks. That is $17 each week. One week before week 1, she had \(62 - 17 = 45\) dollars. So she started with $45 and saved $17 each week.`,
    distractorNotes: {
      A: md`The two numbers are right, but they're swapped. The amount that repeats is $17.`,
      B: md`$34 is the change over **2** weeks, from week 1 to week 3. Divide by 2.`,
      D: md`$62 is what she had after 1 week. Go back one more week to find the start.`,
    },
  },
  {
    id: "8.F.4-20", standard: "NC.8.F.4", type: "numeric", calculator: true, difficulty: 3,
    prompt: md`A copier takes the same amount of time to warm up before every job. After that, it prints at a constant rate.

- A job with 120 pages takes 95 seconds in all.
- A job with 300 pages takes 207.5 seconds in all.

How many seconds in all does a job with 500 pages take?`,
    unit: "seconds",
    answer: "332.5",
    explanation: md`The extra \(300 - 120 = 180\) pages take \(207.5 - 95 = 112.5\) seconds, so each page takes \(112.5 \div 180 = 0.625\) second. Then 120 pages take \(120 \times 0.625 = 75\) seconds, and the warm-up takes \(95 - 75 = 20\) seconds. For 500 pages: \(500 \times 0.625 + 20 = 312.5 + 20 = 332.5\) seconds.`,
  },
];

/** NC.8.F.5: describe and sketch the features of a relationship from its graph. */
const shapes = ["Increasing and linear", "Increasing and nonlinear", "Decreasing and linear", "Decreasing and nonlinear"];
const letters: [string, XY, "n" | "e" | "se" | "nw" | "ne"][] = [["K", [0, 1], "se"], ["L", [2, 5], "nw"], ["M", [5, 7], "n"], ["N", [7, 7], "ne"], ["P", [10, 2], "n"]];

const f5: Problem[] = [
  {
    id: "8.F.5-01", standard: "NC.8.F.5", type: "mc", calculator: false, difficulty: 1,
    prompt: md`The graph shows the speed of a boat over time.

${fig({
  kind: "plane", noNumbers: true, x: [0, 10], y: [0, 9], xLabel: "Time", yLabel: "Speed", paths: [{ points: letters.map(([, at]) => at) }],
  points: letters.map(([label, at, dir]) => ({ at, label, dir })),
  alt: `Straight pieces connect points K, L, M, N and P. From left to right, the graph ${describePath(letters.map(([, at]) => at))}.`,
})}

Between which two points is the speed ***constant***?`,
    choices: [md`Between K and L`, md`Between L and M`, md`Between M and N`, md`Between N and P`],
    answer: "C",
    explanation: md`**Constant** means staying the same. The graph is level between M and N, so the speed doesn't change there.`,
    distractorNotes: {
      A: md`The graph goes up between K and L, so the speed is increasing.`,
      B: md`The graph goes up between L and M. It's less steep than before, but the speed is still increasing.`,
      D: md`The graph goes down between N and P, so the speed is decreasing.`,
    },
  },
  {
    id: "8.F.5-02", standard: "NC.8.F.5", type: "mc", calculator: false, difficulty: 1,
    prompt: md`Which graph shows a function that is increasing and ***nonlinear***?`,
    choices: [
      functionGraph([[0, 7], [8, 1]], false, "A straight line from (0, 7) down to (8, 1)."),
      functionGraph([[0, 1], [8, 7]], false, "A straight line from (0, 1) up to (8, 7)."),
      functionGraph([[0, 8], [2, 4.5], [4, 2], [6, 0.5], [8, 0]], true, "A curve that goes from (0, 8) down through (4, 2) to (8, 0)."),
      functionGraph([[0, 0], [2, 0.5], [4, 2], [6, 4.5], [8, 8]], true, "A curve that goes from (0, 0) up through (4, 2) to (8, 8)."),
    ],
    answer: "D",
    explanation: md`**Increasing** means the graph goes up from left to right. **Nonlinear** means it isn't a straight line. Only the curve that goes up is both.`,
    distractorNotes: {
      A: md`This is a straight line, so it's linear. It also goes down from left to right.`,
      B: md`This function is increasing, but it's a straight line, so it's linear.`,
      C: md`This function is nonlinear, but it goes down from left to right, so it's decreasing.`,
    },
  },
  {
    id: "8.F.5-03", standard: "NC.8.F.5", type: "mc", calculator: false, difficulty: 1,
    prompt: md`Which choice describes the function shown in the graph?

${fig({
  kind: "plane", x: [0, 8], y: [0, 8], paths: [{ points: [[0, 8], [1, 5.6], [2, 4], [4, 2], [6, 1], [8, 0.5]], smooth: true }],
  alt: "A curve that starts at (0, 8), passes through (2, 4), (4, 2) and (6, 1), and gets flatter toward (8, 0.5).",
})}`,
    choices: shapes,
    answer: "D",
    explanation: md`From left to right, the graph goes down, so the function is **decreasing**. It curves instead of making a straight line, so it is **nonlinear**.`,
    distractorNotes: {
      A: md`Read from left to right. The graph goes down, and it isn't straight.`,
      B: md`It is nonlinear, but the graph goes **down** from left to right.`,
      C: md`It is decreasing, but a linear function has a straight graph. This one curves.`,
    },
  },
  {
    id: "8.F.5-04", standard: "NC.8.F.5", type: "numeric", calculator: false, difficulty: 1,
    prompt: md`Elena biked from home to the library. She stayed for a while and then biked home. The graph shows her distance from home.

${timeGraph({ x: [0, 60], y: [0, 6], step: [5, 1], labelEvery: [10, 1], xLabel: "Time (minutes)", yLabel: "Distance from home (miles)" }, [[0, 0], [15, 3], [40, 3], [60, 0]])}

For how many minutes was Elena at the library?`,
    unit: "minutes",
    answer: "25",
    explanation: md`While Elena was at the library, her distance from home didn't change, so the graph is level. It is level from 15 minutes to 40 minutes: \(40 - 15 = 25\) minutes.`,
  },
  {
    id: "8.F.5-05", standard: "NC.8.F.5", type: "mc", calculator: false, difficulty: 2,
    prompt: md`The graph shows the distance Rosa hiked on a trail.

${timeGraph({ x: [0, 8], y: [0, 14], step: [1, 1], labelEvery: [1, 2], xLabel: "Time (hours)", yLabel: "Distance hiked (miles)" }, [[0, 0], [2, 4], [3, 4], [6, 7], [8, 13]])}

During which time was Rosa hiking the ***fastest***?`,
    choices: [md`From 0 to 2 hours`, md`From 2 to 3 hours`, md`From 3 to 6 hours`, md`From 6 to 8 hours`],
    answer: "D",
    explanation: md`She was fastest where the graph is steepest. Compare the speeds: \(4 \div 2 = 2\) miles per hour, then 0, then \(3 \div 3 = 1\) mile per hour, then \(6 \div 2 = 3\) miles per hour. The fastest was from 6 to 8 hours.`,
    distractorNotes: {
      A: md`Her speed here was \(4 \div 2 = 2\) miles per hour. She was faster later.`,
      B: md`The graph is level here, so she wasn't moving.`,
      C: md`This is the longest piece, but not the steepest. Her speed was \(3 \div 3 = 1\) mile per hour.`,
    },
  },
  {
    id: "8.F.5-06", standard: "NC.8.F.5", type: "mc", calculator: false, difficulty: 2,
    prompt: md`The graph shows a function.

${timeGraph({ x: [-6, 6], y: [-6, 6] }, [[-6, 2], [-3, 5], [1, -3], [4, -3], [6, 1]])}

For which values of \(x\) is the function ***decreasing***?`,
    choices: [md`From \(x = \ng 6\) to \(x = \ng 3\)`, md`From \(x = \ng 3\) to \(x = 1\)`, md`From \(x = 1\) to \(x = 4\)`, md`From \(x = 4\) to \(x = 6\)`],
    answer: "B",
    explanation: md`Read from left to right. The graph goes down from (⁻3, 5) to (1, ⁻3). So the function is decreasing from \(x = \ng 3\) to \(x = 1\).`,
    distractorNotes: {
      A: md`The \(x\)-values are negative here, but the graph goes **up** from left to right.`,
      C: md`The \(y\)-value is negative here, but it stays at \(\ng 3\). The function is constant.`,
      D: md`The graph goes up from left to right here, so the function is increasing, even though part of it is below the \(x\)-axis.`,
    },
  },
  {
    id: "8.F.5-07", standard: "NC.8.F.5", type: "mc", calculator: false, difficulty: 2,
    prompt: md`The graph shows the amount of water in a rain barrel.

${timeGraph({ x: [0, 10], y: [0, 50], step: [1, 5], labelEvery: [1, 10], xLabel: "Time (hours)", yLabel: "Water (gallons)" }, [[0, 10], [3, 40], [6, 40], [8, 0]])}

Which statement is true?`,
    choices: [
      md`The barrel was empty at 0 hours.`,
      md`The amount of water went up for the first 6 hours.`,
      md`The amount of water went down faster than it went up.`,
      md`The barrel lost water from 3 hours to 6 hours.`,
    ],
    answer: "C",
    explanation: md`The water went up 30 gallons in 3 hours, or 10 gallons per hour. It went down 40 gallons in 2 hours, or 20 gallons per hour. So it went down faster. The graph is also steeper there.`,
    distractorNotes: {
      A: md`The graph starts at (0, 10), so there were 10 gallons in the barrel at 0 hours.`,
      B: md`The amount went up only until 3 hours. Then it stayed at 40 gallons.`,
      D: md`The graph is level from 3 to 6 hours, so the amount stayed the same.`,
    },
  },
  {
    id: "8.F.5-08", standard: "NC.8.F.5", type: "numeric", calculator: false, difficulty: 2,
    prompt: md`The graph shows the temperature in a desert town over 12 hours.

${timeGraph({ x: [0, 12], y: [0, 60], step: [1, 5], labelEvery: [1, 10], xLabel: "Time (hours)", yLabel: "Temperature (°F)" }, [[0, 30], [3, 45], [5, 45], [8, 35], [12, 55]])}

For how many hours, in all, was the temperature ***increasing***?`,
    unit: "hours",
    answer: "7",
    explanation: md`The temperature is increasing where the graph goes up from left to right. That happens from 0 to 3 hours (3 hours) and from 8 to 12 hours (4 hours). In all, that's \(3 + 4 = 7\) hours.`,
  },
  {
    id: "8.F.5-09", standard: "NC.8.F.5", type: "mc", calculator: false, difficulty: 2,
    prompt: md`The table shows some values of a function.

| \(x\) | \(y\) |
|---|---|
| 1 | 3 |
| 2 | 6 |
| 3 | 12 |
| 4 | 24 |

Which choice describes the function for these values?`,
    choices: shapes,
    answer: "B",
    explanation: md`As \(x\) goes up, \(y\) goes up, so the function is **increasing**. The changes in \(y\) are 3, 6 and 12. They aren't the same for each step of 1 in \(x\), so the function is **nonlinear**.`,
    distractorNotes: {
      A: md`A linear function adds the same amount each time. Here the changes are 3, 6 and 12.`,
      C: md`The \(y\)-values go up, not down. They also don't change by the same amount each time.`,
      D: md`It is nonlinear, but the \(y\)-values go **up** as \(x\) goes up.`,
    },
  },
  {
    id: "8.F.5-10", standard: "NC.8.F.5", type: "mc", calculator: false, difficulty: 2,
    prompt: md`Which choice describes the graph from left to right?

${fig({
  kind: "plane", noNumbers: true, x: [0, 10], y: [0, 8],
  paths: [{ points: [[0, 7], [3, 2], [6, 2]] }, { points: [[6, 2], [7, 2.4], [8, 3.5], [9, 5.2], [10, 7.6]], smooth: true }],
  alt: "First a straight piece goes down. Next is a level piece. Last is a curve that goes up and gets steeper.",
})}`,
    choices: [
      md`Increasing and nonlinear, then constant, then decreasing and linear`,
      md`Decreasing and linear, then constant, then increasing and linear`,
      md`Decreasing and nonlinear, then constant, then increasing and linear`,
      md`Decreasing and linear, then constant, then increasing and nonlinear`,
    ],
    answer: "D",
    explanation: md`The first piece is straight and goes down: decreasing and linear. The middle piece is level: constant. The last piece goes up along a curve: increasing and nonlinear.`,
    distractorNotes: {
      A: md`This lists the pieces from last to first. Start at the left side of the graph.`,
      B: md`The last piece is a curve, so it isn't linear.`,
      C: md`This switches linear and nonlinear. The first piece is straight, and the last one curves.`,
    },
  },
  {
    id: "8.F.5-11", standard: "NC.8.F.5", type: "mc", calculator: false, difficulty: 2,
    prompt: md`Jada walked from home to a bus stop at a steady speed. She waited for the bus. Then the bus took her farther from home, to her school, at a faster steady speed. Which graph ***best*** shows Jada's trip?`,
    choices: [
      sketch([[0, 0], [3, 2], [5, 2], [9, 8]], FROM_HOME),
      sketch([[0, 0], [3, 2], [5, 0], [9, 8]], FROM_HOME),
      sketch([[0, 0], [3, 6], [5, 6], [9, 8]], FROM_HOME),
      sketch([[0, 0], [4, 2], [9, 8]], FROM_HOME),
    ],
    answer: "A",
    explanation: md`Walking is slow, so the graph goes up gently. While she waits, her distance from home stays the same, so it is level. The bus is faster, so the last piece goes up more steeply.`,
    distractorNotes: {
      B: md`This graph goes back down to 0 while she waits. That would mean she went home.`,
      C: md`This has the walk steeper than the bus ride. The faster part should be steeper.`,
      D: md`This has no level piece, so it leaves out the time she waited.`,
    },
  },
  {
    id: "8.F.5-12", standard: "NC.8.F.5", type: "mc", calculator: false, difficulty: 2,
    prompt: md`A car moved at a constant speed. The driver slowed down and stopped at a red light. After the car waited at the light, it sped up again. Which graph ***best*** shows the ***speed*** of the car?`,
    choices: [
      speedGraph([[0, 0], [3, 4], [5, 5], [7, 5], [10, 8]]),
      speedGraph([[0, 5], [3, 5], [5, 8], [7, 8], [10, 5]]),
      speedGraph([[0, 5], [3, 5], [5, 0], [7, 0], [10, 5]]),
      speedGraph([[0, 5], [3, 5], [5, 2], [7, 2], [10, 5]]),
    ],
    answer: "C",
    explanation: md`The graph shows **speed**. Constant speed is a level line above 0. Slowing down goes down to 0. A stopped car has a speed of 0, so the line stays at 0. Speeding up goes up.`,
    distractorNotes: {
      A: md`This is the shape of a **distance** graph. The question asks for speed, which is level at first and is 0 at the red light.`,
      B: md`This car goes faster at the light and then slows down. That's backward.`,
      D: md`This car slows down but never stops. The speed must reach 0 at the red light.`,
    },
  },
  {
    id: "8.F.5-13", standard: "NC.8.F.5", type: "mc", calculator: false, difficulty: 2,
    prompt: md`The graph shows Andre's distance from home one afternoon.

${sketch([[0, 6], [4, 1], [6, 1], [10, 6]], FROM_HOME, { small: false })}

Which story ***best*** matches the graph?`,
    choices: [
      md`Andre left home, walked to a store, shopped, and walked back home.`,
      md`Andre left school, walked to a store near his home, shopped, and then walked home.`,
      md`Andre left home, rode his bike down a hill, along a flat path, and up another hill.`,
      md`Andre left school, walked to a store near his home, shopped, and walked back to school.`,
    ],
    answer: "D",
    explanation: md`At the start, Andre is far from home. He gets closer, stays the same distance from home for a while, and then goes back to being just as far away as he was at the start. That fits leaving school, going to a store near home, and going back to school.`,
    distractorNotes: {
      A: md`A trip that starts at home starts at a distance of 0. This graph starts well above 0.`,
      B: md`If he ended at home, the graph would end at 0. This one goes back up.`,
      C: md`The graph isn't a picture of hills. It shows **distance from home**, and a trip that starts at home starts at 0.`,
    },
  },
  {
    id: "8.F.5-14", standard: "NC.8.F.5", type: "mc", calculator: false, difficulty: 2,
    prompt: md`An empty wading pool was filled at a constant rate. The water was turned off while some children played in the pool. Then the pool was emptied at a constant rate that was faster than the rate it was filled. Which graph ***best*** shows the amount of water in the pool?`,
    choices: [
      waterGraph([[0, 0], [4, 6], [7, 6], [9, 0]]),
      waterGraph([[0, 0], [2, 6], [5, 6], [9, 0]]),
      waterGraph([[0, 0], [6, 6], [8, 0]]),
      waterGraph([[0, 0], [4, 3], [7, 3], [9, 8]]),
    ],
    answer: "A",
    explanation: md`Filling goes up in a straight line. With the water off, the amount stays the same, so the graph is level. Emptying goes down in a straight line that is **steeper** than the first piece, because it's faster.`,
    distractorNotes: {
      B: md`Here the pool fills faster than it empties. The last piece should be the steeper one.`,
      C: md`This leaves out the time when the water was off. There should be a level piece.`,
      D: md`This pool gets more water at the end. Emptying the pool makes the graph go down.`,
    },
  },
  {
    id: "8.F.5-15", standard: "NC.8.F.5", type: "mc", calculator: false, difficulty: 2,
    prompt: md`A cup of hot cocoa sits on a table. It cools quickly at first. Then it cools more and more slowly as it gets close to room temperature. Which graph ***best*** shows the temperature of the cocoa?`,
    choices: [
      curve([[0, 1], [2, 4], [4, 5.7], [6, 6.5], [8, 6.9], [10, 7]], "A curve that goes up steeply at first and then levels off."),
      sketch([[0, 7], [10, 2]], "Temperature", { alt: "A straight line that goes down from left to right." }),
      curve([[0, 7], [2, 4.5], [4, 3.2], [6, 2.5], [8, 2.1], [10, 2]], "A curve that goes down steeply at first and then levels off."),
      curve([[0, 7], [2, 6.9], [4, 6.4], [6, 5.4], [8, 4], [10, 2]], "A curve that goes down gently at first and then more and more steeply."),
    ],
    answer: "C",
    explanation: md`The cocoa cools, so the graph goes down. It cools quickly at first, so the graph is steep on the left. Then it cools more slowly, so the graph gets flatter. That makes a curve, which is nonlinear.`,
    distractorNotes: {
      A: md`This cocoa is getting hotter. Cooling makes the graph go down.`,
      B: md`A straight line means it cools at the **same** rate the whole time.`,
      D: md`This cools slowly at first and quickly at the end. That's backward.`,
    },
  },
  {
    id: "8.F.5-16", standard: "NC.8.F.5", type: "mc", calculator: false, difficulty: 3,
    prompt: md`Water is poured into an empty vase at a constant rate until the vase is full. The bottom of the vase is a narrow cylinder, and the top is a wide cylinder.

${fig({
  kind: "geometry", size: 150, points: { A: [1.5, 0], B: [4.5, 0], C: [4.5, 4], D: [6, 4], E: [6, 8], F: [0, 8], G: [0, 4], H: [1.5, 4] },
  polygons: [{ points: ["A", "B", "C", "D", "E", "F", "G", "H"] }],
  alt: "A side view of the vase. The bottom half is 3 units wide and the top half is 6 units wide. Each half is 4 units tall.",
})}

Which graph ***best*** shows the height of the water in the vase?`,
    choices: [
      heightGraph([[0, 0], [2, 4], [10, 8]]),
      heightGraph([[0, 0], [8, 4], [10, 8]]),
      heightGraph([[0, 0], [10, 8]]),
      heightGraph([[0, 0], [2, 4], [4, 4], [10, 8]]),
    ],
    answer: "A",
    explanation: md`The narrow part holds less water for each inch of height, so the water level rises **quickly** there. In the wide part, the same amount of water spreads out, so the level rises **slowly**. Each part has the same width all the way up, so each piece of the graph is a straight line: steep first, then less steep.`,
    distractorNotes: {
      B: md`This rises slowly and then quickly. That would fit a vase that is wide at the bottom and narrow at the top.`,
      C: md`This would fit a vase that has the same width all the way up.`,
      D: md`The level piece means the water stops rising for a while. The water keeps being poured in, so the height never stays the same.`,
    },
  },
  {
    id: "8.F.5-17", standard: "NC.8.F.5", type: "mc", calculator: false, difficulty: 1,
    prompt: md`Which situation could the graph show?

${sketch([[0, 2], [10, 7]], "Amount", { small: false })}`,
    choices: [
      md`A full tank of water drains at a constant rate.`,
      md`A bank account has some money in it, and the same amount is added each week.`,
      md`A bank account has no money in it at first, and the same amount is added each week.`,
      md`A bank account has some money in it, and no money is added or taken out.`,
    ],
    answer: "B",
    explanation: md`The line starts above 0, so there is some amount at the beginning. It goes up in a straight line, so the amount increases at a constant rate. That fits an account that has some money and gets the same amount each week.`,
    distractorNotes: {
      A: md`A draining tank has less and less water, so its graph goes down.`,
      C: md`That graph would start at 0. This one starts above 0.`,
      D: md`If nothing is added or taken out, the graph is level.`,
    },
  },
  {
    id: "8.F.5-18", standard: "NC.8.F.5", type: "mc", calculator: false, difficulty: 2,
    prompt: md`The graph shows Marisol's ***speed*** as she runs.

${timeGraph({ x: [0, 12], y: [0, 8], step: [1, 1], xLabel: "Time (minutes)", yLabel: "Speed (miles per hour)" }, [[0, 0], [2, 6], [9, 6], [11, 0]])}

What was Marisol doing from 2 minutes to 9 minutes?`,
    choices: [md`Standing still`, md`Running at a constant speed`, md`Running faster and faster`, md`Running back to where she started`],
    answer: "B",
    explanation: md`The graph shows **speed**. From 2 to 9 minutes it is level at 6, so her speed stayed at 6 miles per hour. She was running at a constant speed.`,
    distractorNotes: {
      A: md`A level piece on a **distance** graph means standing still. This is a speed graph, and her speed is 6, not 0.`,
      C: md`If she were getting faster, the graph would go up.`,
      D: md`A speed graph doesn't show direction. It tells only how fast she was running.`,
    },
  },
  {
    id: "8.F.5-19", standard: "NC.8.F.5", type: "numeric", calculator: false, difficulty: 3,
    prompt: md`Kofi walked his dog along one straight street. The graph shows his distance from home.

${timeGraph({ x: [0, 50], y: [0, 12], step: [5, 1], labelEvery: [10, 2], xLabel: "Time (minutes)", yLabel: "Distance from home (blocks)" }, [[0, 0], [10, 8], [20, 3], [30, 10], [50, 0]])}

How many blocks did Kofi walk in all?`,
    unit: "blocks",
    answer: "30",
    explanation: md`Add up the change in each piece, whether he was going away from home or back toward it.

- Away: 0 to 8 is 8 blocks.
- Back: 8 to 3 is 5 blocks.
- Away: 3 to 10 is 7 blocks.
- Home: 10 to 0 is 10 blocks.

In all, \(8 + 5 + 7 + 10 = 30\) blocks.`,
  },
  {
    id: "8.F.5-20", standard: "NC.8.F.5", type: "numeric", calculator: false, difficulty: 2,
    prompt: md`A fishing boat left a dock, stopped to fish, and went back to the dock. The graph shows its distance from the dock.

${timeGraph({ x: [0, 8], y: [0, 14], step: [1, 1], labelEvery: [1, 2], xLabel: "Time (hours)", yLabel: "Distance from dock (miles)" }, [[0, 0], [3, 12], [5, 12], [7, 0]])}

How many miles per hour ***faster*** did the boat go on the way back than on the way out?`,
    unit: "miles per hour",
    answer: "2",
    explanation: md`On the way out, it went 12 miles in 3 hours: \(12 \div 3 = 4\) miles per hour. On the way back, it went 12 miles in \(7 - 5 = 2\) hours: \(12 \div 2 = 6\) miles per hour. The difference is \(6 - 4 = 2\) miles per hour.`,
  },
];

export const problems: Problem[] = [...f4, ...f5];
