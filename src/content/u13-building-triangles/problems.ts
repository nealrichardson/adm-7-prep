import type { Problem } from "../../engine/types";
import { fig } from "../../visuals/figure";
import { md } from "../helpers";
import { angleFromSides, gap, swing, triangle, triangleFromAngles } from "./figures";

/** A graph of possible lengths on a line from 0 to 12. */
const lengths = (alt: string, from: number, to: number, closed = false) =>
  fig({ kind: "numberLine", alt, min: 0, max: 12, ranges: [{ from, to, openFrom: !closed, openTo: !closed }] });

const four = ["none", "exactly one", "exactly two", "more than two"];

/** NC.7.G.2: angles and side lengths that make one triangle, more than one, or none. */
export const problems: Problem[] = [
  {
    id: "7.G.2-01",
    standard: "NC.7.G.2",
    type: "mc",
    calculator: false,
    difficulty: 1,
    prompt: md`Which set of side lengths will form a triangle?`,
    choices: ["5 in., 9 in., 12 in.", "5 in., 7 in., 12 in.", "4 in., 4 in., 9 in.", "3 in., 8 in., 13 in."],
    answer: "A",
    explanation: md`The two shorter lengths must add up to more than the longest. 5 + 9 = 14, and 14 is greater than 12. None of the other sets pass.`,
    distractorNotes: {
      B: md`5 + 7 = 12, which only ***equals*** the longest side. The two shorter sides would lie flat on it.`,
      C: md`Two equal sides are allowed, but 4 + 4 = 8 is less than 9, so they can't meet.`,
      D: md`3 + 8 = 11, which is less than 13. Testing 8 + 13 or 3 + 13 isn't enough.`,
    },
  },
  {
    id: "7.G.2-02",
    standard: "NC.7.G.2",
    type: "mc",
    calculator: false,
    difficulty: 1,
    prompt: md`Which set of lengths can ***not*** be the side lengths of a triangle?`,
    choices: ["6 ft, 6 ft, 6 ft", "5 ft, 5 ft, 9 ft", "3 ft, 10 ft, 12 ft", "4 ft, 9 ft, 13 ft"],
    answer: "D",
    explanation: md`4 + 9 = 13. The two shorter lengths must add up to ***more than*** the longest, not the same amount. These sides would lie flat.`,
    distractorNotes: {
      A: md`Three equal sides do make a triangle: 6 + 6 = 12, which is greater than 6.`,
      B: md`Two equal sides are fine, and 5 + 5 = 10 is greater than 9.`,
      C: md`One side is much shorter, but 3 + 10 = 13 is still greater than 12.`,
    },
  },
  {
    id: "7.G.2-03",
    standard: "NC.7.G.2",
    type: "numeric",
    calculator: false,
    difficulty: 2,
    prompt: md`Priya has four straws. Their lengths are 4 cm, 6 cm, 9 cm, and 12 cm. She picks three of the straws and joins them at their ends to make a triangle.

How many different sets of three straws will form a triangle?`,
    answer: "3",
    explanation: md`List every set of three, and add the two shorter lengths each time.

- 4, 6, 9: 4 + 6 = 10, greater than 9. Yes.
- 4, 6, 12: 4 + 6 = 10, less than 12. No.
- 4, 9, 12: 4 + 9 = 13, greater than 12. Yes.
- 6, 9, 12: 6 + 9 = 15, greater than 12. Yes.

**3** sets form a triangle.`,
  },
  {
    id: "7.G.2-04",
    standard: "NC.7.G.2",
    type: "mc",
    calculator: true,
    difficulty: 2,
    prompt: md`An art class is cutting metal rods for triangular frames. Which set of rods will form a triangle?`,
    choices: [
      "4.85 cm, 7.65 cm, 12.5 cm",
      "5.38 cm, 6.94 cm, 12.3 cm",
      "3.97 cm, 8.15 cm, 12.2 cm",
      "6.09 cm, 6.09 cm, 12.8 cm",
    ],
    answer: "B",
    explanation: md`Add the two shorter lengths in each set and compare with the longest.

- 4.85 + 7.65 = 12.5, equal to 12.5. No.
- 5.38 + 6.94 = 12.32, greater than 12.3. **Yes.**
- 3.97 + 8.15 = 12.12, less than 12.2. No.
- 6.09 + 6.09 = 12.18, less than 12.8. No.`,
    distractorNotes: {
      A: md`4.85 + 7.65 is exactly 12.5. The sum has to be greater, not equal.`,
      C: md`3.97 + 8.15 = 12.12. That's less than 12.2, because 12.2 means 12.20.`,
      D: md`6.09 + 6.09 = 12.18. That's less than 12.8, because 12.8 means 12.80.`,
    },
  },
  {
    id: "7.G.2-05",
    standard: "NC.7.G.2",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`Marcus says that side lengths of 5 inches, 8 inches, and 15 inches will form a triangle because 8 + 15 is greater than 5. Which statement about his claim is true?`,
    choices: [
      md`Marcus is correct, because 8 + 15 is greater than 5.`,
      md`Marcus is correct, because all three side lengths are different.`,
      md`Marcus is not correct, because 5 + 8 is less than 15.`,
      md`Marcus is not correct, because 5 + 8 must be equal to 15.`,
    ],
    answer: "C",
    explanation: md`Marcus tested the wrong pair. The two ***shorter*** sides must add up to more than the longest. 5 + 8 = 13, which is less than 15, so the two shorter sides can't meet.

${gap(15, 5, 8, "in.", 25)}`,
    distractorNotes: {
      A: md`8 + 15 is greater than 5, but a pair with the longest side in it always passes. Test 5 + 8.`,
      B: md`Sides don't have to be different, and being different isn't enough. Test 5 + 8 against 15.`,
      D: md`He is wrong, but not for this reason. If the sum ***equaled*** 15, the sides would lie flat. It must be greater.`,
    },
  },
  {
    id: "7.G.2-06",
    standard: "NC.7.G.2",
    type: "mc",
    calculator: false,
    difficulty: 1,
    prompt: md`Two sides of a triangle are 6 meters and 11 meters long. Which could be the length of the third side?`,
    choices: ["4 meters", "5 meters", "16 meters", "17 meters"],
    answer: "C",
    explanation: md`The third side must be greater than 11 − 6 = 5 meters and less than 11 + 6 = 17 meters. Only 16 meters is between 5 and 17.`,
    distractorNotes: {
      A: md`4 + 6 = 10, which is less than 11. A side this short leaves a gap.`,
      B: md`5 meters is exactly the difference: 5 + 6 = 11, so the sides would lie flat.`,
      D: md`17 meters is exactly the sum: 6 + 11 = 17, so the sides would lie flat.`,
    },
  },
  {
    id: "7.G.2-07",
    standard: "NC.7.G.2",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`A triangle has sides of 7 cm, 12 cm, and \(x\) cm.

${triangle({ alt: "A triangle with sides of 7 cm, 12 cm, and x cm.", bottom: 12, left: 7, leftAngle: angleFromSides(12, 7, 10), sides: { bottom: "12 cm", left: "7 cm", right: "x cm" } })}

Which inequality represents all the possible values of \(x\)?`,
    choices: [md`\(x < 19\)`, md`\(7 < x < 12\)`, md`\(5 \le x \le 19\)`, md`\(5 < x < 19\)`],
    answer: "D",
    explanation: md`The third side is greater than the difference, 12 − 7 = 5, and less than the sum, 12 + 7 = 19. It can't equal either one. So \(5 < x < 19\).`,
    distractorNotes: {
      A: md`The upper end is right, but there's a lower end too. If \(x\) were 2, then 2 + 7 = 9 wouldn't reach across 12.`,
      B: md`The third side doesn't have to be between the other two lengths. For example, 7, 12, and 15 make a triangle.`,
      C: md`5 and 19 can't be included. At those lengths, the sides lie flat.`,
    },
  },
  {
    id: "7.G.2-08",
    standard: "NC.7.G.2",
    type: "numeric",
    calculator: false,
    difficulty: 2,
    prompt: md`Two sides of a triangle are 5 inches and 9 inches long. The length of the third side is a whole number of inches.

How many different lengths are possible for the third side?`,
    answer: "9",
    explanation: md`The third side must be greater than 9 − 5 = 4 and less than 9 + 5 = 14. The whole numbers from 5 to 13 work: 5, 6, 7, 8, 9, 10, 11, 12, 13. That's **9** lengths.`,
  },
  {
    id: "7.G.2-09",
    standard: "NC.7.G.2",
    type: "numeric",
    calculator: true,
    difficulty: 2,
    prompt: md`Kenji is planning a triangular garden.

- One side is 12.75 feet long.
- Another side is 8.4 feet long.
- The length of the third side will be a whole number of feet.

What is the ***least*** possible perimeter of the garden, in feet?`,
    answer: "26.15",
    unit: "feet",
    explanation: md`The third side must be greater than 12.75 − 8.4 = 4.35 feet. The least whole number greater than 4.35 is 5.

Perimeter: 12.75 + 8.4 + 5 = **26.15** feet.`,
  },
  {
    id: "7.G.2-10",
    standard: "NC.7.G.2",
    type: "numeric",
    calculator: false,
    difficulty: 3,
    prompt: md`Each side length of a triangle is a whole number of inches. The perimeter of the triangle is 26 inches.

What is the greatest possible length of one side, in inches?`,
    answer: "12",
    unit: "inches",
    explanation: md`The longest side must be less than the other two sides put together. So it must be less than half the perimeter: less than 26 ÷ 2 = 13 inches. The greatest whole number less than 13 is 12.

Check: if one side is 12, the other two add up to 26 − 12 = 14, which is greater than 12. For example, 6, 8, and 12 work. If one side were 13, the other two would add up to 13, and the sides would lie flat.`,
  },
  {
    id: "7.G.2-11",
    standard: "NC.7.G.2",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`Two sides of a triangle are 4 feet and 7 feet long. Which number line shows all the possible lengths, in feet, of the third side?`,
    choices: [
      lengths("Open circles at 3 and 11, with the line between them shaded.", 3, 11),
      lengths("Closed circles at 3 and 11, with the line between them shaded.", 3, 11, true),
      lengths("Open circles at 4 and 7, with the line between them shaded.", 4, 7),
      lengths("Open circles at 0 and 11, with the line between them shaded.", 0, 11),
    ],
    answer: "A",
    explanation: md`The third side is greater than 7 − 4 = 3 feet and less than 7 + 4 = 11 feet. Use open circles, because 3 and 11 don't work: the sides would lie flat.`,
    distractorNotes: {
      B: md`Closed circles include 3 and 11. At those lengths, the sides lie flat, so there is no triangle.`,
      C: md`This shades the lengths between the two sides you were given. Use their difference and their sum.`,
      D: md`The upper end is right, but a very short third side can't work. For example, 1 + 4 = 5 won't reach across 7.`,
    },
  },
  {
    id: "7.G.2-12",
    standard: "NC.7.G.2",
    type: "mc",
    calculator: false,
    difficulty: 1,
    prompt: md`Which set of angle measures can be the angles of a triangle?`,
    choices: ["45°, 45°, 45°", "40°, 50°, 80°", "35°, 65°, 90°", "25°, 65°, 90°"],
    answer: "D",
    explanation: md`The three angles must add up to 180°. 25° + 65° + 90° = 180°.`,
    distractorNotes: {
      A: md`Equal angles aren't enough. 45° + 45° + 45° = 135°, not 180°.`,
      B: md`40° + 50° + 80° = 170°. This is 10° short of 180°.`,
      C: md`35° + 65° + 90° = 190°. With a 90° angle, the other two must add up to 90°, not 100°.`,
    },
  },
  {
    id: "7.G.2-13",
    standard: "NC.7.G.2",
    type: "numeric",
    calculator: false,
    difficulty: 1,
    prompt: md`Two of the angle measures of a triangle are shown.

${triangleFromAngles(47, 69, { alt: "A triangle with angles of 47°, 69°, and x°.", angles: ["47°", "69°", "x°"] })}

What is the value of \(x\)?`,
    answer: "64",
    explanation: md`The angles of a triangle add up to 180°. 47 + 69 = 116, and 180 − 116 = 64. So \(x = 64\).`,
  },
  {
    id: "7.G.2-14",
    standard: "NC.7.G.2",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`Tessa wants to draw a triangle. She will start with two of its angles. Which pair of angle measures can she use?`,
    choices: ["90° and 95°", "100° and 80°", "100° and 75°", "65° and 120°"],
    answer: "C",
    explanation: md`The two angles must add up to ***less than*** 180° so that something is left for the third. 100° + 75° = 175°, which leaves a 5° angle. That's a very thin triangle, but it is one.`,
    distractorNotes: {
      A: md`90° + 95° = 185°, which is already more than 180°. The sides would lean away from each other.`,
      B: md`The ***three*** angles must add up to 180°. These two use all of it, so nothing is left for the third.`,
      D: md`65° + 120° = 185°, which is already more than 180°. One small angle doesn't make up for one that is too wide.`,
    },
  },
  {
    id: "7.G.2-15",
    standard: "NC.7.G.2",
    type: "numeric",
    calculator: true,
    difficulty: 2,
    prompt: md`Rosa is making a triangular panel for a kite. She measures two of its angles.

- The first angle is 37.6°.
- The second angle is 94.75°.

What must the measure of the third angle be, in degrees?`,
    answer: "47.65",
    unit: "degrees",
    explanation: md`The three angles must add up to 180°. The first two add up to 37.6° + 94.75° = 132.35°. The third is 180° − 132.35° = **47.65°**.`,
  },
  {
    id: "7.G.2-16",
    standard: "NC.7.G.2",
    type: "mc",
    calculator: false,
    difficulty: 1,
    prompt: md`Which set of measurements can be used to make ***more than one*** triangle?`,
    choices: [
      md`sides of 4 cm, 5 cm, and 6 cm`,
      md`angles of 35°, 55°, and 90°`,
      md`angles of 40°, 60°, and 90°`,
      md`sides of 5 cm and 8 cm with a 50° angle between them`,
    ],
    answer: "B",
    explanation: md`35° + 55° + 90° = 180°, so these angles can form a triangle. No side length is given, so the triangle can be any size.`,
    distractorNotes: {
      A: md`Three side lengths that work make exactly one triangle. They set both the size and the shape.`,
      C: md`40° + 60° + 90° = 190°, not 180°. These angles don't make any triangle.`,
      D: md`Two sides and the angle ***between*** them make exactly one triangle. Only one third side can close it.`,
    },
  },
  {
    id: "7.G.2-17",
    standard: "NC.7.G.2",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`Triangle PQR has these measures:

- Angle P is 55°.
- Angle Q is 70°.
- Side PQ is 8 cm long.

How many different triangles can be made with these measures?`,
    choices: four,
    answer: "B",
    explanation: md`55° + 70° = 125°, which is less than 180°, so a triangle is possible. Side PQ is between the two angles. Once PQ is drawn, the other two sides can meet at only one point, R. There is **exactly one** triangle.

${triangleFromAngles(55, 70, { alt: "Triangle PQR with side PQ 8 cm long, a 55° angle at P, and a 70° angle at Q.", names: ["P", "Q", "R"], sides: { bottom: "8 cm" }, angles: ["55°", "70°"] })}`,
    distractorNotes: {
      A: md`No rule is broken. The two angles add up to 125°, so 55° is left for the third angle.`,
      C: md`Drawing the triangle above or below PQ gives the same triangle, just flipped.`,
      D: md`That would be true if you knew only the angles. Here, the 8 cm side sets the size.`,
    },
  },
  {
    id: "7.G.2-18",
    standard: "NC.7.G.2",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`Dana and Eli each draw a triangle with angles of 35°, 65°, and 80°. Which statement about their triangles is true?`,
    choices: [
      md`The triangles have the same shape, but they can be different sizes.`,
      md`The triangles must be the same size, because all three angles match.`,
      md`The triangles can't be drawn, because no side lengths are given.`,
      md`The triangles can't be drawn, because the angles add up to more than 180°.`,
    ],
    answer: "A",
    explanation: md`35° + 65° + 80° = 180°, so the triangles can be drawn. Three angles set the shape. They don't set the size, so one triangle can be larger than the other.`,
    distractorNotes: {
      B: md`Matching angles give the same shape. You need at least one side length to set the size.`,
      C: md`Missing side lengths don't make a triangle impossible. Dana and Eli can each choose any size.`,
      D: md`Add again: 35° + 65° = 100°, and 100° + 80° = 180° exactly.`,
    },
  },
  {
    id: "7.G.2-19",
    standard: "NC.7.G.2",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`Leo is building triangle ABC. Angle A is 40°, side AC is 9 cm long, and side BC is 7 cm long. Point B must be on the ray. The shortest distance from C to the ray is about 5.8 cm.

${swing({ alt: "A 40° angle at A. Side AC is 9 cm long. A ray goes from A to the right. A dashed line from C meets the ray at a right angle and is 5.8 cm long.", angle: 40, side: 9, sideLabel: "9 cm", reach: "5.8 cm" })}

How many different triangles can Leo build with these measures?`,
    choices: four,
    answer: "C",
    explanation: md`Swing side BC from C. Its length, 7 cm, is longer than the closest distance (5.8 cm), so it reaches the ray. It's shorter than AC (9 cm), so it lands in **two** places.

${swing({ alt: "The same 40° angle and 9 cm side. Two 7 cm sides go from C to the ray, at B1 and B2.", angle: 40, side: 9, sideLabel: "9 cm", swings: { length: 7, label: "7 cm", names: ["B₁", "B₂"] }, size: 280 })}`,
    distractorNotes: {
      A: md`7 cm is longer than the closest distance, 5.8 cm, so side BC does reach the ray.`,
      B: md`Two sides and an angle make exactly one triangle when the angle is ***between*** the sides. Angle A isn't between AC and BC.`,
      D: md`Many triangles are possible when you know only angles. Here, a 7 cm side can land on the ray only twice.`,
    },
  },
  {
    id: "7.G.2-20",
    standard: "NC.7.G.2",
    type: "mc",
    calculator: false,
    difficulty: 3,
    prompt: md`In triangle DEF, angle D is 120° and side DE is 8 cm long. Which could be the length of side EF?`,
    choices: ["14 cm", "8 cm", "7 cm", "4 cm"],
    answer: "A",
    explanation: md`Sketch it. Point F is on a ray that starts at D, and side EF swings from E.

${swing({ alt: "A 120° angle at D. Side DE is 8 cm long. A 14 cm side goes from E to point F on the ray.", angle: 120, side: 8, names: ["D", "E"], sideLabel: "8 cm", swings: { length: 14, label: "14 cm", names: ["F"] } })}

The angle at D is wider than 90°, so the ray leads away from E. The closest point of the ray to E is D itself, 8 cm away. To land on the ray past D, side EF must be ***longer*** than 8 cm. Only **14 cm** works.`,
    distractorNotes: {
      B: md`An 8 cm side reaches only as far as D. It would land right on top of side DE.`,
      C: md`This treats the angle as if it were narrow. With a narrow angle, EF can be shorter than DE. At 120°, a 7 cm side can't reach the ray.`,
      D: md`Half of DE is the closest distance when the angle is 30°. Here the angle is 120°, and a 4 cm side can't reach the ray.`,
    },
  },
];
