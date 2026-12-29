import type { LessonQuestion } from "../../engine/types";
import { fig } from "../../visuals/figure";
import { md } from "../helpers";
import { sideView } from "./generators";

/**
 * Questions for passing each Unit 25 lesson. They are separate from the authored
 * problems, which are saved for quizzes and checks. The numbers are easy enough
 * to do without a calculator.
 */

export const cylinders: LessonQuestion[] = [
  {
    type: "numeric",
    prompt: md`A cylinder has a diameter of 14 inches. What is the radius of the cylinder, in inches?`,
    unit: "inches",
    answer: "7",
    explanation: md`The radius is half the diameter: \(14 \div 2 = 7\) inches.`,
  },
  {
    type: "numeric",
    prompt: md`The base of a cylinder has an area of 25 square inches. The height of the cylinder is 8 inches. What is the volume of the cylinder, in cubic inches?`,
    unit: "cubic inches",
    answer: "200",
    explanation: md`Volume is base area times height: \(25 \times 8 = 200\) cubic inches. You already have the area of the circle, so you don't need \(\pi\).`,
  },
  {
    type: "mc",
    prompt: md`A cylinder is shown.

${fig({ kind: "solid", shape: "cylinder", alt: "A cylinder with a diameter of 4 feet and a height of 6 feet.", r: 2, h: 6, labels: { diameter: "4 ft", h: "6 ft" } })}

What is the volume of the cylinder, in terms of \(\pi\)?`,
    choices: [md`\(12\pi\) cubic feet`, md`\(24\pi\) cubic feet`, md`\(72\pi\) cubic feet`, md`\(96\pi\) cubic feet`],
    answer: "B",
    explanation: md`The diameter is 4 feet, so the radius is 2 feet. \(V = \pi r^2 h = \pi (2^2)(6) = \pi (4)(6) = 24\pi\) cubic feet.`,
    distractorNotes: {
      A: md`This is \(2 \times 6\). The radius has to be squared first.`,
      C: md`This squares the height instead of the radius.`,
      D: md`This uses the diameter, 4, as the radius. The radius is 2.`,
    },
  },
  {
    type: "numeric",
    prompt: md`A cylinder has a radius of 10 centimeters and a height of 3 centimeters. What is the volume of the cylinder to the nearest cubic centimeter? Use 3.14 for \(\pi\).`,
    unit: "cubic centimeters",
    answer: "942",
    tolerance: 0.5,
    explanation: md`\(V = \pi r^2 h = \pi (10^2)(3) = 300\pi\). Then \(300 \times 3.14 = 942\) cubic centimeters.`,
  },
];

export const cones: LessonQuestion[] = [
  {
    type: "mc",
    prompt: md`A cone has a radius of 3 centimeters and a height of 4 centimeters. What is the volume of the cone, in terms of \(\pi\)?`,
    choices: [
      md`\(4\pi\) cubic centimeters`,
      md`\(12\pi\) cubic centimeters`,
      md`\(36\pi\) cubic centimeters`,
      md`\(48\pi\) cubic centimeters`,
    ],
    answer: "B",
    explanation: md`\(V = \tfrac13 \pi r^2 h = \tfrac13 \pi (3^2)(4) = \tfrac13 \pi (36) = 12\pi\) cubic centimeters.`,
    distractorNotes: {
      A: md`This doesn't square the radius: \(3^2 = 9\).`,
      C: md`This is the cylinder. The cone is \(\tfrac13\) of it.`,
      D: md`This uses 6 (twice the radius) in place of 3.`,
    },
  },
  {
    type: "numeric",
    prompt: md`A cone holds 25 cubic inches of water. A cylinder has the same radius and the same height as the cone. How many cubic inches of water does the cylinder hold?`,
    unit: "cubic inches",
    answer: "75",
    explanation: md`The cylinder holds 3 times as much as the cone: \(3 \times 25 = 75\) cubic inches.`,
  },
  {
    type: "mc",
    prompt: md`A cone is shown.

${fig({ kind: "solid", shape: "cone", alt: "A cone with a radius of 6 meters, a height of 8 meters, and a slant height of 10 meters.", r: 6, h: 8, labels: { r: "6 m", h: "8 m", slant: "10 m" } })}

Which expression gives the volume of the cone, in cubic meters?`,
    choices: [
      md`\(\pi (6^2)(8)\)`,
      md`\(\tfrac13 \pi (6^2)(10)\)`,
      md`\(\tfrac13 \pi (12^2)(8)\)`,
      md`\(\tfrac13 \pi (6^2)(8)\)`,
    ],
    answer: "D",
    explanation: md`The radius is 6 meters. The height goes straight up from the center of the base to the tip, so it is 8 meters. \(V = \tfrac13 \pi r^2 h = \tfrac13 \pi (6^2)(8)\).`,
    distractorNotes: {
      A: md`This is a cylinder's volume. A cone needs the \(\tfrac13\).`,
      B: md`10 m is the slant height, along the side. Use the height that goes straight up, 8 m.`,
      C: md`12 m is the diameter. The formula uses the radius, 6 m.`,
    },
  },
  {
    type: "numeric",
    prompt: md`A cone has a diameter of 20 centimeters and a height of 6 centimeters. What is the volume of the cone to the nearest cubic centimeter? Use 3.14 for \(\pi\).`,
    unit: "cubic centimeters",
    answer: "628",
    tolerance: 0.5,
    explanation: md`The radius is \(20 \div 2 = 10\) centimeters. \(V = \tfrac13 \pi (10^2)(6) = \tfrac13 \pi (600) = 200\pi\). Then \(200 \times 3.14 = 628\) cubic centimeters.`,
  },
];

