import type { Difficulty, Problem } from "../../engine/types";
import { fig } from "../../visuals/figure";
import { md } from "../helpers";
import { boxWithDiagonal, rightTriangle, squaresOnSides, tiltedSquare, twoSquares } from "./figures";

/** The fields every problem for a standard shares, from its number, difficulty and calculator setting. */
const forStandard = (standard: `NC.8.G.${6 | 7 | 8}`) => (n: number, difficulty: Difficulty, calculator: boolean) => ({
  id: `${standard.slice(3)}-${String(n).padStart(2, "0")}`,
  standard,
  difficulty,
  calculator,
});
const g6 = forStandard("NC.8.G.6");
const g7 = forStandard("NC.8.G.7");
const g8 = forStandard("NC.8.G.8");

/** A triangle with its sides labeled but its shape not to scale, so the picture can't give away the answer. */
const plainTriangle = (left: number, right: number, base: number) =>
  fig({
    kind: "geometry", size: 120, notToScale: true, alt: `A triangle with sides ${left} cm, ${right} cm and ${base} cm.`,
    points: { A: [0, 0], B: [6, 0], C: [2.3, 3.6] }, polygons: [{ points: ["A", "B", "C"] }],
    segments: [{ from: "A", to: "C", label: `${left} cm` }, { from: "B", to: "C", label: `${right} cm` }, { from: "A", to: "B", label: `${base} cm` }],
  });

