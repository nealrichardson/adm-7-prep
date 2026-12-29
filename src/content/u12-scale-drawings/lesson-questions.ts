import type { LessonQuestion } from "../../engine/types";
import { fig } from "../../visuals/figure";
import { md } from "../helpers";
import { onGrid, twoRectangles } from "./figures";

/** Questions for passing each Unit 12 lesson, separate from the authored problems. No calculator needed. */

export const lengths: LessonQuestion[] = [
  {
    type: "mc",
    prompt: md`A scale drawing uses a scale of 1 centimeter = 5 meters. A swimming pool is 45 meters long. How long is the pool in the drawing?`,
    choices: [md`9 centimeters`, md`40 centimeters`, md`50 centimeters`, md`225 centimeters`],
    answer: "A",
    explanation: md`Every 5 meters is 1 centimeter, so divide: \(45 \div 5 = 9\) centimeters.`,
    distractorNotes: {
      B: md`This subtracts 5. A scale tells you what to multiply or divide by.`,
      C: md`This adds 5. A scale tells you what to multiply or divide by.`,
      D: md`This multiplies by 5. Going from the real pool to the drawing, divide.`,
    },
  },
  {
    type: "numeric",
    prompt: md`A floor plan has a scale of \(\tfrac{1}{2}\) inch = 6 feet. A room is 4 inches long on the plan. What is the actual length of the room, in feet?`,
    unit: "feet",
    answer: "48",
    explanation: md`There are \(4 \div \tfrac12 = 8\) half inches in 4 inches. Each one stands for 6 feet: \(8 \times 6 = 48\) feet.`,
  },
  {
    type: "mc",
    prompt: md`A scale drawing uses a scale of \(\tfrac{1}{4}\) inch = 2 feet. A wall is 14 feet long. How long is the wall in the drawing?`,
    choices: [md`28 inches`, md`7 inches`, md`\(3\tfrac12\) inches`, md`\(1\tfrac34\) inches`],
    answer: "D",
    explanation: md`There are \(14 \div 2 = 7\) groups of 2 feet. Each group is \(\tfrac14\) inch: \(7 \times \tfrac14 = 1\tfrac34\) inches.`,
    distractorNotes: {
      A: md`This multiplies 14 by 2. Find how many groups of 2 feet there are, so divide.`,
      B: md`There are 7 groups, but each one is only \(\tfrac14\) inch, not 1 inch.`,
      C: md`This divides 14 by 4. The \(\tfrac14\) inch goes with **2** feet, so divide by 2 first.`,
    },
  },
  {
    type: "numeric",
    prompt: md`The map shows a path from the gate to the pond to the barn. The scale is 1 centimeter = 4 kilometers. What is the actual length of the whole path, in kilometers?

${fig({
  kind: "geometry",
  alt: "A path in two straight parts. Gate to pond is 5 centimeters. Pond to barn is 3 centimeters.",
  size: 210,
  points: { G: [0, 0], P: [4, 3], B: [7, 3] },
  dots: ["G", "P", "B"],
  segments: [
    { from: "G", to: "P", label: "5 cm", side: "left" },
    { from: "P", to: "B", label: "3 cm", side: "left" },
  ],
  labels: [
    { at: [0, -0.6], text: "Gate" },
    { at: [4, 2.4], text: "Pond" },
    { at: [7, 2.4], text: "Barn" },
  ],
})}`,
    unit: "kilometers",
    answer: "32",
    explanation: md`On the map, the path is \(5 + 3 = 8\) centimeters. Multiply by 4: \(8 \times 4 = 32\) kilometers.`,
  },
];

