import type { Problem } from "../../engine/types";
import { fig } from "../../visuals/figure";
import { md } from "../helpers";
import { sideView } from "./generators";

/**
 * NC.8.G.9: problems involving the volume of cylinders, cones, and spheres.
 * Rounded answers come out the same with 3.14 and with the π key, and the
 * tolerance also accepts either one unrounded.
 */
export const problems: Problem[] = [
  {
    id: "8.G.9-01",
    standard: "NC.8.G.9",
    type: "mc",
    calculator: true,
    difficulty: 1,
    prompt: md`A cylinder is shown.

${fig({ kind: "solid", shape: "cylinder", alt: "A cylinder with a radius of 4 centimeters and a height of 9 centimeters.", r: 4, h: 9, labels: { r: "4 cm", h: "9 cm" } })}

What is the ***approximate*** volume of the cylinder?`,
    choices: [md`113 cubic centimeters`, md`226 cubic centimeters`, md`452 cubic centimeters`, md`1,809 cubic centimeters`],
    answer: "C",
    explanation: md`\(V = \pi r^2 h = \pi (4^2)(9) = \pi (16)(9) = 144\pi\). Then \(144 \times 3.14 = 452.16\), or about 452 cubic centimeters.`,
    distractorNotes: {
      A: md`This doesn't square the radius: \(3.14 \times 4 \times 9\).`,
      B: md`This uses \(4 \times 2\) for \(4^2\). Squaring means \(4 \times 4 = 16\).`,
      D: md`This doubles the radius to 8 before squaring. The 4 cm goes from the center to the edge, so it's already the radius.`,
    },
  },
  {
    id: "8.G.9-02",
    standard: "NC.8.G.9",
    type: "mc",
    calculator: false,
    difficulty: 1,
    prompt: md`A cylinder has a diameter of 10 inches and a height of 7 inches. What is the volume of the cylinder, in terms of \(\pi\)?`,
    choices: [md`\(35\pi\) cubic inches`, md`\(175\pi\) cubic inches`, md`\(245\pi\) cubic inches`, md`\(700\pi\) cubic inches`],
    answer: "B",
    explanation: md`The radius is half the diameter: \(10 \div 2 = 5\) inches. \(V = \pi (5^2)(7) = \pi (25)(7) = 175\pi\) cubic inches.`,
    distractorNotes: {
      A: md`This is \(5 \times 7\). The radius has to be squared.`,
      C: md`This squares the height instead of the radius: \(5 \times 7^2\).`,
      D: md`This uses the diameter, 10, as the radius.`,
    },
  },
  {
    id: "8.G.9-03",
    standard: "NC.8.G.9",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`A large flower pot in a park is shaped like a cylinder. It holds 60 cubic feet of soil. Workers replace it with a new pot that is also a cylinder.

- The radius of the new pot is 2 times the radius of the old pot.
- The height of the new pot is \(\tfrac12\) the height of the old pot.

How much soil does the new pot hold?`,
    choices: [md`30 cubic feet`, md`60 cubic feet`, md`120 cubic feet`, md`240 cubic feet`],
    answer: "C",
    explanation: md`The radius is squared, so doubling it multiplies the volume by \(2^2 = 4\). Half the height multiplies the volume by \(\tfrac12\). Together: \(4 \times \tfrac12 = 2\). The new pot holds \(2 \times 60 = 120\) cubic feet.`,
    distractorNotes: {
      A: md`This uses only the change in height. The radius changed too.`,
      B: md`This says that doubling and halving cancel out. But the radius is **squared**, so doubling it multiplies the volume by 4.`,
      D: md`This uses only the change in radius. The height was cut in half too.`,
    },
  },
  {
    id: "8.G.9-04",
    standard: "NC.8.G.9",
    type: "numeric",
    calculator: true,
    difficulty: 2,
    prompt: md`Imani's rain barrel is shaped like a cylinder.

- The radius of the barrel is 1.5 feet.
- The height of the barrel is 4 feet.
- One cubic foot holds about 7.5 gallons of water.

About how many gallons of water does the barrel hold when it is full? Use 3.14 or the \(\pi\) key, and round to the nearest gallon.`,
    unit: "gallons",
    answer: "212",
    tolerance: 0.5,
    explanation: md`\(V = \pi (1.5^2)(4) = \pi (2.25)(4) = 9\pi\), which is about \(9 \times 3.14 = 28.26\) cubic feet. Each cubic foot holds 7.5 gallons: \(28.26 \times 7.5 = 211.95\), or about 212 gallons.`,
  },
  {
    id: "8.G.9-05",
    standard: "NC.8.G.9",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`Two jars are shaped like cylinders.

- The short jar has a diameter of 8 inches and a height of 6 inches.
- The tall jar has a diameter of 6 inches and a height of 10 inches.

Which statement is true?`,
    choices: [
      md`The short jar holds \(6\pi\) cubic inches more than the tall jar.`,
      md`The short jar holds \(24\pi\) cubic inches more than the tall jar.`,
      md`The tall jar holds \(6\pi\) cubic inches more than the short jar.`,
      md`The tall jar holds \(12\pi\) cubic inches more than the short jar.`,
    ],
    answer: "A",
    explanation: md`The short jar has a radius of 4 inches: \(\pi (4^2)(6) = 96\pi\). The tall jar has a radius of 3 inches: \(\pi (3^2)(10) = 90\pi\). The short jar holds \(96\pi - 90\pi = 6\pi\) cubic inches more.`,
    distractorNotes: {
      B: md`This uses the diameters as the radii: \(384\pi - 360\pi\). Cut each diameter in half first.`,
      C: md`This doesn't square the radius: \(3 \times 10 = 30\) and \(4 \times 6 = 24\).`,
      D: md`This multiplies the diameter by the height: \(6 \times 10 = 60\) and \(8 \times 6 = 48\). Find the radius and square it.`,
    },
  },
  {
    id: "8.G.9-06",
    standard: "NC.8.G.9",
    type: "mc",
    calculator: true,
    difficulty: 1,
    prompt: md`A cone is shown.

${fig({ kind: "solid", shape: "cone", alt: "A cone with a radius of 6 centimeters and a height of 10 centimeters.", r: 6, h: 10, labels: { r: "6 cm", h: "10 cm" } })}

What is the ***approximate*** volume of the cone?`,
    choices: [md`63 cubic centimeters`, md`126 cubic centimeters`, md`377 cubic centimeters`, md`1,130 cubic centimeters`],
    answer: "C",
    explanation: md`\(V = \tfrac13 \pi r^2 h = \tfrac13 \pi (6^2)(10) = \tfrac13 \pi (360) = 120\pi\). Then \(120 \times 3.14 = 376.8\), or about 377 cubic centimeters.`,
    distractorNotes: {
      A: md`This doesn't square the radius: \(\tfrac13 \times 3.14 \times 6 \times 10\).`,
      B: md`This uses \(6 \times 2\) for \(6^2\). Squaring means \(6 \times 6 = 36\).`,
      D: md`This is the volume of a cylinder. A cone is \(\tfrac13\) of that.`,
    },
  },
  {
    id: "8.G.9-07",
    standard: "NC.8.G.9",
    type: "numeric",
    calculator: false,
    difficulty: 1,
    prompt: md`A cylinder and a cone have the same radius and the same height. The volume of the cylinder is 84 cubic inches. What is the volume of the cone, in cubic inches?`,
    unit: "cubic inches",
    answer: "28",
    explanation: md`A cone is one third of a cylinder with the same radius and height: \(84 \div 3 = 28\) cubic inches.`,
  },
  {
    id: "8.G.9-08",
    standard: "NC.8.G.9",
    type: "mc",
    calculator: true,
    difficulty: 2,
    prompt: md`Mateo fills a waffle cone level to the top with frozen yogurt. The cone has a diameter of 7 centimeters and a height of 12 centimeters. ***Approximately*** how much frozen yogurt does the cone hold?`,
    choices: [md`88 cubic centimeters`, md`154 cubic centimeters`, md`462 cubic centimeters`, md`615 cubic centimeters`],
    answer: "B",
    explanation: md`The radius is \(7 \div 2 = 3.5\) centimeters. \(V = \tfrac13 \pi (3.5^2)(12) = \tfrac13 \pi (12.25)(12) = 49\pi\). Then \(49 \times 3.14 = 153.86\), or about 154 cubic centimeters.`,
    distractorNotes: {
      A: md`This uses \(3.5 \times 2\) for \(3.5^2\). Squaring means \(3.5 \times 3.5 = 12.25\).`,
      C: md`This is the volume of a cylinder. A cone is \(\tfrac13\) of that.`,
      D: md`This uses the diameter, 7, as the radius.`,
    },
  },
  {
    id: "8.G.9-09",
    standard: "NC.8.G.9",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`A cone is shown.

${fig({ kind: "solid", shape: "cone", alt: "A cone with a radius of 9 feet, a height of 12 feet, and a slant height of 15 feet.", r: 9, h: 12, labels: { r: "9 ft", h: "12 ft", slant: "15 ft" } })}

What is the volume of the cone, in terms of \(\pi\)?`,
    choices: [md`\(1{,}215\pi\) cubic feet`, md`\(972\pi\) cubic feet`, md`\(405\pi\) cubic feet`, md`\(324\pi\) cubic feet`],
    answer: "D",
    explanation: md`The height goes straight up from the center of the base to the tip, so it is 12 feet. The 15 feet is the slant height, which isn't in the formula. \(V = \tfrac13 \pi (9^2)(12) = \tfrac13 \pi (81)(12) = 324\pi\) cubic feet.`,
    distractorNotes: {
      A: md`This uses the slant height, 15, and leaves out the \(\tfrac13\).`,
      B: md`This leaves out the \(\tfrac13\). It is the volume of a cylinder.`,
      C: md`This uses the slant height, 15 feet. Use the height that goes straight up, 12 feet.`,
    },
  },
  {
    id: "8.G.9-10",
    standard: "NC.8.G.9",
    type: "numeric",
    calculator: true,
    difficulty: 2,
    prompt: md`A pile of mulch is shaped like a cone. The pile has a diameter of 12 feet and a height of 4.5 feet. Dana moves the mulch in a wheelbarrow that holds 6 cubic feet. What is the ***least*** number of trips Dana needs to make to move all of the mulch?`,
    unit: "trips",
    answer: "29",
    explanation: md`The radius is \(12 \div 2 = 6\) feet. \(V = \tfrac13 \pi (6^2)(4.5) = 54\pi\), which is about \(54 \times 3.14 = 169.56\) cubic feet. Divide by 6 cubic feet for each trip: \(169.56 \div 6 = 28.26\). After 28 trips there is still some mulch left, so Dana needs 29 trips.`,
  },
  {
    id: "8.G.9-11",
    standard: "NC.8.G.9",
    type: "mc",
    calculator: false,
    difficulty: 1,
    prompt: md`A sphere is shown.

${fig({ kind: "solid", shape: "sphere", alt: "A sphere with a radius of 6 inches.", r: 6, labels: { r: "6 in." } })}

What is the volume of the sphere, in terms of \(\pi\)?`,
    choices: [md`\(48\pi\) cubic inches`, md`\(72\pi\) cubic inches`, md`\(216\pi\) cubic inches`, md`\(288\pi\) cubic inches`],
    answer: "D",
    explanation: md`\(V = \tfrac43 \pi r^3 = \tfrac43 \pi (6^3) = \tfrac43 \pi (216)\). Since \(216 \div 3 = 72\) and \(72 \times 4 = 288\), the volume is \(288\pi\) cubic inches.`,
    distractorNotes: {
      A: md`This squares the radius. For a sphere, cube it: \(6 \times 6 \times 6 = 216\).`,
      B: md`This uses \(\tfrac13\), as for a cone. A sphere uses \(\tfrac43\).`,
      C: md`This leaves out the \(\tfrac43\).`,
    },
  },
  {
    id: "8.G.9-12",
    standard: "NC.8.G.9",
    type: "numeric",
    calculator: true,
    difficulty: 1,
    prompt: md`A basketball is shaped like a sphere with a diameter of 9.5 inches. What is the ***approximate*** volume of the basketball, in cubic inches? Use 3.14 or the \(\pi\) key, and round to the nearest cubic inch.`,
    unit: "cubic inches",
    answer: "449",
    tolerance: 0.5,
    explanation: md`The radius is \(9.5 \div 2 = 4.75\) inches. \(V = \tfrac43 \pi (4.75^3) = \tfrac43 \pi (107.171875)\). With 3.14 for \(\pi\), that is about 448.7, which rounds to 449 cubic inches.`,
  },
  {
    id: "8.G.9-13",
    standard: "NC.8.G.9",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`A salad bowl is shaped like half of a sphere. The side view is shown.

${fig({
  kind: "geometry",
  alt: "Side view of a bowl shaped like half of a sphere. The bowl is 24 centimeters across the top.",
  size: 190,
  points: { A: [-12, 0], B: [12, 0], M: [0, 0] },
  sectors: [{ center: "M", r: 12, from: "A", to: "B" }],
  segments: [{ from: "A", to: "B", label: "24 cm", side: "left" }],
})}

How much does the bowl hold when it is full, in terms of \(\pi\)?`,
    choices: [
      md`\(9{,}216\pi\) cubic centimeters`,
      md`\(2{,}304\pi\) cubic centimeters`,
      md`\(1{,}152\pi\) cubic centimeters`,
      md`\(96\pi\) cubic centimeters`,
    ],
    answer: "C",
    explanation: md`The radius is \(24 \div 2 = 12\) centimeters. A whole sphere is \(\tfrac43 \pi (12^3) = \tfrac43 \pi (1{,}728) = 2{,}304\pi\). The bowl is half of that: \(2{,}304\pi \div 2 = 1{,}152\pi\) cubic centimeters.`,
    distractorNotes: {
      A: md`This uses the diameter, 24, as the radius.`,
      B: md`This is a whole sphere. The bowl is only half of one.`,
      D: md`This squares the radius. For a sphere, cube it.`,
    },
  },
  {
    id: "8.G.9-14",
    standard: "NC.8.G.9",
    type: "numeric",
    calculator: false,
    difficulty: 2,
    prompt: md`A glass ball fits exactly inside a gift box shaped like a cylinder. The ball touches the top, the bottom, and the side of the box. The volume of the box is 96 cubic inches. What is the volume of the ball, in cubic inches?`,
    unit: "cubic inches",
    answer: "64",
    explanation: md`A sphere that fits exactly inside a cylinder is \(\tfrac23\) of the cylinder: \(\tfrac23 \times 96 = 64\) cubic inches. Here is why. The height of the box is \(2r\), so its volume is \(\pi r^2 (2r) = 2\pi r^3\). The ball is \(\tfrac43 \pi r^3\), and \(\tfrac43 \div 2 = \tfrac23\).`,
  },
  {
    id: "8.G.9-15",
    standard: "NC.8.G.9",
    type: "numeric",
    calculator: false,
    difficulty: 2,
    prompt: md`The cylinder shown has a volume of \(200\pi\) cubic centimeters.

${fig({ kind: "solid", shape: "cylinder", alt: "A cylinder with a radius of 5 centimeters and a height labeled h.", r: 5, h: 8, labels: { r: "5 cm", h: "h" } })}

What is the height, h, of the cylinder, in centimeters?`,
    unit: "centimeters",
    answer: "8",
    explanation: md`\(\pi (5^2) h = 200\pi\). Divide both sides by \(\pi\): \(25h = 200\). So \(h = 200 \div 25 = 8\) centimeters.`,
  },
  {
    id: "8.G.9-16",
    standard: "NC.8.G.9",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`A paper cone has a volume of \(48\pi\) cubic inches and a height of 9 inches. What is the ***diameter*** of the cone?`,
    choices: [md`4 inches`, md`8 inches`, md`16 inches`, md`32 inches`],
    answer: "B",
    explanation: md`\(\tfrac13 \pi r^2 (9) = 48\pi\). Divide both sides by \(\pi\): \(3r^2 = 48\). So \(r^2 = 16\), and the radius is 4 inches. The diameter is \(2 \times 4 = 8\) inches.`,
    distractorNotes: {
      A: md`4 inches is the **radius**. Double it to get the diameter.`,
      C: md`This is \(r^2\). Find the number that you multiply by itself to get 16, then double it.`,
      D: md`This doubles \(r^2 = 16\). Find \(r\) first: \(4 \times 4 = 16\).`,
    },
  },
  {
    id: "8.G.9-17",
    standard: "NC.8.G.9",
    type: "numeric",
    calculator: true,
    difficulty: 2,
    prompt: md`Rosa pours 850 cubic centimeters of melted wax into a mold shaped like a cylinder. The mold has a diameter of 10 centimeters. How tall is the candle she makes, in centimeters? Use 3.14 or the \(\pi\) key, and round to the nearest tenth.`,
    unit: "centimeters",
    answer: "10.8",
    tolerance: 0.05,
    explanation: md`The radius is \(10 \div 2 = 5\) centimeters. \(\pi (5^2) h = 850\), so \(25\pi h = 850\). Since \(25 \times 3.14 = 78.5\), \(h = 850 \div 78.5\), which is about 10.83. To the nearest tenth, the candle is 10.8 centimeters tall.`,
  },
  {
    id: "8.G.9-18",
    standard: "NC.8.G.9",
    type: "numeric",
    calculator: false,
    difficulty: 2,
    prompt: md`A sphere has a volume of \(972\pi\) cubic feet. What is the radius of the sphere, in feet?`,
    unit: "feet",
    answer: "9",
    explanation: md`\(\tfrac43 \pi r^3 = 972\pi\). Divide both sides by \(\pi\), then multiply both sides by \(\tfrac34\): \(972 \div 4 = 243\), and \(243 \times 3 = 729\). So \(r^3 = 729\). Since \(9 \times 9 \times 9 = 729\), the radius is 9 feet.`,
  },
  {
    id: "8.G.9-19",
    standard: "NC.8.G.9",
    type: "mc",
    calculator: true,
    difficulty: 3,
    prompt: md`A grain silo is shaped like a cylinder with a cone on top. The side view is shown.

${sideView("cone", [7, 20, 6], ["14 ft", "20 ft", "6 ft"], "Side view of a cylinder that is 14 feet across and 20 feet tall, with a cone on top. The cone is as wide as the cylinder and 6 feet tall.")}

What is the ***approximate*** volume of the whole silo? Use 3.14 for \(\pi\).`,
    choices: [md`3,385 cubic feet`, md`4,000 cubic feet`, md`13,540 cubic feet`, md`16,001 cubic feet`],
    answer: "A",
    explanation: md`The radius is \(14 \div 2 = 7\) feet. Cylinder: \(\pi (7^2)(20) = 980\pi\). Cone: \(\tfrac13 \pi (7^2)(6) = 98\pi\). Add: \(980\pi + 98\pi = 1{,}078\pi\). Then \(1{,}078 \times 3.14 = 3{,}384.92\), or about 3,385 cubic feet.`,
    distractorNotes: {
      B: md`This leaves out the \(\tfrac13\) for the cone.`,
      C: md`This uses the diameter, 14, as the radius.`,
      D: md`This uses the diameter as the radius, and it leaves out the \(\tfrac13\) for the cone.`,
    },
  },
  {
    id: "8.G.9-20",
    standard: "NC.8.G.9",
    type: "numeric",
    calculator: true,
    difficulty: 3,
    prompt: md`Three rubber balls are packed in a can shaped like a cylinder.

- Each ball is a sphere with a diameter of 8 centimeters.
- The balls are stacked one on top of another.
- The stack of balls just touches the top, the bottom, and the side of the can.

What is the volume of the empty space in the can, in cubic centimeters? Use 3.14 or the \(\pi\) key, and round to the nearest cubic centimeter.`,
    unit: "cubic centimeters",
    answer: "402",
    tolerance: 0.5,
    explanation: md`The radius of each ball and of the can is \(8 \div 2 = 4\) centimeters. The can is 3 balls tall: \(3 \times 8 = 24\) centimeters.

- Can: \(\pi (4^2)(24) = 384\pi\)
- Three balls: \(3 \cdot \tfrac43 \pi (4^3) = 4\pi (64) = 256\pi\)
- Empty space: \(384\pi - 256\pi = 128\pi\)

Then \(128 \times 3.14 = 401.92\), or about 402 cubic centimeters.`,
  },
];
