import type { LessonQuestion } from "../../engine/types";
import { md } from "../helpers";
import { rays } from "./figures";

/** Easy questions for passing each Unit 14 lesson, separate from the authored problems. */

export const adjacent: LessonQuestion[] = [
  {
    type: "mc",
    prompt: md`Which is a name for the angle marked with an arc?

${rays({ rays: { A: 0, B: 60, C: 130 }, angles: [["B", "C"]], alt: "Rays PA, PB and PC start at P, with PB in the middle. An arc is drawn from ray PB to ray PC." })}`,
    choices: [md`\(\angle APB\)`, md`\(\angle APC\)`, md`\(\angle BPC\)`, md`\(\angle PBC\)`],
    answer: "C",
    explanation: md`The arc goes from ray PB to ray PC. The vertex P goes in the middle of the name: \(\angle BPC\).`,
    distractorNotes: {
      A: md`This is the angle next to the marked one, from ray PA to ray PB.`,
      B: md`This is the big angle, from ray PA all the way to ray PC.`,
      D: md`The middle letter names the vertex. The vertex is P, not B.`,
    },
  },
  {
    type: "numeric",
    prompt: md`The measure of \(\angle WZY\) is 110°. What is the measure of \(\angle XZY\), in degrees?

${rays({ vertex: "Z", rays: { W: 150, X: 112, Y: 40 }, angles: [["W", "X", "38°"], ["X", "Y", "?"]], alt: "Rays ZW, ZX and ZY start at Z, with ZX in the middle. Angle WZX is 38°. Angle XZY is marked with a question mark." })}`,
    unit: "degrees",
    answer: "72",
    explanation: md`The two smaller angles add up to 110°. Subtract the part you know: \(110 - 38 = 72\) degrees.`,
  },
  {
    type: "mc",
    prompt: md`Which two angles are ***adjacent***?

${rays({ rays: { A: 0, B: 45, C: 95, D: 150 }, alt: "Four rays start at P. In order, they are PA, PB, PC and PD." })}`,
    choices: [
      md`\(\angle APB\) and \(\angle APC\)`,
      md`\(\angle APB\) and \(\angle BPC\)`,
      md`\(\angle APB\) and \(\angle CPD\)`,
      md`\(\angle APC\) and \(\angle BPD\)`,
    ],
    answer: "B",
    explanation: md`\(\angle APB\) and \(\angle BPC\) are side by side. They share side PB, and they don't overlap.`,
    distractorNotes: {
      A: md`These share side PA, but they overlap. \(\angle APB\) is inside \(\angle APC\).`,
      C: md`These have the same vertex, but they don't share a side. \(\angle BPC\) is between them.`,
      D: md`These overlap: \(\angle BPC\) is part of both.`,
    },
  },
  {
    type: "numeric",
    prompt: md`The measure of \(\angle LMN\) is 84°. Ray MQ cuts it into two ***equal*** angles. What is the measure of \(\angle LMQ\), in degrees?

${rays({ vertex: "M", rays: { L: 0, Q: 42, N: 84 }, angles: [["L", "Q"], ["Q", "N"]], alt: "Rays ML, MQ and MN start at M, with MQ in the middle." })}`,
    unit: "degrees",
    answer: "42",
    explanation: md`The two equal angles add up to 84°, so each one is \(84 \div 2 = 42\) degrees.`,
  },
];

export const totals: LessonQuestion[] = [
  {
    type: "mc",
    prompt: md`\(\angle M\) and \(\angle N\) are ***supplementary*** angles. The measure of \(\angle M\) is 75°. What is the measure of \(\angle N\)?`,
    choices: [md`15°`, md`75°`, md`105°`, md`115°`],
    answer: "C",
    explanation: md`Supplementary angles add up to 180°: \(180 - 75 = 105\).`,
    distractorNotes: {
      A: md`This is \(90 - 75\), which is the **complement**. Supplementary angles add up to 180°.`,
      B: md`Supplementary angles add up to 180°. They don't have to be equal.`,
      D: md`This is a subtraction slip. Check it: \(75 + 115 = 190\), not 180.`,
    },
  },
  {
    type: "numeric",
    prompt: md`Points C, D, and F lie on the same line. What is the value of \(y\)?

${rays({ vertex: "D", rays: { F: 0, E: 38, C: 180 }, lines: [["C", "F"]], angles: [["C", "E", "142°"], ["E", "F", "y°"]], alt: "Ray DE starts at point D on line CF. Angle CDE is 142° and angle EDF is y°." })}`,
    answer: "38",
    explanation: md`The two angles make a straight line, so they add up to 180°: \(y = 180 - 142 = 38\).`,
  },
  {
    type: "mc",
    prompt: md`Which two angle measures are ***complementary***?`,
    choices: [md`40° and 50°`, md`45° and 55°`, md`60° and 120°`, md`75° and 75°`],
    answer: "A",
    explanation: md`Complementary angles add up to 90°, and \(40 + 50 = 90\).`,
    distractorNotes: {
      B: md`These add up to 100°, not 90°.`,
      C: md`These add up to 180°, so they are **supplementary**.`,
      D: md`These are equal, but complementary angles have to add up to 90°.`,
    },
  },
  {
    type: "numeric",
    prompt: md`Three angles make a straight line, as shown. What is the value of \(x\)?

${rays({ noNames: true, rays: { A: 0, B: 50, C: 110, D: 180 }, lines: [["A", "D"]], angles: [["A", "B", "50°"], ["B", "C", "x°"], ["C", "D", "70°"]], alt: "Two rays start at the same point on a straight line and make three angles above the line. In order, the angles are 50°, x° and 70°." })}`,
    answer: "60",
    explanation: md`All three angles add up to 180°. \(50 + 70 = 120\), so \(x = 180 - 120 = 60\).`,
  },
];

