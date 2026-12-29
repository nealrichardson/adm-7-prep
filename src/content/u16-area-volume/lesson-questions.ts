import type { LessonQuestion } from "../../engine/types";
import { fig } from "../../visuals/figure";
import { md } from "../helpers";
import { cubeRow, lShape, trapezoid } from "./figures";

/** Questions for passing each Unit 16 lesson. All can be done without a calculator. */

export const compositeQuestions: LessonQuestion[] = [
  {
    type: "numeric",
    prompt: md`What is the area, in square inches, of this trapezoid?

${trapezoid({ bottom: 11, top: 5, h: 4, u: "in." })}`,
    unit: "square inches",
    answer: "32",
    explanation: md`Add the parallel sides, multiply by the height, and take half: \(\tfrac12(5 + 11) \times 4 = 8 \times 4 = 32\) square inches.`,
  },
  {
    type: "mc",
    prompt: md`All of the corners in this figure are square corners.

${lShape({ w: 12, h: 9, top: 5, right: 3, u: "m", x: true })}

What is the length of the side labeled x?`,
    choices: [md`5 m`, md`6 m`, md`7 m`, md`12 m`],
    answer: "C",
    explanation: md`The bottom is 12 m. The two horizontal sides above it, 5 m and x, have to reach just as far. So \(x = 12 - 5 = 7\) m.`,
    distractorNotes: {
      A: md`5 m is the **top** side. Together, the top side and x are as long as the bottom.`,
      B: md`This is \(9 - 3\), the length of the unlabeled **vertical** side.`,
      D: md`12 m is the whole bottom. Take away the 5 m at the top.`,
    },
  },
  {
    type: "mc",
    prompt: md`A picture mat is a rectangle 10 inches by 8 inches. A 6-inch by 4-inch rectangle is cut out of the middle for the photo. What is the area of the mat that is left?`,
    choices: [md`24 in.²`, md`56 in.²`, md`80 in.²`, md`104 in.²`],
    answer: "B",
    explanation: md`Whole rectangle: \(10 \times 8 = 80\). Hole: \(6 \times 4 = 24\). What's left: \(80 - 24 = 56\) in.²`,
    distractorNotes: {
      A: md`This is the area of the **hole**.`,
      C: md`This is the whole rectangle. Subtract the part that was cut out.`,
      D: md`This **adds** the hole. A hole makes the area smaller.`,
    },
  },
  {
    type: "numeric",
    prompt: md`What is the ***perimeter***, in centimeters, of this figure?

${lShape({ w: 9, h: 6, top: 4, right: 2, u: "cm", allSides: true })}`,
    unit: "centimeters",
    answer: "30",
    explanation: md`Perimeter is the distance around the outside. Add all six sides: \(9 + 2 + 5 + 4 + 4 + 6 = 30\) centimeters.`,
  },
  {
    type: "numeric",
    prompt: md`Omar will put 2 coats of paint on a fence with an area of 260 square feet. One can of paint covers 200 square feet. How many full cans does he need to buy?`,
    unit: "cans",
    answer: "3",
    explanation: md`Two coats cover \(2 \times 260 = 520\) square feet. \(520 \div 200 = 2.6\), and he can't buy part of a can, so he rounds **up** to 3.`,
  },
];

export const prismQuestions: LessonQuestion[] = [
  {
    type: "numeric",
    prompt: md`The base of a prism is a hexagon with an area of 18 square inches. The height of the prism is 6 inches. What is the volume of the prism, in cubic inches?`,
    unit: "cubic inches",
    answer: "108",
    explanation: md`For every prism, \(V = Bh\). You already know the area of the base: \(18 \times 6 = 108\) cubic inches.`,
  },
  {
    type: "mc",
    prompt: md`What is the volume of this triangular prism?

${fig({ kind: "solid", shape: "triangularPrism", alt: "A triangular prism. The triangle has a base of 8 cm and a height of 3 cm. The prism is 10 cm long.", base: 8, h: 3, length: 10, labels: { base: "8 cm", h: "3 cm", length: "10 cm" } })}`,
    choices: [md`21 cm³`, md`80 cm³`, md`120 cm³`, md`240 cm³`],
    answer: "C",
    explanation: md`The triangle has area \(\tfrac12 \times 8 \times 3 = 12\). The prism is 10 cm long: \(12 \times 10 = 120\) cm³.`,
    distractorNotes: {
      A: md`This adds the three lengths. Volume is the area of the base **times** the length.`,
      B: md`This is \(8 \times 10\). It leaves out the triangle's height, 3 cm, and the \(\tfrac12\).`,
      D: md`This forgets the \(\tfrac12\) in the area of the triangle.`,
    },
  },
  {
    type: "numeric",
    prompt: md`A glass tank is a rectangular prism.

- The bottom of the tank is 10 inches by 6 inches.
- The tank is 9 inches tall.
- The water in the tank is 5 inches deep.

What is the volume of the ***water***, in cubic inches?`,
    unit: "cubic inches",
    answer: "300",
    explanation: md`The water has the same base as the tank, but it's only 5 inches tall: \(10 \times 6 \times 5 = 300\) cubic inches.`,
  },
  {
    type: "numeric",
    prompt: md`One gallon is 231 cubic inches. A tub holds 1,386 cubic inches of water. How many gallons is that?`,
    unit: "gallons",
    answer: "6",
    explanation: md`Find how many groups of 231 fit in 1,386: \(1{,}386 \div 231 = 6\) gallons.`,
  },
];