/** NC.8.G.6: explain the theorem and its converse. */
const explain: Problem[] = [
  {
    ...g6(1, 1, false),
    type: "mc",
    prompt: md`A right triangle has side lengths \(k\), \(m\), and \(n\), as shown.

${rightTriangle({ flat: 4, up: 3.4, corner: "right", labels: { flat: "k", up: "n", long: "m" }, size: 150, alt: "A right triangle. The sides labeled k and n meet at the right angle. The side labeled m is across from the right angle." })}

Which equation is true for this triangle?`,
    choices: [md`\(k^2 + m^2 = n^2\)`, md`\(k^2 + n^2 = m^2\)`, md`\(m^2 + n^2 = k^2\)`, md`\(k + n = m\)`],
    answer: "B",
    explanation: md`Side \(m\) is across from the right angle, so it's the hypotenuse. The squares of the legs add up to the square of the hypotenuse: \(k^2 + n^2 = m^2\).`,
    distractorNotes: {
      A: md`This treats \(n\) as the hypotenuse. But \(n\) touches the right angle, so it's a leg.`,
      C: md`This treats \(k\) as the hypotenuse. But \(k\) touches the right angle, so it's a leg.`,
      D: md`The **squares** of the legs add up to the square of the hypotenuse. The sides themselves don't.`,
    },
  },
  {
    ...g6(2, 1, false),
    type: "numeric",
    prompt: md`A square is built on each side of a right triangle, as shown.

${squaresOnSides(Math.sqrt(45), 6, { a: "45 ft²", b: "36 ft²", c: "?" }, "A right triangle with a square built on each side. The squares on the two legs have areas of 45 ft² and 36 ft². The area of the square on the hypotenuse is not given.")}

What is the area of the largest square, in square feet?`,
    unit: "square feet",
    answer: "81",
    explanation: md`The areas of the squares on the legs add up to the area of the square on the hypotenuse: \(45 + 36 = 81\).`,
  },
  {
    ...g6(3, 2, false),
    type: "mc",
    prompt: md`A square is built on each side of a right triangle, as shown.

${squaresOnSides(9, 7, { a: "?", b: "49 cm²", c: "130 cm²" }, "A right triangle with a square built on each side. The square on one leg has an area of 49 cm². The square on the hypotenuse has an area of 130 cm². The area of the square on the other leg is marked with a question mark.")}

What is the ***area*** of the square marked with a question mark?`,
    choices: [md`9 cm²`, md`65 cm²`, md`81 cm²`, md`179 cm²`],
    answer: "C",
    explanation: md`The two squares on the legs add up to the square on the hypotenuse. So the missing area is \(130 - 49 = 81\) cm².`,
    distractorNotes: {
      A: md`9 cm is the **side** of that square, because \(\sqrt{81} = 9\). The question asks for its area.`,
      B: md`This is half of 130. The two smaller squares aren't the same size.`,
      D: md`This adds \(130 + 49\). The 130 cm² square is the biggest one, so subtract.`,
    },
  },
  {
    ...g6(4, 1, false),
    type: "mc",
    prompt: md`Which set of side lengths forms a right triangle?`,
    choices: [
      md`9 inches, 40 inches, 41 inches`,
      md`8 inches, 9 inches, 12 inches`,
      md`10 inches, 12 inches, 15 inches`,
      md`5 inches, 11 inches, 16 inches`,
    ],
    answer: "A",
    explanation: md`\(9^2 + 40^2 = 81 + 1{,}600 = 1{,}681\), and \(41^2 = 1{,}681\). They're equal, so this is a right triangle.`,
    distractorNotes: {
      B: md`Close, but \(8^2 + 9^2 = 145\) and \(12^2 = 144\). They must be exactly equal.`,
      C: md`\(10^2 + 12^2 = 244\), but \(15^2 = 225\).`,
      D: md`This adds the sides without squaring: \(5 + 11 = 16\). Sides like these can't even make a triangle.`,
    },
  },
  {
    ...g6(5, 2, false),
    type: "mc",
    prompt: md`Four right triangles with legs of 5 feet and 7 feet are placed in the corners of a square, as shown.

${tiltedSquare(5, 7, "?", "A large square. Each side is split into a 5 ft part and a 7 ft part. A right triangle with legs 5 ft and 7 ft sits in each corner. The space left in the middle is a tilted square marked with a question mark.", { a: "5 ft", b: "7 ft" })}

What is the area of the tilted square in the middle?`,
    choices: [md`144 square feet`, md`126.5 square feet`, md`74 square feet`, md`4 square feet`],
    answer: "C",
    explanation: md`The large square is \(5 + 7 = 12\) feet on each side, so its area is 144 square feet. Each triangle has area \(\tfrac12 \cdot 5 \cdot 7 = 17.5\), and four of them make 70. What's left is \(144 - 70 = 74\) square feet. That matches \(5^2 + 7^2 = 25 + 49 = 74\).`,
    distractorNotes: {
      A: md`This is the area of the whole large square. Subtract the four triangles.`,
      B: md`This subtracts only **one** triangle. There are four.`,
      D: md`This uses \(5 \cdot 7 = 35\) for each triangle. The area of a triangle is **half** of base times height.`,
    },
  },
  {
    ...g6(6, 2, false),
    type: "mc",
    prompt: md`The two large squares below are the same size. Each one holds the same four right triangles with legs \(a\) and \(b\) and hypotenuse \(c\).

${tiltedSquare(3, 5, "c²", "Square 1. A right triangle with legs a and b sits in each corner. The space left in the middle is a tilted square labeled c².", { a: "a", b: "b" }, 160)}

${twoSquares(3, 5, { a: "a²", b: "b²" }, "Square 2, the same size as Square 1. The four triangles are paired into two rectangles. The space left is two squares, labeled a² and b².", { a: "a", b: "b" }, 160)}

Which statement ***best*** explains why \(a^2 + b^2 = c^2\)?`,
    choices: [
      md`The four triangles together have an area of \(c^2\).`,
      md`Taking the same four triangles away from equal squares leaves equal areas.`,
      md`The space left in both squares has the same perimeter.`,
      md`The side of each large square is \(a + b\), and \(a + b = c\).`,
    ],
    answer: "B",
    explanation: md`The large squares have equal areas, and the four triangles take up the same area in each. So the areas left over are equal. One picture leaves \(c^2\), and the other leaves \(a^2 + b^2\).`,
    distractorNotes: {
      A: md`\(c^2\) is the area of the **empty** tilted square, not of the triangles.`,
      C: md`The equation is about **area**, not perimeter. The perimeters left over aren't the same.`,
      D: md`The side is \(a + b\), but that's longer than \(c\). Two sides of a triangle are always longer together than the third side.`,
    },
  },
  {
    ...g6(7, 2, false),
    type: "mc",
    prompt: md`A triangle has side lengths of 20 meters, 21 meters, and 29 meters. Which statement about the triangle is true?`,
    choices: [
      md`It is a right triangle because \(20^2 + 21^2 = 29^2\).`,
      md`It is a right triangle because \(20 + 21\) is greater than 29.`,
      md`It is ***not*** a right triangle because \(20 + 21\) is not equal to 29.`,
      md`It is ***not*** a right triangle because \(20^2 + 21^2\) is not equal to \(29^2\).`,
    ],
    answer: "A",
    explanation: md`\(20^2 + 21^2 = 400 + 441 = 841\), and \(29^2 = 841\). Since they're equal, the converse of the Pythagorean theorem says it's a right triangle.`,
    distractorNotes: {
      B: md`It is a right triangle, but this isn't the reason. Two sides of **any** triangle add up to more than the third.`,
      C: md`Compare the **squares** of the sides, not the sides.`,
      D: md`Work out the squares: \(400 + 441 = 841\), and \(29^2 = 841\).`,
    },
  },
  {
    ...g6(8, 1, false),
    type: "numeric",
    prompt: md`The two shorter sides of a triangle are 12 inches and 35 inches long. How long must the longest side be, in inches, for the triangle to be a right triangle?`,
    unit: "inches",
    answer: "37",
    explanation: md`The sides must fit \(12^2 + 35^2 = c^2\). \(144 + 1{,}225 = 1{,}369\), and \(37^2 = 1{,}369\). So the longest side must be 37 inches.`,
  },
  {
    ...g6(9, 2, false),
    type: "mc",
    prompt: md`Ines cuts out paper squares. She wants to fit three of them together, corner to corner, so that their sides form a ***right*** triangle. Which three areas will work?`,
    choices: [
      md`25 cm², 36 cm², 49 cm²`,
      md`9 cm², 12 cm², 15 cm²`,
      md`16 cm², 25 cm², 81 cm²`,
      md`14 cm², 22 cm², 36 cm²`,
    ],
    answer: "D",
    explanation: md`The areas are already the squares of the sides, so the two smaller areas must add up to the biggest one: \(14 + 22 = 36\).`,
    distractorNotes: {
      A: md`The sides are 5, 6, and 7, but \(25 + 36 = 61\), not 49.`,
      B: md`9, 12, 15 would work as side **lengths**. These are areas, and \(9 + 12 = 21\), not 15.`,
      C: md`This adds the side lengths, \(4 + 5 = 9\). The **areas** must add up, and \(16 + 25 = 41\), not 81.`,
    },
  },
  {
    ...g6(10, 2, false),
    type: "mc",
    prompt: md`Priya says a triangle with side lengths of 48, 55, and 73 is not a right triangle. Here is her work.

- \(48^2 + 73^2 = 2{,}304 + 5{,}329 = 7{,}633\)
- \(55^2 = 3{,}025\)
- 7,633 is not equal to 3,025.

Which statement is true?`,
    choices: [
      md`She is wrong. She should compare \(48^2 + 55^2\) with \(73^2\), and they are equal.`,
      md`She is wrong. She should compare \(48 + 55\) with 73, and they are equal.`,
      md`She is right, but she should compare \(48^2 + 55^2\) with \(73^2\), and they are not equal.`,
      md`She is right, and her work is correct.`,
    ],
    answer: "A",
    explanation: md`The square of the **longest** side has to be alone. \(48^2 + 55^2 = 2{,}304 + 3{,}025 = 5{,}329\), and \(73^2 = 5{,}329\). They're equal, so it is a right triangle.`,
    distractorNotes: {
      B: md`\(48 + 55 = 103\), not 73. The **squares** are what must match.`,
      C: md`That's the right comparison, but \(2{,}304 + 3{,}025\) does equal 5,329.`,
      D: md`Her arithmetic is fine, but she left the wrong side alone. It should be the longest side, 73.`,
    },
  },
  {
    ...g6(11, 1, false),
    type: "mc",
    prompt: md`Triangle \(RST\) is shown.

${fig({
  kind: "geometry", size: 200, alt: "Triangle RST with side RT along the bottom and point S at the top. The right angle is at S.",
  points: { R: [0, 0], T: [5, 0], S: [1.8, 2.4] }, names: { R: "auto", S: "auto", T: "auto" }, polygons: [{ points: ["R", "S", "T"] }],
  angles: [{ at: "S", from: "R", to: "T", right: true }],
})}

Which equation is true?`,
    choices: [md`\(RS + ST = RT\)`, md`\(RT^2 + ST^2 = RS^2\)`, md`\(RS^2 + ST^2 = RT^2\)`, md`\(RS^2 + RT^2 = ST^2\)`],
    answer: "C",
    explanation: md`The right angle is at \(S\), so the legs are \(RS\) and \(ST\). The hypotenuse is \(RT\), across from \(S\). So \(RS^2 + ST^2 = RT^2\).`,
    distractorNotes: {
      A: md`This is missing the squares. The path from \(R\) to \(S\) to \(T\) is longer than \(RT\).`,
      B: md`\(RS\) touches the right angle, so it's a leg. Its square can't be alone.`,
      D: md`\(ST\) touches the right angle, so it's a leg. Its square can't be alone.`,
    },
  },
  {
    ...g6(12, 2, false),
    type: "numeric",
    prompt: md`Four right triangles with legs of 6 centimeters and 8 centimeters are placed in the corners of a square, as shown.

${tiltedSquare(6, 8, "", "A large square. Each side is split into a 6 cm part and an 8 cm part. A right triangle with legs 6 cm and 8 cm sits in each corner. The space left in the middle is a tilted square.", { a: "6 cm", b: "8 cm" })}

Use the areas of the large square and the triangles. What is the ***side length*** of the tilted square, in centimeters?`,
    unit: "centimeters",
    answer: "10",
    explanation: md`The large square is 14 cm on each side, so its area is 196 cm². Each triangle has area \(\tfrac12 \cdot 6 \cdot 8 = 24\), and four make 96. The tilted square has area \(196 - 96 = 100\) cm², so its side is \(\sqrt{100} = 10\) cm. That's also the hypotenuse of each triangle.`,
  },
  {
    ...g6(13, 2, false),
    type: "mc",
    prompt: md`Which set of side lengths does ***not*** form a right triangle?`,
    choices: [
      md`12 yards, 16 yards, 20 yards`,
      md`7 yards, 24 yards, 25 yards`,
      md`15 yards, 36 yards, 39 yards`,
      md`8 yards, 14 yards, 17 yards`,
    ],
    answer: "D",
    explanation: md`\(8^2 + 14^2 = 64 + 196 = 260\), but \(17^2 = 289\). They aren't equal, so these sides don't form a right triangle.`,
    distractorNotes: {
      A: md`This is 4 times 3, 4, 5, so it does form a right triangle: \(144 + 256 = 400 = 20^2\).`,
      B: md`These do form a right triangle: \(49 + 576 = 625 = 25^2\).`,
      C: md`This is 3 times 5, 12, 13, so it does form a right triangle: \(225 + 1{,}296 = 1{,}521 = 39^2\).`,
    },
  },
  {
    ...g6(14, 2, true),
    type: "mc",
    prompt: md`Luis builds a wooden frame with four sides.

- The bottom is 60 inches long.
- The left side is 32 inches long.
- The straight line from the top of the left side to the far end of the bottom is 70 inches long.

Do the left side and the bottom meet at a right angle?`,
    choices: [
      md`Yes, because \(32^2 + 60^2\) is equal to \(70^2\).`,
      md`Yes, because \(32 + 60\) is greater than 70.`,
      md`No, because \(32^2 + 60^2\) is less than \(70^2\).`,
      md`No, because \(32^2 + 60^2\) is greater than \(70^2\).`,
    ],
    answer: "C",
    explanation: md`\(32^2 + 60^2 = 1{,}024 + 3{,}600 = 4{,}624\), but \(70^2 = 4{,}900\). The squares don't match, so the corner is not a right angle. (For a right angle, the line would have to be \(\sqrt{4{,}624} = 68\) inches.)`,
    distractorNotes: {
      A: md`Work out both sides: 4,624 and 4,900 are not equal.`,
      B: md`Any three sides of a triangle fit this rule, so it can't show a right angle.`,
      D: md`It isn't a right angle, but 4,624 is **less** than 4,900.`,
    },
  },
  {
    ...g6(15, 3, false),
    type: "mc",
    prompt: md`Two sides of a right triangle are 9 centimeters and 12 centimeters long. The third side could be 15 centimeters. What ***other*** length could the third side have?`,
    choices: [md`21 centimeters`, md`\(\sqrt{63}\) centimeters`, md`\(\sqrt{21}\) centimeters`, md`3 centimeters`],
    answer: "B",
    explanation: md`If 9 and 12 are both legs, the third side is 15. But 12 could be the **hypotenuse**. Then \(x^2 + 9^2 = 12^2\), so \(x^2 = 144 - 81 = 63\), and \(x = \sqrt{63}\). (The 9 can't be the hypotenuse, because it's shorter than 12.)`,
    distractorNotes: {
      A: md`This adds the two sides, \(9 + 12\). Use the squares of the sides.`,
      C: md`This is \(\sqrt{9 + 12}\). Square the sides first, and think of 12 as the hypotenuse.`,
      D: md`This subtracts the sides, \(12 - 9\). Subtract their **squares**, then take the root.`,
    },
  },
  {
    ...g6(16, 3, false),
    type: "mc",
    prompt: md`Triangle \(ABC\) is shown. Segment \(BD\) meets side \(AC\) at a right angle.

${fig({
  kind: "geometry", size: 250, alt: "Triangle ABC with side AC along the bottom. A dashed segment BD goes from B down to D on side AC and makes a right angle with it. AD is 9 in., DC is 16 in., and BD is 12 in.",
  points: { A: [0, 0], D: [9, 0], C: [25, 0], B: [9, 12] }, names: { A: "sw", B: "n", C: "se", D: "s" }, polygons: [{ points: ["A", "B", "C"] }],
  segments: [{ from: "A", to: "D", label: "9 in.", side: "right" }, { from: "D", to: "C", label: "16 in.", side: "right" }, { from: "B", to: "D", label: "12 in.", dashed: true, side: "left" }],
  angles: [{ at: "D", from: "C", to: "B", right: true }],
})}

Which statement about triangle \(ABC\) is true?`,
    choices: [
      md`It is a right triangle, because \(15^2 + 20^2 = 25^2\).`,
      md`It is a right triangle, because \(9^2 + 12^2 = 15^2\).`,
      md`It is ***not*** a right triangle, because \(9^2 + 12^2\) is not equal to \(16^2\).`,
      md`It is ***not*** a right triangle, because \(15 + 20\) is not equal to 25.`,
    ],
    answer: "A",
    explanation: md`Use the two small right triangles to find the sides of the big one. \(AB = \sqrt{9^2 + 12^2} = \sqrt{225} = 15\), and \(BC = \sqrt{12^2 + 16^2} = \sqrt{400} = 20\). The third side is \(AC = 9 + 16 = 25\). Then \(15^2 + 20^2 = 225 + 400 = 625 = 25^2\), so triangle \(ABC\) is a right triangle, with the right angle at \(B\).`,
    distractorNotes: {
      B: md`That equation is about the **small** triangle \(ABD\). To test triangle \(ABC\), use its own three sides.`,
      C: md`9, 12, and 16 aren't the sides of triangle \(ABC\). Its sides are \(AB\), \(BC\), and \(AC\).`,
      D: md`Compare the **squares** of the sides, not the sides.`,
    },
  },
  {
    ...g6(17, 1, false),
    type: "mc",
    prompt: md`A triangle has sides \(a\), \(b\), and \(c\), and \(c\) is the longest side. Which statement is the ***converse*** of the Pythagorean theorem?`,
    choices: [
      md`If the triangle is a right triangle, then \(a^2 + b^2 = c^2\).`,
      md`If the triangle is a right triangle, then \(a + b = c\).`,
      md`If \(a^2 + b^2 = c^2\), then \(a\), \(b\), and \(c\) are whole numbers.`,
      md`If \(a^2 + b^2 = c^2\), then the triangle is a right triangle.`,
    ],
    answer: "D",
    explanation: md`The theorem says: *if* it's a right triangle, *then* \(a^2 + b^2 = c^2\). The converse switches the two parts: *if* \(a^2 + b^2 = c^2\), *then* it's a right triangle.`,
    distractorNotes: {
      A: md`This is the theorem itself. The converse switches the "if" and "then" parts.`,
      B: md`This isn't true. The squares of the sides add up, not the sides.`,
      C: md`This isn't true. For example, 1, 1, and \(\sqrt2\) fit the equation.`,
    },
  },
  {
    ...g6(18, 2, false),
    type: "numeric",
    prompt: md`A square is built on each side of a right triangle, as shown. The squares on the two legs have the ***same*** area.

${squaresOnSides(Math.sqrt(32), Math.sqrt(32), { a: "32 m²", b: "32 m²", c: "" }, "A right triangle with two equal legs and a square built on each side. The squares on the legs each have an area of 32 m².")}

What is the length of the hypotenuse of the triangle, in meters?`,
    unit: "meters",
    answer: "8",
    explanation: md`The square on the hypotenuse has area \(32 + 32 = 64\) m². The hypotenuse is the side of that square: \(\sqrt{64} = 8\) meters.`,
  },
  {
    ...g6(19, 2, false),
    type: "mc",
    prompt: md`Which triangle is a right triangle?`,
    choices: [plainTriangle(10, 14, 10), plainTriangle(18, 30, 24), plainTriangle(7, 9, 12), plainTriangle(8, 13, 10)],
    answer: "B",
    explanation: md`Test each one with the longest side alone. \(18^2 + 24^2 = 324 + 576 = 900\), and \(30^2 = 900\). They're equal, so the triangle with sides 18 cm, 24 cm, and 30 cm is a right triangle. It is 6 times 3, 4, 5.`,
    distractorNotes: {
      A: md`Close, but \(10^2 + 10^2 = 200\) and \(14^2 = 196\).`,
      C: md`\(7^2 + 9^2 = 130\), but \(12^2 = 144\).`,
      D: md`\(8^2 + 10^2 = 164\), but \(13^2 = 169\).`,
    },
  },
  {
    ...g6(20, 3, false),
    type: "numeric",
    prompt: md`A square is built on each side of a right triangle. The areas of ***all three*** squares add up to 200 square centimeters. How long is the hypotenuse of the triangle, in centimeters?`,
    unit: "centimeters",
    answer: "10",
    explanation: md`The two smaller squares together have the same area as the biggest one. So the biggest square is half of the total: \(200 \div 2 = 100\) square centimeters. The hypotenuse is its side: \(\sqrt{100} = 10\) centimeters.`,
  },
];

