import type { LessonQuestion } from "../../engine/types";
import { fig } from "../../visuals/figure";
import { md } from "../helpers";
import { boxWithDiagonal, rightTriangle, squaresOnSides } from "./figures";

/** Questions for passing each Unit 24 lesson. The numbers are friendly enough to do without a calculator. */

export const whyItWorks: LessonQuestion[] = [
  {
    type: "numeric",
    prompt: md`A square is built on each side of a right triangle, as shown.

${squaresOnSides(Math.sqrt(10), Math.sqrt(20), { a: "10 cm²", b: "20 cm²", c: "?" }, "A right triangle with a square on each side. The squares on the legs have areas of 10 cm² and 20 cm². The area of the square on the hypotenuse is not given.")}

What is the area of the biggest square, in square centimeters?`,
    unit: "square centimeters",
    answer: "30",
    explanation: md`The squares on the legs add up to the square on the hypotenuse: \(10 + 20 = 30\).`,
  },
  {
    type: "mc",
    prompt: md`A right triangle has legs \(g\) and \(h\) and hypotenuse \(j\). Which equation is true?`,
    choices: [md`\(g^2 + j^2 = h^2\)`, md`\(g + h = j\)`, md`\(h^2 + j^2 = g^2\)`, md`\(g^2 + h^2 = j^2\)`],
    answer: "D",
    explanation: md`The squares of the legs add up to the square of the hypotenuse, so \(j^2\) is alone: \(g^2 + h^2 = j^2\).`,
    distractorNotes: {
      A: md`\(j\) is the hypotenuse, so \(j^2\) should be alone, not \(h^2\).`,
      B: md`The **squares** of the sides add up, not the sides.`,
      C: md`\(j\) is the hypotenuse, so \(j^2\) should be alone, not \(g^2\).`,
    },
  },
  {
    type: "numeric",
    prompt: md`The square on the hypotenuse of a right triangle has an area of 64 square inches. How long is the hypotenuse, in inches?`,
    unit: "inches",
    answer: "8",
    explanation: md`The side of a square is the square root of its area: \(\sqrt{64} = 8\).`,
  },
  {
    type: "numeric",
    prompt: md`The square on the hypotenuse of a right triangle has an area of 50 square feet. The square on one leg has an area of 15 square feet. What is the area of the square on the other leg, in square feet?`,
    unit: "square feet",
    answer: "35",
    explanation: md`The two squares on the legs add up to 50. So the other one is \(50 - 15 = 35\).`,
  },
];

export const findingSides: LessonQuestion[] = [
  {
    type: "mc",
    prompt: md`A right triangle has legs of 2 meters and 5 meters. Which expression gives the length of the hypotenuse, in meters?`,
    choices: [md`\(2 + 5\)`, md`\(\sqrt{2 + 5}\)`, md`\(\sqrt{2^2 + 5^2}\)`, md`\(2^2 + 5^2\)`],
    answer: "C",
    explanation: md`Add the squares of the legs, then take the square root: \(\sqrt{2^2 + 5^2} = \sqrt{29}\).`,
    distractorNotes: {
      A: md`This adds the legs. Add their **squares**, then take the root.`,
      B: md`Square the 2 and the 5 before you add.`,
      D: md`This is the hypotenuse **squared**. You still need the square root.`,
    },
  },
  {
    type: "numeric",
    prompt: md`A right triangle is shown.

${rightTriangle({ flat: 4, up: 3, labels: { flat: "x", up: "3 m", long: "5 m" }, size: 150, alt: "A right triangle. One leg is 3 m, the other leg is x, and the hypotenuse is 5 m." })}

What is the value of \(x\), in meters?`,
    unit: "meters",
    answer: "4",
    explanation: md`The 5 m side is the hypotenuse: \(x^2 = 5^2 - 3^2 = 25 - 9 = 16\), so \(x = 4\).`,
  },
  {
    type: "mc",
    prompt: md`The legs of a right triangle are 1 inch and 3 inches long. Which is the ***exact*** length of the hypotenuse?`,
    choices: [md`\(\sqrt{4}\) inches`, md`\(\sqrt{8}\) inches`, md`\(\sqrt{10}\) inches`, md`10 inches`],
    answer: "C",
    explanation: md`\(1^2 + 3^2 = 1 + 9 = 10\), so the hypotenuse is \(\sqrt{10}\) inches.`,
    distractorNotes: {
      A: md`This is \(\sqrt{1 + 3}\). Square each leg before you add.`,
      B: md`This subtracts, \(9 - 1\). To find the hypotenuse, add the squares.`,
      D: md`10 is the hypotenuse **squared**. Take the square root.`,
    },
  },
  {
    type: "mc",
    prompt: md`A right triangle has a hypotenuse of 9 centimeters and a leg of 4 centimeters. Which equation can be used to find the other leg, \(n\)?`,
    choices: [md`\(4^2 + 9^2 = n^2\)`, md`\(n^2 + 4^2 = 9^2\)`, md`\(n + 4 = 9\)`, md`\(n^2 + 9^2 = 4^2\)`],
    answer: "B",
    explanation: md`The hypotenuse is 9, so \(9^2\) goes alone. The legs are \(n\) and 4: \(n^2 + 4^2 = 9^2\).`,
    distractorNotes: {
      A: md`This makes \(n\) the hypotenuse, but the hypotenuse is 9.`,
      C: md`The **squares** of the sides add up, not the sides.`,
      D: md`This makes 4 the hypotenuse. The hypotenuse is always the longest side.`,
    },
  },
];