export const pyramidQuestions: LessonQuestion[] = [
  {
    type: "mc",
    prompt: md`A pyramid has a base with an area of 20 square meters. Its height is 12 meters. What is the volume of the pyramid?`,
    choices: [md`32 m³`, md`80 m³`, md`120 m³`, md`240 m³`],
    answer: "B",
    explanation: md`\(V = \tfrac13 Bh = \tfrac13 \times 20 \times 12 = \tfrac13 \times 240 = 80\) m³.`,
    distractorNotes: {
      A: md`This **adds** 20 and 12. Multiply the base area by the height, then take \(\tfrac13\).`,
      C: md`This takes \(\tfrac12\) of 240. A pyramid is \(\tfrac13\) of the prism.`,
      D: md`This is the volume of a **prism** with that base and height. A pyramid is \(\tfrac13\) of it.`,
    },
  },
  {
    type: "numeric",
    prompt: md`A prism and a pyramid have the same base and the same height. The volume of the prism is 90 cubic feet. What is the volume of the pyramid, in cubic feet?`,
    unit: "cubic feet",
    answer: "30",
    explanation: md`The pyramid is \(\tfrac13\) of the prism: \(90 \div 3 = 30\) cubic feet.`,
  },
  {
    type: "numeric",
    prompt: md`What is the volume, in cubic inches, of this rectangular pyramid?

${fig({ kind: "solid", shape: "pyramid", alt: "A pyramid with a 9 in. by 4 in. base. Its height, straight up from the base, is 5 in.", w: 9, d: 4, h: 5, labels: { w: "9 in.", d: "4 in.", h: "5 in." } })}`,
    unit: "cubic inches",
    answer: "60",
    explanation: md`Base: \(9 \times 4 = 36\). Volume: \(\tfrac13 \times 36 \times 5 = 12 \times 5 = 60\) cubic inches.`,
  },
  {
    type: "mc",
    prompt: md`A clock tower is a prism with a pyramid on top. They have the same base, with an area of 12 square meters. The prism is 5 meters tall, and the pyramid is 2 meters tall. What is the total volume of the tower?`,
    choices: [md`84 m³`, md`72 m³`, md`68 m³`, md`52 m³`],
    answer: "C",
    explanation: md`Prism: \(12 \times 5 = 60\). Pyramid: \(\tfrac13 \times 12 \times 2 = 8\). Total: \(60 + 8 = 68\) m³.`,
    distractorNotes: {
      A: md`This forgets the \(\tfrac13\) for the pyramid: \(60 + 24\).`,
      B: md`This uses \(\tfrac12\) for the pyramid. It should be \(\tfrac13\).`,
      D: md`This **subtracts** the pyramid. It sits on top, so add it.`,
    },
  },
];

