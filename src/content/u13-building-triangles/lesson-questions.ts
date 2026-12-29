import type { LessonQuestion } from "../../engine/types";
import { md } from "../helpers";
import { gap, swing, triangle } from "./figures";

/**
 * Questions for passing each Unit 13 lesson, one skill at a time. They are
 * separate from the authored problems, which are saved for quizzes and checks.
 */

export const sideSums: LessonQuestion[] = [
  {
    type: "mc",
    prompt: md`Can sides of 5 in., 4 in., and 11 in. form a triangle?

${gap(11, 5, 4, "in.")}`,
    choices: [
      md`Yes, because 5 + 11 is greater than 4.`,
      md`Yes, because all three lengths are different.`,
      md`No, because 5 + 4 is less than 11.`,
      md`No, because the longest side must be exactly 9 in.`,
    ],
    answer: "C",
    explanation: md`The two shorter sides add up to 5 + 4 = 9 inches. That's less than 11 inches, so they can't meet.`,
    distractorNotes: {
      A: md`A pair with the longest side in it always passes. Test the two ***shorter*** sides.`,
      B: md`Different lengths don't matter. The two shorter sides must add up to more than the longest.`,
      D: md`With a 9 in. side, the other two would lie flat on it. The longest side must be ***less*** than 9 in.`,
    },
  },
  {
    type: "numeric",
    prompt: md`Three sticks are 9 feet, 4 feet, and 7 feet long. To test whether they form a triangle, you compare the longest length with the sum of the two shorter lengths. What is that sum, in feet?`,
    answer: "11",
    unit: "feet",
    explanation: md`The longest is 9 feet. The two shorter lengths are 4 feet and 7 feet, and 4 + 7 = 11. Since 11 is greater than 9, the sticks do form a triangle.`,
  },
  {
    type: "mc",
    prompt: md`Which set of lengths will ***not*** form a triangle?`,
    choices: ["5 m, 5 m, 5 m", "4 m, 8 m, 12 m", "3 m, 8 m, 8 m", "6 m, 7 m, 12 m"],
    answer: "B",
    explanation: md`4 + 8 = 12, which only equals the longest side. The sum must be greater, so these don't form a triangle.`,
    distractorNotes: {
      A: md`5 + 5 = 10 is greater than 5. Three equal sides do form a triangle.`,
      C: md`3 + 8 = 11 is greater than 8. Two equal sides are fine.`,
      D: md`6 + 7 = 13 is greater than 12. It's close, but it works.`,
    },
  },
];

export const thirdSides: LessonQuestion[] = [
  {
    type: "numeric",
    prompt: md`Two sides of a triangle are 7 meters and 9 meters long. The third side must be shorter than how many meters?`,
    answer: "16",
    unit: "meters",
    explanation: md`The third side must be shorter than the sum of the other two: 7 + 9 = 16 meters.`,
  },
  {
    type: "mc",
    prompt: md`Two sides of a triangle are 3 ft and 8 ft long. Which could be the length of the third side?`,
    choices: ["5 ft", "7 ft", "11 ft", "12 ft"],
    answer: "B",
    explanation: md`The third side must be greater than 8 − 3 = 5 ft and less than 8 + 3 = 11 ft. Only 7 ft is between them.`,
    distractorNotes: {
      A: md`5 ft is exactly the difference, so the sides would lie flat: 3 + 5 = 8.`,
      C: md`11 ft is exactly the sum, so the sides would lie flat: 3 + 8 = 11.`,
      D: md`12 ft is too long. The other two sides cover only 3 + 8 = 11 ft.`,
    },
  },
  {
    type: "mc",
    prompt: md`Two sides of a triangle are 4 cm and 10 cm long. Which inequality shows all the possible lengths, \(x\), in centimeters, of the third side?`,
    choices: [md`\(4 < x < 10\)`, md`\(4 < x < 14\)`, md`\(6 < x < 10\)`, md`\(6 < x < 14\)`],
    answer: "D",
    explanation: md`The difference is 10 − 4 = 6 and the sum is 10 + 4 = 14. The third side is between them: \(6 < x < 14\).`,
    distractorNotes: {
      A: md`These are the two sides you were given. Use their difference and their sum.`,
      B: md`The sum is right, but the lower end is the ***difference***, 10 − 4 = 6.`,
      C: md`The difference is right, but the upper end is the ***sum***, 10 + 4 = 14. The third side can be the longest.`,
    },
  },
  {
    type: "numeric",
    prompt: md`Two sides of a triangle are 5 inches and 12 inches long. The third side is a whole number of inches. What is the greatest possible length of the third side, in inches?`,
    answer: "16",
    unit: "inches",
    explanation: md`The third side must be less than 5 + 12 = 17 inches. The greatest whole number less than 17 is 16.`,
  },
];