export const vertical: LessonQuestion[] = [
  {
    type: "numeric",
    prompt: md`Two lines cross, as shown. What is the value of \(b\)?

${rays({ noNames: true, rays: { A: 170, C: 57, B: 350, D: 237 }, lines: [["A", "B"], ["C", "D"]], angles: [["A", "C", "113°"], ["C", "B", "b°"]], alt: "Two lines cross. One angle is 113°, and the angle next to it is b°." })}`,
    answer: "67",
    explanation: md`These angles are side by side on a straight line, so they are supplementary: \(b = 180 - 113 = 67\).`,
  },
  {
    type: "mc",
    prompt: md`Lines QR and ST intersect at point V. Which angle is vertical to \(\angle QVT\)?

${rays({ vertex: "V", rays: { R: 15, S: 75, Q: 195, T: 255 }, lines: [["Q", "R"], ["S", "T"]], angles: [["Q", "T"]], alt: "Lines QR and ST cross at V. Going around V, the points are R, S, Q and T. Angle QVT is marked with an arc." })}`,
    choices: [md`\(\angle QVR\)`, md`\(\angle QVS\)`, md`\(\angle RVS\)`, md`\(\angle RVT\)`],
    answer: "C",
    explanation: md`Follow both sides through V. Side VQ continues to R, and side VT continues to S. The angle across from \(\angle QVT\) is \(\angle RVS\).`,
    distractorNotes: {
      A: md`Q, V, and R are on one straight line. Vertical angles are across from each other where two lines cross.`,
      B: md`This angle is next to \(\angle QVT\). They share side VQ.`,
      D: md`This angle is next to \(\angle QVT\). They share side VT.`,
    },
  },
  {
    type: "mc",
    prompt: md`Two lines cross and make four angles. One of the angles measures 40°. What are the measures of the other three angles?`,
    choices: [md`40°, 40°, and 40°`, md`40°, 50°, and 50°`, md`40°, 140°, and 140°`, md`140°, 140°, and 140°`],
    answer: "C",
    explanation: md`The vertical angle is also 40°. Each angle next to it is \(180 - 40 = 140\) degrees. Check: \(40 + 140 + 40 + 140 = 360\). ✓`,
    distractorNotes: {
      A: md`Only the angle **across** from the 40° angle is equal to it.`,
      B: md`This uses \(90 - 40\). Side-by-side angles here make a straight line, which is 180°.`,
      D: md`The angle across from the 40° angle is also 40°.`,
    },
  },
  {
    type: "numeric",
    prompt: md`Three lines cross at one point, as shown. What is the value of \(w\)?

${rays({ noNames: true, rays: { A: 0, B: 52, C: 123, D: 180, E: 232, F: 303 }, lines: [["A", "D"], ["B", "E"], ["C", "F"]], angles: [["A", "B", "52°"], ["B", "C", "71°"], ["E", "F", "w°"]], alt: "Three lines cross at one point and make six angles. Two neighboring angles are 52° and 71°. The angle directly across from the 71° angle is w°." })}`,
    answer: "71",
    explanation: md`The sides of the 71° angle continue through the point to make the angle marked w°. They are vertical angles, so \(w = 71\).`,
  },
];

