import type { LessonCard } from "../../engine/types";
import { md } from "../helpers";
import { rays } from "./figures";
import { adjacentAngles, chooseEquation, complementOrSupplement, crossingLines, findTheMeasure, solveForX } from "./generators";
import { adjacent, equations, measures, totals, vertical } from "./lesson-questions";

/** "7.G.5-01" and so on. */
const g5 = (...ns: number[]) => ns.map((n) => `7.G.5-${String(n).padStart(2, "0")}`);

export const cards: LessonCard[] = [
  {
    id: "naming-and-adding-angles",
    title: "Naming and adding angles",
    body: md`
An angle is named with **three points**. The middle letter is always the **vertex**, the corner where the two sides meet.

${rays({ rays: { A: 0, B: 50, C: 120 }, angles: [["A", "B", "50°"], ["B", "C", "70°"]], alt: "Rays PA, PB and PC start at P, with PB in the middle. Angle APB is 50° and angle BPC is 70°." })}

In this picture, \(\angle APB\) is 50° and \(\angle BPC\) is 70°. \(\angle BPA\) is another name for \(\angle APB\). The P must stay in the middle.

**Adjacent angles** are side by side. They share a vertex and one side, and they don't overlap. \(\angle APB\) and \(\angle BPC\) are adjacent, because they share side PB.

**Add** adjacent angles to get the big angle they make:

\[\angle APC = 50^\circ + 70^\circ = 120^\circ\]

**Subtract** to find a part. If you know that \(\angle APC\) is 120° and \(\angle APB\) is 50°, then \(\angle BPC\) is \(120 - 50 = 70\) degrees.
`,
    check: {
      type: "numeric",
      prompt: md`What is the measure of \(\angle RTU\), in degrees?

${rays({ vertex: "T", rays: { R: 10, S: 45, U: 95 }, angles: [["R", "S", "35°"], ["S", "U", "50°"]], alt: "Rays TR, TS and TU start at T, with TS in the middle. Angle RTS is 35° and angle STU is 50°." })}`,
      unit: "degrees",
      answer: "85",
      explanation: md`\(\angle RTS\) and \(\angle STU\) are adjacent. Together they make \(\angle RTU\): \(35 + 50 = 85\) degrees.`,
    },
    practice: { questions: adjacent, generators: [adjacentAngles], quiz: g5(5) },
  },
  {
    id: "complementary-and-supplementary-angles",
    title: "Angles that make 90° or 180°",
    body: md`
**Complementary angles** are two angles that add up to **90°**. If they are adjacent, they make a right angle. A small square marks a right angle. Each angle is the **complement** of the other.

${rays({ rays: { A: 0, B: 32, C: 90 }, right: [["A", "C"]], angles: [["A", "B", "32°"], ["B", "C", "x°"]], alt: "Ray PB is inside right angle APC. Angle APB is 32° and angle BPC is x°." })}

Here \(x = 90 - 32 = 58\).

**Supplementary angles** are two angles that add up to **180°**. If they are adjacent, they make a straight line. Each angle is the **supplement** of the other.

${rays({ rays: { D: 0, E: 130, F: 180 }, lines: [["D", "F"]], angles: [["D", "E", "130°"], ["E", "F", "y°"]], alt: "Ray PE starts at point P on line DF. Angle DPE is 130° and angle EPF is y°." })}

Here \(y = 180 - 130 = 50\).

- The two angles don't have to touch. A 20° angle and a 70° angle are complementary wherever they are.
- If **three** angles make a straight line, all three add up to 180°.

**Memory trick:** **c** is for **c**orner (90°), and **s** is for **s**traight (180°).
`,
    check: {
      type: "numeric",
      prompt: md`\(\angle GHK\) is a right angle. What is the value of \(x\)?

${rays({ vertex: "H", rays: { G: 0, J: 35, K: 90 }, right: [["G", "K"]], angles: [["G", "J", "35°"], ["J", "K", "x°"]], alt: "Ray HJ is inside right angle GHK. Angle GHJ is 35° and angle JHK is x°." })}`,
      answer: "55",
      explanation: md`The two angles make a right angle, so they are complementary: \(x = 90 - 35 = 55\).`,
    },
    practice: { questions: totals, generators: [complementOrSupplement], quiz: g5(1, 2, 6) },
  },
  {
    id: "vertical-angles-are-equal",
    title: "Vertical angles",
    body: md`
When two lines cross, they make four angles. The angles **across** from each other are called **vertical angles**. "Vertical" doesn't mean up and down here. It means that they share a vertex (the crossing point) but no sides.

${rays({ rays: { B: 0, C: 65, A: 180, D: 245 }, lines: [["A", "B"], ["C", "D"]], angles: [["B", "C", "65°"], ["C", "A", "a°"], ["A", "D", "b°"], ["D", "B", "c°"]], alt: "Lines AB and CD cross at P. Going around P, angle BPC is 65°, angle CPA is a°, angle APD is b°, and angle DPB is c°." })}

**Vertical angles are always equal.** In the picture, \(b = 65\).

**Side-by-side angles are supplementary**, because they make a straight line: \(a = 180 - 65 = 115\).

The angle marked c° is across from the one marked a°, so \(c = 115\) too.

So if you know **one** of the four angles, you can find them all. Two are 65° and two are 115°. All four add up to 360°, a full turn.

**To find an angle's vertical angle**, follow both of its sides straight through the crossing point. For \(\angle BPC\), side PB continues to A and side PC continues to D. Its vertical angle is \(\angle APD\).
`,
    check: {
      type: "numeric",
      prompt: md`Two lines cross, as shown. What is the value of \(a\)?

${rays({ noNames: true, rays: { A: 0, C: 48, B: 180, D: 228 }, lines: [["A", "B"], ["C", "D"]], angles: [["A", "C", "48°"], ["B", "D", "a°"]], alt: "Two lines cross. One angle is 48°, and the angle across from it is a°." })}`,
      answer: "48",
      explanation: md`The two marked angles are across from each other. They are vertical angles, so they are equal: \(a = 48\).`,
    },
    practice: { questions: vertical, generators: [crossingLines], quiz: g5(3, 19) },
  },
  {
    id: "writing-angle-equations",
    title: "Writing and solving angle equations",
    body: md`
Sometimes angles are labeled with expressions. Use the relationship between the angles to write an equation.

1. **Name the relationship.** Do the angles make a right angle or a straight line, or are they across from each other?
2. **Write the equation.** Complementary: the sum is 90. Supplementary: the sum is 180. Vertical: the two are equal.
3. **Solve** for \(x\).
4. **Check** by putting \(x\) back into both labels.

**Example 1: a right angle**

${rays({ rays: { A: 0, B: 50, C: 90 }, right: [["A", "C"]], angles: [["A", "B", "(2x)°"], ["B", "C", "(x + 15)°"]], size: 290, alt: "Ray PB is inside right angle APC. Angle APB is labeled (2x)° and angle BPC is labeled (x + 15)°." })}

\[\begin{aligned}2x + (x + 15) &= 90 \\ 3x + 15 &= 90 \\ 3x &= 75 \\ x &= 25\end{aligned}\]

Check: \(2(25) = 50\) and \(25 + 15 = 40\), and \(50 + 40 = 90\). ✓

**Example 2: vertical angles**

${rays({ rays: { A: 0, C: 110, B: 180, D: 290 }, lines: [["A", "B"], ["C", "D"]], angles: [["A", "C", "(4x − 10)°"], ["B", "D", "(3x + 20)°"]], size: 290, alt: "Lines AB and CD cross at P. Angle APC is labeled (4x − 10)° and angle BPD, across from it, is labeled (3x + 20)°." })}

\[\begin{aligned}4x - 10 &= 3x + 20 \\ x - 10 &= 20 \\ x &= 30\end{aligned}\]

Check: \(4(30) - 10 = 110\) and \(3(30) + 20 = 110\). ✓

**Example 3: a fraction in the label.** Angles of 120° and \(\tfrac45(x + 5)\) degrees make a straight line. Subtract the 120, then multiply by the reciprocal:

\[\begin{aligned}120 + \tfrac45(x + 5) &= 180 \\ \tfrac45(x + 5) &= 60 \\ x + 5 &= 60 \cdot \tfrac54 = 75 \\ x &= 70\end{aligned}\]
`,
    check: {
      type: "numeric",
      prompt: md`Two lines cross, as shown. What is the value of \(x\)?

${rays({ noNames: true, rays: { A: 10, C: 85, B: 190, D: 265 }, lines: [["A", "B"], ["C", "D"]], angles: [["A", "C", "75°"], ["B", "D", "(3x)°"]], alt: "Two lines cross. One angle is 75°, and the angle across from it is labeled (3x)°." })}`,
      answer: "25",
      explanation: md`Vertical angles are equal, so \(3x = 75\). Divide by 3: \(x = 25\).`,
    },
    practice: { questions: equations, generators: [chooseEquation, solveForX], quiz: g5(4, 7, 9, 11, 12, 13, 14, 20) },
  },
  {
    id: "finding-the-angle-not-just-x",
    title: "Find the angle, not just x",
    body: md`
**Read the question twice.** Does it ask for \(x\), or for the measure of an angle? If it asks for an angle, put \(x\) back into the label.

> Two angles on a straight line are \((3x + 6)^\circ\) and \((2x + 9)^\circ\). What is the measure of the larger angle?

Solve: \(5x + 15 = 180\), so \(x = 33\). But 33 isn't the answer. The angles are \(3(33) + 6 = 105\) and \(2(33) + 9 = 75\) degrees, so the larger one is **105°**.

**From words to an equation.** Let \(x\) be the angle you know the least about. Then write the other angle using \(x\).

> The measure of an angle is 5 times the measure of its supplement. What is the measure of the angle?

Let the supplement be \(x\). The angle is \(5x\), and supplements add up to 180°. So \(x + 5x = 180\), \(6x = 180\), and \(x = 30\). The angle is \(5(30) = 150\) degrees.

**More than one relationship.** Go one step at a time, and write each angle on the picture as you find it.

${rays({ rays: { B: 0, C: 25, E: 90, A: 180, D: 205 }, lines: [["A", "B"], ["C", "D"]], right: [["E", "A"]], angles: [["C", "E", "65°"], ["A", "D", "?"]], alt: "Lines AB and CD cross at P. Ray PE points straight up, and angle EPA is a right angle. Ray PC is between PB and PE. Angle CPE is 65°. Angle APD is marked with a question mark." })}

1. \(\angle EPA\) is 90°, and AB is a line. So \(\angle BPE\) is \(180 - 90 = 90\) degrees.
2. \(\angle BPC\) and \(\angle CPE\) make that right angle. So \(\angle BPC\) is \(90 - 65 = 25\) degrees.
3. \(\angle APD\) and \(\angle BPC\) are vertical angles. So \(\angle APD\) is **25°**.
`,
    check: {
      type: "numeric",
      prompt: md`Points A, P, and C lie on the same line. What is the measure of \(\angle APB\), in degrees?

${rays({ rays: { A: 180, B: 70, C: 0 }, lines: [["A", "C"]], angles: [["A", "B", "(2x + 10)°"], ["B", "C", "(x + 20)°"]], alt: "Ray PB starts at point P on line AC. Angle APB is labeled (2x + 10)° and angle BPC is labeled (x + 20)°." })}`,
      unit: "degrees",
      answer: "110",
      explanation: md`The angles are supplementary: \((2x + 10) + (x + 20) = 180\), so \(3x + 30 = 180\) and \(x = 50\). The question asks for \(\angle APB\): \(2(50) + 10 = 110\) degrees.`,
    },
    practice: { questions: measures, generators: [findTheMeasure], quiz: g5(8, 10, 15, 16, 17, 18) },
  },
];