export const angleSums: LessonQuestion[] = [
  {
    type: "mc",
    prompt: md`Which set of angle measures can form a triangle?`,
    choices: ["20°, 60°, 90°", "30°, 50°, 100°", "50°, 60°, 80°", "60°, 60°, 80°"],
    answer: "B",
    explanation: md`30° + 50° + 100° = 180°. The other sums are 170°, 190°, and 200°.`,
    distractorNotes: {
      A: md`20° + 60° + 90° = 170°, which is too small. The sum must be exactly 180°.`,
      C: md`50° + 60° + 80° = 190°, which is too big. The sum must be exactly 180°.`,
      D: md`60° + 60° + 80° = 200°, which is too big. The sum must be exactly 180°.`,
    },
  },
  {
    type: "numeric",
    prompt: md`A triangle has a right angle and a 28° angle. What is the measure of the third angle, in degrees?`,
    answer: "62",
    unit: "degrees",
    explanation: md`A right angle is 90°. 90° + 28° = 118°, and 180° − 118° = 62°.`,
  },
  {
    type: "mc",
    prompt: md`Can a triangle have two angles of 90°?`,
    choices: [
      md`Yes, if the third angle is also 90°.`,
      md`Yes, because 90° + 90° = 180°.`,
      md`No, because nothing is left for the third angle.`,
      md`No, because a triangle can't have any 90° angle.`,
    ],
    answer: "C",
    explanation: md`90° + 90° = 180° already. That leaves 0° for the third angle, so the triangle can't close.`,
    distractorNotes: {
      A: md`Three 90° angles add up to 270°, not 180°.`,
      B: md`***Three*** angles must add up to 180°. Here two of them use it all up.`,
      D: md`A right triangle has one 90° angle. It just can't have two.`,
    },
  },
];

const four = ["none", "exactly one", "exactly two", "more than two"];

export const howMany: LessonQuestion[] = [
  {
    type: "mc",
    prompt: md`Side AB is 6 cm long, side AC is 4 cm long, and the angle between them is 70°. How many different triangles can be made?

${triangle({ alt: "A 6 cm side AB and a 4 cm side AC meet at a 70° angle at A. The side from B to C is dashed.", bottom: 6, left: 4, leftAngle: 70, names: ["A", "B", "C"], sides: { bottom: "6 cm", left: "4 cm" }, angles: ["70°"], dashedRight: true, size: 170 })}`,
    choices: four,
    answer: "B",
    explanation: md`Two sides and the angle ***between*** them fix the triangle. Only one segment joins B to C, so there is exactly one.`,
    distractorNotes: {
      A: md`No rule is broken. Joining B to C closes the triangle.`,
      C: md`Flipping the triangle over doesn't make a different one.`,
      D: md`That happens when you know only angles. Here the sides set the size.`,
    },
  },
  {
    type: "mc",
    prompt: md`How many different triangles have sides of 2 ft, 5 ft, and 8 ft?`,
    choices: four,
    answer: "A",
    explanation: md`2 + 5 = 7, which is less than 8. The two shorter sides can't meet, so there is no triangle.`,
    distractorNotes: {
      B: md`Three sides make exactly one triangle only if they pass the side test. Here 2 + 5 is less than 8.`,
      C: md`Three sides never make two different triangles, and these don't make any: 2 + 5 is less than 8.`,
      D: md`Three ***angles*** can make many triangles. These are sides, and 2 + 5 is less than 8.`,
    },
  },
  {
    type: "mc",
    prompt: md`Which set of measurements makes ***more than one*** triangle?`,
    choices: [
      md`sides of 3 cm, 3 cm, and 5 cm`,
      md`sides of 3 cm, 4 cm, and 9 cm`,
      md`angles of 20°, 70°, and 80°`,
      md`angles of 25°, 65°, and 90°`,
    ],
    answer: "D",
    explanation: md`25° + 65° + 90° = 180°, so a triangle is possible. With no side length, it can be any size.`,
    distractorNotes: {
      A: md`3 + 3 is greater than 5, so these sides make a triangle. Three side lengths make exactly one.`,
      B: md`3 + 4 is less than 9, so these sides make no triangle.`,
      C: md`20° + 70° + 80° = 170°, not 180°, so these angles make no triangle.`,
    },
  },
];