export const equations: LessonQuestion[] = [
  {
    type: "mc",
    prompt: md`\(\angle APC\) is a right angle. Which equation can be used to find the value of \(x\)?

${rays({ rays: { A: 0, B: 40, C: 90 }, right: [["A", "C"]], angles: [["A", "B", "40°"], ["B", "C", "(x + 12)°"]], size: 290, alt: "Ray PB is inside right angle APC. Angle APB is 40° and angle BPC is labeled (x + 12)°." })}`,
    choices: [md`\(x + 12 = 40\)`, md`\((x + 12) - 40 = 90\)`, md`\((x + 12) + 40 = 90\)`, md`\((x + 12) + 40 = 180\)`],
    answer: "C",
    explanation: md`The angles make a right angle, so they are complementary. Their sum is 90°: \((x + 12) + 40 = 90\).`,
    distractorNotes: {
      A: md`This makes the angles equal. That's the rule for vertical angles, but these are side by side.`,
      B: md`The angles fit together to make the right angle, so **add** them.`,
      D: md`180° is for a straight line. The square marks a right angle, 90°.`,
    },
  },
  {
    type: "numeric",
    prompt: md`The two angles shown make a straight line. What is the value of \(x\)?

${rays({ noNames: true, rays: { A: 0, B: 100, C: 180 }, lines: [["A", "C"]], angles: [["A", "B", "(5x)°"], ["B", "C", "80°"]], alt: "A ray starts at a point on a straight line. The two angles it makes are labeled (5x)° and 80°." })}`,
    answer: "20",
    explanation: md`The angles add up to 180°: \(5x + 80 = 180\). Subtract 80: \(5x = 100\). Divide by 5: \(x = 20\).`,
  },
  {
    type: "numeric",
    prompt: md`Two lines cross, as shown. What is the value of \(x\)?

${rays({ noNames: true, rays: { A: 0, C: 70, B: 180, D: 250 }, lines: [["A", "B"], ["C", "D"]], angles: [["A", "C", "(x + 35)°"], ["B", "D", "(2x)°"]], alt: "Two lines cross. One angle is labeled (x + 35)°, and the angle across from it is labeled (2x)°." })}`,
    answer: "35",
    explanation: md`Vertical angles are equal: \(x + 35 = 2x\). Subtract \(x\) from both sides: \(35 = x\). Check: \(35 + 35 = 70\) and \(2(35) = 70\). ✓`,
  },
  {
    type: "mc",
    prompt: md`Two ***complementary*** angles measure \((4x)^\circ\) and \((5x)^\circ\). What is the value of \(x\)?`,
    choices: [md`10`, md`18`, md`20`, md`90`],
    answer: "A",
    explanation: md`The angles add up to 90°: \(4x + 5x = 90\), so \(9x = 90\) and \(x = 10\).`,
    distractorNotes: {
      B: md`This uses only one of the angles: \(5x = 90\). Add both angles first.`,
      C: md`This uses 180°. Complementary angles add up to 90°.`,
      D: md`This solves \(5x - 4x = 90\). The two angles are **added**, not subtracted.`,
    },
  },
];

export const measures: LessonQuestion[] = [
  {
    type: "numeric",
    prompt: md`The measure of \(\angle K\) is \((3x - 5)^\circ\). If \(x = 22\), what is the measure of \(\angle K\), in degrees?`,
    unit: "degrees",
    answer: "61",
    explanation: md`Put 22 in for \(x\): \(3(22) - 5 = 66 - 5 = 61\) degrees.`,
  },
  {
    type: "mc",
    prompt: md`The measure of an angle is 12° more than the measure of its complement. Let \(x\) be the measure of the ***complement***, in degrees. Which equation can be used to find \(x\)?`,
    choices: [md`\(x + 12 = 90\)`, md`\(x + 12x = 90\)`, md`\(x + (x + 12) = 90\)`, md`\(x + (x + 12) = 180\)`],
    answer: "C",
    explanation: md`The complement is \(x\), and the angle is \(x + 12\). Together they make 90°: \(x + (x + 12) = 90\).`,
    distractorNotes: {
      A: md`\(x + 12\) is only one of the angles. The **sum** of both angles is 90°.`,
      B: md`\(12x\) means 12 **times** the complement. "12° more than" means \(x + 12\).`,
      D: md`180° is for supplementary angles. Complementary angles add up to 90°.`,
    },
  },
  {
    type: "numeric",
    prompt: md`An angle is 8 times as large as its ***supplement***. What is the measure of the supplement, in degrees?`,
    unit: "degrees",
    answer: "20",
    explanation: md`Let the supplement be \(x\). The angle is \(8x\), so \(x + 8x = 180\). Then \(9x = 180\) and \(x = 20\). The supplement is 20°.`,
  },
  {
    type: "numeric",
    prompt: md`Lines AB and CD intersect at point P. \(\angle BPE\) is a right angle. What is the measure of \(\angle APD\), in degrees?

${rays({ rays: { B: 0, C: 55, E: 90, A: 180, D: 235 }, lines: [["A", "B"], ["C", "D"]], right: [["B", "E"]], angles: [["C", "E", "35°"], ["A", "D", "?"]], alt: "Lines AB and CD cross at P. Angle BPE is a right angle, and ray PC is inside it. Angle CPE is 35°. Angle APD, across from angle BPC, is marked with a question mark." })}`,
    unit: "degrees",
    answer: "55",
    explanation: md`\(\angle BPC\) and \(\angle CPE\) make a right angle, so \(\angle BPC\) is \(90 - 35 = 55\) degrees. \(\angle APD\) is vertical to \(\angle BPC\), so it is also 55°.`,
  },
];
