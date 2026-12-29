import type { LessonCard } from "../../engine/types";
import { fig } from "../../visuals/figure";
import type { XY } from "../../visuals/types";
import { md } from "../helpers";
import { onGrid, rectangle, twoRectangles } from "./figures";
import { actualArea, fractionScale, newScale, scaledArea, scaleFactor, scaleLength, whichScaleDrawing } from "./generators";
import { areas, factors, lengths, redraws } from "./lesson-questions";

/** "7.G.1-01" and so on. */
const g1 = (...ns: number[]) => ns.map((n) => `7.G.1-${String(n).padStart(2, "0")}`);

/** A 1 by 1 square next to a 3 by 3 square made of nine of them. */
const nineSquares = () => {
  const points: Record<string, XY> = { A: [0, 0], B: [1, 0], C: [1, 1], D: [0, 1], E: [2.5, 0], F: [5.5, 0], G: [5.5, 3], H: [2.5, 3] };
  const lines = [1, 2].flatMap((i) => {
    points[`S${i}`] = [2.5 + i, 0];
    points[`N${i}`] = [2.5 + i, 3];
    points[`W${i}`] = [2.5, i];
    points[`E${i}`] = [5.5, i];
    return [
      { from: `S${i}`, to: `N${i}`, dashed: true },
      { from: `W${i}`, to: `E${i}`, dashed: true },
    ];
  });
  return fig({
    kind: "geometry",
    alt: "A small square with sides of 1, next to a large square with sides of 3. Dashed lines cut the large square into 9 small squares.",
    size: 250,
    points,
    polygons: [{ points: ["A", "B", "C", "D"] }, { points: ["E", "F", "G", "H"], color: 2 }],
    segments: [
      ...lines,
      { from: "A", to: "B", label: "1", side: "right" },
      { from: "D", to: "A", label: "1", side: "right" },
      { from: "E", to: "F", label: "3", side: "right", color: 2 },
      { from: "F", to: "G", label: "3", side: "right", color: 2 },
    ],
  });
};

