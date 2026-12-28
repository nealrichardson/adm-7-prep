import type { Problem } from "../../engine/types";
import { fig } from "../../visuals/figure";
import type { XY } from "../../visuals/types";
import { md } from "../helpers";
import { onGrid, rectangle, twoRectangles } from "./figures";

const standard = "NC.7.G.1" as const;

/** Choice figure: a rectangle labeled in centimeters, all drawn at the same scale. */
const drawingChoice = (w: number, h: number) =>
  rectangle([w, h], "cm", `A rectangle that is ${w} centimeters long and ${h} centimeters wide.`, { px: 13 * Math.max(w, h) });

/** A right triangle on a grid. */
const garden = (w: number, h: number, feet: number) =>
  onGrid([[1, 1], [1 + w, 1], [1, 1 + h]], `${feet} feet`, `A right triangle on a grid. It is ${w} squares wide and ${h} squares tall.`, { small: true });

/** End of a map route part that is `length` long and goes off at `degrees`. */
const step = ([x, y]: XY, length: number, degrees: number): XY => [
  x + length * Math.cos((degrees * Math.PI) / 180),
  y + length * Math.sin((degrees * Math.PI) / 180),
];
const [townA, townB]: [XY, XY] = [[0, 0], step([0, 0], 3.4, 50)];
const townC = step(townB, 5.2, -15);
const townD = step(townC, 2.8, -75);