export const spheres: LessonQuestion[] = [
  {
    type: "mc",
    prompt: md`A sphere has a diameter of 10 inches. Which expression gives the volume of the sphere, in cubic inches?`,
    choices: [md`\(\tfrac43 \pi (5^2)\)`, md`\(\tfrac43 \pi (5^3)\)`, md`\(\tfrac43 \pi (10^3)\)`, md`\(\tfrac13 \pi (5^3)\)`],
    answer: "B",
    explanation: md`The radius is \(10 \div 2 = 5\) inches. \(V = \tfrac43 \pi r^3 = \tfrac43 \pi (5^3)\).`,
    distractorNotes: {
      A: md`The radius is **cubed** in the sphere formula, not squared.`,
      C: md`10 inches is the diameter. The formula uses the radius, 5 inches.`,
      D: md`The \(\tfrac13\) is for cones. A sphere uses \(\tfrac43\).`,
    },
  },
  {
    type: "numeric",
    prompt: md`A whole sphere has a volume of 90 cubic inches. What is the volume of half of the sphere, in cubic inches?`,
    unit: "cubic inches",
    answer: "45",
    explanation: md`\(90 \div 2 = 45\) cubic inches.`,
  },
  {
    type: "numeric",
    prompt: md`A sphere fits exactly inside a cylinder. It touches the top, the bottom, and the side. The volume of the cylinder is 30 cubic centimeters. What is the volume of the sphere, in cubic centimeters?`,
    unit: "cubic centimeters",
    answer: "20",
    explanation: md`The sphere is \(\tfrac23\) of the cylinder it just fits in: \(\tfrac23 \times 30 = 20\) cubic centimeters.`,
  },
  {
    type: "numeric",
    prompt: md`A sphere has a radius of 3 feet. What is the volume of the sphere to the nearest cubic foot? Use 3.14 for \(\pi\).`,
    unit: "cubic feet",
    answer: "113",
    tolerance: 0.5,
    explanation: md`\(V = \tfrac43 \pi (3^3) = \tfrac43 \pi (27) = 36\pi\). Then \(36 \times 3.14 = 113.04\), or about 113 cubic feet.`,
  },
];

export const workingBackward: LessonQuestion[] = [
  {
    type: "numeric",
    prompt: md`The base of a cylinder has an area of 15 square feet. The volume of the cylinder is 120 cubic feet. What is the height of the cylinder, in feet?`,
    unit: "feet",
    answer: "8",
    explanation: md`Base area times height is the volume: \(15h = 120\). So \(h = 120 \div 15 = 8\) feet.`,
  },
  {
    type: "numeric",
    prompt: md`A cylinder has a volume of \(98\pi\) cubic inches and a height of 2 inches. What is the radius of the cylinder, in inches?`,
    unit: "inches",
    answer: "7",
    explanation: md`\(\pi r^2 (2) = 98\pi\). Divide by \(\pi\): \(2r^2 = 98\). Divide by 2: \(r^2 = 49\). Since \(7 \times 7 = 49\), the radius is 7 inches.`,
  },
  {
    type: "numeric",
    prompt: md`A cone has a volume of \(20\pi\) cubic centimeters and a radius of 2 centimeters. What is the height of the cone, in centimeters?`,
    unit: "centimeters",
    answer: "15",
    explanation: md`\(\tfrac13 \pi (2^2) h = 20\pi\). Divide by \(\pi\) and multiply by 3: \(4h = 60\). So \(h = 60 \div 4 = 15\) centimeters.`,
  },
  {
    type: "numeric",
    prompt: md`A sphere has a volume of \(\tfrac{32}{3}\pi\) cubic meters. What is the radius of the sphere, in meters?`,
    unit: "meters",
    answer: "2",
    explanation: md`\(\tfrac43 \pi r^3 = \tfrac{32}{3}\pi\). Divide by \(\pi\) and multiply by \(\tfrac34\): \(r^3 = \tfrac{32}{3} \cdot \tfrac34 = 8\). Since \(2 \times 2 \times 2 = 8\), the radius is 2 meters.`,
  },
];

