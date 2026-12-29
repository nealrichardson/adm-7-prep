import type { LessonQuestion } from "../../engine/types";
import { fig } from "../../visuals/figure";
import type { XY } from "../../visuals/types";
import { md } from "../helpers";
import { sketch } from "./graphs";

/** Easy questions for each Unit 28 lesson, separate from the unit's authored problems. */

export const building: LessonQuestion[] = [
  {
    type: "numeric",
    prompt: md`A trail is 9 miles long now. Workers add 2 miles to it every month. How many miles long will it be after 4 months?`,
    unit: "miles",
    answer: "17",
    explanation: md`Start with 9 and add 2 for each of 4 months: \(9 + 2(4) = 9 + 8 = 17\) miles.`,
  },
  {
    type: "mc",
    prompt: md`A roll has 100 feet of ribbon. Each gift uses 4 feet. Which function gives the number of feet of ribbon, \(r\), left after \(g\) gifts?`,
    choices: [md`\(r = 100 + 4g\)`, md`\(r = 4 - 100g\)`, md`\(r = 100 - 4g\)`, md`\(r = 4g\)`],
    answer: "C",
    explanation: md`The starting value is 100. Each gift takes away 4 feet, so subtract \(4g\): \(r = 100 - 4g\).`,
    distractorNotes: {
      A: md`The ribbon is being used up, so subtract.`,
      B: md`This swaps the numbers. The roll starts with 100 feet.`,
      D: md`This is the number of feet **used**, not the number left.`,
    },
  },
  {
    type: "numeric",
    prompt: md`A puppy gains 6 pounds every 4 weeks at a constant rate. What is the rate of change, in pounds per week?`,
    unit: "pounds per week",
    answer: "1.5",
    explanation: md`Pounds per week means pounds for **one** week: \(6 \div 4 = 1.5\).`,
  },
  {
    type: "mc",
    prompt: md`A music site charges $10 to join and $2 for each song. In the function \(c = 2s + 10\), what does \(s\) stand for?`,
    choices: [md`The total cost`, md`The cost of each song`, md`The cost to join`, md`The number of songs`],
    answer: "D",
    explanation: md`Each song costs $2, so the cost of the songs is 2 times the **number of songs**. That is \(2s\).`,
    distractorNotes: {
      A: md`The total cost is \(c\).`,
      B: md`The cost of each song is 2, the number that multiplies \(s\).`,
      C: md`The cost to join is 10, the starting value.`,
    },
  },
];

export const meaning: LessonQuestion[] = [
  {
    type: "mc",
    prompt: md`The function \(b = 60 - 4p\) gives the number of beads, \(b\), left in a box after \(p\) pins are made. What does the 60 mean?`,
    choices: [
      md`Each pin uses 60 beads.`,
      md`The box has 60 beads before any pins are made.`,
      md`The box gets 60 more beads for each pin.`,
      md`60 pins can be made.`,
    ],
    answer: "B",
    explanation: md`60 is the value of \(b\) when \(p = 0\). It's the number of beads at the start.`,
    distractorNotes: {
      A: md`Each pin uses 4 beads. That's the number that multiplies \(p\).`,
      C: md`60 is counted once, and the number of beads goes down, not up.`,
      D: md`60 counts beads, not pins.`,
    },
  },
  {
    type: "numeric",
    prompt: md`The graph shows the height of a stack of cups.

${fig({
  kind: "plane", x: [0, 6], y: [0, 24], step: [1, 2], labelEvery: [1, 4], xLabel: "Cups added", yLabel: "Height (centimeters)",
  lines: [{ through: [[0, 8], [4, 16]], ray: true }], points: [{ at: [0, 8] }, { at: [4, 16] }],
  alt: "A straight line that starts at (0, 8) and goes through (4, 16).",
})}

What was the height, in centimeters, of the stack at the start, when 0 cups had been added?`,
    unit: "centimeters",
    answer: "8",
    explanation: md`The start is at 0 on the horizontal axis. The line meets the vertical axis at 8.`,
  },
  {
    type: "numeric",
    prompt: md`The graph shows how much juice is in a pitcher.

${fig({
  kind: "plane", x: [0, 6], y: [0, 50], step: [1, 5], labelEvery: [1, 10], xLabel: "Glasses poured", yLabel: "Juice (ounces)",
  paths: [{ points: [[0, 40], [5, 0]] }], points: [{ at: [0, 40] }, { at: [5, 0] }],
  alt: "A straight line from (0, 40) down to (5, 0).",
})}

How many ounces of juice are in each glass?`,
    unit: "ounces",
    answer: "8",
    explanation: md`The amount goes from 40 ounces to 0 ounces after 5 glasses. \(40 \div 5 = 8\) ounces for each glass.`,
  },
  {
    type: "mc",
    prompt: md`On a graph, the horizontal axis is the number of hours a shop has been open. The vertical axis is the number of muffins left. What does the point (3, 25) mean?`,
    choices: [
      md`After 3 hours, 25 muffins are left.`,
      md`After 25 hours, 3 muffins are left.`,
      md`After 3 hours, 25 muffins have been sold.`,
      md`The shop sells 25 muffins every 3 hours.`,
    ],
    answer: "A",
    explanation: md`The first number is the hours, 3. The second number is the muffins left, 25.`,
    distractorNotes: {
      B: md`This swaps the numbers. The horizontal axis comes first.`,
      C: md`The vertical axis is the number of muffins **left**, not the number sold.`,
      D: md`One point tells the amount at one time. It doesn't tell the rate.`,
    },
  },
];

