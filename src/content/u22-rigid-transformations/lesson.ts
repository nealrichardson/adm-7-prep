import type { LessonCard } from "../../engine/types";
import { fig } from "../../visuals/figure";
import { md } from "../helpers";
import { flipOrTurnThenSlide, matchingParts, nameTheMove, reflectPoint, rotatePoint, translatePoint } from "./generators";
import { congruence, reflections, rotations, sequences, translations } from "./lesson-questions";
import { grid, pair } from "./shapes";

/** "8.G.3-01" and so on. */
const g2 = (...ns: number[]) => ns.map((n) => `8.G.2-${String(n).padStart(2, "0")}`);
const g3 = (...ns: number[]) => ns.map((n) => `8.G.3-${String(n).padStart(2, "0")}`);

export const cards: LessonCard[] = [
  {
    id: "translations-slide",
    title: "Translations: slides",
    body: md`
A **transformation** moves a figure. The new figure is called the **image**. We name its corners with a small mark: \(A\) moves to \(A'\), which you read as "A prime."

A **translation** slides a figure. Every point moves the same distance in the same direction. The figure doesn't turn or flip.

${pair("triangle", "ABC", [[-7, 2], [-4, 2], [-7, 5]], [[2, -5], [5, -5], [2, -2]])}

Here every corner moves **9 units right and 7 units down**. Follow \(A\):

- Right adds to \(x\): \(\ng 7 + 9 = 2\).
- Down subtracts from \(y\): \(2 - 7 = \ng 5\).

So \(A(\ng 7, 2)\) moves to \(A'(2, \ng 5)\). You can write the whole slide as one **rule**:

\[(x, y) \to (x + 9, y - 7)\]

| Move | What changes |
|---|---|
| right | add to \(x\) |
| left | subtract from \(x\) |
| up | add to \(y\) |
| down | subtract from \(y\) |

**Finding the rule from a graph.** Pick one corner. Count from it to its image, not the other way around.

**Working backward.** If you know the image, go the opposite way. A point moved 3 units left and landed at \(x = 5\). It started at \(5 + 3 = 8\).
`,
    check: {
      type: "mc",
      prompt: md`Point \(A(3, 2)\) is translated 4 units left and 5 units up. What are the coordinates of \(A'\)?`,
      choices: [md`\((\ng 2, 6)\)`, md`\((\ng 1, \ng 3)\)`, md`\((\ng 1, 7)\)`, md`\((7, 7)\)`],
      answer: "C",
      explanation: md`Left subtracts from \(x\): \(3 - 4 = \ng 1\). Up adds to \(y\): \(2 + 5 = 7\). So \(A'\) is at \((\ng 1, 7)\).`,
      distractorNotes: {
        A: md`This moves 5 left and 4 up. The numbers are switched.`,
        B: md`This moves 5 units **down**. Up adds to \(y\).`,
        D: md`This moves 4 units **right**. Left subtracts from \(x\).`,
      },
    },
    practice: { questions: translations, generators: [translatePoint], quiz: g3(1, 2, 7, 8, 15) },
  },
  {
    id: "reflections-flip",
    title: "Reflections: flips",
    body: md`
A **reflection** flips a figure over a line, like a mirror. Each point and its image are the **same distance** from the line, on opposite sides.

${pair("triangle", "ABC", [[-7, 2], [-2, 2], [-7, 5]], [[7, 2], [2, 2], [7, 5]])}

This triangle is reflected across the **y-axis**. \(A\) is 7 units to the left of the y-axis, so \(A'\) is 7 units to the right of it. The height doesn't change.

| Reflection | What happens | Rule |
|---|---|---|
| across the **x-axis** | flips up and down | \((x, y) \to (x, \ng y)\) |
| across the **y-axis** | flips left and right | \((x, y) \to (\ng x, y)\) |

Read \(\ng x\) as "the **opposite** of \(x\)." If \(x\) is \(\ng 7\), then \(\ng x\) is 7.

**Example.** Reflect \((4, \ng 6)\) across the x-axis. \(x\) stays 4, and \(\ng 6\) changes to 6. The image is \((4, 6)\).

**Most common mistake:** changing the wrong number. Reflecting across the **x**-axis keeps **x** the same.

A point that is **on** the mirror line doesn't move at all. Its distance to the line is 0.

**A flip never changes size.** The image has the same side lengths and the same angles as the original.
`,
    check: {
      type: "mc",
      prompt: md`Point \(B(\ng 2, 6)\) is reflected across the y-axis. What are the coordinates of \(B'\)?`,
      choices: [md`\((\ng 2, \ng 6)\)`, md`\((2, \ng 6)\)`, md`\((2, 6)\)`, md`\((6, \ng 2)\)`],
      answer: "C",
      explanation: md`A reflection across the y-axis flips left and right. \(x\) changes from \(\ng 2\) to 2, and \(y\) stays 6.`,
      distractorNotes: {
        A: md`This is a reflection across the **x**-axis.`,
        B: md`This changes both signs. Only \(x\) should change.`,
        D: md`This switches the numbers. Keep them in order.`,
      },
    },
    practice: { questions: reflections, generators: [reflectPoint], quiz: [...g3(3, 4, 9, 12, 18), ...g2(1)] },
  },
  {
    id: "rotations-turn",
    title: "Rotations: turns",
    body: md`
A **rotation** turns a figure around a fixed point, called the **center**. In this unit, the center is the **origin**, \((0, 0)\). You also need to know how far to turn, and which way.

- **Clockwise** is the way a clock's hands move.
- **Counterclockwise** is the other way.

${fig({
  kind: "plane",
  alt: "Point P(6, 3) is joined to the origin. A curved arrow turns counterclockwise from P to P′(⁻3, 6), which is also joined to the origin.",
  x: [-8, 8],
  y: [-8, 8],
  points: [{ at: [6, 3], label: "P(6, 3)", dir: "se" }, { at: [-3, 6], label: "P′(⁻3, 6)", dir: "nw", color: 2 }],
  paths: [
    { points: [[0, 0], [6, 3]] },
    { points: [[0, 0], [-3, 6]], color: 2, dashed: true },
    { points: [30, 40, 50, 60, 70, 80, 90, 100, 110, 113].map((d) => [5 * Math.cos((d * Math.PI) / 180), 5 * Math.sin((d * Math.PI) / 180)] as const), smooth: true, arrows: "end", color: 3 },
  ],
})}

This is a **90° counterclockwise** rotation, a quarter turn to the left. \((6, 3)\) moves to \((\ng 3, 6)\).

| Rotation about the origin | Rule |
|---|---|
| 90° counterclockwise | \((x, y) \to (\ng y, x)\) |
| 90° clockwise | \((x, y) \to (y, \ng x)\) |
| 180° (either way) | \((x, y) \to (\ng x, \ng y)\) |

For a **90°** turn, switch the two numbers, then change one sign. For a **180°** turn, keep the order and change both signs.

**Not sure which sign changes?** Sketch it. Turn \((6, 3)\) clockwise by 90°. It goes to the bottom right, where \(x\) is positive and \(y\) is negative. So the image is \((3, \ng 6)\).

**270° turns.** A full turn is 360°. So 270° clockwise ends in the same place as 90° counterclockwise. And 270° counterclockwise ends in the same place as 90° clockwise.

**What never changes.** Translations, reflections and rotations are called **rigid motions**. They keep every side length and every angle the same. Parallel lines stay parallel, and the distance between them stays the same. The only things that can change are where the figure is and which way it faces.
`,
    check: {
      type: "mc",
      prompt: md`Point \(C(5, 1)\) is rotated 90° counterclockwise about the origin. What are the coordinates of \(C'\)?`,
      choices: [md`\((\ng 5, \ng 1)\)`, md`\((\ng 1, 5)\)`, md`\((1, \ng 5)\)`, md`\((1, 5)\)`],
      answer: "B",
      explanation: md`Use \((x, y) \to (\ng y, x)\). Switch the numbers and change the sign of the first one: \((5, 1) \to (\ng 1, 5)\).`,
      distractorNotes: {
        A: md`This is a 180° rotation.`,
        C: md`This is a 90° **clockwise** rotation.`,
        D: md`The numbers are switched, but one sign also has to change.`,
      },
    },
    practice: { questions: rotations, generators: [rotatePoint, nameTheMove], quiz: [...g3(5, 6, 10, 11, 17), ...g2(2, 4, 5, 6)] },
  },
  {
    id: "sequences-of-rigid-motions",
    title: "One move after another",
    body: md`
A **sequence** of transformations is two or more moves in a row. Do them **in order**, and use the result of one move to start the next.

> Reflect triangle ABC across the x-axis, and then translate it 9 units left.

${grid([
  { name: "triangle", points: [[2, 2], [6, 2], [2, 5]], labels: ["A", "B", "C"] },
  { name: "triangle", points: [[-7, -2], [-3, -2], [-7, -5]], labels: ["A′", "B′", "C′"], image: true },
])}

Follow \(C(2, 5)\):

1. Reflect across the x-axis: \((2, 5) \to (2, \ng 5)\).
2. Translate 9 units left: \((2, \ng 5) \to (\ng 7, \ng 5)\).

So \(C'\) is at \((\ng 7, \ng 5)\).

**Order matters.** Start with \((2, 5)\). "Reflect across the y-axis, then go 4 right" gives \((\ng 2, 5) \to (2, 5)\). "Go 4 right, then reflect across the y-axis" gives \((6, 5) \to (\ng 6, 5)\).

**Finding a sequence.** Look at how the figure faces first.

- Same way: try a translation alone.
- Turned: start with a rotation.
- Mirror image: start with a reflection.

Then slide it into place. Test **at least two corners**. A wrong sequence can get one corner right by luck. You can also test a rule with an easy point, such as \((3, 1)\).

**Working backward.** To find where a figure started, undo the **last** move first. To undo a translation, go the opposite way. To undo a reflection, reflect across the same axis again. To undo a rotation, turn the same amount the other way.

> A point is reflected across the x-axis, and then moved 3 units up. It ends at \((4, 1)\). Where did it start?

Go 3 units down: \((4, \ng 2)\). Then reflect across the x-axis: \((4, 2)\).
`,
    check: {
      type: "mc",
      prompt: md`Point \(A(2, 3)\) is reflected across the y-axis and then translated 1 unit up. What are the coordinates of its final image?`,
      choices: [md`\((\ng 2, 2)\)`, md`\((\ng 2, 3)\)`, md`\((\ng 2, 4)\)`, md`\((2, \ng 2)\)`],
      answer: "C",
      explanation: md`Reflect across the y-axis: \((2, 3) \to (\ng 2, 3)\). Then move 1 unit up: \((\ng 2, 3) \to (\ng 2, 4)\).`,
      distractorNotes: {
        A: md`This moves 1 unit **down** at the end.`,
        B: md`This stops after the reflection.`,
        D: md`This reflects across the **x**-axis first.`,
      },
    },
    practice: { questions: sequences, generators: [flipOrTurnThenSlide], quiz: [...g3(13, 14, 16, 19, 20), ...g2(8, 17, 18)] },
  },
  {
    id: "congruent-by-rigid-motions",
    title: "Congruent figures and matching parts",
    body: md`
Two figures are **congruent** if a sequence of translations, reflections and rotations maps one exactly onto the other. Congruent figures have the same size and the same shape. The symbol is \(\cong\).

It doesn't matter which way they face or where they are. A figure is still congruent to its mirror image.

${fig({
  kind: "geometry",
  alt: "Triangle ABC and triangle DEF, its mirror image. AB and DE have one tick mark, BC and EF have two, and AC and DF have three.",
  points: { A: [0, 0], B: [7, 0], C: [2, 5], D: [17, 0], E: [10, 0], F: [15, 5] },
  polygons: [{ points: ["A", "B", "C"] }, { points: ["D", "E", "F"] }],
  names: { A: "sw", B: "s", C: "n", D: "se", E: "s", F: "n" },
  segments: [
    { from: "A", to: "B", ticks: 1 },
    { from: "B", to: "C", ticks: 2 },
    { from: "A", to: "C", ticks: 3 },
    { from: "D", to: "E", ticks: 1 },
    { from: "E", to: "F", ticks: 2 },
    { from: "D", to: "F", ticks: 3 },
  ],
})}

**The order of the letters tells you what matches.** \(\triangle ABC \cong \triangle DEF\) says \(A\) goes to \(D\), \(B\) goes to \(E\), and \(C\) goes to \(F\).

| Matching sides | Matching angles |
|---|---|
| \(\overline{AB}\) and \(\overline{DE}\) | \(\angle A\) and \(\angle D\) |
| \(\overline{BC}\) and \(\overline{EF}\) | \(\angle B\) and \(\angle E\) |
| \(\overline{AC}\) and \(\overline{DF}\) | \(\angle C\) and \(\angle F\) |

Matching sides have equal lengths. Matching angles have equal measures. In the picture, matching sides have the same number of tick marks.

**Using it.** \(AB\) without a bar means the length of the side. Suppose \(AB = 2x + 1\) and \(DE = 15\). The lengths are equal, so \(2x + 1 = 15\) and \(x = 7\).

You can move facts from one figure to the other, and then use what you know:

- **Perimeter:** add the side lengths.
- **Area of a right triangle:** \(\tfrac12 \times\) one leg \(\times\) the other leg. The legs are the sides that make the right angle.
- **Angles:** the three angles of a triangle add up to 180°.

**Be careful:** congruent figures have the same area, but figures with the same area aren't always congruent. A 2 by 6 rectangle and a 3 by 4 rectangle both have an area of 12.
`,
    check: {
      type: "numeric",
      prompt: md`\(\triangle ABC \cong \triangle DEF\). \(AB = 9\) cm, \(BC = 11\) cm, and \(AC = 6\) cm. What is the length of \(\overline{DF}\), in centimeters?`,
      unit: "cm",
      answer: "6",
      explanation: md`\(D\) matches \(A\), and \(F\) matches \(C\). So \(\overline{DF}\) matches \(\overline{AC}\), and \(DF = 6\) cm.`,
    },
    practice: { questions: congruence, generators: [matchingParts], quiz: g2(3, 7, 9, 10, 11, 12, 13, 14, 15, 16, 19, 20) },
  },
];
