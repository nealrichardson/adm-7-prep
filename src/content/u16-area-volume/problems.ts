import type { Problem } from "../../engine/types";
import { fig } from "../../visuals/figure";
import { md } from "../helpers";
import { cubeRow, lShape, rectangleWithTriangle, trapezoid } from "./figures";

const standard = "NC.7.G.6" as const;

/** NC.7.G.6: area, surface area and volume of figures made of polygons, prisms and pyramids. */
export const problems: Problem[] = [
  {
    id: "7.G.6-01",
    standard,
    type: "mc",
    calculator: false,
    difficulty: 1,
    prompt: md`What is the area of this trapezoid?

${trapezoid({ bottom: 15, top: 9, h: 6, u: "m" })}`,
    choices: [md`72 m²`, md`90 m²`, md`135 m²`, md`144 m²`],
    answer: "A",
    explanation: md`\(A = \tfrac12(b_1 + b_2)h = \tfrac12(9 + 15) \times 6 = 12 \times 6 = 72\) m².`,
    distractorNotes: {
      B: md`This is \(15 \times 6\), the area of a rectangle. The top of the trapezoid is shorter than 15 m.`,
      C: md`This multiplies the two parallel sides. Add them, then multiply by the height and by \(\tfrac12\).`,
      D: md`This forgets the \(\tfrac12\): \((9 + 15) \times 6 = 144\).`,
    },
  },
  {
    id: "7.G.6-02",
    standard,
    type: "numeric",
    calculator: false,
    difficulty: 2,
    prompt: md`The floor plan of a playroom is shown. All of the corners are square corners.

${lShape({ w: 14, h: 11, top: 6, right: 5, u: "ft" })}

What is the area of the floor, in square feet?`,
    unit: "square feet",
    answer: "106",
    explanation: md`Cut the floor into two rectangles.

${lShape({ w: 14, h: 11, top: 6, right: 5, u: "ft", split: true })}

The bottom rectangle is 14 ft by 5 ft: \(14 \times 5 = 70\). The top rectangle is 6 ft wide and \(11 - 5 = 6\) ft tall: \(6 \times 6 = 36\). Total: \(70 + 36 = 106\) square feet.`,
  },
  {
    id: "7.G.6-03",
    standard,
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`Priya makes a banner in the shape of a rectangle with a triangle on top.

${rectangleWithTriangle({ w: 16, h: 7, t: 6, u: "in.", slant: 10 })}

She will glue ribbon along the ***outside edge*** of the banner. How much ribbon does she need?`,
    choices: [md`50 in.`, md`56 in.`, md`66 in.`, md`160 in.`],
    answer: "A",
    explanation: md`Ribbon goes around the outside, so find the perimeter. The outside edges are the bottom (16), two sides (7 and 7), and two slanted sides (10 and 10): \(16 + 7 + 7 + 10 + 10 = 50\) in.`,
    distractorNotes: {
      B: md`This adds the 6 in. height of the triangle. That line is inside the banner, not on the edge.`,
      C: md`This also counts the 16 in. dashed line between the rectangle and the triangle. It's inside the banner.`,
      D: md`This number is the **area**: \(16 \times 7 + \tfrac12 \times 16 \times 6\). Ribbon along the edge is a perimeter.`,
    },
  },
  {
    id: "7.G.6-04",
    standard,
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`A flag is a rectangle with a white triangle in the middle. The rest of the flag is shaded.

${fig({
  kind: "geometry",
  alt: "A rectangle 20 in. wide and 12 in. tall. An unshaded triangle inside it has a 10 in. base on the bottom edge of the rectangle and its top corner on the top edge. The parts on each side of the triangle are shaded.",
  size: 240,
  points: { A: [0, 0], P: [5, 0], Q: [15, 0], B: [20, 0], C: [20, 12], T: [10, 12], D: [0, 12] },
  polygons: [{ points: ["A", "P", "T", "D"] }, { points: ["Q", "B", "C", "T"] }],
  segments: [
    { from: "P", to: "Q", label: "10 in.", side: "right" },
    { from: "D", to: "C", label: "20 in.", side: "left" },
    { from: "B", to: "C", label: "12 in.", side: "right" },
  ],
})}

What is the area of the shaded part of the flag?`,
    choices: [md`60 in.²`, md`120 in.²`, md`180 in.²`, md`300 in.²`],
    answer: "C",
    explanation: md`Whole flag: \(20 \times 12 = 240\). The triangle is as tall as the flag: \(\tfrac12 \times 10 \times 12 = 60\). Shaded part: \(240 - 60 = 180\) in.²`,
    distractorNotes: {
      A: md`This is the area of the white **triangle**.`,
      B: md`This forgets the \(\tfrac12\) for the triangle: \(240 - 10 \times 12\).`,
      D: md`This **adds** the triangle. It isn't shaded, so subtract it.`,
    },
  },
  {
    id: "7.G.6-05",
    standard,
    type: "mc",
    calculator: true,
    difficulty: 3,
    prompt: md`A deck is made of a rectangle and a triangle.

- The rectangle is 22 feet long and 14.5 feet wide.
- The base of the triangle is one of the 14.5-foot sides of the rectangle.
- The height of the triangle is 8 feet.

Mr. Alvarez will put 2 coats of stain on the deck. One can of stain covers 125 square feet and costs $32.50. He can buy only full cans. What is the ***least*** amount he can spend on stain?`,
    choices: [md`$130.00`, md`$195.00`, md`$196.04`, md`$227.50`],
    answer: "D",
    explanation: md`Area: \(22 \times 14.5 = 319\) and \(\tfrac12 \times 14.5 \times 8 = 58\), so \(319 + 58 = 377\) square feet. Two coats: \(2 \times 377 = 754\). Cans: \(754 \div 125 = 6.032\). Six cans aren't quite enough, so he needs 7. Cost: \(7 \times 32.50 = 227.50\) dollars.`,
    distractorNotes: {
      A: md`This buys 4 cans, enough for only **one** coat.`,
      B: md`This buys 6 cans. They cover \(6 \times 125 = 750\) square feet, but two coats need 754.`,
      C: md`This pays for exactly 6.032 cans. He has to buy **full** cans.`,
    },
  },
  {
    id: "7.G.6-06",
    standard,
    type: "numeric",
    calculator: false,
    difficulty: 1,
    prompt: md`What is the volume, in cubic inches, of this triangular prism?

${fig({ kind: "solid", shape: "triangularPrism", alt: "A triangular prism. The triangle has a base of 9 in. and a height of 4 in. The prism is 12 in. long.", base: 9, h: 4, length: 12, labels: { base: "9 in.", h: "4 in.", length: "12 in." } })}`,
    unit: "cubic inches",
    answer: "216",
    explanation: md`The base is the triangle: \(B = \tfrac12 \times 9 \times 4 = 18\). The prism is 12 in. long: \(V = 18 \times 12 = 216\) cubic inches.`,
  },
  {
    id: "7.G.6-07",
    standard,
    type: "mc",
    calculator: true,
    difficulty: 2,
    prompt: md`An aquarium is a rectangular prism.

- The bottom is 24.5 inches long and 12 inches wide.
- The aquarium is 16 inches tall.
- The water is 13.5 inches deep.

One gallon is equal to 231 cubic inches. ***Approximately*** how many gallons of water are in the aquarium?`,
    choices: [md`3.2 gallons`, md`17.2 gallons`, md`20.4 gallons`, md`27.6 gallons`],
    answer: "B",
    explanation: md`Use the depth of the water: \(24.5 \times 12 \times 13.5 = 3{,}969\) cubic inches. Change to gallons: \(3{,}969 \div 231 \approx 17.2\) gallons.`,
    distractorNotes: {
      A: md`This is how much **more** water would fill the aquarium to the top.`,
      C: md`This uses 16 inches, the height of the aquarium. The water is only 13.5 inches deep.`,
      D: md`This divides by 144, the number of square inches in a square foot. One gallon is 231 cubic inches.`,
    },
  },
  {
    id: "7.G.6-08",
    standard,
    type: "numeric",
    calculator: false,
    difficulty: 3,
    prompt: md`The base of this rectangular prism is a square. The surface area of the prism is 264 square centimeters.

${fig({ kind: "solid", shape: "prism", alt: "A rectangular prism with a square base. Each side of the base is 6 cm. Its height is not given.", w: 6, d: 6, h: 8, labels: { w: "6 cm", d: "6 cm" } })}

What is the ***volume***, in cubic centimeters, of the prism?`,
    unit: "cubic centimeters",
    answer: "288",
    explanation: md`First find the height. The top and bottom have area \(2 \times 6 \times 6 = 72\), which leaves \(264 - 72 = 192\) for the four sides. Each side has area \(6h\), so \(24h = 192\) and \(h = 8\) cm. Then \(V = 6 \times 6 \times 8 = 288\) cubic centimeters.`,
  },
  {
    id: "7.G.6-09",
    standard,
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`A swimming pool gets deeper from one end to the other. The side wall of the pool is a trapezoid.

${fig({
  kind: "geometry",
  title: "Side Wall of Pool",
  alt: "A trapezoid with a level top edge 30 ft long. The left side goes straight down 3 ft and the right side goes straight down 9 ft. The bottom edge slants between them.",
  size: 250,
  points: { A: [0, 9], B: [30, 9], C: [30, 0], D: [0, 6] },
  polygons: [{ points: ["A", "B", "C", "D"] }],
  segments: [
    { from: "A", to: "B", label: "30 ft", side: "left" },
    { from: "B", to: "C", label: "9 ft", side: "left" },
    { from: "D", to: "A", label: "3 ft", side: "left" },
  ],
  angles: [{ at: "A", from: "B", to: "D", right: true }, { at: "B", from: "A", to: "C", right: true }],
})}

The pool is 16 feet wide everywhere. How much water does it take to fill the pool to the top?`,
    choices: [md`5,760 ft³`, md`4,320 ft³`, md`2,880 ft³`, md`1,440 ft³`],
    answer: "C",
    explanation: md`The pool is a prism, and the side wall is its base. The parallel sides of the trapezoid are 3 ft and 9 ft, and they are 30 ft apart: \(B = \tfrac12(3 + 9) \times 30 = 180\) ft². The bases are 16 ft apart: \(V = 180 \times 16 = 2{,}880\) ft³.`,
    distractorNotes: {
      A: md`This forgets the \(\tfrac12\) in the area of the trapezoid.`,
      B: md`This treats the pool as 9 feet deep everywhere.`,
      D: md`This treats the pool as 3 feet deep everywhere.`,
    },
  },
  {
    id: "7.G.6-10",
    standard,
    type: "mc",
    calculator: false,
    difficulty: 1,
    prompt: md`What is the volume of this square pyramid?

${fig({ kind: "solid", shape: "pyramid", alt: "A square pyramid. Each side of the base is 9 m. Its height, straight up from the base, is 10 m.", w: 9, d: 9, h: 10, labels: { w: "9 m", d: "9 m", h: "10 m" } })}`,
    choices: [md`270 m³`, md`360 m³`, md`405 m³`, md`810 m³`],
    answer: "A",
    explanation: md`Base: \(9 \times 9 = 81\) m². Volume: \(\tfrac13 \times 81 \times 10 = 27 \times 10 = 270\) m³.`,
    distractorNotes: {
      B: md`This multiplies the **perimeter** of the base, 36 m, by the height. Use \(\tfrac13\) of the base's area times the height.`,
      C: md`This uses \(\tfrac12\) instead of \(\tfrac13\).`,
      D: md`This is the volume of a **prism** with the same base and height. A pyramid is \(\tfrac13\) of it.`,
    },
  },
  {
    id: "7.G.6-11",
    standard,
    type: "numeric",
    calculator: false,
    difficulty: 2,
    prompt: md`Eli fills a box with sand, using a scoop shaped like a pyramid.

- The scoop has a square base with sides of 5 inches and a height of 4 inches.
- The box is a rectangular prism. It has a square base with sides of 5 inches and a height of 12 inches.

How many full scoops of sand does it take to fill the box?`,
    unit: "scoops",
    answer: "9",
    explanation: md`The bases match. A prism 4 inches tall would hold 3 scoops, because a pyramid is \(\tfrac13\) of the prism with the same base and height. The box is 12 inches tall, which is 3 times as tall: \(3 \times 3 = 9\) scoops. Check: the box holds \(25 \times 12 = 300\) cubic inches, the scoop holds \(\tfrac13 \times 25 \times 4 = \tfrac{100}{3}\), and \(300 \div \tfrac{100}{3} = 9\). ✓`,
  },
  {
    id: "7.G.6-12",
    standard,
    type: "mc",
    calculator: true,
    difficulty: 2,
    prompt: md`A playhouse is a rectangular prism with a pyramid-shaped roof. The base is a square.

${fig({
  kind: "geometry",
  alt: "A rectangular prism with a pyramid on top. The base is 6.5 ft by 6.5 ft. The prism is 4.2 ft tall. The height of the pyramid, straight up from the top of the prism, is 3 ft.",
  size: 240,
  points: { A: [0, 0], B: [6.5, 0], C: [6.5, 4.2], D: [0, 4.2], E: [9.7, 2], F: [9.7, 6.2], G: [3.2, 6.2], H: [3.2, 2], T: [4.85, 8.2], M: [4.85, 5.2], N: [5.5, 5.2] },
  polygons: [{ points: ["A", "B", "E", "F", "T", "D"] }],
  segments: [
    { from: "A", to: "B", label: "6.5 ft", side: "right" }, { from: "B", to: "E", label: "6.5 ft", side: "right" }, { from: "D", to: "A", label: "4.2 ft", side: "right" },
    { from: "B", to: "C" }, { from: "D", to: "C" }, { from: "C", to: "F" }, { from: "C", to: "T" },
    { from: "A", to: "H", dashed: true }, { from: "H", to: "E", dashed: true }, { from: "H", to: "G", dashed: true },
    { from: "D", to: "G", dashed: true }, { from: "G", to: "F", dashed: true }, { from: "G", to: "T", dashed: true },
    { from: "T", to: "M", label: "3 ft", side: "right", dashed: true, color: 2 },
  ],
  angles: [{ at: "M", from: "N", to: "T", right: true, radius: 8 }],
})}

What is the ***approximate*** volume of the playhouse?`,
    choices: [md`304.2 ft³`, md`219.7 ft³`, md`177.5 ft³`, md`101.4 ft³`],
    answer: "B",
    explanation: md`Base: \(6.5 \times 6.5 = 42.25\) ft². Prism: \(42.25 \times 4.2 = 177.45\). Pyramid: \(\tfrac13 \times 42.25 \times 3 = 42.25\). Total: \(177.45 + 42.25 = 219.7\) ft³.`,
    distractorNotes: {
      A: md`This forgets the \(\tfrac13\) for the pyramid: \(42.25 \times 3 = 126.75\).`,
      C: md`This is only the prism. Add the roof.`,
      D: md`This takes \(\tfrac13\) of the **whole** height times the base. Only the roof is a pyramid.`,
    },
  },
  {
    id: "7.G.6-13",
    standard,
    type: "numeric",
    calculator: false,
    difficulty: 1,
    prompt: md`A pyramid has a base in the shape of a triangle. The area of the base is 24 square centimeters. The height of the pyramid is 7 centimeters. What is the volume, in cubic centimeters, of the pyramid?`,
    unit: "cubic centimeters",
    answer: "56",
    explanation: md`\(V = \tfrac13 Bh\) works for a base of any shape, and the area of this base is given: \(\tfrac13 \times 24 \times 7 = 8 \times 7 = 56\) cubic centimeters.`,
  },
  {
    id: "7.G.6-14",
    standard,
    type: "mc",
    calculator: false,
    difficulty: 1,
    prompt: md`What is the surface area of this rectangular prism?

${fig({ kind: "solid", shape: "prism", alt: "A rectangular prism 8 cm long, 5 cm deep, and 2 cm tall.", w: 8, h: 2, d: 5, labels: { w: "8 cm", h: "2 cm", d: "5 cm" } })}`,
    choices: [md`66 cm²`, md`80 cm²`, md`92 cm²`, md`132 cm²`],
    answer: "D",
    explanation: md`The three kinds of faces have areas \(8 \times 5 = 40\), \(8 \times 2 = 16\), and \(5 \times 2 = 10\). There are two of each: \(2(40 + 16 + 10) = 2 \times 66 = 132\) cm².`,
    distractorNotes: {
      A: md`This counts one of each kind of face. There are **two** of each.`,
      B: md`This number is \(8 \times 5 \times 2\), the **volume**.`,
      C: md`This leaves out either the top or the bottom, which is 40 cm².`,
    },
  },
  {
    id: "7.G.6-15",
    standard,
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`This net folds up to make a triangular prism. Its bases are right triangles.

${fig({
  kind: "geometry",
  alt: "A net with three rectangles in a row, all 10 in. tall. Their widths are 9 in., 15 in., and 12 in. A right triangle is attached above the middle rectangle and a matching one below it. Each triangle has legs of 9 in. and 12 in., and its 15 in. side is on the rectangle.",
  size: 280,
  points: { A: [0, 0], B: [9, 0], C: [24, 0], D: [36, 0], E: [36, 10], F: [24, 10], G: [9, 10], H: [0, 10], T: [14.4, 17.2], U: [14.4, -7.2] },
  polygons: [{ points: ["A", "B", "U", "C", "D", "E", "F", "T", "G", "H"] }],
  segments: [
    { from: "B", to: "C", dashed: true }, { from: "G", to: "F", dashed: true, label: "15 in.", side: "right" }, { from: "B", to: "G", dashed: true }, { from: "C", to: "F", dashed: true },
    { from: "G", to: "T", label: "9 in.", side: "left" }, { from: "T", to: "F", label: "12 in.", side: "left" },
    { from: "A", to: "B", label: "9 in.", side: "right" }, { from: "C", to: "D", label: "12 in.", side: "right" }, { from: "D", to: "E", label: "10 in.", side: "right" },
  ],
  angles: [{ at: "T", from: "G", to: "F", right: true }, { at: "U", from: "B", to: "C", right: true }],
})}

What is the surface area of the prism?`,
    choices: [md`360 in.²`, md`468 in.²`, md`540 in.²`, md`576 in.²`],
    answer: "B",
    explanation: md`The three rectangles: \(9 \times 10 + 15 \times 10 + 12 \times 10 = 90 + 150 + 120 = 360\). The legs of each right triangle are its base and height: \(\tfrac12 \times 9 \times 12 = 54\), so the two triangles are 108. Total: \(360 + 108 = 468\) in.²`,
    distractorNotes: {
      A: md`This counts only the rectangles. Add the two triangles.`,
      C: md`This number is \(54 \times 10\), the **volume** of the prism.`,
      D: md`This forgets the \(\tfrac12\) for the triangles: \(360 + 2 \times 9 \times 12\).`,
    },
  },
  {
    id: "7.G.6-16",
    standard,
    type: "numeric",
    calculator: true,
    difficulty: 2,
    prompt: md`A paperweight is a square pyramid. The slant height is the height of each triangle face.

${fig({ kind: "solid", shape: "pyramid", alt: "A square pyramid. Each side of the base is 8.4 cm. The slant height, up the middle of a triangle face, is 7.5 cm.", w: 8.4, d: 8.4, h: 6.21, labels: { w: "8.4 cm", d: "8.4 cm", slant: "7.5 cm" } })}

What is the surface area, in square centimeters, of the paperweight?`,
    unit: "square centimeters",
    answer: "196.56",
    explanation: md`Base: \(8.4 \times 8.4 = 70.56\). Each triangle: \(\tfrac12 \times 8.4 \times 7.5 = 31.5\), and there are four: \(4 \times 31.5 = 126\). Total: \(70.56 + 126 = 196.56\) square centimeters.`,
  },
  {
    id: "7.G.6-17",
    standard,
    type: "mc",
    calculator: true,
    difficulty: 2,
    prompt: md`A shed is a rectangular prism.

- It is 9.5 feet long, 7.5 feet wide, and 8.2 feet tall.
- The outside of the four walls and the flat roof will be painted.
- The floor will ***not*** be painted.

What is the total area that will be painted?`,
    choices: [md`278.8 ft²`, md`350.05 ft²`, md`421.3 ft²`, md`584.25 ft²`],
    answer: "B",
    explanation: md`Walls: \(2 \times 9.5 \times 8.2 = 155.8\) and \(2 \times 7.5 \times 8.2 = 123\). Roof: \(9.5 \times 7.5 = 71.25\). Total: \(155.8 + 123 + 71.25 = 350.05\) ft².`,
    distractorNotes: {
      A: md`This is only the four walls. The roof is painted too.`,
      C: md`This includes the floor, which isn't painted.`,
      D: md`This number is \(9.5 \times 7.5 \times 8.2\), the **volume** of the shed.`,
    },
  },
  {
    id: "7.G.6-18",
    standard,
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`Zoe glues three cubes together in a row. Each edge of each cube is 3 inches long.

${cubeRow(3, "3 in.", "Three cubes the same size in a row, each touching the next. Each edge is 3 in.")}

What is the surface area of the solid she made?`,
    choices: [md`162 in.²`, md`144 in.²`, md`126 in.²`, md`81 in.²`],
    answer: "C",
    explanation: md`Three cubes have \(3 \times 6 = 18\) faces. There are 2 places where cubes are glued, and each one hides 2 faces, so \(18 - 4 = 14\) faces show. Each face is \(3 \times 3 = 9\) in.²: \(14 \times 9 = 126\) in.² Check: the solid is a prism 9 in. by 3 in. by 3 in., and \(2(27 + 27 + 9) = 126\). ✓`,
    distractorNotes: {
      A: md`This counts all 18 faces of the cubes. The faces that are glued together are hidden.`,
      B: md`This takes away only one face at each place the cubes touch. Gluing hides a face on **both** cubes.`,
      D: md`This number is \(3 \times 27\), the **volume** of the solid.`,
    },
  },
  {
    id: "7.G.6-19",
    standard,
    type: "numeric",
    calculator: false,
    difficulty: 1,
    prompt: md`A planter is a rectangular prism that holds 15 cubic feet of soil when it is full. The bottom of the planter is 4 feet long and \(2\tfrac{1}{2}\) feet wide. How tall, in feet, is the planter?`,
    unit: "feet",
    answer: "1.5",
    explanation: md`The bottom has area \(4 \times 2\tfrac12 = 10\) square feet. So \(10h = 15\), and \(h = 15 \div 10 = 1\tfrac12\) feet.`,
  },
  {
    id: "7.G.6-20",
    standard,
    type: "mc",
    calculator: true,
    difficulty: 2,
    prompt: md`A tent is shaped like a square pyramid. Each side of the base is 4.2 meters long. The volume of the tent is 20.58 cubic meters.

${fig({ kind: "solid", shape: "pyramid", alt: "A square pyramid. Each side of the base is 4.2 m. Its height is labeled h.", w: 4.2, d: 4.2, h: 3.5, labels: { w: "4.2 m", d: "4.2 m", h: "h" } })}

What is the height, h, of the tent?`,
    choices: [md`14.7 m`, md`4.9 m`, md`3.5 m`, md`0.4 m`],
    answer: "C",
    explanation: md`Base: \(4.2 \times 4.2 = 17.64\) m². So \(\tfrac13 \times 17.64 \times h = 20.58\). Multiply both sides by 3: \(17.64h = 61.74\). Divide: \(h = 61.74 \div 17.64 = 3.5\) m.`,
    distractorNotes: {
      A: md`This divides 61.74 by 4.2, the **side** of the base. Divide by the base's area, \(4.2 \times 4.2\).`,
      B: md`This divides 20.58 by 4.2. Use the **area** of the base, and don't forget the \(\tfrac13\).`,
      D: md`This divides \(20.58 \div 17.64\) by 3. To undo \(\tfrac13\), **multiply** by 3.`,
    },
  },
];
