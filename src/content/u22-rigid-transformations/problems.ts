import type { Problem } from "../../engine/types";
import type { XY } from "../../visuals/types";
import { fig } from "../../visuals/figure";
import { md } from "../helpers";
import { grid, pair } from "./shapes";

/** A small graph for an answer choice. */
const choice = (labels: string, before: readonly XY[], after: readonly XY[]) => pair("triangle", labels, before, after, 6, { small: true });

const JKL: XY[] = [[-5, 2], [-2, 2], [-5, 4]];
const STU: XY[] = [[3, 3], [6, 3], [3, 5]];

/** NC.8.G.3: the effect of translations, reflections and rotations, using coordinates. */
const g3: Problem[] = [
  {
    id: "8.G.3-01",
    standard: "NC.8.G.3",
    type: "mc",
    calculator: false,
    difficulty: 1,
    prompt: md`Triangle KLM is shown.

${grid([{ name: "triangle", points: [[-6, 1], [-3, 5], [-2, 1]], labels: ["K", "L", "M"] }])}

Each corner of the triangle moves 5 units right and 4 units down. At which point is \(L'\)?`,
    choices: [md`\((\ng 8, 1)\)`, md`\((\ng 8, 9)\)`, md`\((2, 1)\)`, md`\((2, 9)\)`],
    answer: "C",
    explanation: md`Point \(L\) is at \((\ng 3, 5)\). Right adds to \(x\): \(\ng 3 + 5 = 2\). Down subtracts from \(y\): \(5 - 4 = 1\). So \(L'\) is at \((2, 1)\).`,
    distractorNotes: {
      A: md`This moves 5 units **left**. Right adds to \(x\).`,
      B: md`This moves left and up, the wrong way both times.`,
      D: md`This moves 4 units **up**. Down subtracts from \(y\).`,
    },
  },
  {
    id: "8.G.3-02",
    standard: "NC.8.G.3",
    type: "numeric",
    calculator: false,
    difficulty: 1,
    prompt: md`Point \(N(9, \ng 4)\) is translated using the rule \((x, y) \to (x - 12, y + 7)\). What is the ***x***-coordinate of \(N'\)?`,
    answer: "-3",
    explanation: md`The rule subtracts 12 from \(x\): \(9 - 12 = \ng 3\).`,
  },
  {
    id: "8.G.3-03",
    standard: "NC.8.G.3",
    type: "mc",
    calculator: false,
    difficulty: 1,
    prompt: md`Point \(W(\ng 7, 3)\) is reflected across the x-axis. What are the coordinates of \(W'\)?`,
    choices: [md`\((\ng 7, \ng 3)\)`, md`\((3, \ng 7)\)`, md`\((7, \ng 3)\)`, md`\((7, 3)\)`],
    answer: "A",
    explanation: md`A reflection across the x-axis flips up and down. \(x\) stays \(\ng 7\), and \(y\) changes from 3 to \(\ng 3\).`,
    distractorNotes: {
      B: md`This switches the two numbers. A reflection across an axis keeps their order.`,
      C: md`This changes both signs. Only \(y\) should change.`,
      D: md`This is a reflection across the **y**-axis.`,
    },
  },
  {
    id: "8.G.3-04",
    standard: "NC.8.G.3",
    type: "mc",
    calculator: false,
    difficulty: 1,
    prompt: md`Which rule describes a reflection across the y-axis?`,
    choices: [
      md`\((x, y) \to (\ng x, y)\)`,
      md`\((x, y) \to (x, \ng y)\)`,
      md`\((x, y) \to (\ng x, \ng y)\)`,
      md`\((x, y) \to (y, x)\)`,
    ],
    answer: "A",
    explanation: md`A reflection across the y-axis flips left and right. That changes \(x\) to its opposite and leaves \(y\) alone. For example, \((4, 1)\) moves to \((\ng 4, 1)\).`,
    distractorNotes: {
      B: md`This is a reflection across the **x**-axis. It flips up and down.`,
      C: md`This changes both signs, which is a 180° rotation about the origin.`,
      D: md`This switches the two numbers. A reflection across an axis keeps their order.`,
    },
  },
  {
    id: "8.G.3-05",
    standard: "NC.8.G.3",
    type: "mc",
    calculator: false,
    difficulty: 1,
    prompt: md`Point \(D(4, \ng 9)\) is rotated 180° about the origin. What are the coordinates of \(D'\)?`,
    choices: [md`\((\ng 4, \ng 9)\)`, md`\((\ng 4, 9)\)`, md`\((4, 9)\)`, md`\((9, 4)\)`],
    answer: "B",
    explanation: md`A 180° rotation about the origin changes both signs: \((4, \ng 9) \to (\ng 4, 9)\).`,
    distractorNotes: {
      A: md`This changes only the sign of \(x\). That is a reflection across the y-axis.`,
      C: md`This changes only the sign of \(y\). That is a reflection across the x-axis.`,
      D: md`This is a 90° counterclockwise rotation, only half of the turn.`,
    },
  },
  {
    id: "8.G.3-06",
    standard: "NC.8.G.3",
    type: "mc",
    calculator: false,
    difficulty: 1,
    prompt: md`Triangle RST is shown.

${grid([{ name: "triangle", points: [[2, 6], [2, 3], [7, 3]], labels: ["R", "S", "T"] }])}

Which point is the image of \(R\) after a 90° clockwise rotation about the origin?`,
    choices: [md`\((\ng 6, 2)\)`, md`\((\ng 2, \ng 6)\)`, md`\((6, \ng 2)\)`, md`\((6, 2)\)`],
    answer: "C",
    explanation: md`Point \(R\) is at \((2, 6)\). For 90° clockwise, the rule is \((x, y) \to (y, \ng x)\). So \((2, 6) \to (6, \ng 2)\). A quarter turn clockwise from the top right goes to the bottom right, so this makes sense.`,
    distractorNotes: {
      A: md`This is a 90° **counterclockwise** rotation.`,
      B: md`This is a 180° rotation, twice as far.`,
      D: md`The numbers are switched, but one sign also has to change.`,
    },
  },
  {
    id: "8.G.3-07",
    standard: "NC.8.G.3",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`Triangle DEF was translated to form triangle D′E′F′.

${pair("triangle", "DEF", [[-5, 3], [-2, 6], [-5, 6]], [[2, -5], [5, -2], [2, -2]])}

Which rule describes the translation?`,
    choices: [
      md`\((x, y) \to (x - 7, y + 8)\)`,
      md`\((x, y) \to (x - 8, y + 7)\)`,
      md`\((x, y) \to (x + 7, y - 8)\)`,
      md`\((x, y) \to (x + 7, y + 8)\)`,
    ],
    answer: "C",
    explanation: md`Follow one corner. \(D(\ng 5, 3)\) moves to \(D'(2, \ng 5)\). From \(\ng 5\) to 2 is 7 to the right, so add 7 to \(x\). From 3 to \(\ng 5\) is 8 down, so subtract 8 from \(y\).`,
    distractorNotes: {
      A: md`This goes from the image back to the original triangle.`,
      B: md`This switches the two distances and moves the wrong way.`,
      D: md`The triangle moved **down**, so 8 is subtracted from \(y\).`,
    },
  },
  {
    id: "8.G.3-08",
    standard: "NC.8.G.3",
    type: "numeric",
    calculator: false,
    difficulty: 2,
    prompt: md`Point \(G\) is translated 8 units to the left and 5 units up. Its image is \(G'(\ng 2, 1)\). What is the ***y***-coordinate of point \(G\)?`,
    answer: "-4",
    explanation: md`Work backward. \(G\) moved 5 units up to reach \(y = 1\), so it started 5 units lower: \(1 - 5 = \ng 4\).`,
  },
  {
    id: "8.G.3-09",
    standard: "NC.8.G.3",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`Triangle JKL has corners \(J(\ng 5, 2)\), \(K(\ng 2, 2)\) and \(L(\ng 5, 4)\). Which graph shows triangle JKL and its image after a reflection across the x-axis?`,
    choices: [
      choice("JKL", JKL, [[-5, -2], [-2, -2], [-5, -4]]),
      choice("JKL", JKL, [[5, 2], [2, 2], [5, 4]]),
      choice("JKL", JKL, [[5, -2], [2, -2], [5, -4]]),
      choice("JKL", JKL, [[-5, -4], [-2, -4], [-5, -2]]),
    ],
    answer: "A",
    explanation: md`A reflection across the x-axis keeps \(x\) and changes the sign of \(y\). So the image has corners \((\ng 5, \ng 2)\), \((\ng 2, \ng 2)\) and \((\ng 5, \ng 4)\). It looks like the triangle's mirror image, upside down below the x-axis.`,
    distractorNotes: {
      B: md`This is a reflection across the **y**-axis.`,
      C: md`This is a 180° rotation about the origin. Both signs changed.`,
      D: md`This is a translation 6 units down. The triangle isn't upside down, so it wasn't flipped.`,
    },
  },
  {
    id: "8.G.3-10",
    standard: "NC.8.G.3",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`Triangle STU has corners \(S(3, 3)\), \(T(6, 3)\) and \(U(3, 5)\). Which graph shows triangle STU and its image after a rotation 90° counterclockwise about the origin?`,
    choices: [
      choice("STU", STU, [[3, -3], [3, -6], [5, -3]]),
      choice("STU", STU, [[-3, 3], [-3, 6], [-5, 3]]),
      choice("STU", STU, [[-3, 3], [-6, 3], [-3, 5]]),
      choice("STU", STU, [[-3, -3], [-6, -3], [-3, -5]]),
    ],
    answer: "B",
    explanation: md`For 90° counterclockwise, the rule is \((x, y) \to (\ng y, x)\). So \(S(3, 3) \to (\ng 3, 3)\), \(T(6, 3) \to (\ng 3, 6)\) and \(U(3, 5) \to (\ng 5, 3)\).`,
    distractorNotes: {
      A: md`This is a 90° **clockwise** rotation.`,
      C: md`This is a reflection across the y-axis. It is on the correct side, but it was flipped, not turned.`,
      D: md`This is a 180° rotation, twice as far.`,
    },
  },
  {
    id: "8.G.3-11",
    standard: "NC.8.G.3",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`A transformation maps point \(H(\ng 3, 8)\) to \(H'(\ng 8, \ng 3)\). Which transformation could it be?`,
    choices: ["90° counterclockwise rotation about the origin", "90° clockwise rotation about the origin", "180° rotation about the origin", "reflection across the x-axis"],
    answer: "A",
    explanation: md`The numbers 3 and 8 switched places, so it is a 90° turn. For counterclockwise, the rule is \((x, y) \to (\ng y, x)\), so \((\ng 3, 8) \to (\ng 8, \ng 3)\). ✓`,
    distractorNotes: {
      B: md`Clockwise uses \((x, y) \to (y, \ng x)\), which gives \((8, 3)\).`,
      C: md`A 180° rotation changes both signs, which gives \((3, \ng 8)\).`,
      D: md`A reflection across the x-axis changes only \(y\), which gives \((\ng 3, \ng 8)\).`,
    },
  },
  {
    id: "8.G.3-12",
    standard: "NC.8.G.3",
    type: "numeric",
    calculator: false,
    difficulty: 2,
    prompt: md`Point \(V(\ng 7, 4)\) is reflected across the y-axis. What is the distance, in units, between \(V\) and \(V'\)?`,
    unit: "units",
    answer: "14",
    explanation: md`\(V\) is 7 units to the left of the y-axis. Its image is 7 units to the right, at \((7, 4)\). The distance between them is \(7 + 7 = 14\) units.`,
  },
  {
    id: "8.G.3-13",
    standard: "NC.8.G.3",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`Triangle ABC is shown.

${grid([{ name: "triangle", points: [[1, 2], [6, 3], [3, 7]], labels: ["A", "B", "C"] }])}

Imani flips this triangle over the x-axis. Then she slides it 5 units to the left. Where does corner \(C\) end up?`,
    choices: [md`\((\ng 8, 7)\)`, md`\((\ng 2, \ng 7)\)`, md`\((3, \ng 7)\)`, md`\((8, \ng 7)\)`],
    answer: "B",
    explanation: md`Point \(C\) is at \((3, 7)\). Reflect across the x-axis: \((3, 7) \to (3, \ng 7)\). Then go 5 units left: \(3 - 5 = \ng 2\). So corner \(C\) ends up at \((\ng 2, \ng 7)\).`,
    distractorNotes: {
      A: md`This reflects across the **y**-axis first.`,
      C: md`This stops after the reflection. The triangle still has to move left.`,
      D: md`This moves 5 units **right** at the end.`,
    },
  },
  {
    id: "8.G.3-14",
    standard: "NC.8.G.3",
    type: "numeric",
    calculator: true,
    difficulty: 2,
    prompt: md`Point \(E(\ng 4.65, \ng 7.38)\) is rotated 180° about the origin and then translated 9.6 units down. What is the ***y***-coordinate of its final image?`,
    answer: "-2.22",
    explanation: md`A 180° rotation changes both signs: \((\ng 4.65, \ng 7.38) \to (4.65, 7.38)\). Then going down subtracts from \(y\): \(7.38 - 9.6 = \ng 2.22\).`,
  },
  {
    id: "8.G.3-15",
    standard: "NC.8.G.3",
    type: "numeric",
    calculator: true,
    difficulty: 2,
    prompt: md`Priya uses a coordinate grid to program a robot arm. Each unit on the grid is 1 inch.

- The arm starts at \((\ng 3.85, 12.6)\).
- It moves 7.48 inches to the right and 15.75 inches down.

What is the ***y***-coordinate of the point where the arm stops?`,
    answer: "-3.15",
    explanation: md`Only the up-or-down move changes \(y\). Down means subtract: \(12.6 - 15.75 = \ng 3.15\).`,
  },
  {
    id: "8.G.3-16",
    standard: "NC.8.G.3",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`Which sequence of transformations maps point \(Q(3, \ng 8)\) to \(Q'(\ng 3, \ng 2)\)?`,
    choices: [
      "a reflection across the x-axis, then a translation 6 units down",
      "a reflection across the y-axis, then a translation 6 units down",
      "a 180° rotation about the origin, then a translation 6 units up",
      "a reflection across the y-axis, then a translation 6 units up",
    ],
    answer: "D",
    explanation: md`Reflect across the y-axis: \((3, \ng 8) \to (\ng 3, \ng 8)\). Then go 6 units up: \(\ng 8 + 6 = \ng 2\). The point ends at \((\ng 3, \ng 2)\). ✓`,
    distractorNotes: {
      A: md`This ends at \((3, 2)\). Reflecting across the x-axis changes \(y\), not \(x\).`,
      B: md`This ends at \((\ng 3, \ng 14)\). The translation goes the wrong way.`,
      C: md`This ends at \((\ng 3, 14)\). The rotation changes the sign of \(y\) too.`,
    },
  },
  {
    id: "8.G.3-17",
    standard: "NC.8.G.3",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`The rule \((x, y) \to (y, \ng x)\) is used on every point of a figure. Which transformation does the rule describe?`,
    choices: ["reflection across the x-axis", "180° rotation about the origin", "90° counterclockwise rotation about the origin", "90° clockwise rotation about the origin"],
    answer: "D",
    explanation: md`Test an easy point. The rule takes \((5, 1)\) to \((1, \ng 5)\). That moves from the top right to the bottom right, which is a quarter turn clockwise.`,
    distractorNotes: {
      A: md`A reflection across the x-axis is \((x, y) \to (x, \ng y)\). It doesn't switch the numbers.`,
      B: md`A 180° rotation is \((x, y) \to (\ng x, \ng y)\). It doesn't switch the numbers.`,
      C: md`Counterclockwise is \((x, y) \to (\ng y, x)\). The sign change is on the other number.`,
    },
  },
  {
    id: "8.G.3-18",
    standard: "NC.8.G.3",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`Which point does ***not*** move when it is reflected across the x-axis?`,
    choices: [md`\((\ng 7, \ng 7)\)`, md`\((0, 7)\)`, md`\((7, 0)\)`, md`\((7, 7)\)`],
    answer: "C",
    explanation: md`A point stays put only if it is on the mirror line. The x-axis is where \(y = 0\), so \((7, 0)\) is on it. Changing the sign of 0 leaves it 0.`,
    distractorNotes: {
      A: md`This point moves to \((\ng 7, 7)\). Having two equal numbers doesn't put it on the x-axis.`,
      B: md`This point is on the **y**-axis. It moves to \((0, \ng 7)\).`,
      D: md`This point moves to \((7, \ng 7)\). Having two equal numbers doesn't put it on the x-axis.`,
    },
  },
  {
    id: "8.G.3-19",
    standard: "NC.8.G.3",
    type: "mc",
    calculator: false,
    difficulty: 3,
    prompt: md`Ben moved triangle NPQ in two steps. It landed on triangle WXY.

${grid([
  { name: "triangle", points: [[2, 3], [6, 3], [2, 5]], labels: ["N", "P", "Q"] },
  { name: "triangle", points: [[-6, -3], [-6, -7], [-4, -3]], labels: ["W", "X", "Y"], image: true },
])}

- Corner \(N\) landed on \(W\), \(P\) landed on \(X\), and \(Q\) landed on \(Y\).
- Ben's second step was a translation 9 units left and 1 unit down.

What was Ben's first step?`,
    choices: ["reflection across the x-axis", "180° rotation about the origin", "90° counterclockwise rotation about the origin", "90° clockwise rotation about the origin"],
    answer: "D",
    explanation: md`Undo the translation first. Go 9 units right and 1 unit up: \(W(\ng 6, \ng 3) \to (3, \ng 2)\) and \(X(\ng 6, \ng 7) \to (3, \ng 6)\). So the first step took \(N(2, 3)\) to \((3, \ng 2)\) and \(P(6, 3)\) to \((3, \ng 6)\). That is the rule \((x, y) \to (y, \ng x)\), a 90° clockwise rotation.`,
    distractorNotes: {
      A: md`This takes \(N\) to \((2, \ng 3)\). After the translation it would be at \((\ng 7, \ng 4)\), not at \(W\).`,
      B: md`This takes \(N\) to \((\ng 2, \ng 3)\). After the translation it would be at \((\ng 11, \ng 4)\), not at \(W\).`,
      C: md`This takes \(N\) to \((\ng 3, 2)\). After the translation it would be at \((\ng 12, 1)\), not at \(W\).`,
    },
  },
  {
    id: "8.G.3-20",
    standard: "NC.8.G.3",
    type: "numeric",
    calculator: false,
    difficulty: 3,
    prompt: md`Point \(S(a, b)\) is reflected across the y-axis. Then it is translated 5 units to the right and 9 units down. Its final image is at \((2, \ng 4)\). What is the value of \(a + b\)?`,
    answer: "8",
    explanation: md`Undo the last move first. Go 5 units left and 9 units up: \((2, \ng 4) \to (\ng 3, 5)\). Then undo the reflection by reflecting across the y-axis again: \((\ng 3, 5) \to (3, 5)\). So \(a = 3\), \(b = 5\), and \(a + b = 8\).`,
  },
];

