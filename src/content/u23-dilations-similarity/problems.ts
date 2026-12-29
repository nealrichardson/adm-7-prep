import type { Problem } from "../../engine/types";
import { fig } from "../../visuals/figure";
import type { XY } from "../../visuals/types";
import { md } from "../helpers";
import { beforeAndAfter, grid, shapePair, triangle } from "./figures";

/** One quadrilateral drawn small, as an answer choice. */
const quadChoice = (points: readonly XY[], corners: string) =>
  grid(`A quadrilateral with corners ${corners}.`, 7, [{ points }], { small: true, labelEvery: [5, 5] });

/** A solid triangle and a dashed one, drawn small, as an answer choice. */
const SOLID: XY[] = [[1, 1], [3, 1], [1, 2]];
const pairChoice = (image: readonly XY[], corners: string) =>
  grid(`A solid triangle with corners (1, 1), (3, 1) and (1, 2), and a dashed triangle with corners ${corners}.`, 7, beforeAndAfter(SOLID, image), { small: true, labelEvery: [5, 5] });

/**
 * NC.8.G.3 (dilations; Unit 22 has the rigid motions, 8.G.3-01 to -20) and
 * NC.8.G.4 (similarity through transformations).
 */
export const problems: Problem[] = [
  {
    id: "8.G.3-21",
    standard: "NC.8.G.3",
    type: "mc",
    calculator: false,
    difficulty: 1,
    prompt: md`Point M is at (⁻6, 9). It is dilated with respect to the origin by a scale factor of \(\tfrac{1}{3}\). What are the coordinates of M′?`,
    choices: [md`(⁻18, 27)`, md`(⁻6, 3)`, md`(⁻2, 3)`, md`(⁻2, 9)`],
    answer: "C",
    explanation: md`Multiply both coordinates by \(\tfrac13\). \(\tfrac13 \times (\ng 6) = \ng 2\) and \(\tfrac13 \times 9 = 3\). So M′ is at (⁻2, 3).`,
    distractorNotes: {
      A: md`This multiplies by 3, not by \(\tfrac13\). A scale factor less than 1 moves the point closer to the origin.`,
      B: md`This multiplies only the \(y\)-coordinate. A dilation multiplies both coordinates.`,
      D: md`This multiplies only the \(x\)-coordinate. A dilation multiplies both coordinates.`,
    },
  },
  {
    id: "8.G.3-22",
    standard: "NC.8.G.3",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`Quadrilateral KLMN is shown.

${grid("Quadrilateral KLMN on a coordinate grid. K is at (⁻4, ⁻2), L is at (6, ⁻2), M is at (4, 4) and N is at (⁻2, 4).", 7, [{ points: [[-4, -2], [6, -2], [4, 4], [-2, 4]], labels: ["K", "L", "M", "N"] }])}

Each corner is moved by the rule \((x, y) \to \left(\tfrac12 x, \tfrac12 y\right)\). Which graph shows the image?`,
    choices: [
      quadChoice([[-2, -1], [3, -1], [2, 2], [-1, 2]], "(⁻2, ⁻1), (3, ⁻1), (2, 2) and (⁻1, 2)"),
      quadChoice([[-4, -2], [1, -2], [0, 1], [-3, 1]], "(⁻4, ⁻2), (1, ⁻2), (0, 1) and (⁻3, 1)"),
      quadChoice([[-2, -2], [3, -2], [2, 4], [-1, 4]], "(⁻2, ⁻2), (3, ⁻2), (2, 4) and (⁻1, 4)"),
      quadChoice([[-4, -1], [6, -1], [4, 2], [-2, 2]], "(⁻4, ⁻1), (6, ⁻1), (4, 2) and (⁻2, 2)"),
    ],
    answer: "A",
    explanation: md`This rule is a dilation with respect to the origin. Multiply both coordinates of every corner by \(\tfrac12\).

- K(⁻4, ⁻2) → (⁻2, ⁻1)
- L(6, ⁻2) → (3, ⁻1)
- M(4, 4) → (2, 2)
- N(⁻2, 4) → (⁻1, 2)

Only the first graph has all four of these corners.`,
    distractorNotes: {
      B: md`This has the right size, but it shrinks toward corner K instead of toward the origin. K should move to (⁻2, ⁻1).`,
      C: md`This halves only the \(x\)-coordinates. The figure gets narrower but not shorter, so its shape changes.`,
      D: md`This halves only the \(y\)-coordinates. The figure gets shorter but not narrower, so its shape changes.`,
    },
  },
  {
    id: "8.G.3-23",
    standard: "NC.8.G.3",
    type: "numeric",
    calculator: false,
    difficulty: 1,
    prompt: md`Point P(5, ⁻2) is dilated with respect to the origin by a scale factor of 4. What is the \(y\)-coordinate of P′?`,
    answer: "-8",
    explanation: md`Multiply both coordinates by 4. The \(y\)-coordinate is \(4 \times (\ng 2) = \ng 8\). (P′ is at (20, ⁻8).)`,
  },
  {
    id: "8.G.3-24",
    standard: "NC.8.G.3",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`The solid triangle is transformed. The dashed triangle is its image.

${grid("A coordinate grid with two triangles. The solid triangle has corners (1, 1), (3, 1) and (1, 2). The dashed triangle has corners (3, 3), (9, 3) and (3, 6).", [[0, 10], [0, 8]], beforeAndAfter([[1, 1], [3, 1], [1, 2]], [[3, 3], [9, 3], [3, 6]]))}

Which rule describes the transformation?`,
    choices: [
      md`\((x, y) \to (x + 2, y + 2)\)`,
      md`\((x, y) \to \left(\tfrac13 x, \tfrac13 y\right)\)`,
      md`\((x, y) \to (3x, y)\)`,
      md`\((x, y) \to (3x, 3y)\)`,
    ],
    answer: "D",
    explanation: md`Check each corner. (1, 1) → (3, 3), (3, 1) → (9, 3), and (1, 2) → (3, 6). Every coordinate is multiplied by 3, so the rule is \((x, y) \to (3x, 3y)\). It's a dilation with a scale factor of 3.`,
    distractorNotes: {
      A: md`This works for the corner (1, 1), but it takes (3, 1) to (5, 3), not (9, 3). Check every corner.`,
      B: md`This goes backward, from the dashed triangle to the solid one.`,
      C: md`This multiplies only the \(x\)-coordinates. The \(y\)-coordinates are multiplied by 3, too.`,
    },
  },
  {
    id: "8.G.3-25",
    standard: "NC.8.G.3",
    type: "numeric",
    calculator: false,
    difficulty: 2,
    prompt: md`The solid triangle is dilated with respect to the origin. The dashed triangle is its image.

${grid("A coordinate grid with two triangles. The solid triangle has corners (⁻6, 3), (3, 3) and (3, ⁻6). The dashed triangle has corners (⁻4, 2), (2, 2) and (2, ⁻4).", 7, beforeAndAfter([[-6, 3], [3, 3], [3, -6]], [[-4, 2], [2, 2], [2, -4]]))}

What is the scale factor of the dilation?`,
    answer: "2/3",
    explanation: md`Compare a corner with its image: (3, 3) goes to (2, 2). Divide the image by the original: \(2 \div 3 = \tfrac23\). Check another corner: \(\tfrac23 \times (\ng 6) = \ng 4\) and \(\tfrac23 \times 3 = 2\), so (⁻6, 3) goes to (⁻4, 2). ✓`,
  },
  {
    id: "8.G.3-26",
    standard: "NC.8.G.3",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`Segment AB is 12 units long. The line through points A and B does ***not*** pass through the origin. The segment is dilated with respect to the origin by a scale factor of \(\tfrac{3}{4}\). Which statement about segment A′B′ is true?`,
    choices: [
      md`It is 16 units long and parallel to segment AB.`,
      md`It is 16 units long and ***not*** parallel to segment AB.`,
      md`It is 9 units long and parallel to segment AB.`,
      md`It is 9 units long and ***not*** parallel to segment AB.`,
    ],
    answer: "C",
    explanation: md`Every length is multiplied by the scale factor: \(\tfrac34 \times 12 = 9\) units. A dilation doesn't turn or tilt a figure, so the image of a segment is parallel to the segment.`,
    distractorNotes: {
      A: md`This divides by \(\tfrac34\). The scale factor is less than 1, so the image is shorter.`,
      B: md`This divides by \(\tfrac34\), and it tilts the segment. A dilation makes a parallel segment.`,
      D: md`The length is right, but a dilation doesn't tilt a segment. The image is parallel.`,
    },
  },
  {
    id: "8.G.3-27",
    standard: "NC.8.G.3",
    type: "numeric",
    calculator: false,
    difficulty: 1,
    prompt: md`Triangle DEF is dilated with respect to the origin by a scale factor of 2. Angle D measures 52°. What is the measure, in degrees, of angle D′?`,
    unit: "degrees",
    answer: "52",
    explanation: md`A dilation changes lengths, but it doesn't change angles. Angle D′ measures 52°, the same as angle D.`,
  },
  {
    id: "8.G.3-28",
    standard: "NC.8.G.3",
    type: "numeric",
    calculator: false,
    difficulty: 2,
    prompt: md`A rectangle is shown.

${grid("A rectangle on a coordinate grid. Its corners are (2, 1), (8, 1), (8, 5) and (2, 5).", [[0, 10], [0, 7]], [{ points: [[2, 1], [8, 1], [8, 5], [2, 5]] }])}

The rectangle is dilated with respect to the origin by a scale factor of 2.5. What is the perimeter, in units, of the image?`,
    unit: "units",
    answer: "50",
    explanation: md`The rectangle is \(8 - 2 = 6\) units wide and \(5 - 1 = 4\) units tall. Its perimeter is \(6 + 4 + 6 + 4 = 20\) units. Every side is multiplied by 2.5, so the perimeter is, too: \(2.5 \times 20 = 50\) units.`,
  },
  {
    id: "8.G.3-29",
    standard: "NC.8.G.3",
    type: "mc",
    calculator: false,
    difficulty: 1,
    prompt: md`A triangle has an area of 18 square units. It is dilated with respect to the origin by a scale factor of \(\tfrac{1}{3}\). What is the area of the image?`,
    choices: [md`2 square units`, md`6 square units`, md`54 square units`, md`162 square units`],
    answer: "A",
    explanation: md`Area is multiplied by the scale factor ***squared***: \(\tfrac13 \times \tfrac13 = \tfrac19\). So the area is \(\tfrac19 \times 18 = 2\) square units.`,
    distractorNotes: {
      B: md`This multiplies by \(\tfrac13\) once. Both the base and the height shrink, so multiply by \(\tfrac13\) twice.`,
      C: md`This multiplies by 3. A scale factor less than 1 makes the area smaller.`,
      D: md`This multiplies by \(3 \times 3 = 9\). The scale factor is \(\tfrac13\), so the area gets smaller.`,
    },
  },
  {
    id: "8.G.3-30",
    standard: "NC.8.G.3",
    type: "mc",
    calculator: false,
    difficulty: 1,
    prompt: md`Point Q is dilated with respect to the origin by a scale factor of 4. Its image is Q′(⁻8, 12). What are the coordinates of point Q?`,
    choices: [md`(⁻32, 48)`, md`(⁻12, 8)`, md`(⁻4, 16)`, md`(⁻2, 3)`],
    answer: "D",
    explanation: md`The dilation multiplied both coordinates by 4, so divide by 4 to go back. \(\ng 8 \div 4 = \ng 2\) and \(12 \div 4 = 3\). Point Q is at (⁻2, 3).`,
    distractorNotes: {
      A: md`This multiplies by 4 again. The point (⁻8, 12) is already the image, so go backward.`,
      B: md`This subtracts 4 from each coordinate. To undo multiplying, divide.`,
      C: md`This adds 4 to each coordinate. To undo multiplying, divide.`,
    },
  },
  {
    id: "8.G.3-31",
    standard: "NC.8.G.3",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`Two transformations are done to point T(3, ⁻4), in this order.

- First: a dilation with respect to the origin by a scale factor of 2
- Second: a translation 5 units left and 1 unit up

What are the coordinates of the final image?`,
    choices: [md`(⁻4, ⁻6)`, md`(⁻2, ⁻3)`, md`(1, ⁻7)`, md`(11, ⁻7)`],
    answer: "C",
    explanation: md`Dilate first: (3, ⁻4) → (6, ⁻8). Then slide 5 left and 1 up: \(6 - 5 = 1\) and \(\ng 8 + 1 = \ng 7\). The final image is at (1, ⁻7).`,
    distractorNotes: {
      A: md`This translates first and dilates second. The order matters here.`,
      B: md`This leaves out the dilation.`,
      D: md`This slides 5 units to the right. Left means subtract from \(x\).`,
    },
  },
  {
    id: "8.G.3-32",
    standard: "NC.8.G.3",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`Triangle ABC and triangle DEF are shown.

${grid("Two triangles on a coordinate grid. Triangle ABC has A at (⁻1, 1), B at (⁻3, 1) and C at (⁻1, 4). Triangle DEF has D at (⁻2, ⁻2), E at (⁻6, ⁻2) and F at (⁻2, ⁻8).", [[-8, 4], [-9, 5]], [
  { points: [[-1, 1], [-3, 1], [-1, 4]], labels: ["A", "B", "C"] },
  { points: [[-2, -2], [-6, -2], [-2, -8]], labels: ["D", "E", "F"], color: 2, dashed: true },
])}

Which sequence of transformations maps triangle ABC onto triangle DEF?`,
    choices: [
      md`a reflection across the \(y\)-axis, then a dilation with respect to the origin by a scale factor of \(\tfrac{1}{2}\)`,
      md`a reflection across the \(y\)-axis, then a dilation with respect to the origin by a scale factor of 2`,
      md`a reflection across the \(x\)-axis, then a dilation with respect to the origin by a scale factor of 2`,
      md`a reflection across the \(x\)-axis, then a dilation with respect to the origin by a scale factor of \(\tfrac{1}{2}\)`,
    ],
    answer: "C",
    explanation: md`Triangle DEF is bigger, so the scale factor is greater than 1. Side AB is 2 units long and side DE is 4 units long, so the scale factor is \(4 \div 2 = 2\). Triangle DEF is also upside down and on the other side of the \(x\)-axis, so the reflection is across the \(x\)-axis. Check with C: (⁻1, 4) → (⁻1, ⁻4) → (⁻2, ⁻8), which is F. ✓`,
    distractorNotes: {
      A: md`A reflection across the \(y\)-axis would put the triangle on the right side. And a scale factor of \(\tfrac12\) makes it smaller.`,
      B: md`The scale factor is right, but a reflection across the \(y\)-axis would put the triangle on the right side.`,
      D: md`The reflection is right, but a scale factor of \(\tfrac12\) would make the triangle smaller. DEF is bigger than ABC.`,
    },
  },
  {
    id: "8.G.3-33",
    standard: "NC.8.G.3",
    type: "mc",
    calculator: false,
    difficulty: 3,
    prompt: md`Triangle RST and triangle UVW are shown.

${grid("Two triangles on a coordinate grid. Triangle RST has R at (2, 4), S at (6, 4) and T at (2, ⁻2). Triangle UVW has U at (⁻4, ⁻6), V at (⁻6, ⁻6) and W at (⁻4, ⁻3).", 8, [
  { points: [[2, 4], [6, 4], [2, -2]], labels: ["R", "S", "T"] },
  { points: [[-4, -6], [-6, -6], [-4, -3]], labels: ["U", "V", "W"], color: 2, dashed: true },
])}

Luca moved triangle RST onto triangle UVW in three steps. His notes are missing the last step.

| Step | Transformation |
|---|---|
| First | dilation with respect to the origin by a scale factor of \(\tfrac{1}{2}\) |
| Second | 180° rotation about the origin |
| Third | ??? |

What was the last step?`,
    choices: [
      md`a translation 2 units left and 2 units down`,
      md`a translation 5 units left and 8 units down`,
      md`a translation 3 units right and 4 units up`,
      md`a translation 3 units left and 4 units down`,
    ],
    answer: "D",
    explanation: md`Follow corner R through the steps you know.

1. Dilate by \(\tfrac12\): (2, 4) → (1, 2).
2. Rotate 180°: (1, 2) → (⁻1, ⁻2).
3. The last step must take (⁻1, ⁻2) to U(⁻4, ⁻6). That's 3 units left and 4 units down.

Check with S: (6, 4) → (3, 2) → (⁻3, ⁻2) → (⁻6, ⁻6), which is V. ✓`,
    distractorNotes: {
      A: md`This skips the dilation. The rotation alone takes R to (⁻2, ⁻4), but R is at (⁻1, ⁻2) after both steps.`,
      B: md`This skips the rotation. The dilation alone takes R to (1, 2), but R is at (⁻1, ⁻2) after both steps.`,
      C: md`This goes from UVW back to the figure after step 2. The slide should go the other way.`,
    },
  },
  {
    id: "8.G.3-34",
    standard: "NC.8.G.3",
    type: "mc",
    calculator: false,
    difficulty: 1,
    prompt: md`A figure is dilated with respect to the origin. The image is ***smaller*** than the original figure. Which number could be the scale factor?`,
    choices: [md`\(\tfrac{7}{8}\)`, md`1`, md`\(1\tfrac{1}{4}\)`, md`3`],
    answer: "A",
    explanation: md`A scale factor between 0 and 1 makes a figure smaller. Only \(\tfrac78\) is less than 1.`,
    distractorNotes: {
      B: md`A scale factor of 1 leaves every point where it is, so the image is the same size.`,
      C: md`\(1\tfrac14\) has a fraction in it, but it's more than 1. The image would be bigger.`,
      D: md`Multiplying by 3 makes the image 3 times as wide and 3 times as tall.`,
    },
  },
  {
    id: "8.G.3-35",
    standard: "NC.8.G.3",
    type: "mc",
    calculator: true,
    difficulty: 2,
    prompt: md`Imani is resizing a logo on a computer. The program uses a dilation with respect to the origin. One corner of the logo moves from (48, 30) to (67.2, 42). What is the scale factor of the dilation?`,
    choices: [md`about 0.71`, md`1.4`, md`12`, md`19.2`],
    answer: "B",
    explanation: md`Divide the image by the original: \(67.2 \div 48 = 1.4\). Check with the other coordinate: \(42 \div 30 = 1.4\). ✓`,
    distractorNotes: {
      A: md`This is \(48 \div 67.2\), the original divided by the image. The logo gets bigger, so the scale factor is more than 1.`,
      C: md`This is \(42 - 30\). A scale factor comes from dividing, not subtracting.`,
      D: md`This is \(67.2 - 48\). A scale factor comes from dividing, not subtracting.`,
    },
  },
  {
    id: "8.G.3-36",
    standard: "NC.8.G.3",
    type: "numeric",
    calculator: false,
    difficulty: 2,
    prompt: md`Two transformations are done to point W(⁻3, 5), in this order.

- First: a 90° clockwise rotation about the origin
- Second: a dilation with respect to the origin by a scale factor of 2

What is the \(x\)-coordinate of the final image?`,
    answer: "10",
    explanation: md`A 90° clockwise rotation takes \((x, y)\) to \((y, \ng x)\), so (⁻3, 5) → (5, 3). Then multiply both coordinates by 2: (5, 3) → (10, 6). The \(x\)-coordinate is 10.`,
  },
  {
    id: "8.G.3-37",
    standard: "NC.8.G.3",
    type: "mc",
    calculator: true,
    difficulty: 3,
    prompt: md`A rectangle has these measurements.

- Its perimeter is 24.6 units.
- Its area is 36 square units.

The rectangle is dilated with respect to the origin. The area of the image is 81 square units. What is the perimeter of the image?`,
    choices: [md`24.6 units`, md`36.9 units`, md`55.35 units`, md`69.6 units`],
    answer: "B",
    explanation: md`The area is multiplied by \(81 \div 36 = 2.25\). That's the scale factor squared. Since \(1.5 \times 1.5 = 2.25\), the scale factor is 1.5. The perimeter is multiplied by the scale factor once: \(1.5 \times 24.6 = 36.9\) units.`,
    distractorNotes: {
      A: md`This says the perimeter doesn't change. A dilation keeps the angles the same, but not the lengths.`,
      C: md`This multiplies the perimeter by 2.25, which is what happens to the **area**. Find the scale factor first.`,
      D: md`The area grew by \(81 - 36 = 45\), and this adds 45 to the perimeter. A dilation multiplies.`,
    },
  },
  {
    id: "8.G.3-38",
    standard: "NC.8.G.3",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`A pentagon is dilated with respect to the origin by a scale factor of \(\tfrac{1}{2}\). Which statement is ***not*** true?`,
    choices: [
      md`Each side of the image is half as long as the matching side of the pentagon.`,
      md`Each angle of the image has half the measure of the matching angle of the pentagon.`,
      md`The perimeter of the image is half the perimeter of the pentagon.`,
      md`Each corner of the image is half as far from the origin as the matching corner of the pentagon.`,
    ],
    answer: "B",
    explanation: md`A dilation multiplies every distance by the scale factor: the sides, the perimeter, and the distances from the origin. It doesn't change the angles. So the statement about half the angle measure is not true.`,
    distractorNotes: {
      A: md`This is true. Every side is multiplied by \(\tfrac12\).`,
      C: md`This is true. Every side is half as long, so the total is half as long.`,
      D: md`This is true. The dilation pulls every point halfway toward the origin.`,
    },
  },
  {
    id: "8.G.3-39",
    standard: "NC.8.G.3",
    type: "mc",
    calculator: true,
    difficulty: 2,
    prompt: md`A quadrilateral has an area of 12.5 square units. It is dilated with respect to the origin by a scale factor of 1.8. What is the area of the image?`,
    choices: [md`22.5 square units`, md`40.5 square units`, md`45 square units`, md`72.9 square units`],
    answer: "B",
    explanation: md`Area is multiplied by the scale factor squared: \(1.8 \times 1.8 = 3.24\). So the area is \(3.24 \times 12.5 = 40.5\) square units.`,
    distractorNotes: {
      A: md`This multiplies by 1.8 once. That works for lengths, but area is multiplied by \(1.8^2\).`,
      C: md`This multiplies by \(1.8 \times 2 = 3.6\). Squaring means \(1.8 \times 1.8 = 3.24\).`,
      D: md`This multiplies by 1.8 three times. Area has two dimensions, so multiply twice.`,
    },
  },
  {
    id: "8.G.3-40",
    standard: "NC.8.G.3",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`Each graph shows a solid triangle and its dashed image. Which graph shows a dilation with respect to the origin?`,
    choices: [
      pairChoice([[2, 2], [6, 2], [2, 4]], "(2, 2), (6, 2) and (2, 4)"),
      pairChoice([[2, -5], [6, -5], [2, -3]], "(2, ⁻5), (6, ⁻5) and (2, ⁻3)"),
      pairChoice([[1, 2], [3, 2], [1, 4]], "(1, 2), (3, 2) and (1, 4)"),
      pairChoice([[1, -1], [3, -1], [1, -2]], "(1, ⁻1), (3, ⁻1) and (1, ⁻2)"),
    ],
    answer: "A",
    explanation: md`In a dilation with respect to the origin, both coordinates of every corner are multiplied by the same number. In the first graph, (1, 1) → (2, 2), (3, 1) → (6, 2), and (1, 2) → (2, 4). Every coordinate is multiplied by 2.`,
    distractorNotes: {
      B: md`The image is twice as big, but it has also been slid down. A dilation would take (1, 1) to (2, 2), not (2, ⁻5).`,
      C: md`Only the \(y\)-coordinates are multiplied by 2. The triangle gets taller but not wider, so its shape changes.`,
      D: md`The image is the same size. This is a reflection across the \(x\)-axis.`,
    },
  },
  {
    id: "8.G.4-01",
    standard: "NC.8.G.4",
    type: "mc",
    calculator: false,
    difficulty: 1,
    prompt: md`Which sequence of transformations makes an image that is similar to the original figure but ***not*** congruent to it?`,
    choices: [
      md`a 90° rotation, then a dilation by a scale factor of 3`,
      md`a reflection, then a translation`,
      md`a translation, then a dilation by a scale factor of 1`,
      md`a 180° rotation, then a reflection`,
    ],
    answer: "A",
    explanation: md`Translations, reflections and rotations keep a figure the same size. A dilation by 3 makes it bigger but keeps its shape. So the image is similar, but not congruent.`,
    distractorNotes: {
      B: md`Both of these are rigid motions, so the image is congruent to the original.`,
      C: md`A dilation by a scale factor of 1 changes nothing. The image is still the same size, so it's congruent.`,
      D: md`Both of these are rigid motions, so the image is congruent to the original.`,
    },
  },
  {
    id: "8.G.4-02",
    standard: "NC.8.G.4",
    type: "numeric",
    calculator: false,
    difficulty: 1,
    prompt: md`Triangle ABC is similar to triangle DEF.

${shapePair("Triangles ABC and DEF. In triangle ABC, AB is 6 cm and BC is 8 cm. In triangle DEF, DE is 9 cm, and EF is marked with a question mark.", { names: ["A", "B", "C"], points: triangle(6, 8, 7), sides: ["6 cm", "8 cm", ""] }, { names: ["D", "E", "F"], points: triangle(9, 12, 10.5), sides: ["9 cm", "?", ""] })}

What is the length, in centimeters, of side EF?`,
    unit: "centimeters",
    answer: "12",
    explanation: md`Side AB matches side DE, so the scale factor is \(9 \div 6 = 1.5\). Side BC matches side EF, so EF is \(1.5 \times 8 = 12\) centimeters.`,
  },
  {
    id: "8.G.4-03",
    standard: "NC.8.G.4",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`Triangle ABC is similar to triangle DEF.

${grid("Two triangles on a coordinate grid. Triangle ABC has A at (⁻6, ⁻4), B at (⁻2, ⁻4) and C at (⁻2, 4). Triangle DEF has D at (2, 1), E at (4, 1) and F at (4, 5).", 7, [
  { points: [[-6, -4], [-2, -4], [-2, 4]], labels: ["A", "B", "C"] },
  { points: [[2, 1], [4, 1], [4, 5]], labels: ["D", "E", "F"], color: 2, dashed: true },
])}

Which sequence of transformations maps triangle ABC onto triangle DEF?`,
    choices: [
      md`a dilation with respect to the origin by a scale factor of 2, then a translation 5 units right and 3 units up`,
      md`a dilation with respect to the origin by a scale factor of \(\tfrac{1}{2}\), then a translation 8 units right and 5 units up`,
      md`a dilation with respect to the origin by a scale factor of \(\tfrac{1}{2}\), then a translation 5 units left and 3 units down`,
      md`a dilation with respect to the origin by a scale factor of \(\tfrac{1}{2}\), then a translation 5 units right and 3 units up`,
    ],
    answer: "D",
    explanation: md`Side AB is 4 units long and side DE is 2 units long, so the scale factor is \(2 \div 4 = \tfrac12\). The dilation takes A(⁻6, ⁻4) to (⁻3, ⁻2). To get from (⁻3, ⁻2) to D(2, 1), go 5 units right and 3 units up.`,
    distractorNotes: {
      A: md`DEF is smaller than ABC, so the scale factor must be less than 1.`,
      B: md`This measures the slide from A(⁻6, ⁻4). After the dilation, that corner is at (⁻3, ⁻2), so start there.`,
      C: md`The slide goes the wrong way. DEF is to the right of ABC and higher up.`,
    },
  },
  {
    id: "8.G.4-04",
    standard: "NC.8.G.4",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`A rectangle is 6 inches by 10 inches. Which rectangle is similar to it?`,
    choices: [
      md`3 inches by 7 inches`,
      md`8 inches by 12 inches`,
      md`9 inches by 15 inches`,
      md`12 inches by 15 inches`,
    ],
    answer: "C",
    explanation: md`Both sides must be multiplied by the same scale factor. \(9 \div 6 = 1.5\) and \(15 \div 10 = 1.5\), so the 9-by-15 rectangle is similar.`,
    distractorNotes: {
      A: md`This **subtracts** 3 from each side. Similar figures come from multiplying: \(3 \div 6 = 0.5\), but \(7 \div 10 = 0.7\).`,
      B: md`This **adds** 2 to each side. Similar figures come from multiplying.`,
      D: md`The 6-inch side is multiplied by 2, but the 10-inch side is multiplied by only 1.5.`,
    },
  },
  {
    id: "8.G.4-05",
    standard: "NC.8.G.4",
    type: "numeric",
    calculator: true,
    difficulty: 2,
    prompt: md`Quadrilateral JKLM is similar to quadrilateral WXYZ.

${shapePair("Quadrilaterals JKLM and WXYZ. In JKLM, JK is 7.5 m and KL is 6.5 m. In WXYZ, WX is 12 m, and XY is marked with a question mark.", { names: ["J", "K", "L", "M"], points: [[0, 0], [7.5, 0], [5, 6], [1.5, 6]], sides: ["7.5 m", "6.5 m", "", ""] }, { names: ["W", "X", "Y", "Z"], points: [[0, 0], [12, 0], [8, 9.6], [2.4, 9.6]], sides: ["12 m", "?", "", ""] })}

What is the length, in meters, of side XY?`,
    unit: "meters",
    answer: "10.4",
    explanation: md`Side JK matches side WX, so the scale factor is \(12 \div 7.5 = 1.6\). Side KL matches side XY, so XY is \(1.6 \times 6.5 = 10.4\) meters.`,
  },
  {
    id: "8.G.4-06",
    standard: "NC.8.G.4",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`Quadrilateral ABCD is similar to quadrilateral WXYZ. The scale factor from ABCD to WXYZ is 2. These are the angles of ABCD.

- Angle A measures 70°.
- Angle B measures 110°.
- Angle C measures 95°.
- Angle D measures 85°.

What is the measure of angle Y?`,
    choices: [md`85°`, md`95°`, md`110°`, md`190°`],
    answer: "B",
    explanation: md`The order of the letters tells you what matches. Y is third in WXYZ, and C is third in ABCD, so angle Y matches angle C. Matching angles in similar figures are equal, so angle Y measures 95°.`,
    distractorNotes: {
      A: md`That's angle D, which matches angle Z. Count the letters: C and Y are both third.`,
      C: md`That's angle B, which matches angle X. Count the letters: C and Y are both third.`,
      D: md`This doubles angle C. The scale factor multiplies the side lengths, not the angles.`,
    },
  },
  {
    id: "8.G.4-07",
    standard: "NC.8.G.4",
    type: "mc",
    calculator: false,
    difficulty: 1,
    prompt: md`Triangle GHK is reflected across the \(x\)-axis. Then it is dilated with respect to the origin by a scale factor of 4. The final image is triangle PQR. Which statement is true?`,
    choices: [
      md`The triangles are similar, and their matching angles are equal.`,
      md`The triangles are similar, and each angle of PQR is 4 times the matching angle of GHK.`,
      md`The triangles are congruent, and their matching angles are equal.`,
      md`The triangles are neither similar nor congruent, because one was reflected.`,
    ],
    answer: "A",
    explanation: md`A rigid motion and a dilation always make a similar figure. Matching angles of similar figures are equal. The sides of PQR are 4 times as long, so the triangles aren't congruent.`,
    distractorNotes: {
      B: md`The **sides** are 4 times as long. The angles don't change.`,
      C: md`The angles are equal, but the sides of PQR are 4 times as long. Congruent figures are the same size.`,
      D: md`A reflection flips a figure but keeps its shape. The triangles are still similar.`,
    },
  },
  {
    id: "8.G.4-08",
    standard: "NC.8.G.4",
    type: "numeric",
    calculator: true,
    difficulty: 1,
    prompt: md`A poster is 17 inches wide and 22 inches long. A print shop makes a similar poster that is 55 inches long. How wide, in inches, is the larger poster?`,
    unit: "inches",
    answer: "42.5",
    explanation: md`The lengths match, so the scale factor is \(55 \div 22 = 2.5\). Multiply the width by the same number: \(2.5 \times 17 = 42.5\) inches.`,
  },
  {
    id: "8.G.4-09",
    standard: "NC.8.G.4",
    type: "mc",
    calculator: true,
    difficulty: 2,
    prompt: md`Omar and a flagpole both cast shadows on flat ground. The two right triangles are similar.

- Omar is 5.5 feet tall, and his shadow is 4.4 feet long.
- The flagpole's shadow is 14 feet long.

${shapePair("Two right triangles. The small one is 5.5 feet tall and 4.4 feet wide at the bottom. The large one is 14 feet wide at the bottom, and its height is marked with a question mark.", { names: ["a", "b", "c"], points: [[0, 0], [4.4, 0], [0, 5.5]], sides: ["4.4 ft", "", "5.5 ft"], right: 0, unnamed: true }, { names: ["d", "e", "f"], points: [[0, 0], [14, 0], [0, 17.5]], sides: ["14 ft", "", "?"], right: 0, unnamed: true })}

How tall is the flagpole?`,
    choices: [md`19.5 feet`, md`17.5 feet`, md`15.1 feet`, md`11.2 feet`],
    answer: "B",
    explanation: md`Omar's height is \(5.5 \div 4.4 = 1.25\) times as long as his shadow. The triangles are similar, so the same is true for the flagpole: \(1.25 \times 14 = 17.5\) feet.`,
    distractorNotes: {
      A: md`This adds Omar's height to the shadow: \(14 + 5.5\). Similar figures come from multiplying.`,
      C: md`Omar is 1.1 feet taller than his shadow is long, and this adds 1.1 to 14. Similar figures come from multiplying.`,
      D: md`This uses the ratio upside down: \(14 \times 4.4 \div 5.5\). Omar is taller than his shadow is long, so the flagpole must be, too.`,
    },
  },
  {
    id: "8.G.4-10",
    standard: "NC.8.G.4",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`Triangle ABC is similar to triangle DEF.

${shapePair("Triangles ABC and DEF. In triangle ABC, AB is 10 in and BC is 14 in. In triangle DEF, DE is 15 in and EF is x.", { names: ["A", "B", "C"], points: triangle(10, 14, 12), sides: ["10 in", "14 in", ""] }, { names: ["D", "E", "F"], points: triangle(15, 21, 18), sides: ["15 in", "x", ""] })}

Which equation can be used to find \(x\), the length of side EF in inches?`,
    choices: [
      md`\(15 - 10 = x - 14\)`,
      md`\(\dfrac{10}{15} = \dfrac{x}{14}\)`,
      md`\(\dfrac{10}{14} = \dfrac{x}{15}\)`,
      md`\(\dfrac{10}{15} = \dfrac{14}{x}\)`,
    ],
    answer: "D",
    explanation: md`AB matches DE, and BC matches EF. Write each ratio in the same order, with triangle ABC on top: \(\dfrac{10}{15} = \dfrac{14}{x}\).`,
    distractorNotes: {
      A: md`This says each side is 5 inches longer. In similar figures the sides are multiplied by the same number.`,
      B: md`The first ratio is ABC over DEF, but the second is DEF over ABC. Keep the same order.`,
      C: md`The first ratio is AB over BC, so the second must be DE over EF. That's 15 over \(x\), not \(x\) over 15.`,
    },
  },
  {
    id: "8.G.4-11",
    standard: "NC.8.G.4",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`In the figure, triangle ADE is similar to triangle ABC.

${fig({
  kind: "geometry",
  alt: "Triangle ABC with a segment DE across it, parallel to the bottom side BC. D is on side AB and E is on side AC. AD is 6 cm, DB is 3 cm and DE is 8 cm. BC is marked with a question mark.",
  points: { A: [3, 8.485], B: [0, 0], C: [12, 0], D: [1, 2.828], E: [9, 2.828] },
  names: { A: "n", B: "sw", C: "se", D: "w", E: "e" },
  polygons: [{ points: ["A", "B", "C"] }],
  segments: [
    { from: "A", to: "D", label: "6 cm", side: "right" },
    { from: "D", to: "B", label: "3 cm", side: "right" },
    { from: "D", to: "E", label: "8 cm", side: "left" },
    { from: "B", to: "C", label: "?", side: "right" },
  ],
})}

What is the length of side BC?`,
    choices: [md`16 cm`, md`12 cm`, md`11 cm`, md`4 cm`],
    answer: "B",
    explanation: md`Side AD of the small triangle matches side AB of the large one. AB is \(6 + 3 = 9\) cm, so the scale factor is \(9 \div 6 = 1.5\). Side DE matches side BC, so BC is \(1.5 \times 8 = 12\) cm.`,
    distractorNotes: {
      A: md`This uses \(6 \div 3 = 2\) as the scale factor. But 3 cm is only part of a side. The whole side AB is \(6 + 3 = 9\) cm.`,
      C: md`This adds 3 cm to DE. Similar figures come from multiplying.`,
      D: md`This uses \(3 \div 6 = \tfrac12\) as the scale factor. Compare whole sides, AB and AD: \(9 \div 6\).`,
    },
  },
  {
    id: "8.G.4-12",
    standard: "NC.8.G.4",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`The sides of a triangle are 4 cm, 6 cm and 9 cm long. Which side lengths make a triangle that is similar to it?`,
    choices: [
      md`6 cm, 8 cm, 11 cm`,
      md`6 cm, 9 cm, 12 cm`,
      md`8 cm, 12 cm, 13 cm`,
      md`8 cm, 12 cm, 18 cm`,
    ],
    answer: "D",
    explanation: md`All three sides must be multiplied by the same number. \(4 \times 2 = 8\), \(6 \times 2 = 12\), and \(9 \times 2 = 18\). So 8 cm, 12 cm and 18 cm make a similar triangle.`,
    distractorNotes: {
      A: md`This **adds** 2 to each side. Similar figures come from multiplying.`,
      B: md`The first two sides are multiplied by 1.5, but \(9 \times 1.5 = 13.5\), not 12.`,
      C: md`The first two sides are multiplied by 2, but \(9 \times 2 = 18\), not 13.`,
    },
  },
  {
    id: "8.G.4-13",
    standard: "NC.8.G.4",
    type: "numeric",
    calculator: true,
    difficulty: 1,
    prompt: md`Two hexagon tiles are similar. One side of the small tile is 8.4 centimeters long. The matching side of the large tile is 13.44 centimeters long. What is the scale factor from the small tile to the large tile?`,
    answer: "1.6",
    explanation: md`Going from small to large, divide the large length by the small length: \(13.44 \div 8.4 = 1.6\).`,
  },
  {
    id: "8.G.4-14",
    standard: "NC.8.G.4",
    type: "numeric",
    calculator: true,
    difficulty: 2,
    prompt: md`The sides of a triangle are 5.2 cm, 7.4 cm and 9.6 cm long. The ***shortest*** side of a similar triangle is 13 cm long. What is the perimeter, in centimeters, of the similar triangle?`,
    unit: "centimeters",
    answer: "55.5",
    explanation: md`The shortest sides match, so the scale factor is \(13 \div 5.2 = 2.5\). The first triangle's perimeter is \(5.2 + 7.4 + 9.6 = 22.2\) cm. The perimeter is multiplied by the scale factor, too: \(2.5 \times 22.2 = 55.5\) cm.`,
  },
  {
    id: "8.G.4-15",
    standard: "NC.8.G.4",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`Triangle ABC and triangle DEF are shown.

${grid("Two triangles on a coordinate grid. Triangle ABC has A at (2, 1), B at (2, 3) and C at (5, 1). Triangle DEF has D at (⁻2, 4), E at (⁻6, 4) and F at (⁻2, 10).", [[-8, 8], [-2, 12]], [
  { points: [[2, 1], [2, 3], [5, 1]], labels: ["A", "B", "C"] },
  { points: [[-2, 4], [-6, 4], [-2, 10]], labels: ["D", "E", "F"], color: 2, dashed: true },
])}

Which sequence of transformations shows that the triangles are similar?`,
    choices: [
      md`a 90° counterclockwise rotation about the origin, then a dilation with respect to the origin by a scale factor of 2`,
      md`a 90° clockwise rotation about the origin, then a dilation with respect to the origin by a scale factor of 2`,
      md`a 180° rotation about the origin, then a dilation with respect to the origin by a scale factor of 2`,
      md`a reflection across the \(y\)-axis, then a dilation with respect to the origin by a scale factor of 2`,
    ],
    answer: "A",
    explanation: md`A 90° counterclockwise rotation takes \((x, y)\) to \((\ng y, x)\). Then double both coordinates.

- A(2, 1) → (⁻1, 2) → (⁻2, 4), which is D. ✓
- B(2, 3) → (⁻3, 2) → (⁻6, 4), which is E. ✓
- C(5, 1) → (⁻1, 5) → (⁻2, 10), which is F. ✓`,
    distractorNotes: {
      B: md`This turns the wrong way. It takes A to (1, ⁻2) and then (2, ⁻4), below the \(x\)-axis.`,
      C: md`This turns too far. It takes A to (⁻2, ⁻1) and then (⁻4, ⁻2), below the \(x\)-axis.`,
      D: md`This puts the image on the correct side, but it takes A to (⁻2, 1) and then (⁻4, 2). D is at (⁻2, 4).`,
    },
  },
  {
    id: "8.G.4-16",
    standard: "NC.8.G.4",
    type: "mc",
    calculator: true,
    difficulty: 3,
    prompt: md`Two triangular flower beds in a park are similar.

- The shortest side of the small bed is 6 feet long.
- The area of the small bed is 24 square feet.
- The shortest side of the large bed is 15 feet long.

Mulch costs $1.50 per square foot. How much will it cost to cover the large bed with mulch?`,
    choices: [md`$49.50`, md`$90.00`, md`$225.00`, md`$562.50`],
    answer: "C",
    explanation: md`The scale factor is \(15 \div 6 = 2.5\). Area is multiplied by the scale factor squared: \(2.5 \times 2.5 = 6.25\). So the large bed's area is \(6.25 \times 24 = 150\) square feet. The mulch costs \(150 \times 1.50 = 225\) dollars.`,
    distractorNotes: {
      A: md`The side is 9 feet longer, and this adds 9 to the area. Similar figures come from multiplying.`,
      B: md`This multiplies the area by 2.5 once. Area is multiplied by the scale factor squared.`,
      D: md`This multiplies the area by 2.5 three times. Area is multiplied by the scale factor twice.`,
    },
  },
  {
    id: "8.G.4-17",
    standard: "NC.8.G.4",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`Rectangle JKLM and rectangle NPQR are shown.

${grid("Two rectangles on a coordinate grid. Rectangle JKLM has corners J(⁻6, ⁻1), K(⁻4, ⁻1), L(⁻4, 3) and M(⁻6, 3). Rectangle NPQR has corners N(1, ⁻2), P(6, ⁻2), Q(6, 5) and R(1, 5).", 7, [
  { points: [[-6, -1], [-4, -1], [-4, 3], [-6, 3]], labels: ["J", "K", "L", "M"] },
  { points: [[1, -2], [6, -2], [6, 5], [1, 5]], labels: ["N", "P", "Q", "R"], color: 2 },
])}

Are the rectangles similar?`,
    choices: [
      md`Yes, because all of their angles are 90°.`,
      md`Yes, because each side of NPQR is 3 units longer than the matching side of JKLM.`,
      md`No, because the rectangles are different sizes.`,
      md`No, because the widths and the heights are ***not*** multiplied by the same number.`,
    ],
    answer: "D",
    explanation: md`JKLM is 2 units wide and 4 units tall. NPQR is 5 units wide and 7 units tall. The width is multiplied by \(5 \div 2 = 2.5\), but the height is multiplied by \(7 \div 4 = 1.75\). Those aren't equal, so the rectangles aren't similar.`,
    distractorNotes: {
      A: md`Equal angles aren't enough for rectangles. The sides have to be multiplied by the same number, too.`,
      B: md`The sides are 3 units longer, but adding the same amount doesn't keep the shape. Similar figures come from multiplying.`,
      C: md`Similar figures **can** be different sizes. It's the shape that has to be the same.`,
    },
  },
  {
    id: "8.G.4-18",
    standard: "NC.8.G.4",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`Triangle RST is similar to triangle XYZ.

${shapePair("Triangles RST and XYZ. Triangle XYZ is smaller and has been turned. In triangle RST, RS is 12 ft, ST is 18 ft and TR is 15 ft. In triangle XYZ, XY is 8 ft, and YZ is marked with a question mark.", { names: ["R", "S", "T"], points: triangle(12, 18, 15), sides: ["12 ft", "18 ft", "15 ft"] }, { names: ["X", "Y", "Z"], points: triangle(8, 12, 10, 180), sides: ["8 ft", "?", ""] })}

What is the length of side YZ?`,
    choices: [md`10 feet`, md`12 feet`, md`14 feet`, md`27 feet`],
    answer: "B",
    explanation: md`Use the order of the letters. RS matches XY, so the scale factor is \(8 \div 12 = \tfrac23\). ST matches YZ, so YZ is \(\tfrac23 \times 18 = 12\) feet.`,
    distractorNotes: {
      A: md`This is \(\tfrac23 \times 15\), the length of XZ. Side YZ matches side ST, which is 18 feet.`,
      C: md`XY is 4 feet shorter than RS, and this subtracts 4 from 18. Similar figures come from multiplying.`,
      D: md`This divides by \(\tfrac23\). Triangle XYZ is smaller, so YZ must be shorter than 18 feet.`,
    },
  },
  {
    id: "8.G.4-19",
    standard: "NC.8.G.4",
    type: "mc",
    calculator: false,
    difficulty: 1,
    prompt: md`Triangle KLM is similar to triangle PQR. Which side matches side LM?`,
    choices: [md`side QR`, md`side PR`, md`side PQ`, md`side KM`],
    answer: "A",
    explanation: md`The order of the letters tells you what matches: K and P, L and Q, M and R. So side LM matches side QR.`,
    distractorNotes: {
      B: md`Side PR matches side KM, because P goes with K and R goes with M.`,
      C: md`Side PQ matches side KL, because P goes with K and Q goes with L.`,
      D: md`Side KM is in the same triangle as LM. The matching side is in triangle PQR.`,
    },
  },
  {
    id: "8.G.4-20",
    standard: "NC.8.G.4",
    type: "numeric",
    calculator: false,
    difficulty: 3,
    prompt: md`A rectangle is 8 centimeters by 12 centimeters. A smaller rectangle is similar to it and has a perimeter of 30 centimeters. What is the area, in square centimeters, of the smaller rectangle?`,
    unit: "square centimeters",
    answer: "54",
    explanation: md`The large rectangle's perimeter is \(8 + 12 + 8 + 12 = 40\) cm. Perimeters are multiplied by the scale factor, so it's \(30 \div 40 = \tfrac34\). The smaller rectangle is \(\tfrac34 \times 8 = 6\) cm by \(\tfrac34 \times 12 = 9\) cm. Its area is \(6 \times 9 = 54\) square centimeters.`,
  },
];