const setup = (names: readonly [string, string]) =>
  swing({
    alt: `A 30° angle at ${names[0]} with side ${names[0]}${names[1]} 14 cm long. A dashed line from ${names[1]} meets the ray at a right angle and is 7 cm long.`,
    angle: 30, side: 14, sideLabel: "14 cm", reach: "7 cm", names,
  });

export const swings: LessonQuestion[] = [
  {
    type: "mc",
    prompt: md`Side MN is 14 cm long, and the angle at M is 30°. The shortest distance from N to the ray is 7 cm. Point P will be on the ray. If side NP is 9 cm long, how many different triangles can be made?

${setup(["M", "N"])}`,
    choices: four,
    answer: "C",
    explanation: md`9 cm is longer than the closest distance, 7 cm, but shorter than MN, 14 cm. So side NP lands on the ray in two places.`,
    distractorNotes: {
      A: md`9 cm is longer than 7 cm, so the side does reach the ray.`,
      B: md`The 30° angle isn't between MN and NP, so there can be more than one. Swing the 9 cm side both ways.`,
      D: md`A swinging side can land on the ray two times at most.`,
    },
  },
  {
    type: "numeric",
    prompt: md`Side RS is 14 cm long, and the angle at R is 30°. The shortest distance from S to the ray is 7 cm. Point T will be on the ray. Only one length for side ST that is ***shorter*** than RS makes exactly one triangle. What is that length, in centimeters?

${setup(["R", "S"])}`,
    answer: "7",
    unit: "centimeters",
    explanation: md`A side longer than 7 cm but shorter than 14 cm lands in two places. A side shorter than 7 cm doesn't reach. Only a side of exactly 7 cm touches the ray once, so it makes exactly one triangle.`,
  },
  {
    type: "mc",
    prompt: md`Triangle ABC has sides AB and AC. Which angle is ***between*** these two sides?`,
    choices: ["angle A", "angle B", "angle C", "none of the angles"],
    answer: "A",
    explanation: md`Sides AB and AC share point A, so they meet at angle A.`,
    distractorNotes: {
      B: md`Angle B is where AB meets BC. AC doesn't touch B.`,
      C: md`Angle C is where AC meets BC. AB doesn't touch C.`,
      D: md`Any two sides of a triangle meet at a corner. Look for the letter they share.`,
    },
  },
  {
    type: "mc",
    prompt: md`Angle A is 100° and side AC is 6 cm long. Point B will be on the ray. Which length for side BC makes a triangle?

${swing({ alt: "A 100° angle at A. Side AC is 6 cm long. A ray goes from A to the right.", angle: 100, side: 6, sideLabel: "6 cm", size: 180 })}`,
    choices: ["3 cm", "5 cm", "6 cm", "9 cm"],
    answer: "D",
    explanation: md`The angle is wider than 90°, so the closest point of the ray to C is A, 6 cm away. BC must be longer than 6 cm to land on the ray past A.`,
    distractorNotes: {
      A: md`3 cm can't reach the ray. Its closest point, A, is 6 cm from C.`,
      B: md`5 cm can't reach the ray. Its closest point, A, is 6 cm from C.`,
      C: md`6 cm reaches only A itself. That's side AC again, not a triangle.`,
    },
  },
];