export const converse: LessonQuestion[] = [
  {
    type: "mc",
    prompt: md`Which three side lengths make a right triangle?`,
    choices: [md`2 feet, 3 feet, 4 feet`, md`3 feet, 4 feet, 5 feet`, md`4 feet, 6 feet, 7 feet`, md`5 feet, 5 feet, 7 feet`],
    answer: "B",
    explanation: md`\(3^2 + 4^2 = 9 + 16 = 25\), and \(5^2 = 25\). They're equal.`,
    distractorNotes: {
      A: md`\(2^2 + 3^2 = 13\), but \(4^2 = 16\). Going up by 1 each time isn't enough.`,
      C: md`\(4^2 + 6^2 = 52\), but \(7^2 = 49\).`,
      D: md`\(5^2 + 5^2 = 50\), but \(7^2 = 49\). Close, but they must be exactly equal.`,
    },
  },
  {
    type: "mc",
    prompt: md`A triangle has side lengths of 25, 7, and 24. To test whether it's a right triangle, which numbers should you compare?`,
    choices: [
      md`\(25^2 + 7^2\) and \(24^2\)`,
      md`\(25 + 7\) and 24`,
      md`\(7 + 24\) and 25`,
      md`\(7^2 + 24^2\) and \(25^2\)`,
    ],
    answer: "D",
    explanation: md`25 is the longest side, so \(25^2\) goes alone. Compare it with \(7^2 + 24^2\). (Both are 625, so it is a right triangle.)`,
    distractorNotes: {
      A: md`This uses the order in the list. The **longest** side, 25, has to go alone.`,
      B: md`Use the squares of the sides, and put the longest side alone.`,
      C: md`The longest side is alone, but you need to square all three numbers.`,
    },
  },
  {
    type: "numeric",
    prompt: md`The two shorter sides of a triangle are 6 meters and 8 meters long. How long must the longest side be, in meters, to make a right triangle?`,
    unit: "meters",
    answer: "10",
    explanation: md`\(6^2 + 8^2 = 36 + 64 = 100\), so the longest side must be \(\sqrt{100} = 10\).`,
  },
  {
    type: "mc",
    prompt: md`Triangle \(XYZ\) has these side lengths.

- \(XY = 5\) cm
- \(YZ = 12\) cm
- \(XZ = 13\) cm

Where is the right angle?`,
    choices: [md`at \(X\)`, md`at \(Y\)`, md`at \(Z\)`, md`It has no right angle.`],
    answer: "B",
    explanation: md`\(5^2 + 12^2 = 169 = 13^2\), so it's a right triangle. The right angle is across from the longest side, \(XZ\). That's the angle at \(Y\).`,
    distractorNotes: {
      A: md`The angle at \(X\) is across from \(YZ\), which isn't the longest side.`,
      C: md`The angle at \(Z\) is across from \(XY\), which isn't the longest side.`,
      D: md`Check the squares: \(25 + 144 = 169\), and \(13^2 = 169\).`,
    },
  },
];