export const fromValues: LessonQuestion[] = [
  {
    type: "numeric",
    prompt: md`A taxi ride costs a starting fee plus $3 for each mile. A 5-mile ride costs $19. What is the starting fee, in dollars?`,
    unit: "dollars",
    answer: "4",
    explanation: md`The 5 miles cost \(5 \times 3 = 15\) dollars. The rest is the fee: \(19 - 15 = 4\) dollars.`,
  },
  {
    type: "numeric",
    prompt: md`The table shows some values of a linear function.

| \(x\) | \(y\) |
|---|---|
| 1 | 9 |
| 2 | 13 |
| 3 | 17 |

What is the y-intercept of the function?`,
    answer: "5",
    explanation: md`\(y\) goes up 4 each time \(x\) goes up 1. Go back one step from \(x = 1\) to \(x = 0\): \(9 - 4 = 5\).`,
  },
  {
    type: "mc",
    prompt: md`A tank drains at a constant rate. It has 70 gallons after 1 minute and 50 gallons after 3 minutes. What is the rate of change?`,
    choices: [md`\(\ng 20\) gallons per minute`, md`\(\ng 10\) gallons per minute`, md`10 gallons per minute`, md`20 gallons per minute`],
    answer: "B",
    explanation: md`The amount changes by \(50 - 70 = \ng 20\) gallons in \(3 - 1 = 2\) minutes. \(\ng 20 \div 2 = \ng 10\) gallons per minute.`,
    distractorNotes: {
      A: md`This is the change in 2 minutes. Divide by 2.`,
      C: md`The tank is losing water, so the rate is negative.`,
      D: md`This is the size of the change in 2 minutes, without the negative sign. Divide by 2 and keep the sign.`,
    },
  },
  {
    type: "mc",
    prompt: md`A linear function has slope 2 and passes through (3, 10). Which equation represents the function?`,
    choices: [md`\(y = 2x + 4\)`, md`\(y = 2x + 10\)`, md`\(y = 4x + 2\)`, md`\(y = 2x + 16\)`],
    answer: "A",
    explanation: md`Put the slope and the point into \(y = mx + b\): \(10 = 2(3) + b\), so \(10 = 6 + b\) and \(b = 4\). The equation is \(y = 2x + 4\).`,
    distractorNotes: {
      B: md`10 is the value at \(x = 3\), not at \(x = 0\).`,
      C: md`This swaps the slope and the y-intercept. The slope, 2, multiplies \(x\).`,
      D: md`This adds 6 to 10. Going back to \(x = 0\), the value goes down, so subtract 6.`,
    },
  },
];

