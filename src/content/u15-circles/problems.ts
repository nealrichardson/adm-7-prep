import type { Problem } from "../../engine/types";
import { md } from "../helpers";
import { circleFigure, circleInSquareFigure, halfCircleFigure, sliceFigure } from "./figures";

/** NC.7.G.4: circumference and area of circles, and how they're related. */
export const problems: Problem[] = [
  {
    id: "7.G.4-01",
    standard: "NC.7.G.4",
    type: "mc",
    calculator: false,
    difficulty: 1,
    prompt: md`What is the circumference of the circle shown below, in terms of \(\pi\)?

${circleFigure("diameter", "14 in")}`,
    choices: [md`\(7\pi\) inches`, md`\(14\pi\) inches`, md`\(28\pi\) inches`, md`\(49\pi\) inches`],
    answer: "B",
    explanation: md`14 inches is the diameter, so \(C = \pi d = 14\pi\) inches.`,
    distractorNotes: {
      A: md`This uses the radius, 7 inches. Circumference is \(\pi\) times the **diameter**.`,
      C: md`This uses 14 as the radius in \(2\pi r\). It's already the diameter.`,
      D: md`This is the area, \(\pi \cdot 7^2\), not the circumference.`,
    },
  },
  {
    id: "7.G.4-02",
    standard: "NC.7.G.4",
    type: "numeric",
    calculator: false,
    difficulty: 1,
    prompt: md`The circumference of a circular mirror is \(22\pi\) inches. What is the radius of the mirror, in inches?`,
    unit: "inches",
    answer: "11",
    explanation: md`\(2\pi r = 22\pi\), so \(2r = 22\) and \(r = 11\) inches.`,
  },
  {
    id: "7.G.4-03",
    standard: "NC.7.G.4",
    type: "mc",
    calculator: true,
    difficulty: 1,
    prompt: md`A circular fountain has a radius of 4.8 meters. What is the ***approximate*** circumference of the fountain?`,
    choices: [md`30.2 meters`, md`15.1 meters`, md`9.6 meters`, md`7.5 meters`],
    answer: "A",
    explanation: md`\(C = 2\pi r = 2 \times \pi \times 4.8 \approx 30.2\) meters. (With 3.14 for π, you get 30.144, which is closest to the same choice.)`,
    distractorNotes: {
      B: md`This is \(\pi r\). The formula is \(2\pi r\), so double the radius.`,
      C: md`This is the diameter. Multiply it by \(\pi\) to get the circumference.`,
      D: md`This cuts the radius in half, \(\pi \times 2.4\). The diameter is **twice** the radius.`,
    },
  },
  {
    id: "7.G.4-04",
    standard: "NC.7.G.4",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`The table shows the radius, \(r\), and the approximate circumference, \(C\), of three circles.

| Radius (cm) | Circumference (cm) |
|---|---|
| 3 | 18.84 |
| 5 | 31.40 |
| 10 | 62.80 |

Which equation shows the relationship between \(r\) and \(C\)?`,
    choices: [md`\(C = 3.14r^2\)`, md`\(C = 12.56r\)`, md`\(C = 6.28r\)`, md`\(C = 3.14r\)`],
    answer: "C",
    explanation: md`\(C = 2\pi r \approx 2 \times 3.14 \times r = 6.28r\). Check with the last row: \(6.28 \times 10 = 62.8\). ✓`,
    distractorNotes: {
      A: md`This is the area formula. When \(r = 10\), it gives 314.`,
      B: md`This doubles twice, \(2 \times 2 \times 3.14\). When \(r = 10\), it gives 125.6.`,
      D: md`3.14 times the **diameter** is the circumference, but \(r\) is the radius.`,
    },
  },
  {
    id: "7.G.4-05",
    standard: "NC.7.G.4",
    type: "numeric",
    calculator: true,
    difficulty: 2,
    prompt: md`A bicycle wheel has a diameter of 26 inches. The bicycle rolls 100 feet in a straight line. How many ***complete*** turns does the wheel make?`,
    unit: "turns",
    answer: "14",
    explanation: md`Make the units match: 100 feet = 1,200 inches. In one turn, the wheel rolls its circumference: \(\pi \times 26 \approx 81.7\) inches. \(1{,}200 \div 81.7 \approx 14.7\), so it makes 14 complete turns and part of another.`,
  },
  {
    id: "7.G.4-06",
    standard: "NC.7.G.4",
    type: "mc",
    calculator: true,
    difficulty: 2,
    prompt: md`Rosa uses 55 feet of fence to go exactly once around the edge of a circular garden. Which is ***closest*** to the diameter of the garden?`,
    choices: [md`8.8 feet`, md`17.5 feet`, md`27.5 feet`, md`172.8 feet`],
    answer: "B",
    explanation: md`The fence is the circumference. \(\pi d = 55\), so \(d = 55 \div \pi \approx 17.5\) feet.`,
    distractorNotes: {
      A: md`This is the **radius**, \(55 \div \pi \div 2\).`,
      C: md`This divides 55 by 2. Divide by \(\pi\) to get the diameter.`,
      D: md`This multiplies by \(\pi\). The 55 feet is already the circumference, so divide.`,
    },
  },
  {
    id: "7.G.4-07",
    standard: "NC.7.G.4",
    type: "numeric",
    calculator: false,
    difficulty: 1,
    prompt: md`The area of the circle shown below is \(n\pi\) square centimeters. What is the value of \(n\)?

${circleFigure("radius", "9 cm")}`,
    answer: "81",
    explanation: md`\(A = \pi r^2 = \pi \cdot 9^2 = 81\pi\) square centimeters, so \(n = 81\).`,
  },
  {
    id: "7.G.4-08",
    standard: "NC.7.G.4",
    type: "mc",
    calculator: false,
    difficulty: 1,
    prompt: md`A round rug has a diameter of 16 feet. What is the area of the rug, in terms of \(\pi\)?`,
    choices: [md`\(8\pi\) square feet`, md`\(16\pi\) square feet`, md`\(32\pi\) square feet`, md`\(64\pi\) square feet`],
    answer: "D",
    explanation: md`The radius is \(16 \div 2 = 8\) feet. \(A = \pi r^2 = \pi \cdot 8^2 = 64\pi\) square feet.`,
    distractorNotes: {
      A: md`This forgets to square the radius: \(8^2 = 64\).`,
      B: md`This reads \(8^2\) as \(8 \times 2\). Squaring means \(8 \times 8\).`,
      C: md`This is \(2\pi \cdot 16\). It uses the circumference formula, and it uses the diameter as the radius.`,
    },
  },
  {
    id: "7.G.4-09",
    standard: "NC.7.G.4",
    type: "mc",
    calculator: true,
    difficulty: 2,
    prompt: md`Mr. Haddad is making a glass top for a round table. The table has a diameter of 3.5 feet. What is the ***approximate*** area of the glass he needs?`,
    choices: [md`38.5 square feet`, md`11.0 square feet`, md`9.6 square feet`, md`5.5 square feet`],
    answer: "C",
    explanation: md`The radius is \(3.5 \div 2 = 1.75\) feet. \(A = \pi \times 1.75^2 = \pi \times 3.0625 \approx 9.6\) square feet.`,
    distractorNotes: {
      A: md`This uses the diameter as the radius: \(\pi \times 3.5^2\). Cut 3.5 in half first.`,
      B: md`This is the circumference, \(\pi \times 3.5\). Area is \(\pi r^2\).`,
      D: md`This forgets to square the radius: \(\pi \times 1.75\).`,
    },
  },
  {
    id: "7.G.4-10",
    standard: "NC.7.G.4",
    type: "numeric",
    calculator: false,
    difficulty: 2,
    prompt: md`A circle has an area of \(36\pi\) square meters. The circumference of the circle is \(n\pi\) meters. What is the value of \(n\)?`,
    answer: "12",
    explanation: md`Find the radius first. \(\pi r^2 = 36\pi\), so \(r^2 = 36\) and \(r = 6\) meters. Then \(C = 2\pi r = 2 \cdot \pi \cdot 6 = 12\pi\) meters, so \(n = 12\).`,
  },
  {
    id: "7.G.4-11",
    standard: "NC.7.G.4",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`The circumference of a circular sign is \(20\pi\) inches. What is the area of the sign, in terms of \(\pi\)?`,
    choices: [md`\(400\pi\) square inches`, md`\(100\pi\) square inches`, md`\(20\pi\) square inches`, md`\(10\pi\) square inches`],
    answer: "B",
    explanation: md`\(\pi d = 20\pi\), so the diameter is 20 inches and the radius is 10 inches. \(A = \pi \cdot 10^2 = 100\pi\) square inches.`,
    distractorNotes: {
      A: md`This squares the diameter, 20. Square the radius, 10.`,
      C: md`This reads \(10^2\) as \(10 \times 2\). Squaring means \(10 \times 10\).`,
      D: md`The radius is 10 inches, but it still has to be squared.`,
    },
  },
  {
    id: "7.G.4-12",
    standard: "NC.7.G.4",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`The radius of Circle M is 3 times the radius of Circle K. Which statement is true?`,
    choices: [
      md`The circumference of Circle M is 3 times that of Circle K, and its area is 9 times that of Circle K.`,
      md`The circumference of Circle M is 3 times that of Circle K, and its area is 3 times that of Circle K.`,
      md`The circumference of Circle M is 3 times that of Circle K, and its area is 6 times that of Circle K.`,
      md`The circumference of Circle M is 9 times that of Circle K, and its area is 9 times that of Circle K.`,
    ],
    answer: "A",
    explanation: md`Try easy numbers. If Circle K has a radius of 1, its circumference is \(2\pi\) and its area is \(\pi\). Then Circle M has a radius of 3, a circumference of \(6\pi\), and an area of \(9\pi\). So the circumference is 3 times as big and the area is 9 times as big.`,
    distractorNotes: {
      B: md`The area uses the radius **squared**, so it grows by \(3 \times 3\), not by 3.`,
      C: md`Squaring means \(3 \times 3 = 9\), not \(3 \times 2 = 6\).`,
      D: md`The radius isn't squared in the circumference formula, so the circumference is only 3 times as big.`,
    },
  },
  {
    id: "7.G.4-13",
    standard: "NC.7.G.4",
    type: "numeric",
    calculator: true,
    difficulty: 2,
    prompt: md`A lawn sprinkler waters a circle of grass with an area of 254 square feet. The sprinkler is at the center of the circle. How far does the water reach from the sprinkler, to the nearest foot?`,
    unit: "feet",
    answer: "9",
    tolerance: 0.02,
    explanation: md`The water reaches one radius from the center. \(\pi r^2 = 254\), so \(r^2 = 254 \div \pi \approx 80.9\). Since \(9 \times 9 = 81\), the radius is about 9 feet.`,
  },
  {
    id: "7.G.4-14",
    standard: "NC.7.G.4",
    type: "mc",
    calculator: true,
    difficulty: 3,
    prompt: md`A shop sells two sizes of round cheese pizza.

- The small pizza has a diameter of 10 inches and costs $8.50.
- The large pizza has a diameter of 14 inches and costs $14.00.

Which pizza costs less per square inch, and why?`,
    choices: [
      md`The small pizza, because it costs $0.85 per inch of diameter and the large pizza costs $1.00 per inch of diameter`,
      md`The small pizza, because it costs about $0.27 per square inch and the large pizza costs about $0.32 per square inch`,
      md`The large pizza, because it costs about $0.02 per square inch and the small pizza costs about $0.03 per square inch`,
      md`The large pizza, because it costs about $0.09 per square inch and the small pizza costs about $0.11 per square inch`,
    ],
    answer: "D",
    explanation: md`Small: the radius is 5 inches, so the area is \(\pi \times 5^2 \approx 78.5\) square inches, and \(8.50 \div 78.5 \approx 0.11\). Large: the radius is 7 inches, so the area is \(\pi \times 7^2 \approx 153.9\) square inches, and \(14 \div 153.9 \approx 0.09\). The large pizza costs less per square inch.`,
    distractorNotes: {
      A: md`The amount of pizza depends on the **area**, not the diameter.`,
      B: md`This divides by the **circumference**, \(\pi d\). Square inches measure area, \(\pi r^2\).`,
      C: md`This uses the diameters as radii, so both areas are 4 times too big.`,
    },
  },
  {
    id: "7.G.4-15",
    standard: "NC.7.G.4",
    type: "mc",
    calculator: true,
    difficulty: 2,
    prompt: md`Omar cuts the largest circle he can from a square board. The rest of the board is scrap.

${circleInSquareFigure("12 in", "A square with a side labeled 12 in. A circle inside the square touches all four sides.")}

What is the ***approximate*** area of the scrap?`,
    choices: [md`31 square inches`, md`106 square inches`, md`113 square inches`, md`257 square inches`],
    answer: "A",
    explanation: md`The square: \(12 \times 12 = 144\) square inches. The circle is as wide as the square, so its radius is 6 inches and its area is \(\pi \times 6^2 \approx 113\) square inches. The scrap: \(144 - 113 = 31\) square inches.`,
    distractorNotes: {
      B: md`This subtracts the circle's **circumference**, about 38. Subtract its area, \(\pi r^2\).`,
      C: md`This is the area of the circle. The scrap is what's left of the square.`,
      D: md`This adds the two areas. The circle is cut **out** of the square, so subtract.`,
    },
  },
  {
    id: "7.G.4-16",
    standard: "NC.7.G.4",
    type: "mc",
    calculator: false,
    difficulty: 1,
    prompt: md`The deck shown below is half of a circle. What is the area of the deck, in terms of \(\pi\)?

${halfCircleFigure("20 ft", "A half circle. Its straight edge, the diameter, is labeled 20 ft.")}`,
    choices: [md`\(200\pi\) square feet`, md`\(100\pi\) square feet`, md`\(50\pi\) square feet`, md`\(10\pi\) square feet`],
    answer: "C",
    explanation: md`The diameter is 20 feet, so the radius is 10 feet. A whole circle has an area of \(\pi \cdot 10^2 = 100\pi\) square feet. Half of that is \(50\pi\) square feet.`,
    distractorNotes: {
      A: md`This uses the diameter as the radius: half of \(\pi \cdot 20^2\).`,
      B: md`This is the area of the **whole** circle. The deck is half of it.`,
      D: md`This is the length of the curved edge, half of \(20\pi\). Area is \(\pi r^2\).`,
    },
  },
  {
    id: "7.G.4-17",
    standard: "NC.7.G.4",
    type: "numeric",
    calculator: true,
    difficulty: 2,
    prompt: md`A window is shaped like half of a circle. Its straight edge is 30 inches long. Mai puts tape around the ***entire*** edge of the window, including the straight edge. How many inches of tape does she need? Use 3.14 or the π key on a calculator. Round to the nearest tenth.`,
    unit: "inches",
    answer: "77.1",
    tolerance: 0.1,
    explanation: md`The straight edge is the diameter. The curved edge is half the circumference: \(\pi \times 30 \div 2 \approx 47.1\) inches. Add the straight edge: \(47.1 + 30 = 77.1\) inches.`,
  },
  {
    id: "7.G.4-18",
    standard: "NC.7.G.4",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`Use the information below about the circle shown.

- The radius of the circle is 9 centimeters.
- The angle of the shaded slice is 120°.

${sliceFigure({ deg: 120, start: 30, radius: "9 cm", alt: "A circle with radius 9 cm. A slice with a 120° angle at the center is shaded." })}

What is the length of the ***curved edge*** of the shaded slice, in terms of \(\pi\)?`,
    choices: [md`\(27\pi\) centimeters`, md`\(18\pi\) centimeters`, md`\(12\pi\) centimeters`, md`\(6\pi\) centimeters`],
    answer: "D",
    explanation: md`The slice is \(\tfrac{120}{360} = \tfrac13\) of the circle. The whole circumference is \(2 \cdot \pi \cdot 9 = 18\pi\) centimeters, and \(\tfrac13\) of that is \(6\pi\) centimeters.`,
    distractorNotes: {
      A: md`This is \(\tfrac13\) of the **area**, \(81\pi\). For the curved edge, use the circumference.`,
      B: md`This is the circumference of the whole circle. The slice has only \(\tfrac13\) of it.`,
      C: md`This is the curved edge of the part that is **not** shaded.`,
    },
  },
  {
    id: "7.G.4-19",
    standard: "NC.7.G.4",
    type: "mc",
    calculator: true,
    difficulty: 3,
    prompt: md`A round stage has its center at S. The shaded part of the stage is covered with carpet.

${sliceFigure({ deg: 120, start: -30, radius: "5.4 m", mark: false, names: ["S", "A", "B"], alt: "A circle with center S. Points A and B are on the circle, and the radius SA is labeled 5.4 m. The slice between SA and SB, which is less than half of the circle, is shaded." })}

The area of the carpet is 30.5 square meters. A string of lights runs along the curved edge of the carpet from A to B. What is the ***approximate*** length of the string of lights?`,
    choices: [md`5.6 meters`, md`11.3 meters`, md`22.6 meters`, md`33.9 meters`],
    answer: "B",
    explanation: md`The whole stage has an area of \(\pi \times 5.4^2 \approx 91.6\) square meters. The carpet covers \(30.5 \div 91.6 \approx 0.333\), or about \(\tfrac13\), of it. So the lights run along \(\tfrac13\) of the circumference. The circumference is \(2 \times \pi \times 5.4 \approx 33.9\) meters, and \(33.9 \div 3 = 11.3\) meters.`,
    distractorNotes: {
      A: md`This divides the area by the radius: \(30.5 \div 5.4\). Find what fraction of the circle has carpet, and take that fraction of the circumference.`,
      C: md`This is the curved edge of the part **without** carpet.`,
      D: md`This is the circumference of the whole stage. The lights run along only part of it.`,
    },
  },
  {
    id: "7.G.4-20",
    standard: "NC.7.G.4",
    type: "numeric",
    calculator: false,
    difficulty: 2,
    prompt: md`The circle shown below has a radius of 8 inches. The part that is ***not*** shaded is one quarter of the circle.

${sliceFigure({ deg: 270, start: 90, radius: "8 in", alt: "A circle with radius 8 in. All of the circle is shaded except for one quarter." })}

The area of the shaded part is \(n\pi\) square inches. What is the value of \(n\)?`,
    answer: "48",
    explanation: md`The whole circle: \(\pi \cdot 8^2 = 64\pi\) square inches. The shaded part is \(1 - \tfrac14 = \tfrac34\) of the circle, and \(\tfrac34 \cdot 64\pi = 48\pi\) square inches. So \(n = 48\).`,
  },
];
