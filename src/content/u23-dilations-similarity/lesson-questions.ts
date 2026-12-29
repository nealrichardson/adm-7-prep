import type { LessonQuestion } from "../../engine/types";
import { md } from "../helpers";
import { beforeAndAfter, grid, shapePair, triangle } from "./figures";

/**
 * Questions for passing each Unit 23 lesson, one skill at a time. They are
 * separate from the authored problems, which are saved for quizzes and checks.
 */

export const dilating: LessonQuestion[] = [
  {
    type: "numeric",
    prompt: md`Point N(⁻8, 4) is dilated with respect to the origin by a scale factor of \(\tfrac{1}{2}\). What is the \(x\)-coordinate of N′?`,
    answer: "-4",
    explanation: md`Multiply both coordinates by \(\tfrac12\). \(\tfrac12 \times (\ng 8) = \ng 4\). (N′ is at (⁻4, 2).)`,
  },
  {
    type: "mc",
    prompt: md`Which scale factor makes a figure ***bigger***?`,
    choices: [md`\(\tfrac{2}{5}\)`, md`\(\tfrac{9}{10}\)`, md`1`, md`\(\tfrac{5}{4}\)`],
    answer: "D",
    explanation: md`A scale factor greater than 1 makes a figure bigger. \(\tfrac54 = 1.25\), so it's the only choice greater than 1.`,
    distractorNotes: {
      A: md`\(\tfrac25\) is less than 1, so the figure gets smaller.`,
      B: md`\(\tfrac{9}{10}\) is close to 1, but it's still less than 1. The figure gets a little smaller.`,
      C: md`A scale factor of 1 doesn't change the size.`,
    },
  },
  {
    type: "mc",
    prompt: md`Triangle ABC is shown.

${grid("Triangle ABC on a coordinate grid. A is at (⁻2, 1), B is at (3, 1) and C is at (3, 3).", 5, [{ points: [[-2, 1], [3, 1], [3, 3]], labels: ["A", "B", "C"] }])}

The triangle is dilated with respect to the origin by a scale factor of 5. What are the coordinates of A′?`,
    choices: [md`(⁻10, 1)`, md`(⁻10, 5)`, md`(⁻2, 5)`, md`(3, 6)`],
    answer: "B",
    explanation: md`Point A is at (⁻2, 1). Multiply both coordinates by 5: \(5 \times (\ng 2) = \ng 10\) and \(5 \times 1 = 5\). So A′ is at (⁻10, 5).`,
    distractorNotes: {
      A: md`This multiplies only the \(x\)-coordinate. Multiply both.`,
      C: md`This multiplies only the \(y\)-coordinate. Multiply both.`,
      D: md`This adds 5 to each coordinate. A dilation multiplies.`,
    },
  },
  {
    type: "mc",
    prompt: md`Which rule describes a dilation with respect to the origin by a scale factor of 6?`,
    choices: [
      md`\((x, y) \to (6x, 6y)\)`,
      md`\((x, y) \to (x + 6, y + 6)\)`,
      md`\((x, y) \to (6x, y)\)`,
      md`\((x, y) \to \left(\tfrac16 x, \tfrac16 y\right)\)`,
    ],
    answer: "A",
    explanation: md`A dilation multiplies both coordinates by the scale factor, so \((x, y) \to (6x, 6y)\).`,
    distractorNotes: {
      B: md`Adding 6 slides the figure. That's a translation.`,
      C: md`This stretches the figure sideways only. A dilation multiplies both coordinates.`,
      D: md`This has a scale factor of \(\tfrac16\), so it makes the figure smaller.`,
    },
  },
];

export const scaleFactors: LessonQuestion[] = [
  {
    type: "numeric",
    prompt: md`A dilation takes a side that is 20 units long to a side that is 5 units long. What is the scale factor?`,
    answer: "1/4",
    explanation: md`Divide the image by the original: \(5 \div 20 = \tfrac14\). The image is smaller, so a scale factor less than 1 makes sense.`,
  },
  {
    type: "mc",
    prompt: md`The solid rectangle is dilated with respect to the origin. The dashed rectangle is its image.

${grid("A coordinate grid with two rectangles. The solid rectangle has corners (1, 1), (3, 1), (3, 2) and (1, 2). The dashed rectangle has corners (4, 4), (12, 4), (12, 8) and (4, 8).", [[0, 13], [0, 9]], beforeAndAfter([[1, 1], [3, 1], [3, 2], [1, 2]], [[4, 4], [12, 4], [12, 8], [4, 8]]))}

What is the scale factor of the dilation?`,
    choices: [md`\(\tfrac{1}{4}\)`, md`3`, md`4`, md`6`],
    answer: "C",
    explanation: md`The bottom side goes from 2 units long to 8 units long, and \(8 \div 2 = 4\). Check with a corner: (1, 1) goes to (4, 4). ✓`,
    distractorNotes: {
      A: md`This divides backward. The image is bigger, so the scale factor is greater than 1.`,
      B: md`This subtracts: \(4 - 1 = 3\). A scale factor comes from dividing.`,
      D: md`This subtracts the side lengths: \(8 - 2 = 6\). A scale factor comes from dividing.`,
    },
  },
  {
    type: "numeric",
    prompt: md`A dilation with respect to the origin takes H(⁻4, 6) to H′(⁻6, 9). What is the scale factor?`,
    answer: "3/2",
    explanation: md`Divide the image by the original: \(9 \div 6 = \tfrac32\). The other coordinate agrees: \(\ng 6 \div (\ng 4) = \tfrac32\). You can also write it as 1.5.`,
  },
  {
    type: "numeric",
    prompt: md`Point S is dilated with respect to the origin by a scale factor of 3. Its image is S′(21, ⁻6). What is the \(y\)-coordinate of point S?`,
    answer: "-2",
    explanation: md`The dilation multiplied by 3, so divide by 3 to go back: \(\ng 6 \div 3 = \ng 2\). (Point S is at (7, ⁻2).)`,
  },
];