export const realWorld: LessonQuestion[] = [
  {
    type: "mc",
    prompt: md`A straight slide is 12 feet long. The top of the slide is 6 feet above level ground. The slide, the ground, and the height of the top make a right triangle. Which part of the triangle is the slide?`,
    choices: [md`a leg, because it touches the ground`, md`a leg, because it is 12 feet long`, md`the hypotenuse, because it is at the top`, md`the hypotenuse, because it is across from the right angle`],
    answer: "D",
    explanation: md`The right angle is where the height meets the ground. The slanted slide is across from it, so it's the hypotenuse.`,
    distractorNotes: {
      A: md`The hypotenuse can touch the ground too. Look for the right angle.`,
      B: md`12 feet is the **longest** side, so it can't be a leg.`,
      C: md`Being at the top isn't what matters. The hypotenuse is the side across from the right angle.`,
    },
  },
  {
    type: "numeric",
    prompt: md`A rectangular door is 5 feet wide and 12 feet tall. How far is it from one corner to the opposite corner, in feet?`,
    unit: "feet",
    answer: "13",
    explanation: md`The width and the height are the legs: \(5^2 + 12^2 = 25 + 144 = 169\), and \(\sqrt{169} = 13\).`,
  },
  {
    type: "numeric",
    prompt: md`An isosceles triangle is shown. The dashed line is its height.

${fig({
  kind: "geometry", size: 160, alt: "An isosceles triangle with two equal sides of 10 cm and a base of 12 cm. A dashed height goes from the top to the base and meets it at a right angle.",
  points: { A: [0, 0], M: [6, 0], B: [12, 0], C: [6, 8] },
  polygons: [{ points: ["A", "B", "C"] }],
  segments: [{ from: "A", to: "C", label: "10 cm" }, { from: "B", to: "C", label: "10 cm" }, { from: "A", to: "B", label: "12 cm" }, { from: "M", to: "C", dashed: true }],
  angles: [{ at: "M", from: "B", to: "C", right: true }],
})}

The height makes two right triangles. How long is the ***bottom leg*** of each one, in centimeters?`,
    unit: "centimeters",
    answer: "6",
    explanation: md`The height of an isosceles triangle cuts the base in half: \(12 \div 2 = 6\).`,
  },
  {
    type: "mc",
    prompt: md`A box is 6 inches long, 3 inches wide, and 2 inches tall.

${boxWithDiagonal(6, 3, 2, { w: "6 in.", d: "3 in.", h: "2 in." }, "A box 6 in. long, 3 in. wide and 2 in. tall. A dashed line crosses the bottom from corner to corner. A solid line goes from a bottom corner to the opposite top corner.")}

How long is the solid line from a bottom corner to the opposite top corner?`,
    choices: [md`49 inches`, md`11 inches`, md`7 inches`, md`\(\sqrt{45}\) inches`],
    answer: "C",
    explanation: md`Add three squares: \(6^2 + 3^2 + 2^2 = 36 + 9 + 4 = 49\). Then \(\sqrt{49} = 7\).`,
    distractorNotes: {
      A: md`49 is the length **squared**. Take the square root.`,
      B: md`This adds the three sides, \(6 + 3 + 2\). Add their squares and take the root.`,
      D: md`This is the dashed line across the bottom, \(\sqrt{6^2 + 3^2}\). You still need the height.`,
    },
  },
];

export const distances: LessonQuestion[] = [
  {
    type: "numeric",
    prompt: md`How many units is it from (⁻3, 2) to (4, 2)?`,
    unit: "units",
    answer: "7",
    explanation: md`The \(y\)-coordinates are the same, so just find the gap between ⁻3 and 4: \(4 - (\ng 3) = 7\).`,
  },
  {
    type: "mc",
    prompt: md`Points \(P\) and \(Q\) are shown on the coordinate plane.

${fig({
  kind: "plane", alt: "Points P(⁻2, ⁻1) and Q(3, 2) on a coordinate plane, joined by a segment. Dashed lines go right from P to (3, ⁻1), then up to Q.", x: [-5, 5], y: [-5, 5], labelEvery: [2, 2],
  paths: [{ points: [[-2, -1], [3, -1], [3, 2]], dashed: true, color: 2 }, { points: [[-2, -1], [3, 2]] }],
  points: [{ at: [-2, -1], label: "P", dir: "sw" }, { at: [3, 2], label: "Q", dir: "ne" }],
})}

What are the lengths of the two dashed legs?`,
    choices: [md`1 unit and 1 unit`, md`1 unit and 3 units`, md`5 units and 1 unit`, md`5 units and 3 units`],
    answer: "D",
    explanation: md`Across, from ⁻2 to 3 is 5 units. Up, from ⁻1 to 2 is 3 units.`,
    distractorNotes: {
      A: md`This drops the negative signs: \(3 - 2 = 1\) and \(2 - 1 = 1\). Count the squares.`,
      B: md`From ⁻2 to 3 is 5 units, because it crosses 0.`,
      C: md`From ⁻1 to 2 is 3 units, because it crosses 0.`,
    },
  },
  {
    type: "mc",
    prompt: md`One point is 2 units across and 4 units up from another point. What is the ***exact*** distance between the points?`,
    choices: [md`\(\sqrt{6}\) units`, md`\(\sqrt{12}\) units`, md`\(\sqrt{20}\) units`, md`20 units`],
    answer: "C",
    explanation: md`The legs are 2 and 4: \(2^2 + 4^2 = 4 + 16 = 20\). The distance is \(\sqrt{20}\) units.`,
    distractorNotes: {
      A: md`This is \(\sqrt{2 + 4}\). Square each number before you add.`,
      B: md`This subtracts the squares, \(16 - 4\). Add them instead.`,
      D: md`20 is the distance **squared**. Take the square root.`,
    },
  },
  {
    type: "numeric",
    prompt: md`How far apart are the points (0, 0) and (⁻8, 6), in units?`,
    unit: "units",
    answer: "10",
    explanation: md`Across is 8 units and up is 6 units: \(\sqrt{8^2 + 6^2} = \sqrt{64 + 36} = \sqrt{100} = 10\).`,
  },
];
