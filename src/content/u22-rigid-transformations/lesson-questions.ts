import type { LessonQuestion } from "../../engine/types";
import { fig } from "../../visuals/figure";
import { md } from "../helpers";
import { grid, pair } from "./shapes";

/**
 * Questions for passing each Unit 22 lesson, one skill at a time. They are
 * separate from the authored problems, which are saved for quizzes and checks.
 */

export const translations: LessonQuestion[] = [
  {
    type: "numeric",
    prompt: md`Triangle ABC and its image after a translation are shown.

${pair("triangle", "ABC", [[-6, 2], [-3, 2], [-6, 6]], [[2, 2], [5, 2], [2, 6]])}

How many units to the right was the triangle translated?`,
    unit: "units",
    answer: "8",
    explanation: md`Pick one corner and count. \(A\) is at \((\ng 6, 2)\) and \(A'\) is at \((2, 2)\). From \(\ng 6\) to 2 is 8 units.`,
  },
  {
    type: "mc",
    prompt: md`Which rule describes a translation 6 units left and 2 units up?`,
    choices: [
      md`\((x, y) \to (x - 6, y - 2)\)`,
      md`\((x, y) \to (x - 6, y + 2)\)`,
      md`\((x, y) \to (x + 2, y - 6)\)`,
      md`\((x, y) \to (x + 6, y - 2)\)`,
    ],
    answer: "B",
    explanation: md`Left subtracts from \(x\), so \(x\) becomes \(x - 6\). Up adds to \(y\), so \(y\) becomes \(y + 2\).`,
    distractorNotes: {
      A: md`This moves 2 units **down**. Up adds to \(y\).`,
      C: md`This switches the two numbers. Left and right go with \(x\).`,
      D: md`This moves right and down, the opposite way both times.`,
    },
  },
  {
    type: "numeric",
    prompt: md`Point \(H(5, \ng 1)\) is translated 3 units down. What is the ***y***-coordinate of \(H'\)?`,
    answer: "-4",
    explanation: md`Down subtracts from \(y\): \(\ng 1 - 3 = \ng 4\).`,
  },
];

export const reflections: LessonQuestion[] = [
  {
    type: "numeric",
    prompt: md`Point \(R(\ng 8, 5)\) is reflected across the y-axis. What is the ***x***-coordinate of \(R'\)?`,
    answer: "8",
    explanation: md`A reflection across the y-axis changes \(x\) to its opposite. The opposite of \(\ng 8\) is 8.`,
  },
  {
    type: "mc",
    prompt: md`Triangle DEF and its image are shown.

${pair("triangle", "DEF", [[3, 3], [7, 3], [3, 6]], [[3, -3], [7, -3], [3, -6]])}

Which transformation maps triangle DEF onto its image?`,
    choices: ["reflection across the x-axis", "reflection across the y-axis", "translation 6 units down", "translation 9 units down"],
    answer: "A",
    explanation: md`The triangle flips over the x-axis like a mirror image. Every \(x\) stays the same, and every \(y\) changes to its opposite.`,
    distractorNotes: {
      B: md`That would put the image on the left side of the grid.`,
      C: md`This works for \(D\), but \(F\) would land at \((3, 0)\). The triangle is upside down, so it was flipped, not slid.`,
      D: md`The two triangles would then point the same way. This one is upside down.`,
    },
  },
  {
    type: "numeric",
    prompt: md`A segment is 12 units long. It is reflected across the x-axis. How long is its image, in units?`,
    unit: "units",
    answer: "12",
    explanation: md`A reflection never changes lengths. The image is also 12 units long.`,
  },
];

export const rotations: LessonQuestion[] = [
  {
    type: "mc",
    prompt: md`Triangle PQR is in the top right part of the grid.

${grid([{ name: "triangle", points: [[3, 3], [6, 3], [3, 7]], labels: ["P", "Q", "R"] }])}

The triangle is rotated 90° clockwise about the origin. Where is the image?`,
    choices: ["top left", "top right", "bottom left", "bottom right"],
    answer: "D",
    explanation: md`Clockwise is the way a clock's hands turn. A quarter turn from the top right goes to the bottom right.`,
    distractorNotes: {
      A: md`That is a 90° **counterclockwise** turn.`,
      B: md`It would take a full 360° turn to come back here.`,
      C: md`That is a 180° turn, twice as far.`,
    },
  },
  {
    type: "numeric",
    prompt: md`Point \(K(2, 9)\) is rotated 180° about the origin. What is the ***y***-coordinate of \(K'\)?`,
    answer: "-9",
    explanation: md`A 180° rotation changes both signs: \((2, 9) \to (\ng 2, \ng 9)\).`,
  },
  {
    type: "mc",
    prompt: md`Which rotation about the origin ends in the same place as a 270° clockwise rotation?`,
    choices: ["90° clockwise", "90° counterclockwise", "180° clockwise", "270° counterclockwise"],
    answer: "B",
    explanation: md`A full turn is 360°. Going 270° clockwise leaves \(360 - 270 = 90\) degrees to go, so it matches 90° the other way.`,
    distractorNotes: {
      A: md`The amount is right, but it has to turn the **other** way.`,
      C: md`180° is only two quarter turns. 270° is three.`,
      D: md`This turns the same amount the other way. It ends in the same place as 90° **clockwise**.`,
    },
  },
];

