import type { LessonCard } from "../../engine/types";
import { fig } from "../../visuals/figure";
import { md } from "../helpers";
import { boxWithDiagonal, rightTriangle, squaresOnSides, tiltedSquare, twoSquares } from "./figures";
import {
  approximateDistance,
  boxDiagonal,
  missingSide,
  missingSideRounded,
  squareAreas,
  triangleStory,
  whichIsRight,
  wholeDistance,
} from "./generators";
import { converse, distances, findingSides, realWorld, whyItWorks } from "./lesson-questions";

/** "8.G.6-01" and so on. */
const ids = (standard: string) => (...ns: number[]) => ns.map((n) => `${standard}-${String(n).padStart(2, "0")}`);
const g6 = ids("8.G.6");
const g7 = ids("8.G.7");
const g8 = ids("8.G.8");

export const cards: LessonCard[] = [
  {
    id: "pythagorean-why",
    title: "Why the Pythagorean theorem works",
    body: md`
A **right triangle** has one 90° angle, marked with a small square.

- The two sides that make the right angle are the **legs**.
- The side across from the right angle is the **hypotenuse**. It's always the longest side.

Now build a square on each side of a right triangle.

${squaresOnSides(3, 4, { a: "9", b: "16", c: "25" }, "A right triangle with legs 3 and 4 and a square built on each side. The squares on the legs have areas 9 and 16. The square on the hypotenuse has area 25.")}

The two smaller squares add up to the biggest one: \(9 + 16 = 25\). This works for **every** right triangle. It's called the **Pythagorean theorem**:

> If a right triangle has legs \(a\) and \(b\) and hypotenuse \(c\), then \(a^2 + b^2 = c^2\).

The letters don't matter. What matters is that the hypotenuse's square is **alone** on one side.

**Why is it always true?** Take four copies of a right triangle and put them in a big square. Each side of the big square is \(a + b\). The space left in the middle has four sides of length \(c\).

${tiltedSquare(3, 4.5, "c²", "A big square with side a + b. A right triangle with legs a and b sits in each corner. The space left in the middle is a tilted square with side c, labeled c².", { a: "a", b: "b", c: "c" }, 180)}

Are its corners right angles? Look where a corner touches the side of the big square. Three angles make a straight line there, or 180°. Two of them are the two smaller angles of the triangle, which add up to 90°. That leaves 90° for the corner. So the space is a square, and its area is \(c^2\).

Now slide the same four triangles around inside the same big square. This time the space left is two squares, \(a^2\) and \(b^2\).

${twoSquares(3, 4.5, { a: "a²", b: "b²" }, "The same big square with side a + b. The four triangles are paired into two rectangles. The space left is a small square labeled a² and a larger square labeled b².", { a: "a", b: "b" }, 180)}

The big square didn't change, and the triangles didn't change. So the **area** left must be the same in both pictures: \(a^2 + b^2 = c^2\).

**Try it with numbers.** Say the legs are 3 and 4.

1. The big square is 7 by 7, so its area is 49.
2. Each triangle has area \(\tfrac12 \cdot 3 \cdot 4 = 6\). Four of them make 24.
3. The tilted square is \(49 - 24 = 25\). That's the same as \(3^2 + 4^2\), and its side is \(\sqrt{25} = 5\).

**Area or length?** The *area* of a square is its side times itself. To go from the area back to the *side*, take the square root.
`,
    check: {
      type: "mc",
      prompt: md`A right triangle has sides \(d\), \(e\), and \(f\), as shown.

${rightTriangle({ flat: 4.5, up: 3, labels: { flat: "d", up: "e", long: "f" }, size: 150, alt: "A right triangle. The sides labeled d and e meet at the right angle. The side labeled f is across from the right angle." })}

Which side is the hypotenuse?`,
      choices: [md`side \(d\)`, md`side \(e\)`, md`side \(f\)`, md`There is no hypotenuse.`],
      answer: "C",
      explanation: md`The hypotenuse is across from the right angle. That's side \(f\).`,
      distractorNotes: {
        A: md`Side \(d\) touches the right angle, so it's a leg.`,
        B: md`Side \(e\) touches the right angle, so it's a leg.`,
        D: md`Every right triangle has a hypotenuse: the side across from the 90° angle.`,
      },
    },
    practice: {
      questions: whyItWorks,
      generators: [squareAreas],
      quiz: g6(1, 2, 3, 5, 6, 11, 12, 18, 20),
    },
  },
  {
    id: "pythagorean-missing-side",
    title: "Finding a missing side",
    body: md`
If you know two sides of a right triangle, you can find the third. First decide: is the missing side the **hypotenuse** or a **leg**?

**Missing hypotenuse: add the squares.**

${rightTriangle({ flat: 8, up: 6, labels: { flat: "8 cm", up: "6 cm", long: "x" }, size: 150, alt: "A right triangle with legs 8 cm and 6 cm and hypotenuse x." })}

> \(6^2 + 8^2 = x^2\)
>
> \(36 + 64 = x^2\)
>
> \(100 = x^2\)
>
> \(x = \sqrt{100} = 10\) cm

**Missing leg: subtract the squares.** Here the hypotenuse is 13, so \(13^2\) goes alone.

${rightTriangle({ flat: 12, up: 5, labels: { flat: "x", up: "5 cm", long: "13 cm" }, size: 170, alt: "A right triangle with one leg 5 cm, the other leg x, and hypotenuse 13 cm." })}

> \(x^2 + 5^2 = 13^2\)
>
> \(x^2 + 25 = 169\)
>
> \(x^2 = 144\)
>
> \(x = \sqrt{144} = 12\) cm

\(x^2 = 144\) also has a negative solution, but a length can't be negative.

**When the root isn't a whole number,** round it. Legs of 4 cm and 7 cm give \(x^2 = 16 + 49 = 65\), so \(x = \sqrt{65} = 8.062\ldots\) To the nearest tenth, that's 8.1 cm. Round only at the very end.

**Know these by heart.** They save time on the no-calculator part of the test:

| Leg | Leg | Hypotenuse |
|---|---|---|
| 3 | 4 | 5 |
| 5 | 12 | 13 |
| 8 | 15 | 17 |
| 7 | 24 | 25 |

You can multiply a whole row by any number. Doubling 3, 4, 5 gives 6, 8, 10.

**Check yourself.** The hypotenuse must be longer than each leg, but shorter than the two legs added together. Two mistakes to avoid:

- \(\sqrt{6^2 + 8^2}\) is **not** \(6 + 8\). Add the squares first, then take the root.
- Don't stop at \(x^2 = 100\). You still need the square root.
`,
    check: {
      type: "numeric",
      prompt: md`A right triangle has legs that are 3 feet and 4 feet long. How long is the hypotenuse, in feet?`,
      unit: "feet",
      answer: "5",
      explanation: md`\(3^2 + 4^2 = 9 + 16 = 25\), and \(\sqrt{25} = 5\).`,
    },
    practice: {
      questions: findingSides,
      generators: [missingSide, missingSideRounded],
      quiz: g7(1, 2, 3, 14, 16, 17),
    },
  },
  {
    id: "pythagorean-converse",
    title: "Is it a right triangle?",
    body: md`
The Pythagorean theorem starts with a right triangle and tells you about the sides. The **converse** goes the other way. It starts with the sides and tells you about the angle.

> **Theorem:** If a triangle is a right triangle, then \(a^2 + b^2 = c^2\).
>
> **Converse:** If the sides of a triangle fit \(a^2 + b^2 = c^2\), then it is a right triangle.

**Why does it work?** Say a triangle has sides 3, 4, and 5. Draw a right angle and make its legs 3 and 4. By the theorem, the third side must be 5. So the two triangles have the same three sides. Three side lengths can make only one shape of triangle, so the first triangle has a right angle too.

**To test three sides:**

1. Find the **longest** side. It has to be \(c\).
2. Square the two shorter sides and add.
3. Compare with the square of the longest side. They must be **exactly** equal.

> **Sides 10, 24, 26:** \(10^2 + 24^2 = 100 + 576 = 676\) and \(26^2 = 676\). They're equal, so it **is** a right triangle.
>
> **Sides 5, 6, 8:** \(5^2 + 6^2 = 25 + 36 = 61\) and \(8^2 = 64\). They're close, but not equal, so it is **not** a right triangle.

The sides may be listed in any order, so look for the longest one first.

**The right angle is across from the longest side.** In the 10, 24, 26 triangle, it's between the 10 side and the 24 side.

**Builders use this.** To check that a corner is square, measure 3 feet along one wall and 4 feet along the other. If the straight line between the marks is exactly 5 feet, the corner is a right angle.

**Roots are fine too.** The sides don't have to be whole numbers. Sides 2, 3, and \(\sqrt{13}\) make a right triangle, because \(4 + 9 = 13\).
`,
    check: {
      type: "mc",
      prompt: md`A triangle has side lengths of 4 inches, 5 inches, and 6 inches. Is it a right triangle?`,
      choices: [
        md`Yes, because \(4^2 + 5^2 = 6^2\).`,
        md`Yes, because \(4 + 5\) is greater than 6.`,
        md`No, because \(4^2 + 5^2\) is not equal to \(6^2\).`,
        md`No, because \(4 + 5\) is not equal to 6.`,
      ],
      answer: "C",
      explanation: md`\(4^2 + 5^2 = 16 + 25 = 41\), but \(6^2 = 36\). They aren't equal, so it's not a right triangle.`,
      distractorNotes: {
        A: md`Work it out: \(16 + 25 = 41\), but \(6^2 = 36\).`,
        B: md`That's true of every triangle, right or not. Compare the **squares**.`,
        D: md`The sides of a right triangle don't add up this way. Compare the **squares**.`,
      },
    },
    practice: {
      questions: converse,
      generators: [whichIsRight],
      quiz: g6(4, 7, 8, 9, 10, 13, 14, 15, 16, 17, 19),
    },
  },
  {
    id: "pythagorean-real-world",
    title: "Right triangles in the real world and in 3-D",
    body: md`
In a story, look for the right angle. Walls and poles make one with level ground. East and north make one. So do the corners of a rectangle.

**Always draw a picture.** Then ask: is the missing side across from the right angle?

> A straight playground slide is 10 feet long. It starts at the top of a platform and covers 8 feet of level ground. How high is the platform?

${rightTriangle({ flat: 8, up: 6, corner: "right", labels: { flat: "8 ft", up: "h", long: "10 ft" }, size: 150, alt: "A right triangle. The leg along the ground is 8 ft, the leg up the platform is h, and the slide is the 10 ft hypotenuse." })}

The slide is slanted, so it's the hypotenuse: \(h^2 = 10^2 - 8^2 = 36\), and \(h = 6\) feet.

**Hidden right triangles.** The height of an isosceles triangle cuts the base exactly in half and makes two right triangles.

${fig({
  kind: "geometry", size: 160, alt: "An isosceles triangle with two equal sides of 5 m and a base of 6 m. A dashed height h goes from the top to the middle of the base, splitting it into two parts of 3 m.",
  points: { A: [0, 0], M: [3, 0], B: [6, 0], C: [3, 4] },
  polygons: [{ points: ["A", "B", "C"] }],
  segments: [
    { from: "A", to: "C", label: "5 m" }, { from: "B", to: "C", label: "5 m" },
    { from: "A", to: "M", label: "3 m", side: "right" }, { from: "M", to: "B", label: "3 m", side: "right" },
    { from: "M", to: "C", label: "h", dashed: true, side: "right" },
  ],
  angles: [{ at: "M", from: "B", to: "C", right: true }],
})}

The whole base is 6 m, so each right triangle has a leg of **3** m, not 6. Then \(h^2 = 5^2 - 3^2 = 16\), and \(h = 4\) m.

A cone works the same way. Its height, its **radius**, and its slanted side make a right triangle.

**Inside a box,** use the theorem twice. How long is the orange line in this 12 by 4 by 3 box?

${boxWithDiagonal(12, 4, 3, { w: "12 in.", d: "4 in.", h: "3 in." }, "A box 12 in. long, 4 in. wide and 3 in. tall. A dashed line crosses the bottom from corner to corner. An orange line goes from a bottom corner to the opposite top corner.")}

1. The dashed line across the bottom is the hypotenuse of a triangle with legs 12 and 4: \(12^2 + 4^2 = 160\). Keep it as 160. You'd only have to square the root again.
2. The dashed line and the height are the legs of a new right triangle: \(160 + 3^2 = 169\).
3. The orange line is \(\sqrt{169} = 13\) inches.

So for any box, add **three** squares: length² + width² + height². Then take the root.

**Finish the question.** The side you find may be only one step. You may still need a perimeter, a cost, or a difference. Read the question again before you answer.
`,
    check: {
      type: "numeric",
      prompt: md`Owen walks 9 blocks east and then 12 blocks north. How many blocks is he from where he started, in a straight line?`,
      unit: "blocks",
      answer: "15",
      explanation: md`East and north make a right angle, so 9 and 12 are the legs: \(81 + 144 = 225\), and \(\sqrt{225} = 15\).`,
    },
    practice: {
      questions: realWorld,
      generators: [triangleStory, boxDiagonal],
      quiz: g7(4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 15, 18, 19, 20),
    },
  },
  {
    id: "pythagorean-distance",
    title: "Distance on the coordinate plane",
    body: md`
**Level or upright segments** are easy: just find the gap between the coordinates that are different. From (⁻2, 3) to (5, 3) is \(5 - (\ng 2) = 7\) units.

**Slanted segments** need the Pythagorean theorem. Draw a right triangle with the segment as its hypotenuse.

> How far apart are (⁻1, ⁻1) and (5, 7)?

${fig({
  kind: "plane", alt: "A coordinate plane with points A(⁻1, ⁻1) and B(5, 7) joined by a segment. Dashed lines go right from A to (5, ⁻1), then up to B.", x: [-4, 8], y: [-3, 9], labelEvery: [2, 2],
  paths: [{ points: [[-1, -1], [5, -1], [5, 7]], dashed: true, color: 2 }, { points: [[-1, -1], [5, 7]] }],
  points: [{ at: [-1, -1], label: "A", dir: "sw" }, { at: [5, 7], label: "B", dir: "ne" }],
})}

1. **Across:** from ⁻1 to 5 is \(5 - (\ng 1) = 6\) units.
2. **Up:** from ⁻1 to 7 is \(7 - (\ng 1) = 8\) units.
3. **Distance:** \(\sqrt{6^2 + 8^2} = \sqrt{100} = 10\) units.

**No grid? No problem.** Subtract the \(x\)-coordinates, subtract the \(y\)-coordinates, square both, add, and take the root:

\[\text{distance} = \sqrt{(\text{across})^2 + (\text{up})^2}\]

It doesn't matter which point you subtract from. The sign goes away when you square.

**Watch the signs.** This is the most common mistake. From ⁻1 to 5 is 6 units, not 4. If the two numbers are on opposite sides of 0, **add** their distances from 0: \(1 + 5 = 6\).

**Rounding.** From (1, 2) to (4, 7) is 3 across and 5 up: \(\sqrt{9 + 25} = \sqrt{34} \approx 5.8\) units.

**With distances you can find** a perimeter, the radius of a circle (from its center to a point on it), or whether three points make a right triangle (use the converse). And if each unit on a map stands for some real distance, multiply at the end.
`,
    check: {
      type: "numeric",
      prompt: md`How far apart are the points (1, 1) and (5, 4), in units?`,
      unit: "units",
      answer: "5",
      explanation: md`Across: \(5 - 1 = 4\). Up: \(4 - 1 = 3\). Then \(\sqrt{4^2 + 3^2} = \sqrt{25} = 5\).`,
    },
    practice: {
      questions: distances,
      generators: [wholeDistance, approximateDistance],
      quiz: g8(1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20),
    },
  },
];