/** NC.7.G.1: scale drawings of geometric figures using scale factors. */
export const problems: Problem[] = [
  {
    id: "7.G.1-01",
    standard,
    type: "numeric",
    calculator: false,
    difficulty: 1,
    prompt: md`A map has a scale of 1 inch = 12 miles. On the map, the distance between two campgrounds is 4.5 inches. What is the actual distance, in miles, between the campgrounds?`,
    unit: "miles",
    answer: "54",
    explanation: md`Each inch stands for 12 miles, so multiply: \(4.5 \times 12 = 54\) miles.`,
  },
  {
    id: "7.G.1-02",
    standard,
    type: "mc",
    calculator: false,
    difficulty: 1,
    prompt: md`The scale drawing shows a rectangular stage. The scale is 1 centimeter = 2.5 meters.

${rectangle([6, 4], "cm", "A rectangle that is 6 centimeters long and 4 centimeters wide.")}

What is the actual ***length*** (the longer side) of the stage?`,
    choices: [md`2.4 meters`, md`8.5 meters`, md`10 meters`, md`15 meters`],
    answer: "D",
    explanation: md`The longer side is 6 centimeters in the drawing. Each centimeter stands for 2.5 meters: \(6 \times 2.5 = 15\) meters.`,
    distractorNotes: {
      A: md`This divides 6 by 2.5. Going from the drawing to the real stage, multiply.`,
      B: md`This adds \(6 + 2.5\). A scale works by multiplying.`,
      C: md`10 meters is the actual **width**: \(4 \times 2.5\). The question asks about the longer side.`,
    },
  },
  {
    id: "7.G.1-03",
    standard,
    type: "numeric",
    calculator: false,
    difficulty: 1,
    prompt: md`Imani is making a scale drawing of her school. She uses a scale of 1 inch = 8 feet. The library is 52 feet long. How long, in inches, should the library be in the drawing?`,
    unit: "inches",
    answer: "6.5",
    explanation: md`Every 8 feet is 1 inch in the drawing, so divide: \(52 \div 8 = 6.5\) inches.`,
  },
  {
    id: "7.G.1-04",
    standard,
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`The floor plan of a museum has a scale of \(\tfrac{1}{4}\) inch = 3 feet. On the plan, a hallway is \(2\tfrac{1}{2}\) inches long. What is the actual length of the hallway?`,
    choices: [md`30 feet`, md`\(7\tfrac12\) feet`, md`\(5\tfrac12\) feet`, md`\(1\tfrac78\) feet`],
    answer: "A",
    explanation: md`Count the quarter inches: \(2\tfrac12 \div \tfrac14 = \tfrac52 \times 4 = 10\). Each one stands for 3 feet: \(10 \times 3 = 30\) feet.`,
    distractorNotes: {
      B: md`This multiplies \(2\tfrac12\) by 3, as if **1 inch** were 3 feet. Only \(\tfrac14\) inch is 3 feet.`,
      C: md`This adds \(2\tfrac12 + 3\). A scale works by multiplying.`,
      D: md`This multiplies \(2\tfrac12 \times \tfrac14 \times 3\). **Divide** by \(\tfrac14\) to count the quarter inches.`,
    },
  },
  {
    id: "7.G.1-05",
    standard,
    type: "mc",
    calculator: false,
    difficulty: 1,
    prompt: md`Rectangle Q is a scaled copy of Rectangle P.

${twoRectangles([6, 4], [15, 10], "cm", "Rectangle P is 6 centimeters wide and 4 centimeters tall. Rectangle Q is 15 centimeters wide and 10 centimeters tall.")}

What is the scale factor from Rectangle P to Rectangle Q?`,
    choices: [md`\(\tfrac{2}{5}\)`, md`\(2\tfrac{1}{2}\)`, md`\(3\tfrac{3}{4}\)`, md`9`],
    answer: "B",
    explanation: md`Divide a side of the copy, Q, by the matching side of the original, P: \(\tfrac{15}{6} = 2\tfrac12\). Check with the heights: \(\tfrac{10}{4} = 2\tfrac12\). ✓`,
    distractorNotes: {
      A: md`This is the scale factor from Q to P. Q is bigger than P, so the scale factor from P to Q is more than 1.`,
      C: md`This divides Q's width by P's height: \(\tfrac{15}{4}\). Compare **matching** sides.`,
      D: md`This subtracts \(15 - 6\). A scale factor comes from dividing.`,
    },
  },
  {
    id: "7.G.1-06",
    standard,
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`In a scale drawing, a bridge is 5 centimeters long. The actual bridge is 20 meters long. Which scale was used for the drawing? (Both numbers in each scale are in the same unit.)`,
    choices: [md`1 : 4`, md`1 : 40`, md`1 : 400`, md`1 : 4,000`],
    answer: "C",
    explanation: md`Change meters to centimeters: \(20 \times 100 = 2{,}000\) centimeters. Then \(2{,}000 \div 5 = 400\), so 1 centimeter stands for 400 centimeters. The scale is 1 : 400.`,
    distractorNotes: {
      A: md`1 centimeter stands for 4 **meters**. Both numbers must be in the same unit.`,
      B: md`This uses 10 centimeters in a meter. A meter has 100 centimeters.`,
      D: md`This uses 1,000 centimeters in a meter. A meter has 100 centimeters.`,
    },
  },
  {
    id: "7.G.1-07",
    standard,
    type: "numeric",
    calculator: false,
    difficulty: 2,
    prompt: md`Triangle 2 is a scaled copy of Triangle 1.

${fig({
  kind: "geometry",
  alt: "Two right triangles. Triangle 1 has a base of 8 inches, a height of 6 inches, and a longest side of 10 inches. Triangle 2 has a base of x inches, a height of 9 inches, and a longest side of 15 inches.",
  size: 270,
  points: { A: [0, 0], B: [8, 0], C: [0, 6], D: [14, 0], E: [26, 0], F: [14, 9] },
  polygons: [{ points: ["A", "B", "C"] }, { points: ["D", "E", "F"], color: 2 }],
  segments: [
    { from: "A", to: "B", side: "right", label: "8 in" },
    { from: "B", to: "C", side: "right", label: "10 in" },
    { from: "C", to: "A", side: "right", label: "6 in" },
    { from: "D", to: "E", side: "right", color: 2, label: "x in" },
    { from: "E", to: "F", side: "right", color: 2, label: "15 in" },
    { from: "F", to: "D", side: "right", color: 2, label: "9 in" },
  ],
  angles: [{ at: "A", from: "B", to: "C", right: true }, { at: "D", from: "E", to: "F", right: true }],
  labels: [{ at: [2.4, 1.9], text: "1" }, { at: [17.4, 3], text: "2" }],
})}

What is the value of \(x\)?`,
    answer: "12",
    explanation: md`The heights match: the scale factor is \(\tfrac96 = 1.5\). The longest sides agree: \(\tfrac{15}{10} = 1.5\). The side labeled \(x\) matches the 8-inch side: \(8 \times 1.5 = 12\).`,
  },
  {
    id: "7.G.1-08",
    standard,
    type: "numeric",
    calculator: false,
    difficulty: 1,
    prompt: md`A museum has a model of a whale. The model is 18 inches long. The real whale is 45 feet long. In the scale of the model, 1 inch equals how many feet?`,
    unit: "feet",
    answer: "2.5",
    explanation: md`18 inches stand for 45 feet, so 1 inch stands for \(45 \div 18 = 2.5\) feet.`,
  },
  {
    id: "7.G.1-09",
    standard,
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`A rectangular vegetable garden is 12 feet long and 8 feet wide. Which could be a scale drawing of the garden?`,
    choices: [drawingChoice(8, 4), drawingChoice(9, 6), drawingChoice(6, 2), drawingChoice(6, 8)],
    answer: "B",
    explanation: md`Both sides must be multiplied by the same number. \(\tfrac{9}{12} = \tfrac34\) and \(\tfrac68 = \tfrac34\), so the drawing that is 9 cm by 6 cm has the same shape as the garden.`,
    distractorNotes: {
      A: md`This takes 4 away from both numbers. \(\tfrac{8}{12}\) and \(\tfrac48\) are not equal, so the shape changed.`,
      C: md`This takes 6 away from both numbers. \(\tfrac{6}{12}\) and \(\tfrac28\) are not equal, so the shape changed.`,
      D: md`This cuts the 12 in half but leaves the 8 alone. Both sides must be multiplied by the same number.`,
    },
  },
  {
    id: "7.G.1-10",
    standard,
    type: "numeric",
    calculator: true,
    difficulty: 2,
    prompt: md`The map shows a bus route from Town A to Town D. The scale is 1 centimeter = 7.5 kilometers.

${fig({
  kind: "geometry",
  alt: "A route made of three straight parts. A to B is 3.4 centimeters, B to C is 5.2 centimeters, and C to D is 2.8 centimeters.",
  points: { A: townA, B: townB, C: townC, D: townD },
  names: { A: "sw", B: "nw", C: "ne", D: "se" },
  dots: ["A", "B", "C", "D"],
  segments: [
    { from: "A", to: "B", label: "3.4 cm", side: "left" },
    { from: "B", to: "C", label: "5.2 cm", side: "left" },
    { from: "C", to: "D", label: "2.8 cm", side: "left" },
  ],
})}

What is the actual length, in kilometers, of the whole route?`,
    unit: "kilometers",
    answer: "85.5",
    explanation: md`Add the parts on the map: \(3.4 + 5.2 + 2.8 = 11.4\) centimeters. Then multiply by the scale: \(11.4 \times 7.5 = 85.5\) kilometers.`,
  },
  {
    id: "7.G.1-11",
    standard,
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`The scale drawing shows a rectangular art room. The scale is 1 inch = 4 feet.

${rectangle([7, 5], "in", "A rectangle that is 7 inches long and 5 inches wide.")}

What is the actual area of the art room?`,
    choices: [md`560 square feet`, md`140 square feet`, md`96 square feet`, md`35 square feet`],
    answer: "A",
    explanation: md`The actual sides are \(7 \times 4 = 28\) feet and \(5 \times 4 = 20\) feet. The area is \(28 \times 20 = 560\) square feet.`,
    distractorNotes: {
      B: md`This multiplies the drawing's area, 35, by 4 only once. Both the length and the width get multiplied by 4.`,
      C: md`96 feet is the actual **perimeter**: \(2(28 + 20)\).`,
      D: md`35 is the area of the **drawing**, in square inches.`,
    },
  },
  {
    id: "7.G.1-12",
    standard,
    type: "numeric",
    calculator: true,
    difficulty: 2,
    prompt: md`Mr. Ortiz makes a scale drawing of a rectangular patio.

- The drawing is 3.6 centimeters long and 2.5 centimeters wide.
- The scale is 1 centimeter = 1.5 meters.

What is the actual area, in square meters, of the patio?`,
    unit: "square meters",
    answer: "20.25",
    explanation: md`The actual length is \(3.6 \times 1.5 = 5.4\) meters, and the actual width is \(2.5 \times 1.5 = 3.75\) meters. The area is \(5.4 \times 3.75 = 20.25\) square meters.`,
  },
  {
    id: "7.G.1-13",
    standard,
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`A team logo has an area of 14 square inches. The coach makes a larger copy for a banner by multiplying every length in the logo by a scale factor of 3. What is the area of the copy?`,
    choices: [md`378 square inches`, md`126 square inches`, md`84 square inches`, md`42 square inches`],
    answer: "B",
    explanation: md`When lengths are multiplied by 3, area is multiplied by \(3 \times 3 = 9\). So the area is \(14 \times 9 = 126\) square inches.`,
    distractorNotes: {
      A: md`This multiplies by 3 three times. Area has only two directions, so multiply by 3 twice.`,
      C: md`This multiplies by \(3 \times 2 = 6\). The area is multiplied by \(3^2 = 9\).`,
      D: md`This multiplies by 3 only once. That works for lengths, not for area.`,
    },
  },
  {
    id: "7.G.1-14",
    standard,
    type: "numeric",
    calculator: true,
    difficulty: 3,
    prompt: md`A scale drawing of a skate park has an area of 24 square centimeters. The actual skate park has an area of 5,400 square meters. In the scale of the drawing, 1 centimeter equals how many meters?`,
    unit: "meters",
    answer: "15",
    explanation: md`Divide the areas: \(5{,}400 \div 24 = 225\). So each **square** centimeter stands for 225 square meters. That is a square with sides of \(\sqrt{225} = 15\) meters, so 1 centimeter = 15 meters. Check: \(24 \times 15 \times 15 = 5{,}400\). ✓`,
  },
  {
    id: "7.G.1-15",
    standard,
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`Hana has a scale drawing of a barn. The scale is 1 inch = 6 feet. In the drawing, the barn is 8 inches long. She makes a new drawing with a scale of 1 inch = 4 feet. How long is the barn in the new drawing?`,
    choices: [md`\(5\tfrac13\) inches`, md`6 inches`, md`10 inches`, md`12 inches`],
    answer: "D",
    explanation: md`The actual barn is \(8 \times 6 = 48\) feet long. In the new drawing, that is \(48 \div 4 = 12\) inches. Each inch stands for fewer feet, so it makes sense that the new drawing is bigger.`,
    distractorNotes: {
      A: md`This mixes up the scales: \(8 \times 4 \div 6\). Multiply by the **old** scale and divide by the **new** one.`,
      B: md`This subtracts \(6 - 4 = 2\) from 8. Find the actual length first.`,
      C: md`This adds \(6 - 4 = 2\) to 8. Find the actual length first.`,
    },
  },
  {
    id: "7.G.1-16",
    standard,
    type: "numeric",
    calculator: false,
    difficulty: 2,
    prompt: md`The drawing shows the floor of a clubhouse on a grid. The side of each grid square stands for 2 meters.

${onGrid([[2, 1], [8, 1], [8, 4], [5, 4], [5, 7], [2, 7]], "2 meters", "An L-shaped figure on a grid. Side AB, along the bottom, is 6 squares long. The left side is 6 squares long, and the other four sides are 3 squares long.", { labels: ["A", "B", "", "", "", ""] })}

Nate draws the floor again on a new grid. In his drawing, the side of each grid square stands for 3 meters. How many squares long is side \(AB\) in Nate's drawing?`,
    unit: "squares",
    answer: "4",
    explanation: md`Side \(AB\) is 6 squares long, so its actual length is \(6 \times 2 = 12\) meters. In the new drawing, that is \(12 \div 3 = 4\) squares.`,
  },
  {
    id: "7.G.1-17",
    standard,
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`The drawing shows a garden shaped like a triangle. The side of each grid square stands for 10 feet.

${garden(6, 4, 10)}

Which drawing shows the ***same*** garden when the side of each grid square stands for 20 feet?`,
    choices: [garden(3, 2, 20), garden(4, 2, 20), garden(3, 4, 20), garden(6, 2, 20)],
    answer: "A",
    explanation: md`The garden is \(6 \times 10 = 60\) feet wide and \(4 \times 10 = 40\) feet tall. In the new drawing, it is \(60 \div 20 = 3\) squares wide and \(40 \div 20 = 2\) squares tall.`,
    distractorNotes: {
      B: md`This takes 2 squares off each side. Both sides should be cut in **half**, because each square stands for twice as many feet.`,
      C: md`This changes the width but not the height. Both sides have to change.`,
      D: md`This changes the height but not the width. Both sides have to change.`,
    },
  },
  {
    id: "7.G.1-18",
    standard,
    type: "mc",
    calculator: true,
    difficulty: 2,
    prompt: md`The scale drawing shows the floor of an L-shaped store. The scale is 1 inch = 6 feet.

${fig({
  kind: "geometry",
  alt: "An L-shaped figure. The bottom side is 4 inches, the right side is 1.5 inches, and the left side is 3 inches. The top side of the tall part is 2 inches.",
  size: 210,
  points: { A: [0, 0], B: [4, 0], C: [4, 1.5], D: [2, 1.5], E: [2, 3], F: [0, 3] },
  polygons: [{ points: ["A", "B", "C", "D", "E", "F"] }],
  segments: [
    { from: "A", to: "B", side: "right", label: "4 in" },
    { from: "B", to: "C", side: "right", label: "1.5 in" },
    { from: "E", to: "F", side: "right", label: "2 in" },
    { from: "F", to: "A", side: "right", label: "3 in" },
  ],
})}

Carpet costs $3.75 per square foot. How much will it cost to carpet the whole floor?`,
    choices: [md`$33.75`, md`$202.50`, md`$1,215.00`, md`$1,620.00`],
    answer: "C",
    explanation: md`Cut the drawing into two rectangles. The bottom one is \(4 \times 1.5 = 6\) square inches. The top one is 2 inches by \(3 - 1.5 = 1.5\) inches, or 3 square inches. The total is 9 square inches. Each square inch stands for \(6 \times 6 = 36\) square feet, so the floor is \(9 \times 36 = 324\) square feet. The cost is \(324 \times 3.75 = 1{,}215\) dollars.`,
    distractorNotes: {
      A: md`This uses the 9 square inches in the **drawing**. Find the actual area first.`,
      B: md`This multiplies the drawing's area by 6 only once. Each square inch stands for \(6 \times 6 = 36\) square feet.`,
      D: md`This uses a full rectangle, 4 inches by 3 inches. The store is an L, so part of that rectangle is missing.`,
    },
  },
  {
    id: "7.G.1-19",
    standard,
    type: "numeric",
    calculator: true,
    difficulty: 1,
    prompt: md`Jun uses a copy machine to make a smaller copy of a drawing. Every length in the copy is 65% of the length in the original. The original drawing is 14.8 centimeters wide. How wide, in centimeters, is the copy?`,
    unit: "centimeters",
    answer: "9.62",
    explanation: md`65% is a scale factor of 0.65. Multiply: \(14.8 \times 0.65 = 9.62\) centimeters.`,
  },
  {
    id: "7.G.1-20",
    standard,
    type: "mc",
    calculator: false,
    difficulty: 3,
    prompt: md`Rosa is making a scale drawing of a rectangular gym.

- The gym is 120 feet long and 80 feet wide.
- Her paper is 11 inches long and 8.5 inches wide.

She wants the ***largest*** drawing that fits on the paper. Which scale should she use?`,
    choices: [md`1 inch = 8 feet`, md`1 inch = 10 feet`, md`1 inch = 12 feet`, md`1 inch = 16 feet`],
    answer: "C",
    explanation: md`Divide each side of the gym by the number of feet in 1 inch.

- 8 feet: 15 inches by 10 inches. Too big.
- 10 feet: 12 inches by 8 inches. The width fits, but 12 inches is longer than the paper.
- 12 feet: 10 inches by \(6\tfrac23\) inches. It fits.
- 16 feet: \(7\tfrac12\) inches by 5 inches. It fits, but it is smaller.

The largest drawing that fits uses 1 inch = 12 feet.`,
    distractorNotes: {
      A: md`This makes the largest drawing, but it is 15 inches by 10 inches. That doesn't fit on the paper.`,
      B: md`The width fits (\(80 \div 10 = 8\)), but the length is \(120 \div 10 = 12\) inches. The paper is only 11 inches long.`,
      D: md`This drawing fits, but it isn't the largest. A smaller number of feet for each inch makes a bigger drawing.`,
    },
  },
];
