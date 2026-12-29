import type { LessonCard } from "../../engine/types";
import { fig } from "../../visuals/figure";
import { md } from "../helpers";
import { beforeAndAfter, grid, shapePair, triangle } from "./figures";
import { dilatePoint, dilationMeasures, findScaleFactor, missingSide, sequenceWithDilation, similarRectangle } from "./generators";
import { dilating, measures, missingSides, scaleFactors, sequences } from "./lesson-questions";

/** "8.G.3-21" and so on. */
const g3 = (...ns: number[]) => ns.map((n) => `8.G.3-${String(n).padStart(2, "0")}`);
const g4 = (...ns: number[]) => ns.map((n) => `8.G.4-${String(n).padStart(2, "0")}`);

export const cards: LessonCard[] = [
  {
    id: "dilations-from-the-origin",
    title: "Dilations from the origin",
    body: md`
Translations, reflections and rotations never change a figure's size. A **dilation** does. It makes a figure bigger or smaller but keeps its shape, like zooming in or out on a picture.

The **scale factor** tells you how much to zoom. On this test, dilations are "with respect to the origin." That means every point moves straight away from (0, 0), or straight toward it.

**To dilate a point, multiply both coordinates by the scale factor.** With a scale factor of \(k\):

\[(x, y) \to (kx, ky)\]

Here is a triangle dilated by a scale factor of 2. The image is dashed.

${grid(
  "Triangle ABC has A at (1, 2), B at (3, 1) and C at (3, 3). Its dashed image has A′ at (2, 4), B′ at (6, 2) and C′ at (6, 6). Dashed green lines from the origin pass through each corner and its image.",
  [[0, 8], [0, 7]],
  [
    { points: [[1, 2], [3, 1], [3, 3]] },
    { points: [[2, 4], [6, 2], [6, 6]], color: 2, dashed: true },
  ],
  {
    paths: ([[2, 4], [6, 2], [6, 6]] as const).map((p) => ({ points: [[0, 0], p] as const, color: 3 as const, dashed: true })),
    points: [
      { at: [1, 2], label: "A", dir: "nw" }, { at: [3, 1], label: "B", dir: "se" }, { at: [3, 3], label: "C", dir: "e" },
      { at: [2, 4], label: "A′", dir: "nw" }, { at: [6, 2], label: "B′", dir: "se" }, { at: [6, 6], label: "C′", dir: "ne" },
    ],
  },
)}

- A(1, 2) → A′(2, 4)
- B(3, 1) → B′(6, 2)
- C(3, 3) → C′(6, 6)

**Bigger or smaller?**

- A scale factor **greater than 1** makes the figure bigger.
- A scale factor **between 0 and 1** makes it smaller. With a scale factor of \(\tfrac13\), (⁻9, 6) → (⁻3, 2).
- A scale factor of **exactly 1** changes nothing.

**Watch out:** always multiply, never add. And multiply *both* coordinates. If you change only one, the figure gets stretched out of shape.
`,
    check: {
      type: "mc",
      prompt: md`Point B is at (4, ⁻1). It is dilated with respect to the origin by a scale factor of 3. What are the coordinates of B′?`,
      choices: [md`(4, ⁻3)`, md`(7, 2)`, md`(12, ⁻3)`, md`(12, ⁻1)`],
      answer: "C",
      explanation: md`Multiply both coordinates by 3: \(3 \times 4 = 12\) and \(3 \times (\ng 1) = \ng 3\). So B′ is at (12, ⁻3).`,
      distractorNotes: {
        A: md`This multiplies only the \(y\)-coordinate. Multiply both.`,
        B: md`This adds 3 to each coordinate. A dilation multiplies.`,
        D: md`This multiplies only the \(x\)-coordinate. Multiply both.`,
      },
    },
    practice: {
      questions: dilating,
      generators: [dilatePoint],
      quiz: g3(21, 22, 23, 34, 40),
    },
  },
  {
    id: "dilation-scale-factor",
    title: "Finding the scale factor",
    body: md`
A dilation multiplies by the scale factor. So to **find** the scale factor, divide:

\[\text{scale factor} = \frac{\text{image}}{\text{original}}\]

You can use a side length or a coordinate. Just make sure the two numbers match.

> The solid triangle is dilated with respect to the origin. The dashed triangle is its image. What is the scale factor?

${grid("A coordinate grid with two triangles. The solid triangle has corners (⁻6, 4), (⁻2, 4) and (⁻2, 6). The dashed triangle has corners (⁻3, 2), (⁻1, 2) and (⁻1, 3).", [[-7, 2], [-1, 7]], beforeAndAfter([[-6, 4], [-2, 4], [-2, 6]], [[-3, 2], [-1, 2], [-1, 3]]))}

- **With side lengths:** the bottom side goes from 4 units long to 2 units long. \(2 \div 4 = \tfrac12\).
- **With coordinates:** the corner (⁻2, 6) goes to (⁻1, 3). \(3 \div 6 = \tfrac12\).

The scale factor is \(\tfrac12\). That makes sense, because the image is smaller.

**Don't divide backward.** If you go from the small triangle to the big one, the scale factor is 2, not \(\tfrac12\). Check with size: a bigger image needs a scale factor greater than 1.

**Going back to the original.** If you know the image, undo the dilation by **dividing** by the scale factor.

> A dilation by a scale factor of 5 takes point P to P′(15, ⁻10). Where is P?

\(15 \div 5 = 3\) and \(\ng 10 \div 5 = \ng 2\), so P is at (3, ⁻2). When the scale factor is a fraction, dividing means flipping it: dividing by \(\tfrac13\) is the same as multiplying by 3.
`,
    check: {
      type: "numeric",
      prompt: md`A dilation with respect to the origin takes C(2, 5) to C′(8, 20). What is the scale factor?`,
      answer: "4",
      explanation: md`Divide the image by the original: \(8 \div 2 = 4\). The other coordinate agrees: \(20 \div 5 = 4\).`,
    },
    practice: {
      questions: scaleFactors,
      generators: [findScaleFactor],
      quiz: g3(24, 25, 30, 35),
    },
  },
  {
    id: "what-dilations-change",
    title: "What a dilation changes",
    body: md`
Suppose the scale factor is \(k\). Here is what happens to each part of a figure:

| Part | What happens |
|---|---|
| Angles | stay the **same** |
| Side lengths | are multiplied by \(k\) |
| Perimeter | is multiplied by \(k\) |
| Area | is multiplied by \(k \times k\), or \(k^2\) |

A dilation doesn't tilt anything, either. Each side of the image is **parallel** to the matching side of the original (or on the same line, if the side points at the origin).

**Why is area different?** Look at this rectangle dilated by a scale factor of 2.

${fig({
  kind: "geometry",
  alt: "Two rectangles. The small one is 3 units by 2 units. The large one is 6 units by 4 units. Dashed lines cut the large one into four copies of the small one.",
  points: { A: [0, 0], B: [3, 0], C: [3, 2], D: [0, 2], E: [5.5, 0], F: [11.5, 0], G: [11.5, 4], H: [5.5, 4], J: [8.5, 0], K: [8.5, 4], L: [5.5, 2], M: [11.5, 2] },
  polygons: [{ points: ["A", "B", "C", "D"] }, { points: ["E", "F", "G", "H"] }],
  segments: [
    { from: "J", to: "K", dashed: true }, { from: "L", to: "M", dashed: true },
    { from: "A", to: "B", label: "3", side: "right" }, { from: "B", to: "C", label: "2", side: "right" },
    { from: "E", to: "F", label: "6", side: "right" }, { from: "F", to: "G", label: "4", side: "right" },
  ],
})}

The width doubles **and** the height doubles. So four copies of the small rectangle fit in the large one, not two.

- Perimeter: 10 units → 20 units. That's 2 times as much.
- Area: 6 square units → 24 square units. That's \(2^2 = 4\) times as much.

**With a fraction:** a scale factor of \(\tfrac12\) multiplies area by \(\tfrac12 \times \tfrac12 = \tfrac14\).

**Working backward from area.** A dilation takes a figure from 5 square units to 45 square units. The area is multiplied by \(45 \div 5 = 9\). Since \(3 \times 3 = 9\), the scale factor is 3, not 9.
`,
    check: {
      type: "numeric",
      prompt: md`The area of a triangle is 7 square units. The triangle is dilated with respect to the origin by a scale factor of 3. What is the area, in square units, of the image?`,
      unit: "square units",
      answer: "63",
      explanation: md`Area is multiplied by the scale factor squared: \(3 \times 3 = 9\). So the area is \(9 \times 7 = 63\) square units.`,
    },
    practice: {
      questions: measures,
      generators: [dilationMeasures],
      quiz: g3(26, 27, 28, 29, 37, 38, 39),
    },
  },
  {
    id: "similar-by-transformations",
    title: "Similar figures and sequences",
    body: md`
Two figures are **similar** if they have the same shape. In transformation words: you can map one onto the other with rigid motions **and** a dilation.

- Only translations, reflections and rotations → the figures are **congruent** (same shape, same size).
- Add a dilation that changes the size → the figures are **similar** but not congruent.

**Doing a sequence.** Take one step at a time, and use the new point for the next step. Here is a reminder of the rules from the last unit:

| Transformation | Rule |
|---|---|
| Reflection across the \(x\)-axis | \((x, y) \to (x, \ng y)\) |
| Reflection across the \(y\)-axis | \((x, y) \to (\ng x, y)\) |
| 90° clockwise rotation about the origin | \((x, y) \to (y, \ng x)\) |
| 90° counterclockwise rotation about the origin | \((x, y) \to (\ng y, x)\) |
| 180° rotation about the origin | \((x, y) \to (\ng x, \ng y)\) |

Order can matter. Dilate (1, 4) by 2 and *then* slide 3 right, and you get (2, 8) → (5, 8). Slide first and *then* dilate, and you get (4, 4) → (8, 8).

**Finding a sequence.** What takes triangle ABC to triangle DEF?

${grid("Triangle ABC has A at (1, 1), B at (3, 1) and C at (1, 2). Triangle DEF has D at (⁻4, 5), E at (⁻8, 5) and F at (⁻4, 7).", [[-9, 5], [-1, 8]], [
  { points: [[1, 1], [3, 1], [1, 2]], labels: ["A", "B", "C"] },
  { points: [[-4, 5], [-8, 5], [-4, 7]], labels: ["D", "E", "F"], color: 2, dashed: true },
])}

1. **Size.** AB is 2 units long and DE is 4 units long, so the scale factor is \(4 \div 2 = 2\).
2. **Flip or turn.** B is to the right of A, but E is to the left of D. The triangle is still right side up. So it was reflected across the \(y\)-axis.
3. **Slide.** Follow A through the first two steps: (1, 1) → (2, 2) → (⁻2, 2). It has to end at D(⁻4, 5). That's 2 units left and 3 units up.

Then check with another corner: B(3, 1) → (6, 2) → (⁻6, 2) → (⁻8, 5), which is E. ✓

If one step is missing, do the same thing: follow a corner through the steps you know, and see what's left to do.
`,
    check: {
      type: "mc",
      prompt: md`Point G(2, 3) is dilated with respect to the origin by a scale factor of 2. Then it is reflected across the \(x\)-axis. What are the coordinates of the final image?`,
      choices: [md`(⁻4, 6)`, md`(2, ⁻3)`, md`(4, ⁻6)`, md`(4, 6)`],
      answer: "C",
      explanation: md`Dilate: (2, 3) → (4, 6). Then a reflection across the \(x\)-axis changes the sign of \(y\): (4, 6) → (4, ⁻6).`,
      distractorNotes: {
        A: md`This reflects across the \(y\)-axis. A reflection across the \(x\)-axis changes the sign of \(y\).`,
        B: md`This leaves out the dilation.`,
        D: md`This leaves out the reflection.`,
      },
    },
    practice: {
      questions: sequences,
      generators: [sequenceWithDilation],
      quiz: [...g3(31, 32, 33, 36), ...g4(1, 3, 7, 15)],
    },
  },
  {
    id: "similar-figures-missing-sides",
    title: "Missing sides in similar figures",
    body: md`
In similar figures, **matching angles are equal**, and **every side is multiplied by the same scale factor**.

The order of the letters tells you what matches. If triangle ABC is similar to triangle DEF, then A matches D, B matches E, and C matches F. So side BC matches side EF, even if one triangle has been turned.

> Triangle ABC is similar to triangle DEF. Find EF.

${shapePair("Triangles ABC and DEF. In triangle ABC, AB is 8 cm and BC is 10 cm. In triangle DEF, DE is 12 cm and EF is x.", { names: ["A", "B", "C"], points: triangle(8, 10, 9), sides: ["8 cm", "10 cm", ""] }, { names: ["D", "E", "F"], points: triangle(12, 15, 13.5), sides: ["12 cm", "x", ""] })}

1. Find a matching pair of sides you know: AB = 8 and DE = 12.
2. Scale factor: \(12 \div 8 = 1.5\).
3. Multiply the side that matches EF: \(1.5 \times 10 = 15\) cm.

A proportion works, too. Keep the same triangle on top in both ratios: \(\dfrac{8}{12} = \dfrac{10}{x}\).

**Don't add.** DE is 4 cm longer than AB, but EF is *not* 4 cm longer than BC.

**Are they similar?** Divide each pair of matching sides. A 4-by-6 rectangle and a 6-by-9 rectangle are similar, because \(6 \div 4 = 1.5\) and \(9 \div 6 = 1.5\). A 4-by-6 rectangle and a 6-by-8 rectangle are not, because \(8 \div 6\) isn't 1.5.

**A triangle inside a triangle.** Compare whole sides, not pieces. Here triangle PQR is similar to triangle PST. PQ is 4 ft, but PS is \(4 + 8 = 12\) ft, so the scale factor is \(12 \div 4 = 3\). ST is \(3 \times 5 = 15\) ft.

${fig({
  kind: "geometry",
  alt: "Triangle PST with a segment QR across it, parallel to the bottom side ST. Q is on side PS and R is on side PT. PQ is 4 ft, QS is 8 ft and QR is 5 ft.",
  size: 220,
  points: { P: [4, 11.314], S: [0, 0], T: [15, 0], Q: [2.6667, 7.5425], R: [7.6667, 7.5425] },
  names: { P: "n", S: "sw", T: "se", Q: "w", R: "e" },
  polygons: [{ points: ["P", "S", "T"] }],
  segments: [
    { from: "P", to: "Q", label: "4 ft", side: "right" },
    { from: "Q", to: "S", label: "8 ft", side: "right" },
    { from: "Q", to: "R", label: "5 ft", side: "right" },
  ],
})}

**Perimeter and area** work just like they do in a dilation. Perimeter is multiplied by the scale factor. Area is multiplied by the scale factor squared.
`,
    check: {
      type: "numeric",
      prompt: md`A rectangle is 3 inches by 5 inches. A similar rectangle has a shorter side of 12 inches. How long, in inches, is its longer side?`,
      unit: "inches",
      answer: "20",
      explanation: md`The shorter sides match, so the scale factor is \(12 \div 3 = 4\). The longer side is \(4 \times 5 = 20\) inches.`,
    },
    practice: {
      questions: missingSides,
      generators: [missingSide, similarRectangle],
      quiz: g4(2, 4, 5, 6, 8, 9, 10, 11, 12, 13, 14, 16, 17, 18, 19, 20),
    },
  },
];