/** NC.8.G.2: use translations, reflections and rotations to define congruence. */
const g2: Problem[] = [
  {
    id: "8.G.2-01",
    standard: "NC.8.G.2",
    type: "numeric",
    calculator: false,
    difficulty: 1,
    prompt: md`Triangle ABC is shown.

${fig({
  kind: "geometry",
  alt: "Triangle ABC. AB = 17 cm, BC = 9 cm and AC = 14 cm.",
  size: 210,
  points: { A: [0, 0], B: [17, 0], C: [11.8824, 7.4037] },
  polygons: [{ points: ["A", "B", "C"] }],
  names: { A: "auto", B: "auto", C: "auto" },
  segments: [{ from: "A", to: "B", label: "17 cm" }, { from: "B", to: "C", label: "9 cm" }, { from: "A", to: "C", label: "14 cm" }],
})}

The triangle is reflected across a line to form triangle A′B′C′. What is the length of \(\overline{A'C'}\), in centimeters?`,
    unit: "cm",
    answer: "14",
    explanation: md`A reflection never changes lengths. \(\overline{A'C'}\) is the image of \(\overline{AC}\), so it is also 14 cm long.`,
  },
  {
    id: "8.G.2-02",
    standard: "NC.8.G.2",
    type: "mc",
    calculator: false,
    difficulty: 1,
    prompt: md`In triangle EFG, \(m\angle E = 48^\circ\). The triangle is rotated 90° clockwise about the origin. What is \(m\angle E'\)?`,
    choices: ["42°", "48°", "90°", "138°"],
    answer: "B",
    explanation: md`A rotation turns the whole triangle, but it doesn't change its angles. So \(m\angle E' = m\angle E = 48^\circ\).`,
    distractorNotes: {
      A: md`This is \(90 - 48\). The turn doesn't change the angle.`,
      C: md`This is how far the triangle turned, not the size of its angle.`,
      D: md`This is \(48 + 90\). The turn isn't added to the angle.`,
    },
  },
  {
    id: "8.G.2-03",
    standard: "NC.8.G.2",
    type: "mc",
    calculator: false,
    difficulty: 1,
    prompt: md`Quadrilateral ABCD is congruent to quadrilateral WXYZ. Which side must be the same length as \(\overline{CD}\)?`,
    choices: [md`\(\overline{WX}\)`, md`\(\overline{XY}\)`, md`\(\overline{YZ}\)`, md`\(\overline{WZ}\)`],
    answer: "C",
    explanation: md`The letters match in order: \(C\) is third and goes with \(Y\), and \(D\) is fourth and goes with \(Z\). So \(\overline{CD}\) matches \(\overline{YZ}\).`,
    distractorNotes: {
      A: md`\(W\) and \(X\) are first and second, so this side matches \(\overline{AB}\).`,
      B: md`\(X\) and \(Y\) are second and third, so this side matches \(\overline{BC}\).`,
      D: md`\(W\) and \(Z\) are first and fourth, so this side matches \(\overline{AD}\).`,
    },
  },
  {
    id: "8.G.2-04",
    standard: "NC.8.G.2",
    type: "mc",
    calculator: false,
    difficulty: 1,
    prompt: md`Omar draws a triangle and then changes it. Which change gives a triangle that is ***not*** the same size as the one he started with?`,
    choices: ["turning it 180° about the origin", "sliding it 6 units to the left", "flipping it over the y-axis", "making every side twice as long"],
    answer: "D",
    explanation: md`Rotations, translations and reflections are rigid motions. They keep every side length. Making the sides twice as long changes the size.`,
    distractorNotes: {
      A: md`This is a rotation. It keeps every side length.`,
      B: md`This is a translation. It keeps every side length.`,
      C: md`This is a reflection. It keeps every side length.`,
    },
  },
  {
    id: "8.G.2-05",
    standard: "NC.8.G.2",
    type: "mc",
    calculator: false,
    difficulty: 1,
    prompt: md`Triangle DEF and its image, triangle D′E′F′, are shown.

${pair("triangle", "DEF", [[-6, 2], [-2, 2], [-6, 5]], [[6, 2], [2, 2], [6, 5]])}

Which transformation maps triangle DEF onto triangle D′E′F′?`,
    choices: ["reflection across the x-axis", "reflection across the y-axis", "180° rotation about the origin", "translation 12 units to the right"],
    answer: "B",
    explanation: md`The triangle flips from left to right over the y-axis. \(D(\ng 6, 2)\) goes to \((6, 2)\), and \(E(\ng 2, 2)\) goes to \((2, 2)\). Only \(x\) changes sign.`,
    distractorNotes: {
      A: md`This would flip the triangle down below the x-axis.`,
      C: md`This would put the image below the x-axis, at the bottom right.`,
      D: md`This works for \(D\), but it would take \(E(\ng 2, 2)\) to \((10, 2)\). The triangle is flipped, so it didn't just slide.`,
    },
  },
  {
    id: "8.G.2-06",
    standard: "NC.8.G.2",
    type: "mc",
    calculator: false,
    difficulty: 1,
    prompt: md`Lines \(p\) and \(q\) are parallel. Both lines are rotated 90° clockwise about the origin. Which statement about their images is true?`,
    choices: ["They are parallel, and the same distance apart as before.", "They are parallel, but closer together than before.", "They are perpendicular to each other.", "They cross at the origin."],
    answer: "A",
    explanation: md`A rotation is a rigid motion. It keeps all distances and angles the same, so parallel lines stay parallel and stay the same distance apart.`,
    distractorNotes: {
      B: md`A rigid motion never changes distances.`,
      C: md`Each line is perpendicular to where **it** used to be. The two lines turned together, so they are still parallel to each other.`,
      D: md`The lines turn around the origin. That doesn't pull them onto it.`,
    },
  },
  {
    id: "8.G.2-07",
    standard: "NC.8.G.2",
    type: "numeric",
    calculator: false,
    difficulty: 2,
    prompt: md`A sequence of rigid motions maps triangle ABC onto triangle DEF. \(A\) goes to \(D\), \(B\) goes to \(E\), and \(C\) goes to \(F\).

- \(AB = 4x - 3\)
- \(DE = 29\)

What is the value of \(x\)?`,
    answer: "8",
    explanation: md`\(\overline{AB}\) goes to \(\overline{DE}\), so the lengths are equal: \(4x - 3 = 29\). Add 3 to both sides: \(4x = 32\). Divide by 4: \(x = 8\).`,
  },
  {
    id: "8.G.2-08",
    standard: "NC.8.G.2",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`Triangle ABC is congruent to triangle A′B′C′.

${pair("triangle", "ABC", [[-7, 2], [-3, 2], [-7, 5]], [[2, -2], [6, -2], [2, -5]])}

Which sequence of transformations maps triangle ABC onto triangle A′B′C′?`,
    choices: [
      "a reflection across the x-axis, then a translation 9 units to the right",
      "a reflection across the y-axis, then a translation 4 units down",
      "a 180° rotation about the origin, then a translation 1 unit to the left",
      "a translation 9 units to the right, then a reflection across the y-axis",
    ],
    answer: "A",
    explanation: md`The image is upside down, so start with a reflection across the x-axis. \(A(\ng 7, 2) \to (\ng 7, \ng 2)\). Then 9 units right gives \((2, \ng 2)\). ✓ Check \(C\): \((\ng 7, 5) \to (\ng 7, \ng 5) \to (2, \ng 5)\). ✓`,
    distractorNotes: {
      B: md`This takes \(A\) to \((7, 2)\) and then \((7, \ng 2)\), not \((2, \ng 2)\).`,
      C: md`This covers the bottom side, but it takes \(A\) to \((6, \ng 2)\), where \(B'\) should be. The triangle was flipped, not turned.`,
      D: md`This takes \(A\) to \((2, 2)\) and then \((\ng 2, 2)\). The flip has to be across the x-axis.`,
    },
  },
  {
    id: "8.G.2-09",
    standard: "NC.8.G.2",
    type: "numeric",
    calculator: true,
    difficulty: 2,
    prompt: md`\(\triangle PQR \cong \triangle STU\).

- \(PQ = 8.45\) meters
- \(TU = 6.78\) meters
- \(PR = 11.96\) meters

What is the perimeter of triangle PQR, in meters?`,
    unit: "meters",
    answer: "27.19",
    explanation: md`The missing side is \(\overline{QR}\). \(Q\) matches \(T\) and \(R\) matches \(U\), so \(QR = TU = 6.78\). The perimeter is \(8.45 + 6.78 + 11.96 = 27.19\) meters.`,
  },
  {
    id: "8.G.2-10",
    standard: "NC.8.G.2",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`A reflection followed by a translation maps one triangle onto another.

- \(G\) goes to \(M\).
- \(H\) goes to \(K\).
- \(J\) goes to \(L\).

Which statement is true?`,
    choices: [
      md`\(\triangle GHJ \cong \triangle KLM\)`,
      md`\(\triangle GHJ \cong \triangle LMK\)`,
      md`\(\triangle GHJ \cong \triangle MKL\)`,
      md`\(\triangle GHJ \cong \triangle MLK\)`,
    ],
    answer: "C",
    explanation: md`Write the matching corners in the same order. \(G\), \(H\), \(J\) go to \(M\), \(K\), \(L\). So \(\triangle GHJ \cong \triangle MKL\).`,
    distractorNotes: {
      A: md`This puts the letters in alphabetical order. It would match \(G\) with \(K\).`,
      B: md`This would match \(G\) with \(L\), but \(G\) goes to \(M\).`,
      D: md`\(G\) and \(M\) match, but \(H\) and \(J\) are matched with the wrong corners.`,
    },
  },
  {
    id: "8.G.2-11",
    standard: "NC.8.G.2",
    type: "numeric",
    calculator: true,
    difficulty: 2,
    prompt: md`\(\triangle ABC \cong \triangle XYZ\). \(m\angle A = 52.6^\circ\) and \(m\angle Y = 71.8^\circ\). What is \(m\angle Z\), in degrees?`,
    unit: "degrees",
    answer: "55.6",
    explanation: md`Angle \(X\) matches angle \(A\), so \(m\angle X = 52.6^\circ\). The angles of triangle XYZ add up to 180°: \(180 - 52.6 - 71.8 = 55.6\).`,
  },
  {
    id: "8.G.2-12",
    standard: "NC.8.G.2",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`Which graph shows two ***congruent*** figures?`,
    choices: [
      grid([{ name: "rectangle", points: [[-5, 2], [-3, 2], [-3, 6], [-5, 6]], labels: ["A", "B", "C", "D"] }, { name: "rectangle", points: [[2, 2], [4, 2], [4, 5], [2, 5]], labels: ["E", "F", "G", "H"], image: true }], 6, { small: true }),
      grid([{ name: "rectangle", points: [[-5, 2], [-3, 2], [-3, 6], [-5, 6]], labels: ["A", "B", "C", "D"] }, { name: "rectangle", points: [[-5, -5], [3, -5], [3, -4], [-5, -4]], labels: ["E", "F", "G", "H"], image: true }], 6, { small: true }),
      grid([{ name: "triangle", points: [[-6, 2], [-2, 2], [-4, 6]], labels: ["A", "B", "C"] }, { name: "triangle", points: [[2, 2], [6, 2], [2, 6]], labels: ["D", "E", "F"], image: true }], 6, { small: true }),
      grid([{ name: "triangle", points: [[-6, 2], [-2, 2], [-6, 5]], labels: ["A", "B", "C"] }, { name: "triangle", points: [[5, 2], [5, 6], [2, 2]], labels: ["D", "E", "F"], image: true }], 6, { small: true }),
    ],
    answer: "D",
    explanation: md`In the last graph, both are right triangles with legs of 4 units and 3 units. One can be turned and slid to fit exactly on the other, so they are congruent.`,
    distractorNotes: {
      A: md`Both rectangles are 2 units wide, but one is 4 units tall and the other is 3.`,
      B: md`Both rectangles have an area of 8, but one is 2 by 4 and the other is 8 by 1. The same area isn't enough.`,
      C: md`The triangles have the same base and height, but only one has a right angle.`,
    },
  },
  {
    id: "8.G.2-13",
    standard: "NC.8.G.2",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`Lila says that triangles ABC and DEF aren't congruent because one of them is upside down.

${grid([
  { name: "triangle", points: [[2, 2], [7, 2], [2, 5]], labels: ["A", "B", "C"] },
  { name: "triangle", points: [[-2, -2], [-7, -2], [-2, -5]], labels: ["D", "E", "F"], image: true },
])}

Which statement about the triangles is true?`,
    choices: [
      "They are congruent, because a 180° rotation about the origin maps one onto the other.",
      "They are congruent, because any two triangles with the same area are congruent.",
      "They are not congruent, because congruent figures must face the same way.",
      "They are not congruent, because no single transformation maps one onto the other.",
    ],
    answer: "A",
    explanation: md`A 180° rotation changes both signs: \(A(2, 2) \to (\ng 2, \ng 2)\), \(B(7, 2) \to (\ng 7, \ng 2)\) and \(C(2, 5) \to (\ng 2, \ng 5)\). Those are \(D\), \(E\) and \(F\). A rigid motion maps one triangle onto the other, so they are congruent.`,
    distractorNotes: {
      B: md`They are congruent, but this reason is false. Triangles with different shapes can have the same area.`,
      C: md`Turning or flipping a figure doesn't change its size or shape.`,
      D: md`One does: a 180° rotation about the origin.`,
    },
  },
  {
    id: "8.G.2-14",
    standard: "NC.8.G.2",
    type: "numeric",
    calculator: true,
    difficulty: 2,
    prompt: md`Triangle ABC is rotated to form triangle DEF, so \(\triangle ABC \cong \triangle DEF\).

- Angle \(B\) is a right angle.
- \(AB = 7.6\) cm
- \(EF = 12.35\) cm

What is the area of triangle DEF, in square centimeters?`,
    unit: "square cm",
    answer: "46.93",
    explanation: md`Angle \(E\) matches angle \(B\), so it is the right angle, and the legs are \(\overline{DE}\) and \(\overline{EF}\). \(DE = AB = 7.6\) cm. The area is \(\tfrac12 \times 7.6 \times 12.35 = 46.93\) square centimeters.`,
  },
  {
    id: "8.G.2-15",
    standard: "NC.8.G.2",
    type: "numeric",
    calculator: true,
    difficulty: 2,
    prompt: md`Quadrilateral ABCD is congruent to quadrilateral EFGH.

- The perimeter of ABCD is 41.2 feet.
- \(EF = 9.85\) feet
- \(FG = 12.7\) feet
- \(GH = 7.96\) feet

What is the length of \(\overline{AD}\), in feet?`,
    unit: "feet",
    answer: "10.69",
    explanation: md`Matching sides are equal: \(AB = 9.85\), \(BC = 12.7\) and \(CD = 7.96\). Those three add up to 30.51 feet. The last side is \(41.2 - 30.51 = 10.69\) feet.`,
  },
  {
    id: "8.G.2-16",
    standard: "NC.8.G.2",
    type: "numeric",
    calculator: true,
    difficulty: 2,
    prompt: md`Tomás makes a stained glass window from 14 triangles.

- Every triangle is a rotation or reflection of the same pattern piece.
- The sides of the pattern piece are 4.85 inches, 6.2 inches and 7.87 inches.
- He puts copper tape around all the edges of each triangle.

How many inches of copper tape does he need?`,
    unit: "inches",
    answer: "264.88",
    explanation: md`Rotations and reflections don't change side lengths, so all 14 triangles are congruent. The perimeter of each one is \(4.85 + 6.2 + 7.87 = 18.92\) inches. For 14 triangles, he needs \(14 \times 18.92 = 264.88\) inches.`,
  },
  {
    id: "8.G.2-17",
    standard: "NC.8.G.2",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`Trapezoid ABCD is congruent to trapezoid A′B′C′D′.

${pair("trapezoid", "ABCD", [[2, 3], [7, 3], [5, 6], [2, 6]], [[-3, -7], [-3, -2], [-6, -4], [-6, -7]])}

Which sequence of transformations maps ABCD onto A′B′C′D′?`,
    choices: [
      "a reflection across the y-axis, then a translation 10 units down",
      "a 90° clockwise rotation about the origin, then a translation 6 units to the left",
      "a 90° counterclockwise rotation about the origin, then a translation 9 units down",
      "a 180° rotation about the origin, then a translation 4 units down",
    ],
    answer: "C",
    explanation: md`\(\overline{AB}\) goes across, but \(\overline{A'B'}\) goes straight up. That is a quarter turn counterclockwise. The rotation takes \(A(2, 3) \to (\ng 3, 2)\) and \(B(7, 3) \to (\ng 3, 7)\). Then 9 units down gives \((\ng 3, \ng 7)\) and \((\ng 3, \ng 2)\). ✓`,
    distractorNotes: {
      A: md`This takes \(A\) to \((\ng 2, 3)\) and then \((\ng 2, \ng 7)\), not \((\ng 3, \ng 7)\). The figure was turned, not flipped.`,
      B: md`This takes \(A\) to \((3, \ng 2)\) and then \((\ng 3, \ng 2)\), where \(B'\) should be. It turns the wrong way.`,
      D: md`This takes \(A\) to \((\ng 2, \ng 3)\) and then \((\ng 2, \ng 7)\), not \((\ng 3, \ng 7)\). It turns too far.`,
    },
  },
  {
    id: "8.G.2-18",
    standard: "NC.8.G.2",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`A figure is reflected across the x-axis. Then the image is reflected across the y-axis. Which single transformation always has the same result?`,
    choices: ["reflection across the x-axis", "90° clockwise rotation about the origin", "90° counterclockwise rotation about the origin", "180° rotation about the origin"],
    answer: "D",
    explanation: md`The first reflection changes the sign of \(y\), and the second changes the sign of \(x\). Together, \((x, y) \to (\ng x, \ng y)\). That is a 180° rotation about the origin. For example, \((3, 1) \to (3, \ng 1) \to (\ng 3, \ng 1)\).`,
    distractorNotes: {
      A: md`This stops after the first reflection.`,
      B: md`A 90° rotation switches the two numbers. These reflections don't.`,
      C: md`A 90° rotation switches the two numbers. These reflections don't.`,
    },
  },
  {
    id: "8.G.2-19",
    standard: "NC.8.G.2",
    type: "numeric",
    calculator: false,
    difficulty: 3,
    prompt: md`A reflection followed by a rotation maps triangle ABC onto triangle DEF. \(A\) goes to \(D\), \(B\) goes to \(E\), and \(C\) goes to \(F\).

- \(AB = 2x + 5\)
- \(DE = 4x - 9\)
- \(BC = x + 6\)
- \(DF = 3x - 4\)

What is the perimeter of triangle ABC?`,
    unit: "units",
    answer: "49",
    explanation: md`The moves are rigid motions, so \(AB = DE\): \(2x + 5 = 4x - 9\). Subtract \(2x\) and add 9: \(14 = 2x\), so \(x = 7\). Then \(AB = 2(7) + 5 = 19\), \(BC = 7 + 6 = 13\), and \(AC = DF = 3(7) - 4 = 17\). The perimeter is \(19 + 13 + 17 = 49\) units.`,
  },
  {
    id: "8.G.2-20",
    standard: "NC.8.G.2",
    type: "mc",
    calculator: false,
    difficulty: 3,
    prompt: md`Marco and Nina each start with the same triangle on a coordinate grid.

- Marco reflects it across the y-axis and then translates it 4 units to the right.
- Nina translates it 4 units to the right and then reflects it across the y-axis.

Which statement about their final images is true?`,
    choices: [
      "The images are congruent and in the same place.",
      "The images are congruent, and Marco's is 8 units to the right of Nina's.",
      "The images are congruent, and Marco's is 4 units to the right of Nina's.",
      "The images are not congruent, because the moves were in a different order.",
    ],
    answer: "B",
    explanation: md`Both used only rigid motions, so both images are congruent to the first triangle and to each other. Now follow a point, such as \((3, 1)\). Marco: \((3, 1) \to (\ng 3, 1) \to (1, 1)\). Nina: \((3, 1) \to (7, 1) \to (\ng 7, 1)\). Marco's point is 8 units to the right of Nina's. This works for every point: Marco's \(x\) is \(\ng x + 4\), and Nina's is \(\ng x - 4\).`,
    distractorNotes: {
      A: md`The order matters here. Nina's reflection turns her 4 units right into 4 units left.`,
      C: md`Marco ends 4 units right of the plain reflection, but Nina ends 4 units **left** of it. That is 8 units apart.`,
      D: md`The order can change where an image is, but rigid motions never change its size or shape.`,
    },
  },
];

export const problems: Problem[] = [...g2, ...g3];
