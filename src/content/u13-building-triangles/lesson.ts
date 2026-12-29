import { fig } from "../../visuals/figure";
import type { LessonCard } from "../../engine/types";
import { md } from "../helpers";
import { gap, swing, triangle, triangleFromAngles } from "./figures";
import { howManyTriangles, sidesFormTriangle, swingingSide, thirdAngle, thirdSide } from "./generators";
import { angleSums, howMany, sideSums, swings, thirdSides } from "./lesson-questions";

/** "7.G.2-01" and so on. */
const g2 = (...ns: number[]) => ns.map((n) => `7.G.2-${String(n).padStart(2, "0")}`);

export const cards: LessonCard[] = [
  {
    id: "triangle-side-test",
    title: "Which sides can make a triangle?",
    body: md`
Not every three lengths can be the sides of a triangle. Try 3 cm, 4 cm, and 10 cm. Lay the longest side flat and let the other two lean in:

${gap(10, 4, 3, "cm")}

The two shorter sides are too short to meet. Even laid flat, they cover only 3 + 4 = 7 cm of the 10 cm.

**The side test.** Three lengths make a triangle only when the two shorter lengths add up to ***more than*** the longest.

| Lengths | Two shorter | Longest | Triangle? |
|---|---|---|---|
| 5 cm, 6 cm, 9 cm | 5 + 6 = 11 | 9 | Yes, 11 is greater than 9 |
| 3 cm, 4 cm, 10 cm | 3 + 4 = 7 | 10 | No, 7 is less than 10 |
| 4 cm, 6 cm, 10 cm | 4 + 6 = 10 | 10 | No, 10 is ***equal to*** 10 |

**Watch out for "equal."** With 4 cm, 6 cm, and 10 cm, the two shorter sides just reach each other, but only by lying flat on the 10 cm side. That's a line segment, not a triangle.

**Always test the two shorter sides.** For 3, 4, and 10, it's true that 4 + 10 is greater than 3. That tells you nothing, because a pair with the longest side in it always passes.

It's fine for two sides, or all three, to be the same length. The test doesn't change.
`,
    check: {
      type: "mc",
      prompt: md`Which set of lengths will form a triangle?`,
      choices: ["2 cm, 4 cm, 7 cm", "3 cm, 5 cm, 8 cm", "4 cm, 7 cm, 9 cm", "1 cm, 6 cm, 8 cm"],
      answer: "C",
      explanation: md`Add the two shorter lengths each time. Only 4 + 7 = 11 is greater than the longest length, 9.`,
      distractorNotes: {
        A: md`2 + 4 = 6, which is less than 7. The two shorter sides can't meet.`,
        B: md`3 + 5 = 8, which only ***equals*** the longest side. The sides would lie flat.`,
        D: md`1 + 6 = 7, which is less than 8. The two shorter sides can't meet.`,
      },
    },
    practice: { questions: sideSums, generators: [sidesFormTriangle], quiz: g2(1, 2, 3, 4, 5) },
  },
  {
    id: "third-side-range",
    title: "How long can the third side be?",
    body: md`
Two sides of a triangle are 5 cm and 8 cm long. How long can the third side be? Think of the two sides as joined by a hinge.

**Almost closed**, the third side is short. It gets close to 8 − 5 = 3 cm.

${triangle({ alt: "Sides of 8 cm and 5 cm meet at a small angle. The dashed third side is short.", bottom: 8, left: 5, leftAngle: 20, sides: { bottom: "8 cm", left: "5 cm" }, dashedRight: true })}

**Almost flat open**, the third side is long. It gets close to 8 + 5 = 13 cm.

${triangle({ alt: "Sides of 8 cm and 5 cm meet at a very wide angle. The dashed third side is long.", bottom: 8, left: 5, leftAngle: 150, sides: { bottom: "8 cm", left: "5 cm" }, dashedRight: true, size: 260 })}

It can't equal 3 cm or 13 cm, because then the sides would lie flat. So the third side, \(x\), is ***between*** the difference and the sum:

\[8 - 5 < x < 8 + 5\]
\[3 < x < 13\]

${fig({ kind: "numberLine", alt: "Open circles at 3 and 13 with the numbers between them shaded.", min: 0, max: 15, ranges: [{ from: 3, to: 13, openFrom: true, openTo: true }] })}

**Whole-number lengths.** If \(x\) is a whole number, the least it can be is 4 and the greatest is 12. To count from 4 to 12, subtract and add 1: 12 − 4 + 1 = 9 possible lengths.

**Same idea with the perimeter.** Suppose the perimeter is 20 cm. The longest side must be less than the other two put together, so it is less than ***half*** the perimeter: less than 10 cm.
`,
    check: {
      type: "numeric",
      prompt: md`Two sides of a triangle are 6 inches and 10 inches long. The third side must be longer than how many inches?`,
      answer: "4",
      unit: "inches",
      explanation: md`The third side must be longer than the difference: 10 − 6 = 4 inches.`,
    },
    practice: { questions: thirdSides, generators: [thirdSide], quiz: g2(6, 7, 8, 9, 10, 11) },
  },
  {
    id: "triangle-angle-test",
    title: "Which angles can make a triangle?",
    body: md`
The three angles of ***every*** triangle add up to 180°.

${triangleFromAngles(55, 65, { alt: "A triangle with angles of 55°, 65°, and 60°.", angles: ["55°", "65°", "60°"] })}

55° + 65° + 60° = 180° ✓

**The angle test.** Three angle measures can make a triangle only when they add up to ***exactly*** 180°.

- 30°, 70°, and 80°: the sum is 180°. Yes.
- 40°, 60°, and 90°: the sum is 190°. No.
- 50°, 50°, and 50°: the sum is 150°. No.

**If you know two angles, you know the third.** With angles of 55° and 65°, the third must be 180° − (55° + 65°) = 180° − 120° = 60°.

**Two angles can already be too big.** The third angle needs something left over, so any two angles must add up to ***less than*** 180°. With angles of 100° and 95° at the ends of a side, the other two sides lean away from each other and never meet:

${fig({
  kind: "geometry",
  alt: "A flat segment with a 100° angle at its left end and a 95° angle at its right end. The two sides going up lean away from each other.",
  size: 200,
  points: { L: [0, 0], R: [6, 0], P: [-0.95, 5.4], Q: [6.48, 5.48] },
  segments: [{ from: "L", to: "R" }, { from: "L", to: "P", arrows: "end" }, { from: "R", to: "Q", arrows: "end" }],
  angles: [{ at: "L", from: "R", to: "P", label: "100°" }, { at: "R", from: "L", to: "Q", label: "95°" }],
})}

That's why a triangle can have only one right angle, or only one angle wider than 90°.
`,
    check: {
      type: "numeric",
      prompt: md`Two angles of a triangle measure 40° and 75°. What is the measure of the third angle, in degrees?`,
      answer: "65",
      unit: "degrees",
      explanation: md`40° + 75° = 115°, and 180° − 115° = 65°.`,
    },
    practice: { questions: angleSums, generators: [thirdAngle], quiz: g2(12, 13, 14, 15) },
  },
  {
    id: "one-many-or-no-triangle",
    title: "One triangle, many, or none?",
    body: md`
Suppose you and a friend each build a triangle from the same measurements. Will your triangles match? Turning or flipping a triangle doesn't make it a different one. A different size or shape does.

**Three angles: many triangles.** Angles set the shape but not the size. Both of these have angles of 50°, 60°, and 70°:

${fig({
  kind: "geometry",
  alt: "A small triangle and a large triangle. Each has angles of 50°, 60°, and 70°.",
  size: 300,
  points: { A: [0, 0], B: [5, 0], C: [2.962, 3.53], D: [7.5, 0], E: [16.5, 0], F: [12.831, 6.354] },
  polygons: [{ points: ["A", "B", "C"] }, { points: ["D", "E", "F"], color: 2 }],
  angles: [
    { at: "A", from: "B", to: "C", label: "50°", radius: 14 }, { at: "B", from: "A", to: "C", label: "60°", radius: 14 }, { at: "C", from: "A", to: "B", label: "70°", radius: 12 },
    { at: "D", from: "E", to: "F", label: "50°" }, { at: "E", from: "D", to: "F", label: "60°" }, { at: "F", from: "D", to: "E", label: "70°" },
  ],
})}

**These make exactly one triangle:**

- **Three sides** that pass the side test.
- **Two sides and the angle between them.** Once the hinge is set, only one third side closes the gap.
- **Two angles and the side between them**, if the two angles add up to less than 180°. The side sets the size, and the other two sides can meet at only one point.

${triangle({ alt: "A triangle with sides of 7 cm and 5 cm and a 50° angle between them. The third side is dashed.", bottom: 7, left: 5, leftAngle: 50, sides: { bottom: "7 cm", left: "5 cm" }, angles: ["50°"], dashedRight: true })}

**These make no triangle:**

- Three sides that fail the side test, like 2 cm, 3 cm, and 9 cm.
- Three angles that don't add up to 180°.
- Two angles that add up to 180° or more.

**A plan:** first ask, "Does it break a rule?" If so, there is no triangle. If not, ask, "Is there a side to set the size?" With only angles, there is more than one triangle.
`,
    check: {
      type: "mc",
      prompt: md`How many different triangles have angles of 45°, 55°, and 80°?`,
      choices: ["none", "exactly one", "exactly two", "more than two"],
      answer: "D",
      explanation: md`45° + 55° + 80° = 180°, so the triangle is possible. No side length is given, so it can be any size. There are more than two.`,
      distractorNotes: {
        A: md`Check the sum: 45° + 55° + 80° = 180°, so these angles do work.`,
        B: md`The angles set only the shape. You can still make it larger or smaller.`,
        C: md`There aren't just two sizes. You can make the triangle any size you like.`,
      },
    },
    practice: { questions: howMany, generators: [howManyTriangles], quiz: g2(16, 17, 18) },
  },
  {
    id: "angle-not-between-sides",
    title: "When the angle isn't between the sides",
    body: md`
Two sides and the angle ***between*** them make exactly one triangle. If the angle is somewhere else, you have to be careful.

Build triangle ABC with a 30° angle at A, AC = 10 cm, and BC = 6 cm. The 30° angle is between AB and AC, ***not*** between AC and BC.

1. Draw the 30° angle at A, and mark C 10 cm along one side of it. Point B is somewhere on the other side, a ray from A.
2. Side BC starts at C. Swing it like a gate until it touches the ray.

${swing({ alt: "A 30° angle at A with side AC 10 cm long. Two 6 cm sides go from C to the ray, one to a nearer point B1 and one to a farther point B2.", angle: 30, side: 10, sideLabel: "10 cm", swings: { length: 6, label: "6 cm", names: ["B₁", "B₂"] }, size: 290 })}

The 6 cm side lands in **two** places! One triangle uses B₁ and the other uses B₂. Both have the measures you were given, so there are ***two different triangles***.

**How many times does it land?** It depends on how long BC is. Two lengths matter: AC, and the shortest distance from C straight down to the ray. Here that distance is 5 cm.

${swing({ alt: "A 30° angle at A with side AC 10 cm long. A dashed line from C meets the ray at a right angle and is 5 cm long.", angle: 30, side: 10, sideLabel: "10 cm", reach: "5 cm" })}

| Length of BC | What happens | Triangles |
|---|---|---|
| shorter than 5 cm | It can't reach the ray. | none |
| exactly 5 cm | It touches at one point. | one |
| between 5 cm and 10 cm | It lands in two places. | two |
| 10 cm or longer | It lands in one place away from A. | one |

Why only one in the last row? A longer side still swings out to the right. But to the left, it would land on A or behind it, and that's not on the ray. No triangle there.

**If the angle is 90° or wider,** the ray leads away from C, so the point of the ray closest to C is A itself. Then BC has to be ***longer*** than AC, and it lands in only one place:

${swing({ alt: "A 120° angle at A with side AC 5 cm long. An 8 cm side goes from C to point B on the ray.", angle: 120, side: 5, sideLabel: "5 cm", swings: { length: 8, label: "8 cm", names: ["B"] } })}
`,
    check: {
      type: "mc",
      prompt: md`Angle A is 30° and side AC is 10 cm long. Point B will be on the ray. The shortest distance from C to the ray is 5 cm. How many different triangles can be made if side BC is 4 cm long?

${swing({ alt: "A 30° angle at A with side AC 10 cm long. A dashed line from C meets the ray at a right angle and is 5 cm long.", angle: 30, side: 10, sideLabel: "10 cm", reach: "5 cm" })}`,
      choices: ["none", "exactly one", "exactly two", "more than two"],
      answer: "A",
      explanation: md`The closest point of the ray is 5 cm from C. A 4 cm side can't reach it, so there is no triangle.`,
      distractorNotes: {
        B: md`To land once, BC must be exactly 5 cm, or at least 10 cm. It's only 4 cm.`,
        C: md`To land twice, BC must be between 5 cm and 10 cm. It's only 4 cm.`,
        D: md`A swinging side can land on the ray two times at most. This one can't reach it at all.`,
      },
    },
    practice: { questions: swings, generators: [swingingSide], quiz: g2(19, 20) },
  },
];