/** NC.8.G.7: find side lengths in math and real-world problems. */
const apply: Problem[] = [
  {
    ...g7(1, 1, false),
    type: "numeric",
    prompt: md`A right triangle is shown.

${rightTriangle({ flat: 16, up: 12, labels: { flat: "16 cm", up: "12 cm", long: "x" }, alt: "A right triangle with legs of 16 cm and 12 cm. The hypotenuse is labeled x." })}

What is the value of \(x\), in centimeters?`,
    unit: "centimeters",
    answer: "20",
    explanation: md`\(x\) is the hypotenuse: \(12^2 + 16^2 = 144 + 256 = 400\). So \(x = \sqrt{400} = 20\).`,
  },
  {
    ...g7(2, 1, false),
    type: "numeric",
    prompt: md`A right triangle is shown.

${rightTriangle({ flat: 8, up: 15, corner: "right", labels: { flat: "8 in.", up: "x", long: "17 in." }, alt: "A right triangle. One leg is 8 in., the other leg is labeled x, and the hypotenuse is 17 in." })}

What is the value of \(x\), in inches?`,
    unit: "inches",
    answer: "15",
    explanation: md`The 17-inch side is the hypotenuse, so \(x^2 + 8^2 = 17^2\). Then \(x^2 = 289 - 64 = 225\), and \(x = \sqrt{225} = 15\).`,
  },
  {
    ...g7(3, 1, true),
    type: "mc",
    prompt: md`The legs of a right triangle are 5 centimeters and 9 centimeters long. What is the ***approximate*** length of the hypotenuse?`,
    choices: [md`53.0 centimeters`, md`14.0 centimeters`, md`10.3 centimeters`, md`7.5 centimeters`],
    answer: "C",
    explanation: md`\(5^2 + 9^2 = 25 + 81 = 106\), and \(\sqrt{106} \approx 10.3\) centimeters.`,
    distractorNotes: {
      A: md`This is half of 106. A square root isn't the same as dividing by 2.`,
      B: md`This adds the legs, \(5 + 9\). Add their squares, then take the root.`,
      D: md`This subtracts, \(\sqrt{81 - 25}\). To find the hypotenuse, add the squares.`,
    },
  },
  {
    ...g7(4, 2, true),
    type: "mc",
    prompt: md`Mateo is flying a kite.

- He has let out 60 feet of string, and it is pulled straight.
- He holds the end of the string at ground level.
- The kite is directly above a bench that is 35 feet away from him on level ground.

To the nearest foot, how high above the ground is the kite?`,
    choices: [md`25 feet`, md`49 feet`, md`69 feet`, md`95 feet`],
    answer: "B",
    explanation: md`The string is the hypotenuse, and the 35 feet along the ground is a leg. So \(h^2 = 60^2 - 35^2 = 3{,}600 - 1{,}225 = 2{,}375\), and \(h = \sqrt{2{,}375} \approx 48.7\). That's 49 feet.`,
    distractorNotes: {
      A: md`This is just \(60 - 35\). Subtract the **squares**, then take the root.`,
      C: md`This **adds** the squares. The string is the hypotenuse, so the height must be less than 60 feet.`,
      D: md`This is \(60 + 35\). The height can't be more than the length of the string.`,
    },
  },
  {
    ...g7(5, 2, true),
    type: "numeric",
    prompt: md`A moving truck has a straight ramp. The top of the ramp is 3 feet above level ground. The bottom of the ramp is 7.2 feet from the truck, measured along the ground.

${rightTriangle({ flat: 7.2, up: 3, corner: "right", labels: { flat: "7.2 ft", up: "3 ft", long: "ramp" }, alt: "A right triangle. The leg along the ground is 7.2 ft, the upright leg is 3 ft, and the ramp is the hypotenuse." })}

How long is the ramp, in feet?`,
    unit: "feet",
    answer: "7.8",
    explanation: md`The ramp is the hypotenuse: \(3^2 + 7.2^2 = 9 + 51.84 = 60.84\), and \(\sqrt{60.84} = 7.8\) feet.`,
  },
  {
    ...g7(6, 2, false),
    type: "mc",
    prompt: md`A rectangular field is 90 meters wide and 120 meters long. Amara wants to get from one corner to the opposite corner. She can walk along two sides of the field, or straight across the field. How much ***shorter*** is it to walk straight across?`,
    choices: [md`210 meters`, md`150 meters`, md`60 meters`, md`30 meters`],
    answer: "C",
    explanation: md`Along the sides is \(90 + 120 = 210\) meters. Straight across is the hypotenuse: \(\sqrt{90^2 + 120^2} = \sqrt{22{,}500} = 150\) meters. (It's 30 times 3, 4, 5.) The difference is \(210 - 150 = 60\) meters.`,
    distractorNotes: {
      A: md`This is the distance along the two sides. Subtract the distance straight across.`,
      B: md`This is the distance straight across. The question asks how much **shorter** it is.`,
      D: md`This is \(150 - 120\). She walks along **both** sides, so subtract from 210.`,
    },
  },
  {
    ...g7(7, 2, true),
    type: "mc",
    prompt: md`The size of a TV is the distance from one corner of its screen to the opposite corner. A rectangular TV screen is 48 inches wide and 27 inches tall. To the nearest inch, what size is the TV?`,
    choices: [md`40 inches`, md`55 inches`, md`75 inches`, md`3,033 inches`],
    answer: "B",
    explanation: md`The width and height are the legs: \(48^2 + 27^2 = 2{,}304 + 729 = 3{,}033\), and \(\sqrt{3{,}033} \approx 55.07\). That's 55 inches.`,
    distractorNotes: {
      A: md`This subtracts the squares. The corner-to-corner distance is the hypotenuse, so add them.`,
      C: md`This adds the sides, \(48 + 27\). Add their squares, then take the root.`,
      D: md`This is \(48^2 + 27^2\). Don't forget the square root.`,
    },
  },
  {
    ...g7(8, 2, false),
    type: "numeric",
    prompt: md`A pennant has the shape of an isosceles triangle, as shown. The dashed line is its height.

${fig({
  kind: "geometry", size: 220, alt: "A tall isosceles triangle. The two equal sides are 41 cm and the base is 18 cm. A dashed line, the height, goes from the top to the base and meets it at a right angle.",
  points: { A: [0, 0], M: [9, 0], B: [18, 0], C: [9, 40] }, polygons: [{ points: ["A", "B", "C"] }],
  segments: [{ from: "A", to: "C", label: "41 cm" }, { from: "B", to: "C", label: "41 cm" }, { from: "A", to: "B", label: "18 cm" }, { from: "M", to: "C", dashed: true }],
  angles: [{ at: "M", from: "B", to: "C", right: true, radius: 10 }],
})}

What is the height of the pennant, in centimeters?`,
    unit: "centimeters",
    answer: "40",
    explanation: md`The height cuts the 18 cm base in half, so each right triangle has a leg of 9 cm and a hypotenuse of 41 cm. \(h^2 = 41^2 - 9^2 = 1{,}681 - 81 = 1{,}600\), so \(h = 40\) cm.`,
  },
  {
    ...g7(9, 3, true),
    type: "mc",
    prompt: md`Ms. Okafor is building a fence around a garden.

- The garden has the shape of a right triangle.
- The two sides that form the right angle are 7.5 meters and 10 meters long.
- The fence costs $18.40 per meter.

How much will it cost to put a fence around the ***whole*** garden?`,
    choices: [md`$230.00`, md`$322.00`, md`$552.00`, md`$690.00`],
    answer: "C",
    explanation: md`First find the third side: \(\sqrt{7.5^2 + 10^2} = \sqrt{56.25 + 100} = \sqrt{156.25} = 12.5\) meters. The perimeter is \(7.5 + 10 + 12.5 = 30\) meters. The cost is \(30 \times 18.40 = 552\), or $552.00.`,
    distractorNotes: {
      A: md`This is the cost of only the longest side, 12.5 meters.`,
      B: md`This is the cost of only the two given sides, 17.5 meters. Find the third side too.`,
      D: md`This multiplies by the **area**, 37.5 square meters. A fence goes around the edge, so use the perimeter.`,
    },
  },
  {
    ...g7(10, 2, false),
    type: "numeric",
    prompt: md`The inside of a storage chest is a rectangular prism, as shown.

${boxWithDiagonal(12, 9, 8, { w: "12 in.", d: "9 in.", h: "8 in." }, "A box 12 in. long, 9 in. wide and 8 in. tall. A dashed line crosses the bottom from corner to corner. A solid line goes from a bottom corner to the opposite top corner.")}

What is the length of the solid line from a bottom corner to the opposite top corner, in inches?`,
    unit: "inches",
    answer: "17",
    explanation: md`The dashed line across the bottom is \(\sqrt{12^2 + 9^2} = \sqrt{225} = 15\) inches. It and the 8-inch height are the legs of another right triangle: \(\sqrt{15^2 + 8^2} = \sqrt{289} = 17\) inches.`,
  },
  {
    ...g7(11, 2, true),
    type: "mc",
    prompt: md`Tariq wants to mail a baton in a box. The inside of the box is 20 inches long, 14 inches wide, and 10 inches tall. What is the ***approximate*** length of the longest thin baton that can fit in the box?`,
    choices: [md`17.2 inches`, md`22.4 inches`, md`24.4 inches`, md`26.4 inches`],
    answer: "D",
    explanation: md`The longest line goes from a bottom corner to the opposite top corner. Add three squares: \(20^2 + 14^2 + 10^2 = 400 + 196 + 100 = 696\). Then \(\sqrt{696} \approx 26.4\) inches.`,
    distractorNotes: {
      A: md`This uses only the width and the height, \(\sqrt{14^2 + 10^2}\). It stays on one end of the box.`,
      B: md`This uses only the length and the height, \(\sqrt{20^2 + 10^2}\). It stays on one side of the box.`,
      C: md`This uses only the length and the width, \(\sqrt{20^2 + 14^2}\). It lies flat on the bottom. Tilt it up to use the height too.`,
    },
  },
  {
    ...g7(12, 2, false),
    type: "numeric",
    prompt: md`A party hat has the shape of a cone, as shown.

${fig({ kind: "solid", shape: "cone", r: 7, h: 24, labels: { diameter: "14 cm", h: "h", slant: "25 cm" }, alt: "A cone. The distance across its circular bottom is 14 cm. The slanted side is 25 cm. The height is labeled h." })}

The slanted side is 25 centimeters long, and the bottom is 14 centimeters across. What is the height, \(h\), in centimeters?`,
    unit: "centimeters",
    answer: "24",
    explanation: md`The height, the **radius**, and the slanted side make a right triangle. The radius is half of 14, or 7 cm. So \(h^2 = 25^2 - 7^2 = 625 - 49 = 576\), and \(h = 24\) cm.`,
  },
  {
    ...g7(13, 2, true),
    type: "mc",
    prompt: md`A sailboat leaves a dock. It sails 11 miles due west and then 18 miles due south. What is the ***approximate*** straight-line distance from the boat to the dock?`,
    choices: [md`29.0 miles`, md`21.1 miles`, md`14.2 miles`, md`7.0 miles`],
    answer: "B",
    explanation: md`West and south make a right angle, so 11 and 18 are the legs. \(11^2 + 18^2 = 121 + 324 = 445\), and \(\sqrt{445} \approx 21.1\) miles.`,
    distractorNotes: {
      A: md`This adds \(11 + 18\). That's how far the boat sailed, not the straight-line distance.`,
      C: md`This subtracts the squares. The straight line is the hypotenuse, so add them.`,
      D: md`This is just \(18 - 11\). Use the squares of the sides.`,
    },
  },
  {
    ...g7(14, 1, false),
    type: "mc",
    prompt: md`A right triangle is shown.

${rightTriangle({ flat: Math.sqrt(160), up: 6, labels: { flat: "x", up: "6 m", long: "14 m" }, alt: "A right triangle. One leg is 6 m, the other leg is labeled x, and the hypotenuse is 14 m." })}

Which equation can be used to find the value of \(x\)?`,
    choices: [md`\(x^2 + 6^2 = 14^2\)`, md`\(6^2 + 14^2 = x^2\)`, md`\(x^2 + 14^2 = 6^2\)`, md`\(x + 6 = 14\)`],
    answer: "A",
    explanation: md`The hypotenuse is 14 m, so \(14^2\) goes alone. The legs are \(x\) and 6: \(x^2 + 6^2 = 14^2\).`,
    distractorNotes: {
      B: md`This makes \(x\) the hypotenuse. The hypotenuse is 14 m, across from the right angle.`,
      C: md`This makes 6 the hypotenuse, but that side touches the right angle.`,
      D: md`The **squares** of the legs add up to the square of the hypotenuse, not the sides themselves.`,
    },
  },
  {
    ...g7(15, 2, false),
    type: "numeric",
    prompt: md`A zip line for young children runs straight from a platform to a post.

- It starts 13 feet above level ground, at the platform.
- It ends 3 feet above the ground, at the post.
- The post is 24 feet from the platform, measured along the ground.

How long is the zip line, in feet?`,
    unit: "feet",
    answer: "26",
    explanation: md`The zip line drops \(13 - 3 = 10\) feet while it goes 24 feet across. So the legs are 10 and 24: \(10^2 + 24^2 = 100 + 576 = 676\), and \(\sqrt{676} = 26\) feet. (It's 2 times 5, 12, 13.)`,
  },
  {
    ...g7(16, 1, false),
    type: "numeric",
    prompt: md`The legs of a right triangle are 1.5 meters and 2 meters long. What is the length of the hypotenuse, in meters?`,
    unit: "meters",
    answer: "2.5",
    explanation: md`\(1.5^2 + 2^2 = 2.25 + 4 = 6.25\), and \(\sqrt{6.25} = 2.5\), because \(2.5^2 = 6.25\). (It's half of 3, 4, 5.)`,
  },
  {
    ...g7(17, 1, true),
    type: "mc",
    prompt: md`Each side of a square sandbox is 14 feet long, as shown.

${fig({
  kind: "geometry", size: 140, alt: "A square with sides of 14 ft. A dashed line goes from one corner to the opposite corner.",
  points: { A: [0, 0], B: [14, 0], C: [14, 14], D: [0, 14] }, polygons: [{ points: ["A", "B", "C", "D"] }],
  segments: [{ from: "A", to: "B", label: "14 ft" }, { from: "B", to: "C", label: "14 ft" }, { from: "A", to: "C", dashed: true }],
  angles: [{ at: "B", from: "A", to: "C", right: true }],
})}

What is the ***approximate*** length of the dashed line from one corner to the opposite corner?`,
    choices: [md`5.3 feet`, md`9.9 feet`, md`14.0 feet`, md`19.8 feet`],
    answer: "D",
    explanation: md`The dashed line is the hypotenuse of a right triangle with two legs of 14 feet: \(14^2 + 14^2 = 196 + 196 = 392\), and \(\sqrt{392} \approx 19.8\) feet.`,
    distractorNotes: {
      A: md`This is \(\sqrt{14 + 14}\). Square each side before you add.`,
      B: md`This goes only to the middle of the square. The dashed line is twice as long.`,
      C: md`This is the length of a side. The hypotenuse is always longer than a leg.`,
    },
  },
  {
    ...g7(18, 2, true),
    type: "numeric",
    prompt: md`A rectangular curtain for a school play measures 19 feet from one corner to the opposite corner. The curtain is 11 feet tall. How wide is it, in feet? Round your answer to the nearest tenth.`,
    unit: "feet",
    answer: "15.5",
    tolerance: 0.05,
    explanation: md`The corner-to-corner distance is the hypotenuse, so subtract: \(19^2 - 11^2 = 361 - 121 = 240\). Then \(\sqrt{240} = 15.49\ldots\), which rounds to 15.5 feet.`,
  },
  {
    ...g7(19, 3, false),
    type: "mc",
    prompt: md`A boat floats near a dock. A winch on the dock is 8 feet higher than the ring on the front of the boat. The rope from the winch to the ring is pulled straight.

- At first, 17 feet of rope is let out.
- Then the winch pulls in rope until only 10 feet is let out.

How much closer to the dock does the boat move?`,
    choices: [md`6 feet`, md`7 feet`, md`9 feet`, md`15 feet`],
    answer: "C",
    explanation: md`The rope is the hypotenuse. The 8-foot height is one leg, and the distance across the water is the other.

- Before: \(\sqrt{17^2 - 8^2} = \sqrt{225} = 15\) feet away.
- After: \(\sqrt{10^2 - 8^2} = \sqrt{36} = 6\) feet away.

The boat moves \(15 - 6 = 9\) feet closer.`,
    distractorNotes: {
      A: md`This is how far away the boat is **after** the pull. Subtract it from the first distance.`,
      B: md`This is how much **rope** is pulled in, \(17 - 10\). The boat doesn't move the same distance.`,
      D: md`This is how far away the boat is **before** the pull. Subtract the second distance.`,
    },
  },
  {
    ...g7(20, 2, false),
    type: "mc",
    prompt: md`The end of a roof has the shape of an isosceles triangle, as shown.

${fig({
  kind: "geometry", size: 240, alt: "A wide isosceles triangle. The base is 24 ft. A dashed line from the top to the base is 5 ft and meets the base at a right angle. The two slanted sides are equal, and one is labeled x.",
  points: { A: [0, 0], M: [12, 0], B: [24, 0], C: [12, 5] }, polygons: [{ points: ["A", "B", "C"] }],
  segments: [{ from: "A", to: "C", label: "x" }, { from: "B", to: "C" }, { from: "A", to: "B", label: "24 ft" }, { from: "M", to: "C", label: "5 ft", dashed: true, side: "right" }],
  angles: [{ at: "M", from: "A", to: "C", right: true, radius: 10 }],
})}

What is the value of \(x\)?`,
    choices: [md`29 feet`, md`24.5 feet`, md`17 feet`, md`13 feet`],
    answer: "D",
    explanation: md`The height cuts the 24-foot base in half, so the legs are 12 and 5. \(x^2 = 12^2 + 5^2 = 144 + 25 = 169\), so \(x = 13\) feet.`,
    distractorNotes: {
      A: md`This is \(24 + 5\). Use half of the base, and add the **squares**.`,
      B: md`This uses the whole base, \(\sqrt{24^2 + 5^2}\). The leg of the right triangle is only half of it.`,
      C: md`This is \(12 + 5\). Add the **squares** of the legs, then take the root.`,
    },
  },
];

