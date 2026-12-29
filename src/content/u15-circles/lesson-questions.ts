import type { LessonQuestion } from "../../engine/types";
import { md } from "../helpers";
import { circleFigure, halfCircleFigure, sliceFigure } from "./figures";

/**
 * Questions for passing each Unit 15 lesson, separate from the authored
 * problems. The numbers are easy to work with by hand. Where a decimal is
 * wanted, the tolerance covers 3.14, 22/7 and a calculator's π.
 */

export const circumferenceQuestions: LessonQuestion[] = [
  {
    type: "numeric",
    prompt: md`A circle has a diameter of 17 centimeters. What is its radius, in centimeters?`,
    unit: "centimeters",
    answer: "8.5",
    explanation: md`The radius is half the diameter: \(17 \div 2 = 8.5\) centimeters.`,
  },
  {
    type: "numeric",
    prompt: md`What is the circumference of this circle, in feet? Use 3.14 for \(\pi\).

${circleFigure("diameter", "20 ft")}`,
    unit: "feet",
    answer: "62.8",
    tolerance: 0.1,
    explanation: md`20 feet is the diameter, so \(C = \pi d \approx 3.14 \times 20 = 62.8\) feet.`,
  },
  {
    type: "mc",
    prompt: md`Lena measures several round plates. For each plate, she divides the circumference by the diameter. What will she find?`,
    choices: [
      md`The answer is close to 3.14 for every plate.`,
      md`The answer is close to 6.28 for every plate.`,
      md`The answer is bigger for bigger plates.`,
      md`The answer is smaller for bigger plates.`,
    ],
    answer: "A",
    explanation: md`\(C = \pi d\), so \(C \div d = \pi\) for every circle. That's about 3.14.`,
    distractorNotes: {
      B: md`6.28 is \(2\pi\). That's the circumference divided by the **radius**.`,
      C: md`A bigger plate has a bigger circumference **and** a bigger diameter. They grow together.`,
      D: md`The diameter does get bigger, but so does the circumference. They grow together.`,
    },
  },
  {
    type: "numeric",
    prompt: md`The circumference of a circle is \(30\pi\) meters. What is the diameter of the circle, in meters?`,
    unit: "meters",
    answer: "30",
    explanation: md`\(C = \pi d\), so \(\pi d = 30\pi\) and \(d = 30\) meters.`,
  },
  {
    type: "numeric",
    prompt: md`A toy car wheel has a radius of 7 millimeters. How far does it roll in one full turn, in millimeters? Use \(\tfrac{22}{7}\) for \(\pi\).`,
    unit: "millimeters",
    answer: "44",
    tolerance: 0.1,
    explanation: md`In one turn, the wheel rolls its circumference. The diameter is 14 millimeters, and \(\tfrac{22}{7} \times 14 = 22 \times 2 = 44\) millimeters.`,
  },
];

export const areaQuestions: LessonQuestion[] = [
  {
    type: "numeric",
    prompt: md`What is the area of this circle, in square inches? Use 3.14 for \(\pi\).

${circleFigure("radius", "2 in")}`,
    unit: "square inches",
    answer: "12.56",
    tolerance: 0.05,
    explanation: md`\(A = \pi r^2 \approx 3.14 \times 2^2 = 3.14 \times 4 = 12.56\) square inches.`,
  },
  {
    type: "mc",
    prompt: md`Which of these is a question about the ***area*** of a circle?`,
    choices: [
      md`How much ribbon fits around the edge of a round cake?`,
      md`How far does a wheel roll in one turn?`,
      md`How much paint is needed to cover the front of a round sign?`,
      md`How far is it straight across a round pond, through the center?`,
    ],
    answer: "C",
    explanation: md`Paint covers the space **inside** the circle, so the question is about area.`,
    distractorNotes: {
      A: md`The distance around the edge is the circumference.`,
      B: md`A wheel rolls its circumference in one turn.`,
      D: md`The distance across, through the center, is the diameter.`,
    },
  },
  {
    type: "numeric",
    prompt: md`The area of a circle is \(25\pi\) square centimeters. What is the radius of the circle, in centimeters?`,
    unit: "centimeters",
    answer: "5",
    explanation: md`\(\pi r^2 = 25\pi\), so \(r^2 = 25\). Since \(5 \times 5 = 25\), the radius is 5 centimeters.`,
  },
  {
    type: "mc",
    prompt: md`The circumference of a circle is \(8\pi\) feet. What is the area of the circle, in terms of \(\pi\)?`,
    choices: [md`\(64\pi\) square feet`, md`\(16\pi\) square feet`, md`\(8\pi\) square feet`, md`\(4\pi\) square feet`],
    answer: "B",
    explanation: md`The circumference is \(8\pi\) feet, so the diameter is 8 feet and the radius is 4 feet. \(A = \pi \cdot 4^2 = 16\pi\) square feet.`,
    distractorNotes: {
      A: md`This squares 8, the diameter. The radius is 4 feet.`,
      C: md`This is just the circumference again. Find the radius, and then use \(\pi r^2\).`,
      D: md`The radius is 4 feet, but don't forget to square it.`,
    },
  },
  {
    type: "numeric",
    prompt: md`The radius of a circle is made 5 times as long. How many times as big does the area become?`,
    answer: "25",
    explanation: md`The radius is squared in \(A = \pi r^2\), so the area is \(5 \times 5 = 25\) times as big. For example, a radius of 1 gives \(\pi\), and a radius of 5 gives \(25\pi\).`,
  },
  {
    type: "numeric",
    prompt: md`A rectangular piece of paper has an area of 500 square centimeters. Ivan cuts a circle with a radius of 10 centimeters out of it. What is the area of the paper that is left, in square centimeters? Use 3.14 for \(\pi\).`,
    unit: "square centimeters",
    answer: "186",
    tolerance: 0.3,
    explanation: md`The circle: \(3.14 \times 10^2 = 314\) square centimeters. What's left: \(500 - 314 = 186\) square centimeters.`,
  },
];

