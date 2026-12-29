import type { FigureSpec, XY } from "./types";

/** At least one figure of every kind, with the features content will need. Shown at #/figures and used in tests. */
export const FIGURE_EXAMPLES: Record<string, FigureSpec> = {
  "plane: proportional relationship": {
    kind: "plane", alt: "A line from the origin through (4, 10).", title: "Trail Mix Prices",
    x: [0, 8], y: [0, 20], step: [1, 2], xLabel: "Weight (pounds)", yLabel: "Cost (dollars)",
    lines: [{ through: [[0, 0], [4, 10]], ray: true }], points: [{ at: [4, 10], label: "(4, 10)", dir: "nw" }],
  },
  "plane: two lines": {
    kind: "plane", alt: "Two lines that cross.", x: [-6, 6], y: [-6, 6],
    lines: [{ through: [[0, 1], [1, 3]], label: "p" }, { through: [[0, 4], [1, 3]], color: 2, dashed: true, label: "q" }],
  },
  "plane: transformation": {
    kind: "plane", alt: "Triangle ABC and its image.", x: [-6, 6], y: [-6, 6],
    polygons: [
      { points: [[-5, 1], [-2, 1], [-2, 4]], labels: ["A", "B", "C"] },
      { points: [[2, -5], [5, -5], [5, -2]], labels: ["A′", "B′", "C′"], color: 2, dashed: true },
    ],
  },
  "plane: scatter plot with a break": {
    kind: "plane", alt: "A scatter plot that goes down to the right, with a line of fit.", x: [0, 8], y: [60, 100], step: [1, 5], breakY: true,
    xLabel: "Hours of TV", yLabel: "Test score",
    points: ([[1, 96], [2, 91], [2, 88], [3, 87], [4, 82], [5, 80], [6, 71], [7, 70]] as XY[]).map((at) => ({ at })),
    lines: [{ through: [[0, 99], [8, 65]], color: 2 }],
  },
  "plane: small choice, curve": {
    kind: "plane", alt: "A parabola that opens up.", small: true, x: [-6, 6], y: [-6, 6],
    paths: [{ points: [-3, -2, -1, 0, 1, 2, 3].map((x): XY => [x, x * x - 4]), smooth: true, arrows: "both" }],
  },
  "plane: small choice, not a function": {
    kind: "plane", alt: "An ellipse centered at the origin.", small: true, x: [-6, 6], y: [-6, 6], ellipses: [{ center: [0, 0], rx: 5, ry: 3 }],
  },
  "plane: story graph without numbers": {
    kind: "plane", alt: "A graph that rises, stays level, then falls to 0.", small: true, noNumbers: true, x: [0, 10], y: [0, 8], xLabel: "Time", yLabel: "Distance from home",
    paths: [{ points: [[0, 0], [3, 6], [6, 6], [9, 0]] }],
  },
  "plane: grid paper": {
    kind: "plane", alt: "A rectangle 4 squares long and 3 squares tall.", small: true, noAxes: true, x: [0, 8], y: [0, 6], xLabel: "Side of each square = 2 feet",
    polygons: [{ points: [[2, 1], [6, 1], [6, 4], [2, 4]] }],
  },
  "number line: ray": { kind: "numberLine", alt: "An open circle at ⁻2 and shading to the right.", min: -5, max: 5, ranges: [{ from: -2, openFrom: true }] },
  "number line: points": {
    kind: "numberLine", alt: "Points P and Q on a number line from 0 to 2.", min: 0, max: 2, step: 0.25, labelEvery: 0.5,
    points: [{ at: 0.75, label: "P" }, { at: 1.5, label: "Q", color: 2 }],
  },
  "dot plot: two groups": {
    kind: "dotPlot", alt: "Dot plots of books read by two classes.", min: 0, max: 10, axisLabel: "Books read",
    rows: [{ name: "Class A", values: [1, 2, 2, 3, 3, 3, 4, 5] }, { name: "Class B", values: [4, 5, 6, 6, 7, 7, 7, 9] }],
  },
  "box plot: two groups": {
    kind: "boxPlot", alt: "Box plots of heights of two teams.", min: 50, max: 80, step: 2, labelEvery: 10, axisLabel: "Height (inches)",
    rows: [{ name: "Team 1", five: [54, 58, 61, 66, 72] }, { name: "Team 2", five: [60, 64, 68, 72, 78] }],
  },
  histogram: {
    kind: "bars", histogram: true, alt: "A histogram of ages.", xLabel: "Age (years)", yLabel: "People",
    bars: [{ label: "0–9", value: 4 }, { label: "10–19", value: 9 }, { label: "20–29", value: 6 }, { label: "30–39", value: 0 }, { label: "40–49", value: 2 }],
  },
  "bar chart": { kind: "bars", alt: "A bar chart of pets.", title: "Pets", bars: [{ label: "Dog", value: 12 }, { label: "Cat", value: 9 }, { label: "Fish", value: 5 }], yLabel: "Students" },
  "geometry: angles at a point": {
    kind: "geometry", alt: "Two lines cross. One angle is 50°, and the angle across from it is labeled (3x + 5)°.",
    points: { P: [0, 0], A: [-5, 0], B: [5, 0], C: [3.86, 4.6], D: [-3.86, -4.6] },
    segments: [{ from: "A", to: "B", arrows: "both" }, { from: "D", to: "C", arrows: "both" }],
    angles: [{ at: "P", from: "B", to: "C", label: "50°" }, { at: "P", from: "A", to: "D", label: "(3x + 5)°" }],
  },
  "geometry: right triangle": {
    kind: "geometry", alt: "A right triangle with legs 6 cm and 8 cm and hypotenuse c.", size: 200, points: { A: [0, 0], B: [8, 0], C: [0, 6] },
    polygons: [{ points: ["A", "B", "C"] }], names: { A: "auto", B: "auto", C: "auto" },
    segments: [{ from: "A", to: "B", label: "8 cm" }, { from: "A", to: "C", label: "6 cm" }, { from: "B", to: "C", label: "c" }],
    angles: [{ at: "A", from: "B", to: "C", right: true }],
  },
  "geometry: parallel lines": {
    kind: "geometry", alt: "Parallel lines cut by a transversal.",
    points: { A: [-5, 2], B: [5, 2], C: [-5, -2], D: [5, -2], P: [-1.5, 2], Q: [1.5, -2], T: [-3, 4], U: [3, -4] },
    segments: [{ from: "A", to: "B", arrows: "both", parallel: 1 }, { from: "C", to: "D", arrows: "both", parallel: 1 }, { from: "T", to: "U", arrows: "both" }],
    angles: [{ at: "P", from: "B", to: "T", label: "127°" }, { at: "Q", from: "C", to: "U", label: "x°" }],
  },
  "geometry: circle and sector": {
    kind: "geometry", alt: "A circle with radius 6 cm and a shaded 90° slice.", size: 170, points: { G: [0, 0], N: [0, 6], P: [6, 0] },
    circles: [{ center: "G", r: 6 }], sectors: [{ center: "G", r: 6, from: "P", to: "N" }], segments: [{ from: "G", to: "P", label: "6 cm", side: "right" }],
    names: { G: "sw", N: "n", P: "e" }, dots: ["G"],
  },
  "geometry: composite figure": {
    kind: "geometry", alt: "An L-shaped figure with side lengths.", points: { A: [0, 0], B: [10, 0], C: [10, 4], D: [4, 4], E: [4, 8], F: [0, 8] },
    polygons: [{ points: ["A", "B", "C", "D", "E", "F"] }],
    segments: [{ from: "A", to: "B", label: "10 ft" }, { from: "B", to: "C", label: "4 ft" }, { from: "D", to: "E", label: "4 ft", side: "right" }, { from: "E", to: "F", label: "4 ft" }, { from: "F", to: "A", label: "8 ft" }],
  },
  "geometry: equal sides, not to scale": {
    kind: "geometry", alt: "An isosceles triangle with a 40° angle at the top.", size: 180, notToScale: true, points: { A: [0, 0], B: [6, 0], C: [3, 7] },
    polygons: [{ points: ["A", "B", "C"], fill: false }], segments: [{ from: "A", to: "C", ticks: 1 }, { from: "B", to: "C", ticks: 1 }],
    angles: [{ at: "C", from: "A", to: "B", label: "40°" }, { at: "A", from: "B", to: "C", label: "y°", arcs: 2 }],
  },
  "solid: prism": { kind: "solid", shape: "prism", alt: "A rectangular prism, 8 in by 3 in by 5 in.", w: 8, h: 5, d: 3, labels: { w: "8 in", h: "5 in", d: "3 in" } },
  "solid: triangular prism": { kind: "solid", shape: "triangularPrism", alt: "A triangular prism.", base: 6, h: 4, length: 10, labels: { base: "6 cm", h: "4 cm", length: "10 cm", slant: "5 cm" } },
  "solid: pyramid": { kind: "solid", shape: "pyramid", alt: "A square pyramid.", w: 6, d: 6, h: 7, labels: { w: "6 m", d: "6 m", h: "7 m" } },
  "solid: pyramid with slant height": { kind: "solid", shape: "pyramid", alt: "A square pyramid.", w: 6, d: 6, h: 7, labels: { w: "6 m", d: "6 m", slant: "7.6 m" } },
  "solid: cylinder": { kind: "solid", shape: "cylinder", alt: "A cylinder with radius 3 cm and height 8 cm.", r: 3, h: 8, labels: { r: "3 cm", h: "8 cm" } },
  "solid: cone": { kind: "solid", shape: "cone", alt: "A cone with radius 5 cm and height 9 cm.", r: 5, h: 9, labels: { r: "5 cm", h: "9 cm", slant: "10.3 cm" } },
  "solid: narrow cone": { kind: "solid", shape: "cone", alt: "A cone with diameter 6 inches and height 14 inches.", r: 3, h: 14, labels: { diameter: "6 inches", h: "14 inches" } },
  "solid: sphere": { kind: "solid", shape: "sphere", alt: "A sphere with diameter 12 in.", r: 6, labels: { diameter: "12 in" } },
  spinner: { kind: "spinner", alt: "A spinner with four equal sections: red, blue, green, blue.", sectors: [{ label: "Red" }, { label: "Blue" }, { label: "Green" }, { label: "Blue" }] },
  "spinner: unequal": { kind: "spinner", alt: "A spinner that is half A, a quarter B and a quarter C.", title: "Spinner 1", sectors: [{ label: "A", size: 2 }, { label: "B" }, { label: "C" }] },
  "tree: outcomes": {
    kind: "tree", alt: "A tree diagram of coin and spinner outcomes.", heads: ["Coin", "Spinner"],
    children: ["Heads", "Tails"].map((label) => ({ label, children: ["1", "2", "3"].map((l) => ({ label: l })) })),
  },
  "tree: probabilities": {
    kind: "tree", alt: "A tree diagram for drawing two marbles.", heads: ["1st", "2nd"],
    children: [
      { label: "Red", branch: "3/5", children: [{ label: "Red", branch: "2/4" }, { label: "Blue", branch: "2/4" }] },
      { label: "Blue", branch: "2/5", children: [{ label: "Red", branch: "3/4" }, { label: "Blue", branch: "1/4" }] },
    ],
  },
};