export const factors: LessonQuestion[] = [
  {
    type: "mc",
    prompt: md`Rectangle Q is a scaled copy of Rectangle P. What is the scale factor from Rectangle P to Rectangle Q?

${twoRectangles([10, 6], [5, 3], "cm", "Rectangle P is 10 centimeters wide and 6 centimeters tall. Rectangle Q is 5 centimeters wide and 3 centimeters tall.")}`,
    choices: [md`\(\tfrac{3}{10}\)`, md`\(\tfrac{1}{2}\)`, md`2`, md`5`],
    answer: "B",
    explanation: md`Divide a side of the copy, Q, by the matching side of the original, P: \(\tfrac{5}{10} = \tfrac12\). Check: \(\tfrac36 = \tfrac12\). ✓`,
    distractorNotes: {
      A: md`This divides Q's height by P's width. Compare **matching** sides.`,
      C: md`This is the scale factor from Q to P. The copy is smaller, so the scale factor must be less than 1.`,
      D: md`This subtracts: \(10 - 5\). A scale factor comes from dividing.`,
    },
  },
  {
    type: "numeric",
    prompt: md`A model of a plane is 9 inches long. The real plane is 54 feet long. In the scale of the model, 1 inch equals how many feet?`,
    unit: "feet",
    answer: "6",
    explanation: md`9 inches stand for 54 feet, so 1 inch stands for \(54 \div 9 = 6\) feet.`,
  },
  {
    type: "mc",
    prompt: md`A drawing has a scale of 1 inch = 2 feet. Which is the same scale, written with the same unit on both sides?`,
    choices: [md`1 : 2`, md`1 : 12`, md`1 : 20`, md`1 : 24`],
    answer: "D",
    explanation: md`Change feet to inches: \(2 \times 12 = 24\) inches. So 1 inch stands for 24 inches, and the scale is 1 : 24.`,
    distractorNotes: {
      A: md`This compares inches with feet. Change the 2 feet to inches first.`,
      B: md`12 inches is only 1 foot. The scale says 2 feet.`,
      C: md`This uses 10 inches in a foot. A foot has 12 inches.`,
    },
  },
  {
    type: "mc",
    prompt: md`A rectangular deck is 10 meters by 6 meters. Which could be the size of a scale drawing of the deck?`,
    choices: [md`8 centimeters by 4 centimeters`, md`6 centimeters by 2 centimeters`, md`5 centimeters by 3 centimeters`, md`5 centimeters by 6 centimeters`],
    answer: "C",
    explanation: md`Both sides must be divided by the same number. \(10 \div 5 = 2\) and \(6 \div 3 = 2\), so 5 centimeters by 3 centimeters works.`,
    distractorNotes: {
      A: md`This subtracts 2 from both sides. \(10 \div 8\) and \(6 \div 4\) are not equal.`,
      B: md`This subtracts 4 from both sides. \(10 \div 6\) and \(6 \div 2\) are not equal.`,
      D: md`This cuts the 10 in half but not the 6.`,
    },
  },
  {
    type: "numeric",
    prompt: md`A copy machine makes a larger copy of a drawing. Every length in the copy is 150% of the length in the original. A line in the original is 8 centimeters long. How long is the line in the copy, in centimeters?`,
    unit: "centimeters",
    answer: "12",
    explanation: md`150% is a scale factor of 1.5. Multiply: \(8 \times 1.5 = 12\) centimeters.`,
  },
];

export const areas: LessonQuestion[] = [
  {
    type: "mc",
    prompt: md`In a scale drawing, a rectangular yard is 4 inches by 2 inches. The scale is 1 inch = 5 feet. What is the actual area of the yard?`,
    choices: [md`200 square feet`, md`60 square feet`, md`40 square feet`, md`8 square feet`],
    answer: "A",
    explanation: md`The actual sides are \(4 \times 5 = 20\) feet and \(2 \times 5 = 10\) feet. The area is \(20 \times 10 = 200\) square feet.`,
    distractorNotes: {
      B: md`This is the **perimeter**, 60 feet. Multiply the length by the width to get the area.`,
      C: md`This multiplies the drawing's area, 8, by 5 only once. Both the length and the width get multiplied by 5.`,
      D: md`8 is the area of the **drawing**, in square inches.`,
    },
  },
  {
    type: "numeric",
    prompt: md`Every side of a triangle is multiplied by 4. The area of the new triangle is how many times the area of the old one?`,
    unit: "times",
    answer: "16",
    explanation: md`Both the base and the height are multiplied by 4, so the area is multiplied by \(4 \times 4 = 16\).`,
  },
  {
    type: "mc",
    prompt: md`A map has a scale of 1 centimeter = 10 meters. How much actual area does 1 ***square*** centimeter on the map stand for?`,
    choices: [md`10 square meters`, md`20 square meters`, md`100 square meters`, md`1,000 square meters`],
    answer: "C",
    explanation: md`A square that is 1 centimeter on each side stands for a square that is 10 meters on each side. Its area is \(10 \times 10 = 100\) square meters.`,
    distractorNotes: {
      A: md`10 is for **length**. An area is multiplied by 10 twice.`,
      B: md`This adds \(10 + 10\). To find the area of a square, multiply.`,
      D: md`This multiplies by 10 three times. Area has only two directions: length and width.`,
    },
  },
  {
    type: "numeric",
    prompt: md`In a scale drawing, a square room has an area of 9 square inches. The actual area of the room is 900 square feet. In the scale of the drawing, 1 inch equals how many feet?`,
    unit: "feet",
    answer: "10",
    explanation: md`The side of the drawing is 3 inches, because \(3 \times 3 = 9\). The side of the room is 30 feet, because \(30 \times 30 = 900\). So 1 inch stands for \(30 \div 3 = 10\) feet.`,
  },
  {
    type: "mc",
    prompt: md`The scale drawing shows a sail in the shape of a triangle. The scale is 1 centimeter = 3 meters. What is the actual area of the sail?

${fig({
  kind: "geometry",
  alt: "A right triangle with a base of 6 centimeters and a height of 4 centimeters.",
  size: 170,
  points: { A: [0, 0], B: [6, 0], C: [0, 4] },
  polygons: [{ points: ["A", "B", "C"] }],
  segments: [
    { from: "A", to: "B", label: "6 cm" },
    { from: "C", to: "A", label: "4 cm" },
  ],
  angles: [{ at: "A", from: "B", to: "C", right: true }],
})}`,
    choices: [md`216 square meters`, md`108 square meters`, md`36 square meters`, md`12 square meters`],
    answer: "B",
    explanation: md`The actual base is \(6 \times 3 = 18\) meters, and the actual height is \(4 \times 3 = 12\) meters. The area is \(\tfrac12 \times 18 \times 12 = 108\) square meters.`,
    distractorNotes: {
      A: md`This is \(18 \times 12\). The area of a triangle is **half** of base times height.`,
      C: md`This multiplies the drawing's area, 12, by 3 only once.`,
      D: md`12 is the area of the **drawing**, in square centimeters.`,
    },
  },
];