export const sequences: LessonQuestion[] = [
  {
    type: "mc",
    prompt: md`Point \(B(1, 4)\) is translated 5 units right and then reflected across the x-axis. What are the coordinates of its final image?`,
    choices: [md`\((\ng 6, 4)\)`, md`\((\ng 4, \ng 4)\)`, md`\((6, \ng 4)\)`, md`\((6, 4)\)`],
    answer: "C",
    explanation: md`Translate first: \((1, 4) \to (6, 4)\). Then reflect across the x-axis: \((6, 4) \to (6, \ng 4)\).`,
    distractorNotes: {
      A: md`This reflects across the y-axis instead of the x-axis.`,
      B: md`This moves 5 units **left** before reflecting.`,
      D: md`This stops after the translation.`,
    },
  },
  {
    type: "numeric",
    prompt: md`Point \(T(\ng 3, 7)\) is reflected across the y-axis and then translated 4 units right. What is the ***x***-coordinate of its final image?`,
    answer: "7",
    explanation: md`The reflection changes \(\ng 3\) to 3. Then moving 4 units right gives \(3 + 4 = 7\).`,
  },
  {
    type: "mc",
    prompt: md`A figure is translated 6 units left and then reflected across the x-axis. Which sequence takes the image back to where it started?`,
    choices: [
      "Reflect across the x-axis, then translate 6 units left.",
      "Reflect across the x-axis, then translate 6 units right.",
      "Reflect across the y-axis, then translate 6 units right.",
      "Rotate 180° about the origin, then translate 6 units right.",
    ],
    answer: "B",
    explanation: md`Undo the last move first. Reflecting across the x-axis again undoes the reflection. Then 6 units right undoes 6 units left.`,
    distractorNotes: {
      A: md`Going left again moves farther away. The opposite of left is right.`,
      C: md`To undo a reflection, reflect across the **same** axis.`,
      D: md`A 180° rotation doesn't undo a reflection. Reflect again instead.`,
    },
  },
];

export const congruence: LessonQuestion[] = [
  {
    type: "mc",
    prompt: md`\(\triangle ABC \cong \triangle XYZ\). Which angle matches angle \(B\)?`,
    choices: [md`angle \(A\)`, md`angle \(X\)`, md`angle \(Y\)`, md`angle \(Z\)`],
    answer: "C",
    explanation: md`The letters match in order. \(B\) is second in ABC, and \(Y\) is second in XYZ.`,
    distractorNotes: {
      A: md`Angle \(A\) is in the same triangle as angle \(B\). Look in triangle XYZ.`,
      B: md`\(X\) is first, so it matches \(A\).`,
      D: md`\(Z\) is third, so it matches \(C\).`,
    },
  },
  {
    type: "numeric",
    prompt: md`A rotation followed by a translation maps triangle ABC onto triangle DEF. \(A\) goes to \(D\), \(B\) goes to \(E\), and \(C\) goes to \(F\).

${fig({
  kind: "geometry",
  alt: "Triangle ABC, with AB = 8 in, BC = 6 in and AC = 5 in, and triangle DEF, which is turned. No lengths are marked on DEF.",
  points: { A: [0, 0], B: [8, 0], C: [3.3125, 3.7453], D: [18, 0], E: [18, 8], F: [14.2547, 3.3125] },
  polygons: [{ points: ["A", "B", "C"] }, { points: ["D", "E", "F"] }],
  names: { A: "sw", B: "se", C: "n", D: "s", E: "n", F: "w" },
  segments: [
    { from: "A", to: "B", label: "8 in", side: "right" },
    { from: "B", to: "C", label: "6 in", side: "right" },
    { from: "A", to: "C", label: "5 in", side: "left" },
  ],
})}

What is the length of \(\overline{EF}\), in inches?`,
    unit: "inches",
    answer: "6",
    explanation: md`\(B\) goes to \(E\) and \(C\) goes to \(F\), so \(\overline{EF}\) matches \(\overline{BC}\). \(EF = BC = 6\) inches.`,
  },
  {
    type: "mc",
    prompt: md`Which of these is enough to show that two figures are congruent?`,
    choices: [
      "They have the same area.",
      "They have the same number of sides.",
      "They point the same way.",
      "A reflection maps one onto the other.",
    ],
    answer: "D",
    explanation: md`Figures are congruent when translations, reflections and rotations can map one exactly onto the other. One reflection is enough.`,
    distractorNotes: {
      A: md`A 2 by 6 rectangle and a 3 by 4 rectangle have the same area, but they don't match.`,
      B: md`A tiny triangle and a huge triangle both have three sides.`,
      C: md`Two figures can point the same way and still be different sizes.`,
    },
  },
];