const PARTS: XY[] = [[0, 8], [2, 5], [4, 5], [6, 1], [9, 4]];
export const reading: LessonQuestion[] = [
  {
    type: "mc",
    prompt: md`Which choice describes this graph?

${fig({ kind: "plane", x: [0, 8], y: [0, 8], paths: [{ points: [[0, 1], [8, 5]] }], alt: "A straight line from (0, 1) to (8, 5)." })}`,
    choices: [md`Increasing and linear`, md`Increasing and nonlinear`, md`Decreasing and linear`, md`Constant`],
    answer: "A",
    explanation: md`From left to right, the graph goes up, so it's increasing. It's a straight line, so it's linear.`,
    distractorNotes: {
      B: md`A nonlinear graph curves. This one is straight.`,
      C: md`Read from left to right. The graph goes up.`,
      D: md`A constant graph is level.`,
    },
  },
  {
    type: "numeric",
    prompt: md`The graph shows how much charge a robot's battery has.

${fig({
  kind: "plane", x: [0, 10], y: [0, 10], xLabel: "Time (hours)", yLabel: "Charge (bars)",
  paths: [{ points: PARTS }], points: PARTS.slice(1).map((at) => ({ at })),
  alt: `Straight pieces connect these points in order: ${PARTS.map((p) => `(${p.join(", ")})`).join(", ")}.`,
})}

For how many hours was the charge ***constant***?`,
    unit: "hours",
    answer: "2",
    explanation: md`The graph is level from 2 hours to 4 hours. \(4 - 2 = 2\) hours.`,
  },
  {
    type: "mc",
    prompt: md`A graph of temperature has two straight pieces that go up. Piece 1 goes up 6 degrees in 3 hours. Piece 2 goes up 8 degrees in 8 hours. Which statement is true?`,
    choices: [
      md`The temperature went up faster in Piece 1.`,
      md`The temperature went up faster in Piece 2.`,
      md`The temperature went up at the same rate in both pieces.`,
      md`The temperature was going down in Piece 1.`,
    ],
    answer: "A",
    explanation: md`Piece 1: \(6 \div 3 = 2\) degrees per hour. Piece 2: \(8 \div 8 = 1\) degree per hour. Piece 1 is steeper, so the temperature went up faster.`,
    distractorNotes: {
      B: md`Piece 2 has a bigger total change, but it took much longer. Compare the change for one hour.`,
      C: md`The rates are 2 degrees per hour and 1 degree per hour.`,
      D: md`Both pieces go up. A slower rise still goes up.`,
    },
  },
  {
    type: "mc",
    prompt: md`The table shows some values of a function.

| \(x\) | \(y\) |
|---|---|
| 0 | 20 |
| 1 | 17 |
| 2 | 14 |
| 3 | 11 |

Which choice describes the function for these values?`,
    choices: [md`Increasing and linear`, md`Increasing and nonlinear`, md`Decreasing and linear`, md`Decreasing and nonlinear`],
    answer: "C",
    explanation: md`\(y\) goes down as \(x\) goes up, so the function is decreasing. It goes down 3 each time, so the values are linear.`,
    distractorNotes: {
      A: md`It's linear, but the \(y\)-values are getting smaller.`,
      B: md`The \(y\)-values get smaller, and they change by the same amount each time.`,
      D: md`It's decreasing, but it changes by the same amount, 3, each time.`,
    },
  },
];

export const stories: LessonQuestion[] = [
  {
    type: "mc",
    prompt: md`The graph shows Nia's distance from home. Which statement tells what she did ***last***?

${sketch([[0, 0], [3, 5], [6, 5], [10, 0]], "Distance from home", { small: false })}`,
    choices: [md`She left home.`, md`She stayed in one place.`, md`She went farther away.`, md`She went back home.`],
    answer: "D",
    explanation: md`The last piece goes down to 0. Her distance from home became 0, so she went back home.`,
    distractorNotes: {
      A: md`She left home at the start, where the graph goes up from 0.`,
      B: md`That's the level piece in the middle.`,
      C: md`If she went farther away, the graph would go up.`,
    },
  },
  {
    type: "mc",
    prompt: md`A sink is full of water. Then it drains at a constant rate until it is empty. Which graph shows the amount of water in the sink?`,
    choices: [
      sketch([[0, 0], [8, 7]], "Amount of water"),
      sketch([[0, 7], [8, 0]], "Amount of water"),
      sketch([[0, 7], [10, 7]], "Amount of water"),
      sketch([[0, 7], [8, 3]], "Amount of water"),
    ],
    answer: "B",
    explanation: md`The sink starts full, so the graph starts high. The water drains at a constant rate, so the graph goes down in a straight line. It ends at 0, because the sink is empty.`,
    distractorNotes: {
      A: md`This sink is being filled. The amount goes up.`,
      C: md`This amount stays the same, so no water is draining.`,
      D: md`This graph stops above 0, so there is still water in the sink.`,
    },
  },
  {
    type: "mc",
    prompt: md`A graph shows the ***speed*** of a train. The train is stopped at a station. What does the graph look like during that time?`,
    choices: [md`Level at 0`, md`Level above 0`, md`Going down`, md`Going up`],
    answer: "A",
    explanation: md`A stopped train has a speed of 0 the whole time. So the graph stays level at 0.`,
    distractorNotes: {
      B: md`Level above 0 means that the train is moving at a constant speed.`,
      C: md`Going down means that the train is slowing down. It has already stopped.`,
      D: md`Going up means that the train is speeding up.`,
    },
  },
  {
    type: "numeric",
    prompt: md`Leo walked 6 blocks from home to a shop. He walked 2 blocks back toward home and stopped at a friend's house. How many blocks did Leo walk in all?`,
    unit: "blocks",
    answer: "8",
    explanation: md`Add both parts of the walk: \(6 + 2 = 8\) blocks. (He is 4 blocks from home, but he walked 8 blocks.)`,
  },
];