export const combining: LessonQuestion[] = [
  {
    type: "mc",
    prompt: md`A wax figure is a cone with half of a sphere on its base. The side view is shown.

${fig({
  kind: "geometry",
  alt: "Side view of a cone that points down, with half of a sphere on top. Both have a radius of 3 inches. The cone is 5 inches tall.",
  size: 210,
  points: { D: [-3, 0], C: [3, 0], M: [0, 0], T: [0, -5] },
  polygons: [{ points: ["D", "T", "C"], fill: true }],
  sectors: [{ center: "M", r: 3, from: "C", to: "D" }],
  segments: [
    { from: "M", to: "C", label: "3 in.", side: "left", color: 2 },
    { from: "M", to: "T", label: "5 in.", side: "right", dashed: true, color: 2 },
  ],
})}

What is the volume of the figure, in terms of \(\pi\)?`,
    choices: [md`\(3\pi\) cubic inches`, md`\(33\pi\) cubic inches`, md`\(51\pi\) cubic inches`, md`\(63\pi\) cubic inches`],
    answer: "B",
    explanation: md`Cone: \(\tfrac13 \pi (3^2)(5) = 15\pi\). Half sphere: \(\tfrac12 \cdot \tfrac43 \pi (3^3) = 18\pi\). Add: \(15\pi + 18\pi = 33\pi\) cubic inches.`,
    distractorNotes: {
      A: md`This subtracts. The two parts are joined, so add them.`,
      C: md`This adds a **whole** sphere, \(36\pi\). The figure has only half of one.`,
      D: md`This leaves out the \(\tfrac13\) for the cone.`,
    },
  },
  {
    type: "mc",
    prompt: md`A metal cylinder has a radius of 4 centimeters and a height of 5 centimeters. A hole with a radius of 1 centimeter is drilled straight through it, from top to bottom. What volume of metal is left, in terms of \(\pi\)?`,
    choices: [
      md`\(85\pi\) cubic centimeters`,
      md`\(79\pi\) cubic centimeters`,
      md`\(75\pi\) cubic centimeters`,
      md`\(45\pi\) cubic centimeters`,
    ],
    answer: "C",
    explanation: md`Whole cylinder: \(\pi (4^2)(5) = 80\pi\). The hole is a cylinder too: \(\pi (1^2)(5) = 5\pi\). Subtract: \(80\pi - 5\pi = 75\pi\) cubic centimeters.`,
    distractorNotes: {
      A: md`This adds the hole. The metal was taken away, so subtract.`,
      B: md`This subtracts only the area of the hole's circle, \(\pi\). Multiply it by the height, 5.`,
      D: md`This subtracts the radii first: \(\pi (3^2)(5)\). Find the two volumes, then subtract.`,
    },
  },
  {
    type: "numeric",
    prompt: md`Cylinder A and Cylinder B have the same height. The radius of Cylinder B is 2 times the radius of Cylinder A. The volume of Cylinder B is how many times the volume of Cylinder A?`,
    unit: "times",
    answer: "4",
    explanation: md`The radius is squared, so doubling it multiplies the volume by \(2^2 = 4\).`,
  },
  {
    type: "mc",
    prompt: md`A sphere has a radius of 3 meters. A cylinder has a radius of 3 meters and a height of 5 meters. Which statement is true?`,
    choices: [
      md`The volume of the cylinder is \(9\pi\) cubic meters greater.`,
      md`The volume of the cylinder is \(33\pi\) cubic meters greater.`,
      md`The volume of the sphere is \(21\pi\) cubic meters greater.`,
      md`The volume of the sphere is \(63\pi\) cubic meters greater.`,
    ],
    answer: "A",
    explanation: md`Sphere: \(\tfrac43 \pi (3^3) = 36\pi\). Cylinder: \(\pi (3^2)(5) = 45\pi\). The cylinder is greater by \(45\pi - 36\pi = 9\pi\) cubic meters.`,
    distractorNotes: {
      B: md`This squares the radius of the sphere, which gives \(12\pi\). Cube it instead.`,
      C: md`This doesn't square the radius of the cylinder, which gives \(15\pi\).`,
      D: md`This doesn't divide by 3 in \(\tfrac43 \pi r^3\), which gives \(108\pi\).`,
    },
  },
];

export const siloExample = sideView(
  "cone",
  [3, 8, 4],
  ["6 ft", "8 ft", "4 ft"],
  "Side view of a cylinder that is 6 feet across and 8 feet tall, with a cone on top that is 4 feet tall.",
);
