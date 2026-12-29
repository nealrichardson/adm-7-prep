import type { Problem } from "../../engine/types";
import { fig } from "../../visuals/figure";
import { md } from "../helpers";
import { rays } from "./figures";

/** NC.7.G.5: use angle relationships to write and solve equations. */
export const problems: Problem[] = [
  {
    id: "7.G.5-01",
    standard: "NC.7.G.5",
    type: "mc",
    calculator: false,
    difficulty: 1,
    prompt: md`\(\angle JKM\) is a right angle. What is the value of \(x\)?

${rays({ vertex: "K", rays: { J: 90, L: 62, M: 0 }, right: [["J", "M"]], angles: [["J", "L", "28°"], ["L", "M", "x°"]], alt: "Ray KL is inside right angle JKM. Angle JKL is 28° and angle LKM is x°." })}`,
    choices: [md`28`, md`62`, md`72`, md`152`],
    answer: "B",
    explanation: md`The two angles make a right angle, so they are complementary: \(x = 90 - 28 = 62\).`,
    distractorNotes: {
      A: md`This makes the two angles equal. They have to add up to 90°, and \(28 + 28\) is only 56.`,
      C: md`This is a subtraction slip. Check it: \(28 + 72 = 100\), not 90.`,
      D: md`This is \(180 - 28\). The square marks a **right** angle, 90°.`,
    },
  },
  {
    id: "7.G.5-02",
    standard: "NC.7.G.5",
    type: "numeric",
    calculator: false,
    difficulty: 1,
    prompt: md`Points E, F, and H lie on the same line. What is the value of \(y\)?

${rays({ vertex: "F", rays: { H: 0, G: 117, E: 180 }, lines: [["E", "H"]], angles: [["H", "G", "117°"], ["G", "E", "y°"]], alt: "Ray FG starts at point F on line EH. Angle GFH is 117° and angle EFG is y°." })}`,
    answer: "63",
    explanation: md`The two angles make a straight line, so they are supplementary: \(y = 180 - 117 = 63\).`,
  },
  {
    id: "7.G.5-03",
    standard: "NC.7.G.5",
    type: "mc",
    calculator: false,
    difficulty: 1,
    prompt: md`Lines AB, CD, and EF intersect at point P. Which angle is vertical to \(\angle CPE\)?

${rays({ rays: { A: 180, C: 130, E: 75, B: 0, D: 310, F: 255 }, lines: [["A", "B"], ["C", "D"], ["E", "F"]], alt: "Lines AB, CD and EF cross at P. Going clockwise around P, the points are A, C, E, B, D and F." })}`,
    choices: [md`\(\angle APC\)`, md`\(\angle APF\)`, md`\(\angle BPE\)`, md`\(\angle DPF\)`],
    answer: "D",
    explanation: md`Follow both sides of \(\angle CPE\) through P. Side PC continues to D, and side PE continues to F. The vertical angle is \(\angle DPF\).`,
    distractorNotes: {
      A: md`This angle is next to \(\angle CPE\). They share side PC.`,
      B: md`This angle is across from \(\angle BPE\), not \(\angle CPE\).`,
      C: md`This angle is next to \(\angle CPE\). They share side PE.`,
    },
  },
  {
    id: "7.G.5-04",
    standard: "NC.7.G.5",
    type: "mc",
    calculator: false,
    difficulty: 1,
    prompt: md`Lines QS and RT intersect at point W. Which equation can be used to find the value of \(x\)?

${rays({ vertex: "W", rays: { S: 0, R: 62, Q: 180, T: 242 }, lines: [["Q", "S"], ["R", "T"]], angles: [["S", "R", "62°"], ["Q", "T", "(5x − 8)°"]], size: 290, alt: "Lines QS and RT cross at W. Angle RWS is 62°. Angle QWT, across from it, is labeled (5x − 8)°." })}`,
    choices: [md`\(5x - 8 = 62\)`, md`\(5x = 62 - 8\)`, md`\((5x - 8) + 62 = 90\)`, md`\((5x - 8) + 62 = 180\)`],
    answer: "A",
    explanation: md`The two marked angles are across from each other, so they are vertical angles. Vertical angles are equal: \(5x - 8 = 62\).`,
    distractorNotes: {
      B: md`This starts with the right idea, but the 8 moved the wrong way. To undo "minus 8," **add** 8 to both sides: \(5x = 62 + 8\).`,
      C: md`This is the rule for complementary angles. These angles don't make a right angle.`,
      D: md`This is the rule for angles side by side on a line. These are **across** from each other.`,
    },
  },
  {
    id: "7.G.5-05",
    standard: "NC.7.G.5",
    type: "numeric",
    calculator: true,
    difficulty: 1,
    prompt: md`The measure of \(\angle ABD\) is 125.3°. What is the measure of \(\angle CBD\), in degrees?

${rays({ vertex: "B", rays: { A: 150, C: 101.35, D: 24.7 }, angles: [["A", "C", "48.65°"], ["C", "D", "?"]], alt: "Rays BA, BC and BD start at B, with BC in the middle. Angle ABC is 48.65°. Angle CBD is marked with a question mark." })}`,
    unit: "degrees",
    answer: "76.65",
    explanation: md`\(\angle ABC\) and \(\angle CBD\) are adjacent and make \(\angle ABD\). Subtract the part you know: \(125.3 - 48.65 = 76.65\) degrees.`,
  },
  {
    id: "7.G.5-06",
    standard: "NC.7.G.5",
    type: "mc",
    calculator: false,
    difficulty: 1,
    prompt: md`\(\angle R\) and \(\angle S\) are supplementary angles. The measure of \(\angle R\) is 64.5°. What is the measure of \(\angle S\)?`,
    choices: [md`25.5°`, md`64.5°`, md`115.5°`, md`125.5°`],
    answer: "C",
    explanation: md`Supplementary angles add up to 180°: \(180 - 64.5 = 115.5\).`,
    distractorNotes: {
      A: md`This is \(90 - 64.5\), the **complement**. Supplementary angles add up to 180°.`,
      B: md`Supplementary angles add up to 180°. They are equal only when both are 90°.`,
      D: md`This is a subtraction slip. Check it: \(64.5 + 125.5 = 190\), not 180.`,
    },
  },
  {
    id: "7.G.5-07",
    standard: "NC.7.G.5",
    type: "numeric",
    calculator: false,
    difficulty: 2,
    prompt: md`\(\angle TUW\) is a right angle. What is the value of \(x\)?

${rays({ vertex: "U", rays: { W: 0, V: 51, T: 90 }, right: [["T", "W"]], angles: [["W", "V", "(3x)°"], ["V", "T", "(2x + 5)°"]], size: 290, alt: "Ray UV is inside right angle TUW. Angle TUV is labeled (2x + 5)° and angle VUW is labeled (3x)°." })}`,
    answer: "17",
    explanation: md`The angles are complementary, so they add up to 90°:

\[\begin{aligned}(2x + 5) + 3x &= 90 \\ 5x + 5 &= 90 \\ 5x &= 85 \\ x &= 17\end{aligned}\]

Check: \(2(17) + 5 = 39\) and \(3(17) = 51\), and \(39 + 51 = 90\). ✓`,
  },
  {
    id: "7.G.5-08",
    standard: "NC.7.G.5",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`Points A, B, and D lie on the same line. What is the measure of \(\angle ABC\)?

${rays({ vertex: "B", rays: { D: 0, C: 56, A: 180 }, lines: [["A", "D"]], angles: [["A", "C", "(4x + 12)°"], ["C", "D", "(2x)°"]], alt: "Ray BC starts at point B on line AD. Angle ABC is labeled (4x + 12)° and angle CBD is labeled (2x)°." })}`,
    choices: [md`28°`, md`56°`, md`64°`, md`124°`],
    answer: "D",
    explanation: md`The angles are supplementary: \((4x + 12) + 2x = 180\). So \(6x + 12 = 180\), \(6x = 168\), and \(x = 28\). Then \(\angle ABC\) is \(4(28) + 12 = 124\) degrees.`,
    distractorNotes: {
      A: md`28 is the value of \(x\). The question asks for the angle, so find \(4x + 12\).`,
      B: md`This is \(\angle CBD\), the angle labeled \((2x)^\circ\).`,
      C: md`This makes the angles add up to 90°, which gives \(x = 13\). A straight line is 180°.`,
    },
  },
  {
    id: "7.G.5-09",
    standard: "NC.7.G.5",
    type: "numeric",
    calculator: false,
    difficulty: 2,
    prompt: md`Lines GJ and HK intersect at point M. What is the value of \(x\)?

${rays({ vertex: "M", rays: { J: 340, H: 56, G: 160, K: 236 }, lines: [["G", "J"], ["H", "K"]], angles: [["J", "H", "(7x − 15)°"], ["G", "K", "(4x + 24)°"]], size: 290, alt: "Lines GJ and HK cross at M. Angle HMJ is labeled (7x − 15)°. Angle GMK, across from it, is labeled (4x + 24)°." })}`,
    answer: "13",
    explanation: md`The angles are vertical angles, so they are equal:

\[\begin{aligned}7x - 15 &= 4x + 24 \\ 3x - 15 &= 24 \\ 3x &= 39 \\ x &= 13\end{aligned}\]

Check: \(7(13) - 15 = 76\) and \(4(13) + 24 = 76\). ✓`,
  },
  {
    id: "7.G.5-10",
    standard: "NC.7.G.5",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`The measure of an angle is 4 times the measure of its complement. What is the measure of the angle?`,
    choices: [md`18°`, md`22.5°`, md`72°`, md`144°`],
    answer: "C",
    explanation: md`Let \(x\) be the measure of the complement. The angle is \(4x\), so \(x + 4x = 90\). Then \(5x = 90\) and \(x = 18\). The angle is \(4(18) = 72\) degrees.`,
    distractorNotes: {
      A: md`This is the measure of the **complement**. The angle is 4 times as large.`,
      B: md`This divides 90 by 4. The angle and its complement together make \(4 + 1 = 5\) equal parts.`,
      D: md`This uses 180°. Complementary angles add up to 90°.`,
    },
  },
  {
    id: "7.G.5-11",
    standard: "NC.7.G.5",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`Lines AC and BD intersect at point N.

${rays({ vertex: "N", rays: { C: 0, B: 74, A: 180, D: 254 }, lines: [["A", "C"], ["B", "D"]], angles: [["C", "B", "(3x + 20)°"], ["A", "D", "(5x − 16)°"]], size: 290, alt: "Lines AC and BD cross at N. Angle BNC is labeled (3x + 20)°. Angle AND, across from it, is labeled (5x − 16)°." })}

To find the value of \(x\), Nia writes the equation \((3x + 20) + (5x - 16) = 180\). Which statement is true?`,
    choices: [
      md`Nia's equation is correct, because any two angles made by two crossing lines add up to 180°.`,
      md`Nia's equation is not correct. The angles are complementary, so their sum should be 90°.`,
      md`Nia's equation is not correct. The angles are vertical, so she should write \(3x + 20 = 5x - 16\).`,
      md`Nia's equation is not correct. The angles go around a point, so their sum should be 360°.`,
    ],
    answer: "C",
    explanation: md`The two labeled angles are across from each other. They are vertical angles, so they are equal: \(3x + 20 = 5x - 16\). (This gives \(x = 18\), and both angles are 74°.)`,
    distractorNotes: {
      A: md`Only angles that are **side by side** on a line have to add up to 180°. These are across from each other.`,
      B: md`Complementary angles add up to 90°, but nothing in the picture shows a right angle.`,
      D: md`All **four** angles around the point add up to 360°, not just these two.`,
    },
  },
  {
    id: "7.G.5-12",
    standard: "NC.7.G.5",
    type: "numeric",
    calculator: false,
    difficulty: 2,
    prompt: md`Points X, Y, and Z lie on the same line. The measure of \(\angle XYQ\) is 108°, and the measure of \(\angle QYZ\) is \(\tfrac{3}{4}(x - 8)^\circ\).

${rays({ vertex: "Y", rays: { Z: 0, Q: 72, X: 180 }, lines: [["X", "Z"]], angles: [["X", "Q", "108°"], ["Q", "Z", "¾(x − 8)°"]], size: 290, alt: "Ray YQ starts at point Y on line XZ. Angle XYQ is 108° and angle QYZ is labeled three-fourths times (x − 8)°." })}

What is the value of \(x\)?`,
    answer: "104",
    explanation: md`The angles are supplementary, so \(\angle QYZ\) is \(180 - 108 = 72\) degrees. Write an equation and multiply both sides by \(\tfrac43\):

\[\begin{aligned}\tfrac34(x - 8) &= 72 \\ x - 8 &= 72 \cdot \tfrac43 = 96 \\ x &= 104\end{aligned}\]

Check: \(\tfrac34(104 - 8) = \tfrac34(96) = 72\). ✓`,
  },
  {
    id: "7.G.5-13",
    standard: "NC.7.G.5",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`Points A, P, and D lie on the same line. \(\angle BPC\) is a right angle. What is the value of \(x\)?

${rays({ rays: { A: 180, B: 120, C: 30, D: 0 }, lines: [["A", "D"]], right: [["B", "C"]], angles: [["A", "B", "(4x)°"], ["C", "D", "(x + 15)°"]], size: 290, alt: "Rays PB and PC start at point P on line AD. In order, angle APB is labeled (4x)°, angle BPC is a right angle, and angle CPD is labeled (x + 15)°." })}`,
    choices: [md`5`, md`15`, md`33`, md`51`],
    answer: "B",
    explanation: md`All three angles make a straight line, so they add up to 180°:

\[\begin{aligned}4x + 90 + (x + 15) &= 180 \\ 5x + 105 &= 180 \\ 5x &= 75 \\ x &= 15\end{aligned}\]

Check: \(60 + 90 + 30 = 180\). ✓`,
    distractorNotes: {
      A: md`This sets the two labeled angles equal. They aren't vertical angles, because PB and PC don't make a straight line.`,
      C: md`This leaves out the right angle: \(4x + (x + 15) = 180\). All **three** angles make the line.`,
      D: md`This makes the three angles add up to 360°. A straight line is 180°.`,
    },
  },
  {
    id: "7.G.5-14",
    standard: "NC.7.G.5",
    type: "numeric",
    calculator: true,
    difficulty: 2,
    prompt: md`\(\angle C\) and \(\angle D\) are complementary angles.

- The measure of \(\angle C\) is \((2.4x + 6.3)^\circ\).
- The measure of \(\angle D\) is 31.5°.

What is the value of \(x\)?`,
    answer: "21.75",
    explanation: md`Complementary angles add up to 90°:

\[\begin{aligned}(2.4x + 6.3) + 31.5 &= 90 \\ 2.4x + 37.8 &= 90 \\ 2.4x &= 52.2 \\ x &= 21.75\end{aligned}\]

Check: \(2.4(21.75) + 6.3 = 58.5\), and \(58.5 + 31.5 = 90\). ✓`,
  },
  {
    id: "7.G.5-15",
    standard: "NC.7.G.5",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`Two straight boards cross to brace a barn door, as shown.

${rays({ noNames: true, noArrows: true, rays: { A: 38, B: 142, C: 218, D: 322 }, lines: [["A", "C"], ["B", "D"]], angles: [["A", "B", "(9x − 4)°"], ["B", "C", "(6x + 4)°"], ["C", "D", "?"]], size: 290, alt: "Two straight boards cross like an X. The top angle is labeled (9x − 4)°. The left angle, next to it, is labeled (6x + 4)°. The bottom angle, across from the top one, is marked with a question mark." })}

What is the measure of the angle marked with a question mark?`,
    choices: [md`104°`, md`76°`, md`50°`, md`12°`],
    answer: "A",
    explanation: md`The two labeled angles are side by side on a straight board, so they are supplementary: \((9x - 4) + (6x + 4) = 180\). So \(15x = 180\) and \(x = 12\). The top angle is \(9(12) - 4 = 104\) degrees. The marked angle is vertical to it, so it is also 104°.`,
    distractorNotes: {
      B: md`This is the angle labeled \((6x + 4)^\circ\). The marked angle is across from the **other** one.`,
      C: md`This makes the labeled angles add up to 90°, which gives \(x = 6\). They make a straight line, 180°.`,
      D: md`12 is the value of \(x\). Put it back into \(9x - 4\) to find the angle.`,
    },
  },
  {
    id: "7.G.5-16",
    standard: "NC.7.G.5",
    type: "mc",
    calculator: true,
    difficulty: 2,
    prompt: md`A skateboard ramp sits on level ground. The angle in front of the ramp is 6.5 times as large as the angle under the ramp.

${fig({
  kind: "geometry",
  size: 290,
  points: { G: [-4, 0], V: [0, 0], E: [7, 0], T: [6, 2.6714] },
  segments: [{ from: "G", to: "E" }, { from: "V", to: "T" }],
  angles: [{ at: "V", from: "G", to: "T", label: "(6.5x)°", radius: 22 }, { at: "V", from: "T", to: "E", label: "x°", radius: 45 }],
  alt: "A ramp rises from a point on level ground. The angle under the ramp, between the ramp and the ground, is labeled x°. The angle on the other side, between the ground in front and the ramp, is labeled (6.5x)°.",
})}

What is the measure of the angle in front of the ramp?`,
    choices: [md`156°`, md`78°`, md`27.7°`, md`24°`],
    answer: "A",
    explanation: md`The ground is a straight line, so the two angles add up to 180°: \(x + 6.5x = 180\). So \(7.5x = 180\) and \(x = 24\). The angle in front of the ramp is \(6.5(24) = 156\) degrees.`,
    distractorNotes: {
      B: md`This makes the angles add up to 90°. The ground is a straight line, 180°.`,
      C: md`This divides 180 by 6.5. Add the two angles first: \(x + 6.5x = 7.5x\).`,
      D: md`24° is the angle **under** the ramp. The angle in front is 6.5 times as large.`,
    },
  },
  {
    id: "7.G.5-17",
    standard: "NC.7.G.5",
    type: "numeric",
    calculator: false,
    difficulty: 3,
    prompt: md`Lines AB and CD intersect at point P. \(\angle BPE\) is a right angle.

${rays({ rays: { A: 180, E: 90, C: 54, B: 0, D: 234 }, lines: [["A", "B"], ["C", "D"]], right: [["B", "E"]], angles: [["E", "C", "(2x + 6)°"], ["A", "D", "(3x + 9)°"]], size: 290, alt: "Lines AB and CD cross at P. Angle BPE is a right angle, and ray PC is inside it. Angle EPC is labeled (2x + 6)°. Angle APD, across from angle BPC, is labeled (3x + 9)°." })}

What is the measure of \(\angle BPD\), in degrees?`,
    unit: "degrees",
    answer: "126",
    explanation: md`1. \(\angle BPC\) is vertical to \(\angle APD\), so it is also \((3x + 9)^\circ\).
2. \(\angle EPC\) and \(\angle BPC\) make a right angle: \((2x + 6) + (3x + 9) = 90\). So \(5x + 15 = 90\), \(5x = 75\), and \(x = 15\).
3. \(\angle APD\) is \(3(15) + 9 = 54\) degrees.
4. \(\angle APD\) and \(\angle BPD\) make straight line AB, so \(\angle BPD\) is \(180 - 54 = 126\) degrees.`,
  },
  {
    id: "7.G.5-18",
    standard: "NC.7.G.5",
    type: "mc",
    calculator: false,
    difficulty: 3,
    prompt: md`Two angles are ***supplementary***. The measure of the larger angle is 30° more than twice the measure of the smaller angle. What is the measure of the ***complement*** of the smaller angle?`,
    choices: [md`20°`, md`40°`, md`50°`, md`130°`],
    answer: "B",
    explanation: md`Let \(x\) be the smaller angle. The larger angle is \(2x + 30\), and they add up to 180°: \(x + (2x + 30) = 180\). So \(3x = 150\) and \(x = 50\). The smaller angle is 50°, and its complement is \(90 - 50 = 40\) degrees.`,
    distractorNotes: {
      A: md`This makes the two angles add up to 90° at the start: \(3x + 30 = 90\), so \(x = 20\). It also stops at the smaller angle. The angles are **supplementary**, so their sum is 180°, and the question asks for a complement.`,
      C: md`This is the smaller angle. The question asks for its **complement**.`,
      D: md`This is the larger angle: \(2(50) + 30\). It is the **supplement** of the smaller angle.`,
    },
  },
  {
    id: "7.G.5-19",
    standard: "NC.7.G.5",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`Points L, O, and R lie on the same line. \(\angle MON\) is a right angle.

${rays({ vertex: "O", rays: { L: 180, M: 143, N: 53, R: 0 }, lines: [["L", "R"]], right: [["M", "N"]], alt: "Rays OM and ON start at point O on line LR. In order, the rays are OL, OM, ON and OR. Angle MON is a right angle." })}

Which statement ***must*** be true?`,
    choices: [
      md`\(\angle LOM\) and \(\angle MON\) are supplementary.`,
      md`\(\angle LOM\) and \(\angle NOR\) are adjacent.`,
      md`\(\angle LOM\) and \(\angle NOR\) are vertical angles.`,
      md`\(\angle LOM\) and \(\angle NOR\) are complementary.`,
    ],
    answer: "D",
    explanation: md`The three angles make a straight line, 180°. The right angle uses 90° of it, so \(\angle LOM\) and \(\angle NOR\) share the other \(180 - 90 = 90\) degrees. Two angles that add up to 90° are complementary. They don't have to touch.`,
    distractorNotes: {
      A: md`These two are adjacent, but they don't make the whole line. \(\angle NOR\) is left over.`,
      B: md`Adjacent angles share a side. The right angle is between these two.`,
      C: md`Vertical angles are made by two lines that cross. OM and ON stop at O.`,
    },
  },
  {
    id: "7.G.5-20",
    standard: "NC.7.G.5",
    type: "numeric",
    calculator: true,
    difficulty: 2,
    prompt: md`Points D, G, and F lie on the same line. What is the value of \(x\)?

${rays({ vertex: "G", rays: { F: 0, E: 111.02, D: 180 }, lines: [["D", "F"]], angles: [["F", "E", "(3.4x − 9)°"], ["E", "D", "(1.6x + 12.5)°"]], size: 290, alt: "Ray GE starts at point G on line DF. Angle EGF is labeled (3.4x − 9)° and angle DGE is labeled (1.6x + 12.5)°." })}`,
    answer: "35.3",
    explanation: md`The angles are supplementary, so they add up to 180°:

\[\begin{aligned}(3.4x - 9) + (1.6x + 12.5) &= 180 \\ 5x + 3.5 &= 180 \\ 5x &= 176.5 \\ x &= 35.3\end{aligned}\]

Check: \(3.4(35.3) - 9 = 111.02\) and \(1.6(35.3) + 12.5 = 68.98\), and \(111.02 + 68.98 = 180\). ✓`,
  },
];
