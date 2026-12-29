import type { LessonCard } from "../../engine/types";
import { fig } from "../../visuals/figure";
import { md } from "../helpers";
import {
  betweenRoots,
  consecutiveWholes,
  countIrrational,
  nearestWhole,
  repeatingToFraction,
  solveCube,
  solveSquare,
} from "./generators";
import { cubeRoots, estimating, rationalOrNot, repeating, squareRoots } from "./lesson-questions";

/** "8.EE.2-01" and so on. */
const ids = (standard: string) => (...ns: number[]) => ns.map((n) => `${standard}-${String(n).padStart(2, "0")}`);
const ee2 = ids("8.EE.2");
const ns1 = ids("8.NS.1");
const ns2 = ids("8.NS.2");

export const cards: LessonCard[] = [
  {
    id: "square-roots",
    title: "Square roots",
    body: md`
To **square** a number, multiply it by itself: \(6^2 = 6 \cdot 6 = 36\). A **square root** goes backwards. It asks, "What number times itself makes this?"

\[\sqrt{36} = 6 \quad \text{because} \quad 6^2 = 36\]

Numbers like 1, 4, 9, 16, 25, and 36 are **perfect squares**, because they are squares of whole numbers. It helps to know them up to \(20^2 = 400\).

**Solving \(x^2 = p\).** There are **two** solutions, because a negative times a negative is positive:

> \(x^2 = 36\)
>
> \(x = 6\) or \(x = \ng 6\), because \(6 \cdot 6 = 36\) and \((\ng 6)(\ng 6) = 36\).

The symbol \(\sqrt{36}\) by itself means only the **positive** one, 6. For the negative one, write \(\ng\sqrt{36}\).

**Fractions and decimals.** For a fraction, take the root of the top and the bottom: \(\sqrt{\tfrac{9}{16}} = \tfrac34\). For a decimal, think of the whole number first: \(7^2 = 49\), so \(0.7^2 = 0.49\) and \(\sqrt{0.49} = 0.7\).

**More steps.** Get the squared part alone first.

> \(2x^2 = 50\)
>
> \(x^2 = 25\) (divide both sides by 2)
>
> \(x = 5\) or \(x = \ng 5\)

**Area.** A square with side \(s\) has area \(s^2\). So the side is the square root of the area. This square has an area of 36 small squares, so each side is \(\sqrt{36} = 6\) units long.

${fig({
  kind: "plane",
  alt: "A square on grid paper. It is 6 units long and 6 units tall, and it covers 36 small squares.",
  small: true,
  noAxes: true,
  x: [0, 8],
  y: [0, 8],
  polygons: [{ points: [[1, 1], [7, 1], [7, 7], [1, 7]] }],
})}

A length can't be negative, so use only the positive root.
`,
    check: {
      type: "numeric",
      prompt: md`What is the value of \(\sqrt{64}\)?`,
      answer: "8",
      explanation: md`\(8 \cdot 8 = 64\), so \(\sqrt{64} = 8\).`,
    },
    practice: {
      questions: squareRoots,
      generators: [solveSquare],
      quiz: ee2(1, 2, 3, 7, 8, 9, 13, 14, 17, 20),
    },
  },
  {
    id: "cube-roots",
    title: "Cube roots",
    body: md`
To **cube** a number, use it as a factor three times: \(2^3 = 2 \cdot 2 \cdot 2 = 8\). A **cube root** goes backwards. The small 3 tells you it's a cube root.

\[\sqrt[3]{8} = 2 \quad \text{because} \quad 2^3 = 8\]

These are the **perfect cubes** to know:

| Number | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|
| Its cube | 1 | 8 | 27 | 64 | 125 | 216 | 343 |

**Solving \(x^3 = p\).** There is only **one** solution:

> \(x^3 = 8\)
>
> \(x = \sqrt[3]{8} = 2\)

\(\ng 2\) doesn't work, because \((\ng 2)(\ng 2)(\ng 2) = \ng 8\), not 8.

**Fractions, decimals, and extra steps** work the way they did for square roots:

- \(\sqrt[3]{\tfrac{8}{27}} = \tfrac23\), because \(2^3 = 8\) and \(3^3 = 27\).
- \(\sqrt[3]{0.008} = 0.2\), because \(0.2 \cdot 0.2 \cdot 0.2 = 0.008\).
- To solve \(2x^3 = 54\), first divide both sides by 2: \(x^3 = 27\). So \(x = 3\).

**Volume.** A cube with edge \(e\) has volume \(e^3\). So the edge is the cube root of the volume. A cube that holds 27 cubic inches has edges of \(\sqrt[3]{27} = 3\) inches.

**Tip:** a cube root is *not* the same as dividing by 3. \(27 \div 3 = 9\), but \(\sqrt[3]{27} = 3\).
`,
    check: {
      type: "numeric",
      prompt: md`What is the value of \(\sqrt[3]{64}\)?`,
      answer: "4",
      explanation: md`\(4 \cdot 4 \cdot 4 = 64\), so \(\sqrt[3]{64} = 4\).`,
    },
    practice: {
      questions: cubeRoots,
      generators: [solveCube],
      quiz: ee2(4, 5, 6, 10, 11, 12, 15, 16, 18, 19),
    },
  },
  {
    id: "rational-or-irrational",
    title: "Rational or irrational?",
    body: md`
A **rational** number can be written as a fraction of two integers. An **irrational** number can't.

You can also tell from the decimal:

| Decimal | Kind | Example |
|---|---|---|
| It stops | rational | \(\tfrac38 = 0.375\) |
| It repeats forever | rational | \(\tfrac{2}{11} = 0.181818\ldots\) |
| It goes on forever and never repeats | **irrational** | \(\sqrt2 = 1.41421356\ldots\) |

A bar shows the digits that repeat: \(0.\overline{18} = 0.181818\ldots\)

To turn a fraction into a decimal, divide the top by the bottom. It will always stop or repeat.

**Roots.** Check for a perfect square or a perfect cube:

- \(\sqrt{25} = 5\), so it's rational.
- \(\sqrt{26}\) is irrational, because 26 is not a perfect square.
- \(\sqrt[3]{27} = 3\) is rational, but \(\sqrt[3]{25}\) is irrational.

**Pi.** \(\pi = 3.14159\ldots\) is irrational. The numbers 3.14 and \(\tfrac{22}{7}\) are only close to it.

**Mixing them.** If you add a rational number to an irrational one, the answer is irrational. The same goes for multiplying an irrational number by a rational number that isn't 0. So \(\sqrt2 + 1\) and \(3\pi\) are irrational.

**Watch out:** a calculator has room for only so many digits. It rounds, so an irrational number may *look* like it stops.
`,
    check: {
      type: "mc",
      prompt: md`Which of these is an ***irrational*** number?`,
      choices: [md`\(\tfrac13\)`, md`\(\sqrt4\)`, md`\(\sqrt7\)`, md`2.75`],
      answer: "C",
      explanation: md`7 is not a perfect square, so \(\sqrt7\) is irrational. Its decimal, 2.6457513…, never ends and never repeats.`,
      distractorNotes: {
        A: md`\(\tfrac13\) is a fraction of two integers, so it's rational. Its decimal, 0.333…, repeats.`,
        B: md`4 is a perfect square: \(\sqrt4 = 2\), which is rational.`,
        D: md`This decimal stops, so it's rational: \(2.75 = \tfrac{11}{4}\).`,
      },
    },
    practice: {
      questions: rationalOrNot,
      generators: [countIrrational],
      quiz: ns1(1, 2, 3, 6, 7, 8, 11, 13, 15, 16, 19),
    },
  },
  {
    id: "repeating-decimals",
    title: "Repeating decimals as fractions",
    body: md`
Every repeating decimal is rational, so it can be written as a fraction. The trick is to **subtract away** the part that repeats.

> Write \(0.\overline{4}\) as a fraction.

1. Give it a name: \(x = 0.444\ldots\)
2. One digit repeats, so multiply by 10: \(10x = 4.444\ldots\)
3. Subtract. The repeating parts cancel: \(10x - x = 4.444\ldots - 0.444\ldots\), so \(9x = 4\).
4. Divide: \(x = \tfrac49\).

**Two digits repeat?** Multiply by 100 instead.

> \(x = 0.\overline{15}\), so \(100x = 15.\overline{15}\)
>
> \(99x = 15\)
>
> \(x = \tfrac{15}{99} = \tfrac{5}{33}\)

**Is there a whole number in front?** Use the same steps, but subtract the whole number too.

> \(x = 2.\overline{1}\), so \(10x = 21.\overline{1}\)
>
> \(9x = 21 - 2 = 19\)
>
> \(x = \tfrac{19}{9}\)

**Does the repeating part start late?** Make two equations with the same repeating part.

> \(x = 0.2\overline{3} = 0.2333\ldots\)
>
> \(100x = 23.\overline{3}\) and \(10x = 2.\overline{3}\)
>
> \(90x = 21\)
>
> \(x = \tfrac{21}{90} = \tfrac{7}{30}\)

**Check** by dividing: \(7 \div 30 = 0.2333\ldots\) ✓

Don't mix up a repeating decimal with one that stops: \(0.4 = \tfrac{4}{10}\), but \(0.\overline{4} = \tfrac49\).
`,
    check: {
      type: "numeric",
      prompt: md`What is \(0.\overline{2}\) written as a fraction?`,
      answer: "2/9",
      explanation: md`Let \(x = 0.\overline{2}\). Then \(10x = 2.\overline{2}\). Subtract: \(9x = 2\), so \(x = \tfrac29\).`,
    },
    practice: {
      questions: repeating,
      generators: [repeatingToFraction],
      quiz: ns1(4, 5, 9, 10, 12, 14, 17, 18, 20),
    },
  },
  {
    id: "estimating-and-comparing",
    title: "Estimating and comparing roots",
    body: md`
You can't write out all of an irrational number, but you can find out about how big it is.

**Step 1: find the whole numbers on each side.** Use perfect squares.

> \(\sqrt{31}\): 31 is between 25 and 36, so \(\sqrt{31}\) is between 5 and 6.

**Step 2: zoom in.** Square some decimals between them.

> \(5.5^2 = 30.25\) and \(5.6^2 = 31.36\)
>
> 31 is between those, and it's closer to 31.36. So \(\sqrt{31} \approx 5.6\).

Halfway is a useful test. 31 is more than \(5.5^2 = 30.25\), so \(\sqrt{31}\) is closer to 6 than to 5.

${fig({
  kind: "numberLine",
  alt: "A number line from 5 to 6, divided into tenths. The point for √31 is between 5.5 and 5.6, closer to 5.6.",
  min: 5,
  max: 6,
  step: 0.1,
  points: [{ at: 5.568, label: "√31" }],
})}

**Cube roots** work the same way, with perfect cubes. 20 is between \(2^3 = 8\) and \(3^3 = 27\), so \(\sqrt[3]{20}\) is between 2 and 3.

**Comparing.** To compare a square root with a positive number, square both.

> Which is greater, \(\sqrt{31}\) or 5.7?
>
> \((\sqrt{31})^2 = 31\) and \(5.7^2 = 32.49\). So 5.7 is greater.

To put a longer list in order, change every number to a decimal. For \(\pi\), use 3.14. If two numbers are very close, use more decimal places.

**Negative numbers flip the order.** \(\sqrt{31} > 5\), but \(\ng\sqrt{31} < \ng 5\), because \(\ng\sqrt{31}\) is farther to the left on the number line.

${fig({
  kind: "numberLine",
  alt: "A number line. The point for ⁻√31 is between ⁻6 and ⁻5, and the point for √31 is between 5 and 6.",
  min: -7,
  max: 7,
  points: [{ at: -5.568, label: "⁻ √31", color: 2 }, { at: 5.568, label: "√31" }],
})}

**In an expression,** estimate the root first, then do the rest: \(2 + \sqrt{31} \approx 2 + 5.6 = 7.6\).
`,
    check: {
      type: "mc",
      prompt: md`Between which two whole numbers is \(\sqrt{45}\)?`,
      choices: [md`5 and 6`, md`6 and 7`, md`7 and 8`, md`22 and 23`],
      answer: "B",
      explanation: md`\(6^2 = 36\) and \(7^2 = 49\). Since 45 is between 36 and 49, \(\sqrt{45}\) is between 6 and 7.`,
      distractorNotes: {
        A: md`\(6^2 = 36\) is less than 45, so \(\sqrt{45}\) is more than 6.`,
        C: md`\(7^2 = 49\) is more than 45, so \(\sqrt{45}\) is less than 7.`,
        D: md`This is half of 45. A square root isn't the same as dividing by 2.`,
      },
    },
    practice: {
      questions: estimating,
      generators: [nearestWhole, consecutiveWholes, betweenRoots],
      quiz: ns2(1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20),
    },
  },
];