/** NC.8.G.8: distances on the coordinate plane. */
const distance: Problem[] = [
  {
    ...g8(1, 1, false),
    type: "numeric",
    prompt: md`Points \(M\) and \(N\) are shown on the coordinate plane.

${fig({
  kind: "plane", alt: "Points M(⁻4, 3) and N(⁻1, ⁻1) on a coordinate plane, joined by a segment.", x: [-6, 6], y: [-6, 6],
  paths: [{ points: [[-4, 3], [-1, -1]] }], points: [{ at: [-4, 3], label: "M", dir: "nw" }, { at: [-1, -1], label: "N", dir: "sw" }],
})}

What is the distance between points \(M\) and \(N\), in units?`,
    unit: "units",
    answer: "5",
    explanation: md`From \(M(\ng 4, 3)\) to \(N(\ng 1, \ng 1)\) is 3 units across and 4 units down. These are the legs of a right triangle: \(\sqrt{3^2 + 4^2} = \sqrt{25} = 5\) units.`,
  },
  {
    ...g8(2, 1, false),
    type: "numeric",
    prompt: md`How far apart are the points (⁻3, 1) and (5, 7), in units?`,
    unit: "units",
    answer: "10",
    explanation: md`Across: \(5 - (\ng 3) = 8\). Up: \(7 - 1 = 6\). The distance is \(\sqrt{8^2 + 6^2} = \sqrt{100} = 10\) units.`,
  },
  {
    ...g8(3, 1, true),
    type: "mc",
    prompt: md`A segment has endpoints at (2, ⁻5) and (⁻1, 4). ***About*** how long is the segment?`,
    choices: [md`3.2 units`, md`9.1 units`, md`9.5 units`, md`12.0 units`],
    answer: "C",
    explanation: md`Across, from ⁻1 to 2 is 3 units. Up, from ⁻5 to 4 is 9 units. The distance is \(\sqrt{3^2 + 9^2} = \sqrt{90} \approx 9.5\) units.`,
    distractorNotes: {
      A: md`This uses \(5 - 4 = 1\) for the up-and-down leg. From ⁻5 to 4 is 9 units.`,
      B: md`This uses \(2 - 1 = 1\) for the leg across. From ⁻1 to 2 is 3 units.`,
      D: md`This adds the legs, \(3 + 9\). Add their squares, then take the root.`,
    },
  },
  {
    ...g8(4, 2, true),
    type: "mc",
    prompt: md`The map shows a library and a pool. Each unit on the map is 1 mile.

${fig({
  kind: "plane", alt: "A map on a coordinate plane. The library is at (⁻4, ⁻1) and the pool is at (3, 5).", x: [-6, 6], y: [-6, 6],
  points: [{ at: [-4, -1], label: "Library", dir: "s" }, { at: [3, 5], label: "Pool", dir: "s" }],
})}

What is the ***approximate*** straight-line distance from the library to the pool?`,
    choices: [md`3.6 miles`, md`9.2 miles`, md`13.0 miles`, md`85.0 miles`],
    answer: "B",
    explanation: md`The library is at \((\ng 4, \ng 1)\) and the pool is at \((3, 5)\). That's 7 units across and 6 units up. The distance is \(\sqrt{7^2 + 6^2} = \sqrt{85} \approx 9.2\) miles.`,
    distractorNotes: {
      A: md`This is \(\sqrt{7 + 6}\). Square the 7 and the 6 before you add.`,
      C: md`This adds the legs, \(7 + 6\). That's the distance along the grid lines, not the straight line.`,
      D: md`This is \(7^2 + 6^2\). Don't forget the square root.`,
    },
  },
  {
    ...g8(5, 2, false),
    type: "numeric",
    prompt: md`Triangle \(PQR\) is shown on the coordinate plane.

${fig({
  kind: "plane", alt: "Triangle PQR on a coordinate plane with P(⁻3, ⁻2), Q(9, ⁻2) and R(9, 3).", x: [-4, 10], y: [-4, 6],
  polygons: [{ points: [[-3, -2], [9, -2], [9, 3]], labels: ["P", "Q", "R"] }],
})}

What is the ***perimeter*** of triangle \(PQR\), in units?`,
    unit: "units",
    answer: "30",
    explanation: md`\(PQ\) is level: \(9 - (\ng 3) = 12\) units. \(QR\) is upright: \(3 - (\ng 2) = 5\) units. \(PR\) is the hypotenuse: \(\sqrt{12^2 + 5^2} = \sqrt{169} = 13\) units. The perimeter is \(12 + 5 + 13 = 30\) units.`,
  },
  {
    ...g8(6, 2, false),
    type: "numeric",
    prompt: md`A triangle has vertices at (⁻2, ⁻1), (4, ⁻1), and (1, 3). What is the ***perimeter*** of the triangle, in units?`,
    unit: "units",
    answer: "16",
    explanation: md`The bottom is level: from ⁻2 to 4 is 6 units. From (⁻2, ⁻1) to (1, 3) is 3 across and 4 up, so that side is 5 units. From (4, ⁻1) to (1, 3) is also 3 across and 4 up, so it's 5 units too. The perimeter is \(6 + 5 + 5 = 16\) units.`,
  },
  {
    ...g8(7, 2, false),
    type: "mc",
    prompt: md`Which point is exactly 10 units from (1, 2)?`,
    choices: [md`(1, 10)`, md`(6, 7)`, md`(11, 12)`, md`(7, 10)`],
    answer: "D",
    explanation: md`From (1, 2) to (7, 10) is 6 units across and 8 units up: \(\sqrt{6^2 + 8^2} = \sqrt{100} = 10\) units.`,
    distractorNotes: {
      A: md`The \(y\)-coordinate is 10, but the distance is only \(10 - 2 = 8\) units.`,
      B: md`This is 5 across and 5 up. \(5 + 5 = 10\), but the straight-line distance is \(\sqrt{50}\), about 7.1 units.`,
      C: md`This goes 10 units across **and** 10 units up. The straight-line distance is \(\sqrt{200}\), about 14.1 units.`,
    },
  },
  {
    ...g8(8, 2, false),
    type: "numeric",
    prompt: md`Rectangle \(WXYZ\) has these vertices.

- \(W\)(⁻4, ⁻2)
- \(X\)(⁻4, 6)
- \(Y\)(11, 6)
- \(Z\)(11, ⁻2)

What is the length of the segment from \(W\) to \(Y\), in units?`,
    unit: "units",
    answer: "17",
    explanation: md`From \(W\)(⁻4, ⁻2) to \(Y\)(11, 6) is \(11 - (\ng 4) = 15\) units across and \(6 - (\ng 2) = 8\) units up. The length is \(\sqrt{15^2 + 8^2} = \sqrt{225 + 64} = \sqrt{289} = 17\) units.`,
  },
  {
    ...g8(9, 2, false),
    type: "mc",
    prompt: md`Square \(ABCD\) is shown on the coordinate plane.

${fig({
  kind: "plane", alt: "Square ABCD on a coordinate plane with A(1, 1), B(5, 3), C(3, 7) and D(⁻1, 5).", x: [-3, 7], y: [-2, 8],
  polygons: [{ points: [[1, 1], [5, 3], [3, 7], [-1, 5]], labels: ["A", "B", "C", "D"] }],
})}

What is the ***area*** of square \(ABCD\)?`,
    choices: [md`4.5 square units`, md`17.9 square units`, md`20 square units`, md`36 square units`],
    answer: "C",
    explanation: md`From \(A(1, 1)\) to \(B(5, 3)\) is 4 across and 2 up, so \(AB^2 = 4^2 + 2^2 = 20\). The area of a square is its side squared, so the area is 20 square units. You don't even need the square root.`,
    distractorNotes: {
      A: md`This is the **side** of the square, \(\sqrt{20} \approx 4.5\) units. Square it to get the area.`,
      B: md`This is the **perimeter**, \(4 \cdot \sqrt{20} \approx 17.9\) units.`,
      D: md`This uses \(4 + 2 = 6\) for the side. Add the **squares** of the legs: \(4^2 + 2^2 = 20\).`,
    },
  },
  {
    ...g8(10, 3, false),
    type: "mc",
    prompt: md`Triangle \(KLM\) has vertices \(K\)(⁻2, ⁻1), \(L\)(2, 1), and \(M\)(1, 3). Which statement about the triangle is true?`,
    choices: [
      md`It is a right triangle, because \(KL^2 + LM^2 = KM^2\).`,
      md`It is a right triangle, because \(KL^2 + KM^2 = LM^2\).`,
      md`It is ***not*** a right triangle, because \(KL^2 + LM^2\) is not equal to \(KM^2\).`,
      md`It is ***not*** a right triangle, because none of its sides are level or upright.`,
    ],
    answer: "A",
    explanation: md`Find the square of each side.

- \(KL\): 4 across, 2 up, so \(KL^2 = 16 + 4 = 20\).
- \(LM\): 1 across, 2 up, so \(LM^2 = 1 + 4 = 5\).
- \(KM\): 3 across, 4 up, so \(KM^2 = 9 + 16 = 25\).

\(20 + 5 = 25\), so by the converse it's a right triangle, with the right angle at \(L\).`,
    distractorNotes: {
      B: md`\(LM\) is the **shortest** side, so its square can't be alone: \(20 + 25\) isn't 5.`,
      C: md`Check the squares: \(KL^2 = 20\), \(LM^2 = 5\), and \(KM^2 = 25\). They do add up.`,
      D: md`A right triangle can be tilted. Test the squares of the sides.`,
    },
  },
  {
    ...g8(11, 1, false),
    type: "mc",
    prompt: md`Which expression gives the distance, in units, between (3, ⁻2) and (⁻1, 5)?`,
    choices: [md`\(\sqrt{2^2 + 3^2}\)`, md`\(\sqrt{4^2 + 7^2}\)`, md`\(\sqrt{4 + 7}\)`, md`\(4^2 + 7^2\)`],
    answer: "B",
    explanation: md`Across, from ⁻1 to 3 is 4 units. Up, from ⁻2 to 5 is 7 units. The distance is the hypotenuse: \(\sqrt{4^2 + 7^2}\).`,
    distractorNotes: {
      A: md`This drops the negative signs: \(3 - 1 = 2\) and \(5 - 2 = 3\). The points are on opposite sides of 0, so the gaps are bigger.`,
      C: md`The legs are right, but square them before you add.`,
      D: md`This is the distance **squared**. It still needs the square root.`,
    },
  },
  {
    ...g8(12, 1, true),
    type: "numeric",
    prompt: md`A segment joins (⁻6, 2) and (1, ⁻3). How long is it, in units? Round your answer to the nearest tenth.`,
    unit: "units",
    answer: "8.6",
    tolerance: 0.05,
    explanation: md`Across, from ⁻6 to 1 is 7 units. Down, from 2 to ⁻3 is 5 units. The distance is \(\sqrt{7^2 + 5^2} = \sqrt{74} = 8.602\ldots\), which rounds to 8.6 units.`,
  },
  {
    ...g8(13, 1, false),
    type: "numeric",
    prompt: md`How far apart are the points (⁻7, 4) and (⁻7, ⁻5), in units?`,
    unit: "units",
    answer: "9",
    explanation: md`The \(x\)-coordinates are the same, so the points are straight above and below each other. From ⁻5 to 4 is \(4 - (\ng 5) = 9\) units.`,
  },
  {
    ...g8(14, 2, false),
    type: "mc",
    prompt: md`A park map is drawn on a coordinate plane.

- The campsite is at (2, 3).
- The lake is at (⁻4, 11).
- Each unit on the map is 0.5 kilometer.

What is the straight-line distance from the campsite to the lake?`,
    choices: [md`5 kilometers`, md`7 kilometers`, md`10 kilometers`, md`20 kilometers`],
    answer: "A",
    explanation: md`On the map, the points are 6 units across and 8 units up, so the distance is \(\sqrt{6^2 + 8^2} = \sqrt{100} = 10\) units. Each unit is 0.5 kilometer: \(10 \times 0.5 = 5\) kilometers.`,
    distractorNotes: {
      B: md`This adds the legs, \(6 + 8 = 14\) units, and takes half. Use the straight-line distance.`,
      C: md`This is the distance in map **units**. Each unit is only 0.5 kilometer.`,
      D: md`This divides by 0.5. Each unit is half a kilometer, so multiply by 0.5.`,
    },
  },
  {
    ...g8(15, 2, false),
    type: "mc",
    prompt: md`Which point is closest to (0, 0)?`,
    choices: [md`(⁻6, 3)`, md`(0, ⁻7)`, md`(⁻5, 4)`, md`(7, 1)`],
    answer: "C",
    explanation: md`Compare the squares of the distances.

- (⁻6, 3): \(36 + 9 = 45\)
- (0, ⁻7): \(0 + 49 = 49\)
- (⁻5, 4): \(25 + 16 = 41\)
- (7, 1): \(49 + 1 = 50\)

41 is the least, so (⁻5, 4) is closest. It's \(\sqrt{41}\) units away.`,
    distractorNotes: {
      A: md`⁻6 is the least \(x\)-coordinate, but it's 6 units from 0. This point is \(\sqrt{45}\) units away.`,
      B: md`This point is on an axis, and \(0 + 7\) is the smallest sum. But it's 7 units away, and \(\sqrt{41}\) is less than 7.`,
      D: md`The \(y\)-coordinate is close to 0, but the \(x\)-coordinate isn't. This point is \(\sqrt{50}\) units away.`,
    },
  },
  {
    ...g8(16, 2, false),
    type: "mc",
    prompt: md`Omar wants the distance between (⁻3, 4) and (5, ⁻2). Here is his work.

- Across: \(5 - 3 = 2\)
- Up and down: \(4 - 2 = 2\)
- Distance: \(\sqrt{2^2 + 2^2} = \sqrt{8}\)

Which statement is true?`,
    choices: [
      md`His work is correct.`,
      md`The legs are right, but the distance should be \(2 + 2 = 4\).`,
      md`The legs are right, but the distance should be \(\sqrt{2^2 - 2^2} = 0\).`,
      md`The legs should be 8 and 6, so the distance is 10.`,
    ],
    answer: "D",
    explanation: md`Omar dropped the negative signs. From ⁻3 to 5 is \(5 - (\ng 3) = 8\) units. From ⁻2 to 4 is \(4 - (\ng 2) = 6\) units. The distance is \(\sqrt{8^2 + 6^2} = \sqrt{100} = 10\) units.`,
    distractorNotes: {
      A: md`Check the legs on a number line. From ⁻3 to 5 is 8 units, not 2.`,
      B: md`The legs aren't right, because he dropped the negative signs. And the distance isn't the sum of the legs.`,
      C: md`The legs aren't right, because he dropped the negative signs. And the squares should be added.`,
    },
  },
  {
    ...g8(17, 3, false),
    type: "numeric",
    prompt: md`The distance between (1, 2) and (13, \(k\)) is 13 units. The value of \(k\) is greater than 2. What is the value of \(k\)?`,
    answer: "7",
    explanation: md`The points are \(13 - 1 = 12\) units across, and the distance, 13, is the hypotenuse. So the other leg is \(\sqrt{13^2 - 12^2} = \sqrt{25} = 5\). The second point is 5 units above 2, because \(k\) is greater than 2: \(k = 2 + 5 = 7\).`,
  },
  {
    ...g8(18, 2, true),
    type: "mc",
    prompt: md`A robot starts at \(A\). It rolls straight to \(B\), then straight to \(C\), and then straight back to \(A\).

${fig({
  kind: "plane", alt: "A coordinate plane with points A(⁻5, ⁻2), B(⁻1, 1) and C(6, 1). Segments join A to B, B to C, and C to A.", x: [-7, 7], y: [-5, 5],
  paths: [{ points: [[-5, -2], [-1, 1], [6, 1], [-5, -2]] }],
  points: [{ at: [-5, -2], label: "A", dir: "sw" }, { at: [-1, 1], label: "B", dir: "nw" }, { at: [6, 1], label: "C", dir: "n" }],
})}

What is the ***approximate*** total distance the robot rolls?`,
    choices: [md`28.0 units`, md`23.4 units`, md`12.0 units`, md`11.4 units`],
    answer: "B",
    explanation: md`Find each side.

- \(A\) to \(B\): 4 across, 3 up, so \(\sqrt{25} = 5\) units.
- \(B\) to \(C\): level, 7 units.
- \(C\) to \(A\): 11 across, 3 down, so \(\sqrt{121 + 9} = \sqrt{130} \approx 11.4\) units.

The total is about \(5 + 7 + 11.4 = 23.4\) units.`,
    distractorNotes: {
      A: md`This counts along the grid lines: \(7 + 7 + 14\). The robot rolls in straight lines.`,
      C: md`This stops at \(C\): \(5 + 7\). The robot also rolls back to \(A\).`,
      D: md`This is only the trip from \(C\) back to \(A\).`,
    },
  },
  {
    ...g8(19, 2, false),
    type: "numeric",
    prompt: md`The center of a circle is at (2, ⁻1). The point (⁻7, 11) is on the circle. What is the ***diameter*** of the circle, in units?`,
    unit: "units",
    answer: "30",
    explanation: md`The radius is the distance from the center to a point on the circle. Across, from ⁻7 to 2 is 9 units. Up, from ⁻1 to 11 is 12 units. The radius is \(\sqrt{9^2 + 12^2} = \sqrt{225} = 15\) units. The diameter is twice that, or 30 units.`,
  },
  {
    ...g8(20, 2, false),
    type: "mc",
    prompt: md`Four segments are shown on the coordinate plane.

${fig({
  kind: "plane", alt: "Four segments on a coordinate plane: A(⁻6, 1) to B(⁻2, 6), C(0, 5) to D(6, 5), E(1, ⁻5) to F(4, 0), and G(⁻5, ⁻6) to H(⁻3, 0).", x: [-7, 7], y: [-7, 7],
  paths: [{ points: [[-6, 1], [-2, 6]] }, { points: [[0, 5], [6, 5]], color: 2 }, { points: [[1, -5], [4, 0]], color: 3 }, { points: [[-5, -6], [-3, 0]], color: 2 }],
  points: [
    { at: [-6, 1], label: "A", dir: "nw" }, { at: [-2, 6], label: "B", dir: "ne" }, { at: [0, 5], label: "C", dir: "se" }, { at: [6, 5], label: "D", dir: "n" },
    { at: [1, -5], label: "E", dir: "se" }, { at: [4, 0], label: "F", dir: "ne" }, { at: [-5, -6], label: "G", dir: "e" }, { at: [-3, 0], label: "H", dir: "ne" },
  ],
})}

Which segment is the longest?`,
    choices: [md`segment \(AB\)`, md`segment \(CD\)`, md`segment \(EF\)`, md`segment \(GH\)`],
    answer: "A",
    explanation: md`Compare the squares of the lengths.

- \(AB\): 4 across, 5 up: \(16 + 25 = 41\)
- \(CD\): 6 across: \(36\)
- \(EF\): 3 across, 5 up: \(9 + 25 = 34\)
- \(GH\): 2 across, 6 up: \(4 + 36 = 40\)

41 is the greatest, so \(AB\) is the longest. Its length is \(\sqrt{41}\) units.`,
    distractorNotes: {
      B: md`\(CD\) goes 6 units across, the farthest of the four. But \(AB\) goes across **and** up: \(\sqrt{41}\) is more than 6.`,
      C: md`\(EF\) is \(\sqrt{34}\) units, the shortest of the four. Find the legs of each segment and add their squares.`,
      D: md`\(GH\) goes up the farthest, but its length is \(\sqrt{40}\) units. \(AB\) is \(\sqrt{41}\).`,
    },
  },
];

export const problems: Problem[] = [...explain, ...apply, ...distance];
