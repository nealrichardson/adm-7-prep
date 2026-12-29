import type { LessonCard } from "../../engine/types";
import { fig } from "../../visuals/figure";
import { md } from "../helpers";
import { cubeRow, lShape } from "./figures";
import { compositeArea, missingHeight, prismVolume, pyramidVolume, surfaceArea } from "./generators";
import { compositeQuestions, missingQuestions, prismQuestions, pyramidQuestions, surfaceQuestions } from "./lesson-questions";

/** "7.G.6-01" and so on. */
const g6 = (...ns: number[]) => ns.map((n) => `7.G.6-${String(n).padStart(2, "0")}`);

export const cards: LessonCard[] = [
  {
    id: "composite-figures-area",
    title: "Area of figures made of parts",
    body: md`
Start with the areas you know. The **height** always makes a square corner with the base.

| Shape | Area |
|---|---|
| Rectangle or parallelogram | \(A = bh\) |
| Triangle | \(A = \tfrac12 bh\) |
| Trapezoid | \(A = \tfrac12(b_1 + b_2)h\) |

In a trapezoid, \(b_1\) and \(b_2\) are the two **parallel** sides.

**To find the area of any other figure, cut it into shapes you know.**

${lShape({ w: 10, h: 7, top: 4, right: 3, u: "ft", split: true })}

1. Find the missing length. The left side is 7 ft and the right side is 3 ft, so the top rectangle is \(7 - 3 = 4\) ft tall.
2. Bottom rectangle: \(10 \times 3 = 30\). Top rectangle: \(4 \times 4 = 16\).
3. Add: \(30 + 16 = 46\) square feet.

**If a piece is cut out, subtract it.** A 9 ft by 5 ft rectangle with a triangle cut out that has a base of 4 ft and a height of 3 ft has area \(45 - \tfrac12 \times 4 \times 3 = 45 - 6 = 39\) square feet.

**Perimeter** is the distance around the **outside**. Add only the outside edges, not the lines you drew to cut the figure up.

**Buying supplies?** Multiply the area by the number of coats. Divide by what one can covers. Then round **up**, because stores don't sell part of a can.
`,
    check: {
      type: "numeric",
      prompt: md`A triangle has a base of 14 centimeters and a height of 9 centimeters. What is its area, in square centimeters?`,
      unit: "square centimeters",
      answer: "63",
      explanation: md`\(\tfrac12 \times 14 \times 9 = 7 \times 9 = 63\) square centimeters.`,
    },
    practice: { questions: compositeQuestions, generators: [compositeArea], quiz: g6(1, 2, 3, 4, 5) },
  },
  {
    id: "volume-of-prisms",
    title: "Volume of prisms",
    body: md`
A **prism** has two matching ends, and it's the same shape all the way through. Those matching ends are the **bases**. The volume of every prism is

\[V = Bh\]

where \(B\) is the **area of the base** and \(h\) is the distance between the two bases.

In a rectangular prism, \(B\) is length × width. A box that is 8 in. by 3 in. by 5 in. has volume \(8 \times 3 \times 5 = 120\) in.³

In a **triangular prism**, the base is the triangle, even when the prism is lying on its side.

${fig({ kind: "solid", shape: "triangularPrism", alt: "A triangular prism. The triangle has a base of 6 cm and a height of 4 cm. The prism is 8 cm long.", base: 6, h: 4, length: 8, labels: { base: "6 cm", h: "4 cm", length: "8 cm" } })}

1. Area of the triangle: \(B = \tfrac12 \times 6 \times 4 = 12\) cm².
2. Multiply by the length of the prism: \(V = 12 \times 8 = 96\) cm³.

The same idea works for any base. If the ends are trapezoids, find the area of the trapezoid first, then multiply by the distance between the ends.

**Not full?** For water in a tank, use the depth of the **water** as the height, not the height of the tank.

**Changing units?** One gallon is 231 cubic inches. To change cubic inches to gallons, divide by 231.
`,
    check: {
      type: "numeric",
      prompt: md`What is the volume, in cubic centimeters, of this rectangular prism?

${fig({ kind: "solid", shape: "prism", alt: "A rectangular prism 7 cm long, 4 cm deep, and 5 cm tall.", w: 7, h: 5, d: 4, labels: { w: "7 cm", h: "5 cm", d: "4 cm" } })}`,
      unit: "cubic centimeters",
      answer: "140",
      explanation: md`\(V = Bh = (7 \times 4) \times 5 = 28 \times 5 = 140\) cubic centimeters.`,
    },
    practice: { questions: prismQuestions, generators: [prismVolume], quiz: g6(6, 7, 9) },
  },
  {
    id: "volume-of-pyramids",
    title: "Volume of pyramids",
    body: md`
A **pyramid** has one base, and its sides come to a point. Take a pyramid and a prism with the **same base and the same height**. It takes exactly **3** pyramids of water to fill the prism. So

\[V = \tfrac13 Bh\]

${fig({ kind: "solid", shape: "pyramid", alt: "A square pyramid. Each side of the base is 5 m. Its height, straight up from the base, is 6 m.", w: 5, d: 5, h: 6, labels: { w: "5 m", d: "5 m", h: "6 m" } })}

1. Area of the base: \(B = 5 \times 5 = 25\) m².
2. Volume: \(V = \tfrac13 \times 25 \times 6 = \tfrac13 \times 150 = 50\) m³.

The height goes **straight up** from the base to the point. It isn't measured along a slanted side.

**Putting solids together.** A house shape is a prism with a pyramid on top. Find each volume, then add. Use the \(\tfrac13\) only for the pyramid.

> A prism has a base area of 20 ft² and a height of 9 ft. A pyramid with the same base and a height of 3 ft sits on top.
>
> Prism: \(20 \times 9 = 180\). Pyramid: \(\tfrac13 \times 20 \times 3 = 20\). Total: 200 ft³.
`,
    check: {
      type: "numeric",
      prompt: md`What is the volume, in cubic feet, of this square pyramid?

${fig({ kind: "solid", shape: "pyramid", alt: "A square pyramid. Each side of the base is 6 ft. Its height, straight up from the base, is 8 ft.", w: 6, d: 6, h: 8, labels: { w: "6 ft", d: "6 ft", h: "8 ft" } })}`,
      unit: "cubic feet",
      answer: "96",
      explanation: md`Base: \(6 \times 6 = 36\). Volume: \(\tfrac13 \times 36 \times 8 = 12 \times 8 = 96\) cubic feet.`,
    },
    practice: { questions: pyramidQuestions, generators: [pyramidVolume], quiz: g6(10, 11, 12, 13) },
  },
  {
    id: "surface-area-nets",
    title: "Surface area",
    body: md`
**Surface area** is the total area of all the faces: how much paper it takes to cover the solid. A **net** is the solid unfolded flat, so you can see every face.

This is the net of a box that is 5 cm long, 4 cm wide, and 3 cm tall.

${fig({
  kind: "geometry",
  alt: "A net of six rectangles. A column of four has a 5 cm by 4 cm top, a 5 cm by 3 cm front, a 5 cm by 4 cm bottom, and a 5 cm by 3 cm back. A 4 cm by 3 cm side is attached to the left and right of the bottom.",
  size: 270,
  points: { A: [0, 0], B: [5, 0], C: [5, 3], D: [0, 3], E: [0, 7], F: [5, 7], G: [0, 10], H: [5, 10], I: [0, 14], J: [5, 14], K: [-3, 3], L: [-3, 7], M: [8, 3], N: [8, 7] },
  polygons: [{ points: ["A", "B", "C", "M", "N", "F", "J", "I", "E", "L", "K", "D"] }],
  segments: [
    { from: "D", to: "C", dashed: true }, { from: "E", to: "F", dashed: true }, { from: "G", to: "H", dashed: true },
    { from: "D", to: "E", dashed: true }, { from: "C", to: "F", dashed: true },
    { from: "I", to: "J", label: "5 cm", side: "left" }, { from: "J", to: "H", label: "4 cm", side: "left" }, { from: "H", to: "F", label: "3 cm", side: "left" },
    { from: "N", to: "M", label: "4 cm", side: "left" }, { from: "K", to: "D", label: "3 cm", side: "right" },
  ],
  labels: [{ at: [2.5, 1.5], text: "back" }, { at: [2.5, 5], text: "bottom" }, { at: [2.5, 8.5], text: "front" }, { at: [2.5, 12], text: "top" }, { at: [-1.5, 5], text: "side" }, { at: [6.5, 5], text: "side" }],
})}

The faces come in matching pairs, so add one of each kind and double: \(2(5 \times 4 + 5 \times 3 + 4 \times 3) = 2(20 + 15 + 12) = 94\) cm².

**Triangular prism:** 2 triangles and 3 rectangles. Each rectangle has one side of the triangle as its width. If the triangle has sides 6, 5, and 5, a base of 6, and a height of 4, and the prism is 10 long:
- Triangles: \(2 \times \tfrac12 \times 6 \times 4 = 24\)
- Rectangles: \(6 \times 10 + 5 \times 10 + 5 \times 10 = 160\)
- Total: \(24 + 160 = 184\) square units

**Square pyramid:** 1 square and 4 matching triangles. The height of each triangle is the **slant height**, measured up the middle of a slanted face. With a base side of 4 and a slant height of 7: \(4 \times 4 + 4 \times \tfrac12 \times 4 \times 7 = 16 + 56 = 72\) square units.

**Which faces count?** Read carefully. A box with no lid has 5 faces, not 6. When solids are glued together, the faces that touch are hidden, so don't count them.

**Watch the units.** Surface area is in **square** units. Volume is in **cubic** units.
`,
    check: {
      type: "numeric",
      prompt: md`Each edge of a cube is 5 centimeters long. What is the surface area of the cube, in square centimeters?

${cubeRow(1, "5 cm", "A cube. Each edge is 5 cm.", 120)}`,
      unit: "square centimeters",
      answer: "150",
      explanation: md`Each face is \(5 \times 5 = 25\), and a cube has 6 faces: \(6 \times 25 = 150\) square centimeters.`,
    },
    practice: { questions: surfaceQuestions, generators: [surfaceArea], quiz: g6(14, 15, 16, 17, 18) },
  },
  {
    id: "missing-dimensions-of-solids",
    title: "Finding a missing length",
    body: md`
Sometimes you know the area or volume and need one of the lengths. **Write the formula, put in what you know, and solve.**

> The volume of a box is 210 cm³. Its base is 7 cm by 6 cm. How tall is it?

\(V = Bh\), so \(210 = 42h\). Divide: \(h = 210 \div 42 = 5\) cm.

**With a fraction in the formula,** undo the fraction first.

> The volume of a pyramid is 40 m³. The area of its base is 12 m². How tall is it?

\[\tfrac13 \times 12 \times h = 40\]

Multiply both sides by 3: \(12h = 120\). Then divide: \(h = 10\) m.

**From a surface area,** take away the faces you know.

> A box has a square base with sides of 5 in. Its surface area is 190 in.² How tall is it?

${fig({ kind: "solid", shape: "prism", alt: "A rectangular prism with a square base. Each side of the base is 5 in. Its height is labeled h.", w: 5, d: 5, h: 7, labels: { w: "5 in.", d: "5 in.", h: "h" } })}

1. Top and bottom: \(2 \times 25 = 50\).
2. That leaves \(190 - 50 = 140\) for the four sides.
3. Each side is 5 wide and \(h\) tall, so the four sides are \(4 \times 5h = 20h\). \(20h = 140\), so \(h = 7\) in.

**Pick the right measure.** Filling is **volume**. Covering is **surface area**. Going around a flat shape is **perimeter**.
`,
    check: {
      type: "numeric",
      prompt: md`The volume of a rectangular prism is 120 cubic inches. Its base is 6 inches by 5 inches. What is its height, in inches?`,
      unit: "inches",
      answer: "4",
      explanation: md`The base has area \(6 \times 5 = 30\), so \(30h = 120\) and \(h = 120 \div 30 = 4\) inches.`,
    },
    practice: { questions: missingQuestions, generators: [missingHeight], quiz: g6(8, 19, 20) },
  },
];