export const measures: LessonQuestion[] = [
  {
    type: "numeric",
    prompt: md`The perimeter of a pentagon is 30 units. The pentagon is dilated with respect to the origin by a scale factor of \(\tfrac{1}{5}\). What is the perimeter, in units, of the image?`,
    unit: "units",
    answer: "6",
    explanation: md`Every side is multiplied by \(\tfrac15\), so the perimeter is, too: \(\tfrac15 \times 30 = 6\) units.`,
  },
  {
    type: "mc",
    prompt: md`An angle of a triangle measures 40°. The triangle is dilated by a scale factor of 3. What is the measure of the matching angle in the image?`,
    choices: [md`40°`, md`43°`, md`120°`, md`360°`],
    answer: "A",
    explanation: md`A dilation doesn't change angles. The matching angle is still 40°.`,
    distractorNotes: {
      B: md`This adds 3. Angles don't change in a dilation.`,
      C: md`This multiplies by 3. Side lengths are multiplied, but angles stay the same.`,
      D: md`This multiplies by \(3^2 = 9\). That's what happens to area. Angles stay the same.`,
    },
  },
  {
    type: "mc",
    prompt: md`A figure is dilated by a scale factor of 5. What happens to its area?`,
    choices: [md`It stays the same.`, md`It is multiplied by 5.`, md`It is multiplied by 10.`, md`It is multiplied by 25.`],
    answer: "D",
    explanation: md`Area is multiplied by the scale factor squared, and \(5 \times 5 = 25\).`,
    distractorNotes: {
      A: md`Only the angles stay the same. A bigger figure covers more area.`,
      B: md`Lengths are multiplied by 5. Area grows in two directions, so multiply by 5 twice.`,
      C: md`This is \(5 \times 2\). Squaring 5 means \(5 \times 5\).`,
    },
  },
  {
    type: "numeric",
    prompt: md`A square has an area of 4 square units. After a dilation, its image has an area of 64 square units. What is the scale factor?`,
    answer: "4",
    explanation: md`The area is multiplied by \(64 \div 4 = 16\). That's the scale factor squared. Since \(4 \times 4 = 16\), the scale factor is 4. (The sides go from 2 units to 8 units.)`,
  },
];

