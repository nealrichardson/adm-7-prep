import type { LessonCard } from "../../engine/types";
import { md } from "../helpers";
import { circleFigure, halfCircleFigure, radiusSquareFigure, sliceFigure } from "./figures";
import { findArea, findCircumference, partOfCircle, workBackward } from "./generators";
import { areaQuestions, circumferenceQuestions, partQuestions } from "./lesson-questions";

/** "7.G.4-01" and so on. */
const g4 = (...ns: number[]) => ns.map((n) => `7.G.4-${String(n).padStart(2, "0")}`);

export const cards: LessonCard[] = [
  {
    id: "circumference-of-a-circle",
    title: "Around a circle: circumference",
    body: md`
- The **radius** (\(r\)) goes from the center to the edge.
- The **diameter** (\(d\)) goes all the way across, through the center. It is two radii long: \(d = 2r\).
- The **circumference** (\(C\)) is the distance around the circle.

In every circle, big or small, the circumference divided by the diameter is the same number. That number is called **pi**, written \(\pi\), and it's a little more than 3. That gives the formula:

\[C = \pi d \quad\text{or}\quad C = 2\pi r\]

**What number do I use for \(\pi\)?** Its decimal never ends (3.14159…), so there are a few choices:

- **"In terms of \(\pi\)":** keep the symbol \(\pi\) in your answer.
- **"Use 3.14"** or **"Use \(\tfrac{22}{7}\)":** use that number. They are close to \(\pi\), but not exact.
- **Calculator:** press the π key. The answers come out a tiny bit different from the ones with 3.14, and that's fine.

**Example.** A circle has a radius of 6 cm.

${circleFigure("radius", "6 cm")}

In terms of \(\pi\): \(C = 2 \cdot \pi \cdot 6 = 12\pi\) cm. As a decimal: \(12 \times 3.14 = 37.68\) cm.

**Working backward.** If you know the circumference, divide by \(\pi\) to get the diameter. A hoop with a circumference of 94.2 inches has a diameter of about \(94.2 \div 3.14 = 30\) inches, so its radius is about 15 inches.

**Wheels.** In one full turn, a wheel rolls a distance equal to its circumference.
`,
    check: {
      type: "mc",
      prompt: md`What is the circumference of this circle, in terms of \(\pi\)?

${circleFigure("radius", "4 m")}`,
      choices: [md`\(4\pi\) meters`, md`\(8\pi\) meters`, md`\(16\pi\) meters`, md`\(64\pi\) meters`],
      answer: "B",
      explanation: md`4 meters is the radius, so \(C = 2\pi r = 2 \cdot \pi \cdot 4 = 8\pi\) meters.`,
      distractorNotes: {
        A: md`This is \(\pi r\). The formula is \(2\pi r\), so double the radius.`,
        C: md`This doubles twice. The radius is 4 meters, so the diameter is 8 meters.`,
        D: md`This squares the diameter. Circumference is \(\pi\) times the diameter, with no squaring.`,
      },
    },
    practice: {
      questions: circumferenceQuestions,
      generators: [findCircumference],
      quiz: g4(1, 2, 3, 4, 5, 6),
    },
  },
  {
    id: "area-of-a-circle",
    title: "Inside a circle: area",
    body: md`
The **area** of a circle is how much space is inside it. Look at the shaded square. Its sides are one radius long, so its area is \(r \times r = r^2\).

${radiusSquareFigure()}

Four of those squares would cover more than the whole circle. It takes a little more than 3 of them to match the circle. The exact number is \(\pi\):

\[A = \pi r^2\]

Square the radius **first**, then multiply by \(\pi\). If you're given the diameter, cut it in half before you do anything else.

**Example.** A circle has a diameter of 20 feet. The radius is 10 feet, so \(A = \pi \cdot 10^2 = 100\pi\) square feet. That's about \(100 \times 3.14 = 314\) square feet.

**Which formula?** Circumference is a length, in units like feet. Area is in **square** feet, so it's the formula with the square in it.

**Working backward.** A circle has an area of about 50.24 square inches. Divide by \(\pi\): \(r^2 = 50.24 \div 3.14 = 16\). Since \(4 \times 4 = 16\), the radius is about 4 inches.

**From one to the other.** To go from circumference to area, or from area to circumference, find the **radius** on the way. If \(C = 14\pi\) cm, then \(d = 14\) cm and \(r = 7\) cm, so \(A = \pi \cdot 7^2 = 49\pi\) square cm.

**Making a circle bigger.** Double the radius from 5 to 10:

| Radius | Circumference | Area |
|---|---|---|
| 5 | \(10\pi\) | \(25\pi\) |
| 10 | \(20\pi\) | \(100\pi\) |

The circumference is 2 times as big, but the area is \(2 \times 2 = 4\) times as big, because the radius is squared.

**Cutting out a circle.** To find what's left of a shape after a circle is cut out, subtract the circle's area from the shape's area.
`,
    check: {
      type: "mc",
      prompt: md`What is the area of this circle, in terms of \(\pi\)?

${circleFigure("diameter", "6 ft")}`,
      choices: [md`\(36\pi\) square feet`, md`\(18\pi\) square feet`, md`\(9\pi\) square feet`, md`\(6\pi\) square feet`],
      answer: "C",
      explanation: md`The diameter is 6 feet, so the radius is 3 feet. \(A = \pi r^2 = \pi \cdot 3^2 = 9\pi\) square feet.`,
      distractorNotes: {
        A: md`This squares the diameter. Cut it in half first to get the radius.`,
        B: md`This squares 6 and then divides by 2. Divide by 2 **first**, and then square.`,
        D: md`This is the circumference, \(\pi d\). Area is \(\pi r^2\).`,
      },
    },
    practice: {
      questions: areaQuestions,
      generators: [findArea, workBackward],
      quiz: g4(7, 8, 9, 10, 11, 12, 13, 14, 15),
    },
  },
  {
    id: "parts-of-circles",
    title: "Parts of circles",
    body: md`
Half of a circle has half the area. A quarter of a circle has a quarter of the area. To find part of a circle, find the **whole** circle first, and then take that fraction of it.

**Slices.** A full turn around the center is 360°, so a slice's angle tells you its fraction of the circle:

\[\text{fraction} = \frac{\text{angle of the slice}}{360}\]

${sliceFigure({ deg: 60, radius: "12 cm", alt: "A circle with radius 12 cm. A slice with a 60° angle at the center is shaded." })}

This slice is \(\tfrac{60}{360} = \tfrac16\) of the circle.

- Area of the slice: \(\tfrac16\) of \(\pi \cdot 12^2 = 144\pi\), which is \(24\pi\) square cm.
- Length of its curved edge: \(\tfrac16\) of \(2 \cdot \pi \cdot 12 = 24\pi\), which is \(4\pi\) cm.

The **same fraction** works for the area and the curved edge.

**Perimeter of a half circle.** Count every edge. The perimeter is the curved edge **plus** the straight edge.

${halfCircleFigure("10 in", "A half circle. Its straight edge, the diameter, is labeled 10 in.")}

The curved edge is half the circumference: \(3.14 \times 10 \div 2 = 15.7\) inches. The straight edge is 10 inches. The perimeter is about \(15.7 + 10 = 25.7\) inches.

**When you don't know the angle.** Use the area to find the fraction.

> A circle has a radius of 10 m. A slice of it has an area of 125.6 square meters. How long is the slice's curved edge?

1. Whole area: \(3.14 \times 10^2 = 314\) square meters.
2. Fraction: \(125.6 \div 314 = 0.4\).
3. Whole circumference: \(2 \times 3.14 \times 10 = 62.8\) meters.
4. Curved edge: \(0.4 \times 62.8 = 25.12\) meters.
`,
    check: {
      type: "mc",
      prompt: md`The shaded part is one quarter of the circle. What is the area of the shaded part, in terms of \(\pi\)?

${sliceFigure({ deg: 90, radius: "6 in", alt: "A circle with radius 6 in. One quarter of the circle is shaded." })}`,
      choices: [md`\(3\pi\) square inches`, md`\(9\pi\) square inches`, md`\(27\pi\) square inches`, md`\(36\pi\) square inches`],
      answer: "B",
      explanation: md`The whole circle: \(A = \pi \cdot 6^2 = 36\pi\) square inches. One quarter of that is \(36\pi \div 4 = 9\pi\) square inches.`,
      distractorNotes: {
        A: md`This is a quarter of the **circumference**, \(12\pi\). For area, use \(\pi r^2\).`,
        C: md`This is the part that is **not** shaded.`,
        D: md`This is the whole circle. Only a quarter of it is shaded.`,
      },
    },
    practice: {
      questions: partQuestions,
      generators: [partOfCircle],
      quiz: g4(16, 17, 18, 19, 20),
    },
  },
];