export const cards: LessonCard[] = [
  {
    id: "scale-drawing-lengths",
    title: "Lengths in scale drawings",
    body: md`
A **scale drawing** has the same shape as the real thing, but a different size. Maps, floor plans, and models all work this way. The **scale** tells you what each length in the drawing stands for.

${rectangle([5, 3], "in", "A floor plan of a rectangular room. It is 5 inches long and 3 inches wide.", { title: "Scale: 1 inch = 4 feet", px: 180 })}

Each inch in this floor plan stands for 4 feet.

- **Drawing to actual: multiply.** The room is \(5 \times 4 = 20\) feet long.
- **Actual to drawing: divide.** A rug that is 10 feet long is \(10 \div 4 = 2.5\) inches long on the plan.

**When the scale starts with a fraction,** count groups.

> A drawing has a scale of \(\tfrac14\) inch = 3 feet. A wall is \(1\tfrac12\) inches long in the drawing. How long is the real wall?

1. How many \(\tfrac14\) inches are in \(1\tfrac12\) inches? \(1\tfrac12 \div \tfrac14 = \tfrac32 \times 4 = 6\).
2. Each one stands for 3 feet: \(6 \times 3 = 18\) feet.

To go from actual to drawing, count groups of 3 feet. A wall that is 15 feet long is \(15 \div 3 = 5\) groups. Each group is \(\tfrac14\) inch, so the wall is \(5 \times \tfrac14 = 1\tfrac14\) inches long in the drawing.

**Will it fit?** To see if a drawing fits on a page, find both of its sides. A field that is 100 feet by 60 feet, with a scale of 1 inch = 20 feet, makes a drawing that is 5 inches by 3 inches. With 1 inch = 10 feet, the drawing is 10 inches by 6 inches. When an inch stands for **fewer** feet, the drawing is **bigger**.
`,
    check: {
      type: "numeric",
      prompt: md`A map has a scale of 1 inch = 10 miles. Two lakes are 7 inches apart on the map. What is the actual distance between the lakes, in miles?`,
      unit: "miles",
      answer: "70",
      explanation: md`Each inch stands for 10 miles, so multiply: \(7 \times 10 = 70\) miles.`,
    },
    practice: { questions: lengths, generators: [scaleLength, fractionScale], quiz: g1(1, 2, 3, 4, 10, 20) },
  },
  {
    id: "finding-the-scale-factor",
    title: "Finding the scale factor",
    body: md`
A **scale factor** is the number that every length is multiplied by to make a copy.

\[\text{scale factor} = \frac{\text{length in the copy}}{\text{matching length in the original}}\]

${twoRectangles([6, 4], [9, 6], "cm", "Rectangle P is 6 centimeters wide and 4 centimeters tall. Rectangle Q is 9 centimeters wide and 6 centimeters tall.")}

From P to Q, the scale factor is \(\tfrac96 = 1.5\). The heights agree: \(\tfrac64 = 1.5\). From Q back to P, it is \(\tfrac69 = \tfrac23\).

- More than 1: the copy is **bigger**.
- Less than 1: the copy is **smaller**.

A scale factor can be a percent, too. A copy at 80% has a scale factor of 0.8.

**Finding a missing side.** Find the scale factor from two matching sides. Then multiply. If P had another side of 5 cm, that side in Q would be \(5 \times 1.5 = 7.5\) cm.

**Is it a scale drawing?** Every length must be multiplied by the **same number**. Adding or subtracting the same amount changes the shape. A drawing that is 5 by 3 can't be a copy of P, even though both sides are 1 less: \(\tfrac56\) and \(\tfrac34\) are not equal.

**Finding a scale.** A model that is 4 inches long shows a boat that is 30 feet long. Divide: \(30 \div 4 = 7.5\), so the scale is 1 inch = 7.5 feet.

**Scales without units.** A scale like 1 : 200 uses the same unit on both sides: 1 centimeter stands for 200 centimeters. To write one, change to the same unit first. 1 centimeter = 3 meters is 1 : 300, because 3 meters is 300 centimeters.
`,
    check: {
      type: "numeric",
      prompt: md`Rectangle Q is a scaled copy of Rectangle P. What is the scale factor from Rectangle P to Rectangle Q?

${twoRectangles([4, 3], [12, 9], "in", "Rectangle P is 4 inches wide and 3 inches tall. Rectangle Q is 12 inches wide and 9 inches tall.")}`,
      answer: "3",
      explanation: md`Divide a side of the copy by the matching side of the original: \(12 \div 4 = 3\). Check: \(9 \div 3 = 3\). ✓`,
    },
    practice: { questions: factors, generators: [scaleFactor, whichScaleDrawing], quiz: g1(5, 6, 7, 8, 9, 19) },
  },
  {
    id: "area-in-scale-drawings",
    title: "Scale and area",
    body: md`
Multiply the sides of a square by 3. How many times as big is the area?

${nineSquares()}

It takes **9** small squares to fill the big one, not 3. The length and the width are **both** multiplied by 3, so the area is multiplied by \(3 \times 3 = 9\).

**When lengths are multiplied by \(k\), area is multiplied by \(k \times k = k^2\).** This works for any shape.

> In a drawing, a room is 6 inches by 4 inches. The scale is 1 inch = 3 feet. What is the actual area?

**Way 1: find the real lengths first.** The room is \(6 \times 3 = 18\) feet by \(4 \times 3 = 12\) feet. The area is \(18 \times 12 = 216\) square feet.

**Way 2: multiply the drawing's area by \(k^2\).** The drawing's area is \(6 \times 4 = 24\) square inches. Each square inch stands for \(3 \times 3 = 9\) square feet, and \(24 \times 9 = 216\) square feet. Same answer!

For a shape like an L, cut it into rectangles, add their areas, and then use Way 2.

**Working backwards.** If you know both areas, divide them to get \(k^2\).

> A yard has an area of 20 square inches in a drawing and 720 square feet in real life.

\(720 \div 20 = 36\), so \(k^2 = 36\) and \(k = \sqrt{36} = 6\). The scale is 1 inch = 6 feet.
`,
    check: {
      type: "numeric",
      prompt: md`A rectangle has an area of 5 square centimeters. Every side is multiplied by 3 to make a copy. What is the area of the copy, in square centimeters?`,
      unit: "square centimeters",
      answer: "45",
      explanation: md`The area is multiplied by \(3 \times 3 = 9\): \(5 \times 9 = 45\) square centimeters.`,
    },
    practice: { questions: areas, generators: [actualArea, scaledArea], quiz: g1(11, 12, 13, 14, 18) },
  },
  {
    id: "redrawing-at-a-new-scale",
    title: "Redrawing at a new scale",
    body: md`
Sometimes you have a drawing at one scale and need it at another. The real thing doesn't change, so go through it:

**old drawing → actual length → new drawing**

> A wall is 6 inches long in a drawing with a scale of 1 inch = 4 feet. How long is it in a new drawing with a scale of 1 inch = 3 feet?

1. Old scale, multiply: \(6 \times 4 = 24\) feet.
2. New scale, divide: \(24 \div 3 = 8\) inches.

**Check that it makes sense.** Each inch now stands for fewer feet, so it takes more inches to show the same wall. 8 is more than 6. ✓

**On a grid,** the steps are the same. Count squares instead of inches. Here is a patio on a grid where the side of each square stands for 2 feet:

${onGrid([[1, 1], [7, 1], [7, 5], [1, 5]], "2 feet", "A rectangle on a grid. It is 6 squares wide and 4 squares tall.", { small: true })}

The patio is \(6 \times 2 = 12\) feet by \(4 \times 2 = 8\) feet. Now let the side of each square stand for 4 feet. The new drawing is \(12 \div 4 = 3\) squares by \(8 \div 4 = 2\) squares:

${onGrid([[1, 1], [4, 1], [4, 3], [1, 3]], "4 feet", "A rectangle on a grid. It is 3 squares wide and 2 squares tall.", { small: true })}

Every side was multiplied by the same number, \(\tfrac12\), so the shape stayed the same.
`,
    check: {
      type: "numeric",
      prompt: md`A wall is 10 inches long in a drawing with a scale of 1 inch = 3 feet. How long is the wall, in inches, in a new drawing with a scale of 1 inch = 5 feet?`,
      unit: "inches",
      answer: "6",
      explanation: md`The actual length is \(10 \times 3 = 30\) feet. In the new drawing, that is \(30 \div 5 = 6\) inches.`,
    },
    practice: { questions: redraws, generators: [newScale], quiz: g1(15, 16, 17) },
  },
];