export const partQuestions: LessonQuestion[] = [
  {
    type: "mc",
    prompt: md`What fraction of the circle is shaded?

${sliceFigure({ deg: 45, radius: "9 cm", alt: "A circle with radius 9 cm. A slice with a 45° angle at the center is shaded." })}`,
    choices: [md`\(\tfrac{1}{9}\)`, md`\(\tfrac{1}{8}\)`, md`\(\tfrac{1}{4}\)`, md`\(\tfrac{9}{20}\)`],
    answer: "B",
    explanation: md`A full turn is 360°, so the fraction is \(\tfrac{45}{360} = \tfrac18\).`,
    distractorNotes: {
      A: md`The 9 is the radius. The fraction comes from the angle.`,
      C: md`This divides 45 by 180. A full turn is 360°.`,
      D: md`This divides 45 by 100. A full turn is 360°, not 100°.`,
    },
  },
  {
    type: "numeric",
    prompt: md`A whole circle has an area of 120 square inches. A slice of the circle has a 90° angle at the center. What is the area of the slice, in square inches?`,
    unit: "square inches",
    answer: "30",
    explanation: md`The slice is \(\tfrac{90}{360} = \tfrac14\) of the circle: \(120 \div 4 = 30\) square inches.`,
  },
  {
    type: "numeric",
    prompt: md`What is the ***perimeter*** of this half circle, in feet? Include the straight edge. Use 3.14 for \(\pi\).

${halfCircleFigure("4 ft", "A half circle. Its straight edge, the diameter, is labeled 4 ft.")}`,
    unit: "feet",
    answer: "10.28",
    tolerance: 0.05,
    explanation: md`The curved edge is half the circumference: \(3.14 \times 4 \div 2 = 6.28\) feet. Add the straight edge: \(6.28 + 4 = 10.28\) feet.`,
  },
  {
    type: "mc",
    prompt: md`A circle has a circumference of \(40\pi\) meters. A slice of the circle has a 72° angle at the center. How long is the curved edge of the slice, in terms of \(\pi\)?`,
    choices: [md`\(40\pi\) meters`, md`\(32\pi\) meters`, md`\(16\pi\) meters`, md`\(8\pi\) meters`],
    answer: "D",
    explanation: md`The slice is \(\tfrac{72}{360} = \tfrac15\) of the circle: \(40\pi \div 5 = 8\pi\) meters.`,
    distractorNotes: {
      A: md`This is the whole circumference. The slice has only \(\tfrac15\) of it.`,
      B: md`This is the curved edge of the **rest** of the circle.`,
      C: md`This divides 72 by 180 to get \(\tfrac25\). A full turn is 360°.`,
    },
  },
  {
    type: "numeric",
    prompt: md`A slice has \(\tfrac{1}{3}\) of the area of a circle. The circumference of the circle is 60 centimeters. How long is the curved edge of the slice, in centimeters?`,
    unit: "centimeters",
    answer: "20",
    explanation: md`The same fraction works for the area and the curved edge: \(\tfrac13 \times 60 = 20\) centimeters.`,
  },
];