export const sequences: LessonQuestion[] = [
  {
    type: "mc",
    prompt: md`A triangle is rotated 180° about the origin. Then it is dilated by a scale factor of \(\tfrac{1}{4}\). Which describes the original triangle and the final image?`,
    choices: [md`congruent but ***not*** similar`, md`similar but ***not*** congruent`, md`both congruent and similar`, md`***not*** congruent and ***not*** similar`],
    answer: "B",
    explanation: md`The rotation and the dilation both keep the triangle's shape, so the triangles are similar. The dilation changes the size, so they aren't congruent.`,
    distractorNotes: {
      A: md`These words are switched. The image has the same shape but is a different size.`,
      C: md`Congruent figures are the same size. A dilation by \(\tfrac14\) makes the image smaller.`,
      D: md`A dilation changes the size but keeps the shape, so the triangles are still similar.`,
    },
  },
  {
    type: "numeric",
    prompt: md`Point J(⁻1, 5) is translated 3 units right and 1 unit down. Then it is dilated with respect to the origin by a scale factor of 4. What is the \(x\)-coordinate of the final image?`,
    answer: "8",
    explanation: md`Translate first: (⁻1, 5) → (2, 4). Then dilate: (2, 4) → (8, 16). The \(x\)-coordinate is 8.`,
  },
  {
    type: "mc",
    prompt: md`Triangle ABC and triangle DEF are shown.

${grid("Triangle ABC has A at (1, 2), B at (2, 2) and C at (1, 4). Triangle DEF has D at (⁻2, 4), E at (⁻4, 4) and F at (⁻2, 8).", [[-6, 6], [-1, 9]], [
  { points: [[1, 2], [2, 2], [1, 4]], labels: ["A", "B", "C"] },
  { points: [[-2, 4], [-4, 4], [-2, 8]], labels: ["D", "E", "F"], color: 2, dashed: true },
])}

Triangle ABC was dilated with respect to the origin by a scale factor of 2. Which transformation came next, to finish mapping it onto triangle DEF?`,
    choices: [
      md`a reflection across the \(x\)-axis`,
      md`a reflection across the \(y\)-axis`,
      md`a 180° rotation about the origin`,
      md`a translation 4 units left`,
    ],
    answer: "B",
    explanation: md`The dilation takes A(1, 2) to (2, 4) and B(2, 2) to (4, 4). D is at (⁻2, 4) and E is at (⁻4, 4). Only the sign of \(x\) changed, so it's a reflection across the \(y\)-axis.`,
    distractorNotes: {
      A: md`This changes the sign of \(y\). It would put the triangle below the \(x\)-axis.`,
      C: md`This changes both signs. It would put the triangle below the \(x\)-axis.`,
      D: md`This takes (2, 4) to D(⁻2, 4), but it takes (4, 4) to (0, 4), not to E(⁻4, 4). Check a second corner.`,
    },
  },
  {
    type: "mc",
    prompt: md`Point K(6, ⁻3) is rotated 180° about the origin. Then it is dilated with respect to the origin by a scale factor of \(\tfrac{1}{3}\). What are the coordinates of the final image?`,
    choices: [md`(⁻18, 9)`, md`(⁻6, 3)`, md`(⁻2, 1)`, md`(2, ⁻1)`],
    answer: "C",
    explanation: md`A 180° rotation changes both signs: (6, ⁻3) → (⁻6, 3). Then multiply by \(\tfrac13\): (⁻6, 3) → (⁻2, 1).`,
    distractorNotes: {
      A: md`This multiplies by 3, not by \(\tfrac13\).`,
      B: md`This leaves out the dilation.`,
      D: md`This leaves out the rotation.`,
    },
  },
];

export const missingSides: LessonQuestion[] = [
  {
    type: "mc",
    prompt: md`Triangle ABC is similar to triangle JKL. Which angle is equal to angle B?`,
    choices: [md`angle J`, md`angle K`, md`angle L`, md`angle C`],
    answer: "B",
    explanation: md`The order of the letters tells you what matches. B is second in ABC, and K is second in JKL. So angle K is equal to angle B.`,
    distractorNotes: {
      A: md`J is first, so it matches A.`,
      C: md`L is third, so it matches C.`,
      D: md`Angle C is in the same triangle as angle B. The matching angle is in triangle JKL.`,
    },
  },
  {
    type: "numeric",
    prompt: md`Triangle PQR is similar to triangle STU.

${shapePair("Triangles PQR and STU. In triangle PQR, PQ is 5 m and QR is 7 m. In triangle STU, ST is 10 m, and TU is marked with a question mark.", { names: ["P", "Q", "R"], points: triangle(5, 7, 6), sides: ["5 m", "7 m", ""] }, { names: ["S", "T", "U"], points: triangle(10, 14, 12), sides: ["10 m", "?", ""] })}

What is the length, in meters, of side TU?`,
    unit: "meters",
    answer: "14",
    explanation: md`PQ matches ST, so the scale factor is \(10 \div 5 = 2\). QR matches TU, so TU is \(2 \times 7 = 14\) meters.`,
  },
  {
    type: "mc",
    prompt: md`Triangle A has sides that are 3 cm, 5 cm and 6 cm long. Triangle B is similar to it. The shortest side of triangle B is 9 cm long. How long is the longest side of triangle B?`,
    choices: [md`2 cm`, md`12 cm`, md`15 cm`, md`18 cm`],
    answer: "D",
    explanation: md`The shortest sides match, so the scale factor is \(9 \div 3 = 3\). The longest side is \(3 \times 6 = 18\) cm.`,
    distractorNotes: {
      A: md`This divides 6 by 3. Triangle B is bigger, so its sides are longer.`,
      B: md`This adds 6 cm to the longest side. Similar figures come from multiplying.`,
      C: md`This is the middle side of triangle B: \(3 \times 5 = 15\).`,
    },
  },
  {
    type: "mc",
    prompt: md`A rectangle is 2 feet by 5 feet. Which rectangle is similar to it?`,
    choices: [md`4 feet by 7 feet`, md`4 feet by 15 feet`, md`6 feet by 15 feet`, md`8 feet by 10 feet`],
    answer: "C",
    explanation: md`\(6 \div 2 = 3\) and \(15 \div 5 = 3\). Both sides are multiplied by 3, so the rectangles are similar.`,
    distractorNotes: {
      A: md`This adds 2 to each side. Similar figures come from multiplying.`,
      B: md`One side is multiplied by 2 and the other by 3. Both have to be multiplied by the same number.`,
      D: md`One side is multiplied by 4 and the other by 2. Both have to be multiplied by the same number.`,
    },
  },
];