export const redraws: LessonQuestion[] = [
  {
    type: "mc",
    prompt: md`A driveway is 5 centimeters long in a drawing with a scale of 1 centimeter = 8 meters. How long is the driveway in a new drawing with a scale of 1 centimeter = 4 meters?`,
    choices: [md`2.5 centimeters`, md`9 centimeters`, md`10 centimeters`, md`40 centimeters`],
    answer: "C",
    explanation: md`The actual length is \(5 \times 8 = 40\) meters. In the new drawing, that is \(40 \div 4 = 10\) centimeters.`,
    distractorNotes: {
      A: md`This cuts the length in half. Each centimeter now stands for **fewer** meters, so it takes more centimeters.`,
      B: md`This adds 4 to the old length. Find the actual length first.`,
      D: md`40 **meters** is the actual length. Now divide by 4 to get the new drawing length.`,
    },
  },
  {
    type: "numeric",
    prompt: md`The drawing shows a rectangular garden. The side of each grid square stands for 6 feet. Lena draws the garden again on a grid where the side of each square stands for 3 feet. How many squares ***wide*** is the garden in the new drawing?

${onGrid([[1, 1], [5, 1], [5, 3], [1, 3]], "6 feet", "A rectangle on a grid. It is 4 squares wide and 2 squares tall.", { small: true })}`,
    unit: "squares",
    answer: "8",
    explanation: md`The garden is 4 squares wide, so its actual width is \(4 \times 6 = 24\) feet. In the new drawing, that is \(24 \div 3 = 8\) squares.`,
  },
  {
    type: "mc",
    prompt: md`Pablo's drawing of a park has a scale of 1 inch = 10 feet. He draws the park again with a scale of 1 inch = 20 feet. How do the lengths in the new drawing compare with the lengths in the old one?`,
    choices: [
      md`They are twice as long.`,
      md`They are half as long.`,
      md`They are 10 inches shorter.`,
      md`They are the same.`,
    ],
    answer: "B",
    explanation: md`Try an actual length of 40 feet. It is \(40 \div 10 = 4\) inches in the old drawing and \(40 \div 20 = 2\) inches in the new one. The new lengths are half as long.`,
    distractorNotes: {
      A: md`Each inch stands for twice as many feet, so it takes **fewer** inches, not more.`,
      C: md`This subtracts \(20 - 10\). Scales work by multiplying and dividing.`,
      D: md`The **park** stays the same size, but the drawing changes.`,
    },
  },
  {
    type: "numeric",
    prompt: md`A shed is 3 inches long in a drawing with a scale of 1 inch = 12 feet. How long is the shed, in inches, in a new drawing with a scale of \(\tfrac{1}{2}\) inch = 3 feet?`,
    unit: "inches",
    answer: "6",
    explanation: md`The actual length is \(3 \times 12 = 36\) feet. That is \(36 \div 3 = 12\) groups of 3 feet. Each group is \(\tfrac12\) inch: \(12 \times \tfrac12 = 6\) inches.`,
  },
];