export const surfaceQuestions: LessonQuestion[] = [
  {
    type: "numeric",
    prompt: md`What is the surface area, in square feet, of a rectangular prism that is 6 feet long, 4 feet wide, and 3 feet tall?`,
    unit: "square feet",
    answer: "108",
    explanation: md`The three kinds of faces have areas \(6 \times 4 = 24\), \(6 \times 3 = 18\), and \(4 \times 3 = 12\). There are two of each: \(2(24 + 18 + 12) = 2 \times 54 = 108\) square feet.`,
  },
  {
    type: "mc",
    prompt: md`Which set of faces makes a triangular prism?`,
    choices: [
      md`1 triangle and 3 rectangles`,
      md`2 triangles and 2 rectangles`,
      md`2 triangles and 3 rectangles`,
      md`3 triangles and 2 rectangles`,
    ],
    answer: "C",
    explanation: md`There is a triangle at each end. Each of the triangle's 3 sides has a rectangle along it.`,
    distractorNotes: {
      A: md`There is a triangle at **both** ends.`,
      B: md`A triangle has 3 sides, so there are 3 rectangles.`,
      D: md`This mixes up the two shapes. The ends are the 2 triangles.`,
    },
  },
  {
    type: "numeric",
    prompt: md`The base of this pyramid is a square.

${fig({ kind: "solid", shape: "pyramid", alt: "A square pyramid. Each side of the base is 6 in. The slant height, up the middle of a triangle face, is 5 in.", w: 6, d: 6, h: 4, labels: { w: "6 in.", d: "6 in.", slant: "5 in." } })}

What is the surface area, in square inches, of the pyramid?`,
    unit: "square inches",
    answer: "96",
    explanation: md`Base: \(6 \times 6 = 36\). Each triangle: \(\tfrac12 \times 6 \times 5 = 15\), and there are four: \(4 \times 15 = 60\). Total: \(36 + 60 = 96\) square inches.`,
  },
  {
    type: "mc",
    prompt: md`A box with ***no top*** is 10 cm long, 6 cm wide, and 4 cm tall. What is the area of cardboard in the box?`,
    choices: [md`128 cm²`, md`188 cm²`, md`240 cm²`, md`248 cm²`],
    answer: "B",
    explanation: md`Bottom: \(10 \times 6 = 60\). Sides: \(2 \times 10 \times 4 = 80\) and \(2 \times 6 \times 4 = 48\). Total: \(60 + 80 + 48 = 188\) cm².`,
    distractorNotes: {
      A: md`This counts only the four sides. The box has a bottom too.`,
      C: md`This number is \(10 \times 6 \times 4\), the **volume**.`,
      D: md`This counts a top. The box doesn't have one.`,
    },
  },
  {
    type: "numeric",
    prompt: md`Two cubes are glued together. Each edge of each cube is 2 cm long.

${cubeRow(2, "2 cm", "Two cubes the same size, side by side and touching. Each edge is 2 cm.")}

What is the surface area, in square centimeters, of the new solid?`,
    unit: "square centimeters",
    answer: "40",
    explanation: md`Two cubes have 12 faces, but the 2 faces that are glued together are hidden. That leaves 10 faces, each \(2 \times 2 = 4\): \(10 \times 4 = 40\) square centimeters.`,
  },
];

export const missingQuestions: LessonQuestion[] = [
  {
    type: "numeric",
    prompt: md`The area of a triangle is 35 square meters. Its base is 10 meters. What is its height, in meters?`,
    unit: "meters",
    answer: "7",
    explanation: md`\(\tfrac12 \times 10 \times h = 35\), so \(5h = 35\) and \(h = 7\) meters.`,
  },
  {
    type: "mc",
    prompt: md`The volume of a pyramid is 60 cubic feet. The area of its base is 15 square feet. What is the height of the pyramid?`,
    choices: [md`\(1\tfrac13\) ft`, md`4 ft`, md`12 ft`, md`45 ft`],
    answer: "C",
    explanation: md`\(\tfrac13 \times 15 \times h = 60\), so \(5h = 60\) and \(h = 12\) ft.`,
    distractorNotes: {
      A: md`This divides by 3 at the end. To undo \(\tfrac13\), **multiply** by 3.`,
      B: md`This is \(60 \div 15\), the height of a **prism**. A pyramid has to be 3 times as tall.`,
      D: md`This subtracts 15 from 60. The base area is multiplied, so divide to undo it.`,
    },
  },
  {
    type: "mc",
    prompt: md`Which question is asking for a ***surface area***?`,
    choices: [
      md`How much sand fills a sandbox?`,
      md`How much fence goes around a garden?`,
      md`How much paper covers a gift box?`,
      md`How much water is in a fish tank?`,
    ],
    answer: "C",
    explanation: md`Covering the outside of a solid is surface area. Filling it is volume. Going around a flat shape is perimeter.`,
    distractorNotes: {
      A: md`Filling the inside is **volume**.`,
      B: md`The distance around a flat shape is **perimeter**.`,
      D: md`The amount inside is **volume**.`,
    },
  },
  {
    type: "numeric",
    prompt: md`The surface area of a cube is 96 square centimeters. How long is each edge, in centimeters?`,
    unit: "centimeters",
    answer: "4",
    explanation: md`A cube has 6 matching faces: \(96 \div 6 = 16\) square centimeters each. A square with area 16 has sides of 4 centimeters, because \(4 \times 4 = 16\).`,
  },
  {
    type: "numeric",
    prompt: md`A rectangular prism has a square base. Each side of the base is 4 inches. The surface area of the prism is 112 square inches. What is the height of the prism, in inches?`,
    unit: "inches",
    answer: "5",
    explanation: md`Top and bottom: \(2 \times 4 \times 4 = 32\). The four sides share the other \(112 - 32 = 80\) square inches, so each is \(80 \div 4 = 20\). Each side is 4 inches wide: \(20 \div 4 = 5\) inches tall.`,
  },
];
