import type { Generator, Rng } from "../../engine/types";
import { mcFields, md, num } from "../helpers";

const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b));
const isSquare = (n: number) => Number.isInteger(Math.sqrt(n));
const isCube = (n: number) => Math.round(Math.cbrt(n)) ** 3 === n;

/** A fraction in lowest terms that isn't a whole number. */
function properFraction(rng: Rng, maxTop: number, maxBottom: number): [number, number] {
  for (;;) {
    const a = rng.int(1, maxTop);
    const b = rng.int(2, maxBottom);
    if (gcd(a, b) === 1) return [a, b];
  }
}

/** Something square or cube-shaped, with the shortest and longest side that is realistic in that unit. */
type Thing = readonly [name: string, unit: string, min: number, max: number];

const SQUARE_THINGS: readonly Thing[] = [
  ["tile", "inches", 4, 20],
  ["tile", "centimeters", 5, 20],
  ["window", "feet", 2, 6],
  ["quilt", "feet", 4, 9],
  ["game board", "inches", 8, 20],
  ["sign", "inches", 9, 20],
  ["tabletop", "feet", 2, 6],
];

const CUBE_THINGS: readonly Thing[] = [
  ["block of ice", "inches", 2, 7],
  ["candle", "inches", 2, 6],
  ["candle", "centimeters", 4, 7],
  ["gift box", "inches", 3, 7],
  ["storage bin", "feet", 2, 4],
  ["block of clay", "inches", 2, 7],
  ["block of clay", "centimeters", 3, 7],
];

const VARIABLES = ["x", "y", "n", "m", "k", "w"] as const;

/** √p, or one solution of x² = p. DOK 1, or 2 when there's a step before the root. */
export const solveSquare: Generator = {
  id: "8.EE.2:solve-square",
  standard: "NC.8.EE.2",
  make(rng) {
    const base = { standard: "NC.8.EE.2", type: "numeric", calculator: false } as const;
    const v = rng.pick(VARIABLES);
    const form = rng.pick(["root", "area", "whole", "whole", "fraction", "multiple", "plus"] as const);
    const r = rng.int(2, 20);
    const p = r * r;

    if (form === "root") {
      return {
        ...base,
        difficulty: 1,
        prompt: md`What is the value of \(\sqrt{${p}}\)?`,
        answer: String(r),
        explanation: md`\(${r}^2 = ${p}\), so \(\sqrt{${p}} = ${r}\). The symbol \(\sqrt{\phantom{x}}\) means the positive root.`,
      };
    }
    if (form === "area") {
      const [thing, unit, min, max] = rng.pick(SQUARE_THINGS);
      const side = rng.int(min, max);
      const area = side * side;
      return {
        ...base,
        difficulty: 1,
        prompt: md`A square ${thing} has an area of ${area} square ${unit}. What is the length of one side, in ${unit}?`,
        unit,
        answer: String(side),
        explanation: md`Side × side = area, so \(s^2 = ${area}\). \(${side}^2 = ${area}\), so each side is ${side} ${unit} long. (A length can't be negative.)`,
      };
    }

    const negative = rng.next() < 0.4;
    const which = negative ? "negative" : "positive";
    if (form === "fraction") {
      const [a, b] = properFraction(rng, 12, 12);
      return {
        ...base,
        difficulty: 1,
        prompt: md`What is the ***${which}*** solution to \(${v}^2 = \tfrac{${a * a}}{${b * b}}\)?`,
        answer: `${negative ? "-" : ""}${a}/${b}`,
        explanation: md`Take the root of the top and the bottom: \(\sqrt{${a * a}} = ${a}\) and \(\sqrt{${b * b}} = ${b}\). The solutions are \(\tfrac{${a}}{${b}}\) and \(\ng\tfrac{${a}}{${b}}\). The ${which} one is \(${negative ? "\\ng" : ""}\tfrac{${a}}{${b}}\).`,
      };
    }

    const answer = negative ? -r : r;
    const end = md`Since \(${r}^2 = ${p}\), the solutions are ${r} and \(\ng ${r}\). The ${which} one is \(${num(answer)}\).`;
    if (form === "whole") {
      return {
        ...base,
        difficulty: 1,
        prompt: md`What is the ***${which}*** solution to \(${v}^2 = ${p}\)?`,
        answer: String(answer),
        explanation: end,
      };
    }
    if (form === "multiple") {
      const k = rng.int(2, 5);
      return {
        ...base,
        difficulty: 2,
        prompt: md`What is the ***${which}*** solution to \(${k}${v}^2 = ${k * p}\)?`,
        answer: String(answer),
        explanation: md`Divide both sides by ${k}: \(${v}^2 = ${p}\). ${end}`,
      };
    }
    const c = rng.int(1, 30);
    return {
      ...base,
      difficulty: 2,
      prompt: md`What is the ***${which}*** solution to \(${v}^2 + ${c} = ${p + c}\)?`,
      answer: String(answer),
      explanation: md`Subtract ${c} from both sides: \(${v}^2 = ${p}\). ${end}`,
    };
  },
};

/** ∛p, or the solution of x³ = p. DOK 1, or 2 when there's a step before the root. */
export const solveCube: Generator = {
  id: "8.EE.2:solve-cube",
  standard: "NC.8.EE.2",
  make(rng) {
    const base = { standard: "NC.8.EE.2", type: "numeric", calculator: false } as const;
    const v = rng.pick(VARIABLES);
    const form = rng.pick(["root", "volume", "whole", "fraction", "multiple", "plus"] as const);
    const r = rng.int(2, 7); // cubes up to 343
    const p = r ** 3;
    const end = md`\(${r} \cdot ${r} \cdot ${r} = ${p}\), so`;

    if (form === "root") {
      return {
        ...base,
        difficulty: 1,
        prompt: md`What is the value of \(\sqrt[3]{${p}}\)?`,
        answer: String(r),
        explanation: md`${end} \(\sqrt[3]{${p}} = ${r}\).`,
      };
    }
    if (form === "volume") {
      const [thing, unit, min, max] = rng.pick(CUBE_THINGS);
      const edge = rng.int(min, max);
      const volume = edge ** 3;
      return {
        ...base,
        difficulty: 1,
        prompt: md`A ${thing} is shaped like a cube. Its volume is ${volume} cubic ${unit}. What is the length of one edge, in ${unit}?`,
        unit,
        answer: String(edge),
        explanation: md`Edge × edge × edge = volume, so \(e^3 = ${volume}\). \(${edge} \cdot ${edge} \cdot ${edge} = ${volume}\), so each edge is ${edge} ${unit} long.`,
      };
    }
    if (form === "fraction") {
      const [a, b] = properFraction(rng, 7, 7);
      return {
        ...base,
        difficulty: 1,
        prompt: md`What is the solution to \(${v}^3 = \tfrac{${a ** 3}}{${b ** 3}}\)?`,
        answer: `${a}/${b}`,
        explanation: md`Take the cube root of the top and the bottom: \(\sqrt[3]{${a ** 3}} = ${a}\) and \(\sqrt[3]{${b ** 3}} = ${b}\). So \(${v} = \tfrac{${a}}{${b}}\).`,
      };
    }
    if (form === "whole") {
      return {
        ...base,
        difficulty: 1,
        prompt: md`What is the solution to \(${v}^3 = ${p}\)?`,
        answer: String(r),
        explanation: md`${end} \(${v} = ${r}\).`,
      };
    }
    if (form === "multiple") {
      const k = rng.int(2, 5);
      return {
        ...base,
        difficulty: 2,
        prompt: md`What is the solution to \(${k}${v}^3 = ${k * p}\)?`,
        answer: String(r),
        explanation: md`Divide both sides by ${k}: \(${v}^3 = ${p}\). ${end} \(${v} = ${r}\).`,
      };
    }
    const c = rng.int(1, 30);
    return {
      ...base,
      difficulty: 2,
      prompt: md`What is the solution to \(${v}^3 + ${c} = ${p + c}\)?`,
      answer: String(r),
      explanation: md`Subtract ${c} from both sides: \(${v}^3 = ${p}\). ${end} \(${v} = ${r}\).`,
    };
  },
};

type Classified = { text: string; why: string };

function rationalNumber(rng: Rng, kind: number): Classified {
  if (kind === 0) {
    const r = rng.int(4, 20);
    const minus = rng.next() < 0.3 ? "\\ng" : "";
    return {
      text: md`\(${minus}\sqrt{${r * r}}\)`,
      why: md`${r * r} is a perfect square, so this is just \(${num(minus ? -r : r)}\), a **rational** number.`,
    };
  }
  if (kind === 1) {
    const block = rng.next() < 0.5 ? rng.int(1, 8) : rng.pick([12, 15, 18, 24, 27, 36, 42, 45, 54, 63, 72, 81]);
    return {
      text: md`\(0.\overline{${block}}\)`,
      why: md`This decimal goes on forever, but it **repeats**. Repeating decimals are rational.`,
    };
  }
  if (kind === 2) {
    const b = rng.pick([7, 9, 11, 13]);
    const a = rng.int(1, b - 1);
    const minus = rng.next() < 0.3 ? "\\ng" : "";
    return {
      text: md`\(${minus}\tfrac{${a}}{${b}}\)`,
      why: md`This is a fraction of two integers, so it's **rational**, even though its decimal goes on forever.`,
    };
  }
  if (kind === 3) {
    const r = rng.int(2, 7);
    return {
      text: md`\(\sqrt[3]{${r ** 3}}\)`,
      why: md`${r ** 3} is a perfect cube: \(${r}^3 = ${r ** 3}\). So this is just ${r}, a **rational** number.`,
    };
  }
  const [a, b] = properFraction(rng, 9, 9);
  return {
    text: md`\(\sqrt{\tfrac{${a * a}}{${b * b}}}\)`,
    why: md`The top and bottom are both perfect squares, so this is \(\tfrac{${a}}{${b}}\), a **rational** number.`,
  };
}

function irrationalNumber(rng: Rng, kind: number): Classified {
  if (kind === 2) {
    const k = rng.int(2, 9);
    return {
      text: md`\(${k}\pi\)`,
      why: md`\(\pi\) is irrational: its decimal never ends and never repeats. Multiplying it by ${k} doesn't change that.`,
    };
  }
  if (kind === 3) {
    let n: number;
    do n = rng.int(3, 200);
    while (isCube(n));
    const k = Math.floor(Math.cbrt(n));
    return {
      text: md`\(\sqrt[3]{${n}}\)`,
      why: md`${n} is not a perfect cube. It's between \(${k}^3 = ${k ** 3}\) and \(${k + 1}^3 = ${(k + 1) ** 3}\), so its cube root is **irrational**.`,
    };
  }
  let n: number;
  // Kind 0 uses small numbers; kind 1 uses ten times a perfect square, a common trap.
  do n = kind === 1 ? 10 * rng.int(2, 6) ** 2 : rng.int(2, 150);
  while (isSquare(n) || n === 20 || (kind === 0 && n % 10 === 0));
  const k = Math.floor(Math.sqrt(n));
  return {
    text: md`\(\sqrt{${n}}\)`,
    why: md`${n} is not a perfect square. It's between \(${k}^2 = ${k * k}\) and \(${k + 1}^2 = ${(k + 1) ** 2}\), so its square root is **irrational**.`,
  };
}

/** How many numbers in a list are irrational? DOK 1 (three numbers) or 2 (five numbers). */
export const countIrrational: Generator = {
  id: "8.NS.1:count-irrational",
  standard: "NC.8.NS.1",
  make(rng) {
    const total = rng.pick([3, 5]);
    const count = rng.int(1, total === 3 ? 2 : 4);
    const list = rng.shuffle([
      ...rng.shuffle([0, 1, 2, 3]).slice(0, count).map((kind) => irrationalNumber(rng, kind)),
      ...rng.shuffle([0, 1, 2, 3, 4]).slice(0, total - count).map((kind) => rationalNumber(rng, kind)),
    ]);
    return {
      standard: "NC.8.NS.1",
      type: "numeric",
      calculator: false,
      difficulty: total === 3 ? 1 : 2,
      prompt: md`How many of these numbers are ***irrational***?

${list.map((c) => md`- ${c.text}`).join("\n")}`,
      answer: String(count),
      explanation: md`Check each number.

${list.map((c) => md`- ${c.text}: ${c.why}`).join("\n")}

So ${count} of the numbers ${count === 1 ? "is" : "are"} irrational.`,
    };
  },
};

/** "= \tfrac{3}{11}" if the fraction reduces, otherwise nothing. */
function reduced(top: number, bottom: number): string {
  const g = gcd(top, bottom);
  if (g === 1) return "";
  return bottom === g ? ` = ${top / g}` : md` = \tfrac{${top / g}}{${bottom / g}}`;
}

const lowest = (top: number, bottom: number) => `${top / gcd(top, bottom)}/${bottom / gcd(top, bottom)}`;

/** Repeating decimal to fraction. DOK 1 (whole block repeats) or 2 (one digit, then a repeating digit). */
export const repeatingToFraction: Generator = {
  id: "8.NS.1:repeating-to-fraction",
  standard: "NC.8.NS.1",
  make(rng) {
    const base = { standard: "NC.8.NS.1", type: "numeric", calculator: false } as const;
    const form = rng.next();
    if (form < 0.3) {
      const w = rng.int(0, 4);
      const d = rng.int(1, 8);
      const top = 9 * w + d;
      return {
        ...base,
        difficulty: 1,
        prompt: md`What is \(${w}.\overline{${d}}\) written as a fraction?`,
        answer: lowest(top, 9),
        explanation: md`Let \(x = ${w}.\overline{${d}}\). One digit repeats, so multiply by 10: \(10x = ${w}${d}.\overline{${d}}\).`.replace(`= 0${d}`, `= ${d}`) +
          md` Subtract \(x\): \(9x = ${10 * w + d} - ${w} = ${top}\). So \(x = \tfrac{${top}}{9}${reduced(top, 9)}\).`,
      };
    }
    if (form < 0.7) {
      let block: number;
      do block = rng.int(10, 98);
      while (block % 11 === 0);
      return {
        ...base,
        difficulty: 1,
        prompt: md`What is \(0.\overline{${block}}\) written as a fraction?`,
        answer: lowest(block, 99),
        explanation: md`Let \(x = 0.\overline{${block}}\). Two digits repeat, so multiply by 100: \(100x = ${block}.\overline{${block}}\). Subtract \(x\): \(99x = ${block}\). So \(x = \tfrac{${block}}{99}${reduced(block, 99)}\).`,
      };
    }
    const a = rng.int(1, 9);
    let b: number;
    do b = rng.int(1, 8);
    while (b === a);
    const both = 10 * a + b;
    const top = both - a;
    return {
      ...base,
      difficulty: 2,
      prompt: md`What is \(0.${a}\overline{${b}}\) written as a fraction? (Only the ${b} repeats.)`,
      answer: lowest(top, 90),
      explanation: md`Let \(x = 0.${a}\overline{${b}}\). Make two equations with the same repeating part: \(100x = ${both}.\overline{${b}}\) and \(10x = ${a}.\overline{${b}}\). Subtract: \(90x = ${both} - ${a} = ${top}\). So \(x = \tfrac{${top}}{90}${reduced(top, 90)}\).`,
    };
  },
};

/** The whole number nearest to a square root. DOK 1. */
export const nearestWhole: Generator = {
  id: "8.NS.2:nearest-whole",
  standard: "NC.8.NS.2",
  make(rng) {
    let n: number;
    do n = rng.int(2, 399);
    while (isSquare(n) || n === 172);
    const k = Math.floor(Math.sqrt(n));
    const up = n > k * k + k; // (k + ½)² = k² + k + ¼
    return {
      standard: "NC.8.NS.2",
      type: "numeric",
      calculator: false,
      difficulty: 1,
      prompt: md`Which whole number is \(\sqrt{${n}}\) closest to?`,
      answer: String(up ? k + 1 : k),
      explanation: md`\(${k}^2 = ${k * k}\) and \(${k + 1}^2 = ${(k + 1) ** 2}\), so \(\sqrt{${n}}\) is between ${k} and ${k + 1}. Check halfway: \(${k}.5^2 = ${k * k + k}.25\). Since ${n} is ${up ? "more" : "less"} than that, \(\sqrt{${n}}\) is closer to ${up ? k + 1 : k}.`,
    };
  },
};

/** Two consecutive whole numbers around a square root or cube root. DOK 1. */
export const consecutiveWholes: Generator = {
  id: "8.NS.2:consecutive-wholes",
  standard: "NC.8.NS.2",
  make(rng) {
    const power = rng.next() < 0.3 ? 3 : 2;
    const k = power === 3 ? rng.int(3, 6) : rng.int(3, 18);
    const lo = k ** power;
    const hi = (k + 1) ** power;
    const n = rng.int(lo + 1, hi - 1);
    const root = power === 3 ? md`\sqrt[3]{${n}}` : md`\sqrt{${n}}`;
    const start = k - rng.int(0, 3); // puts the answer in each position equally often
    const options = [0, 1, 2, 3].map((i) => {
      const a = start + i;
      const low = a < k;
      const edge = low ? a + 1 : a; // the end of this pair nearer to the root
      return {
        text: md`${a} and ${a + 1}`,
        key: i,
        note: md`\(${edge}^${power} = ${edge ** power}\), which is ${low ? "less" : "more"} than ${n}. So \(${root}\) is ${low ? "more" : "less"} than ${edge}.`,
      };
    });
    const at = k - start;
    return {
      standard: "NC.8.NS.2",
      type: "mc",
      calculator: false,
      difficulty: 1,
      prompt: md`Between which two whole numbers is \(${root}\)?`,
      ...mcFields(
        { text: options[at]!.text, key: at },
        options.filter((_, i) => i !== at),
      ),
      explanation: md`\(${k}^${power} = ${lo}\) and \(${k + 1}^${power} = ${hi}\). Since ${n} is between ${lo} and ${hi}, \(${root}\) is between ${k} and ${k + 1}.`,
    };
  },
};

/** A decimal between two square roots. DOK 2. */
export const betweenRoots: Generator = {
  id: "8.NS.2:between-roots",
  standard: "NC.8.NS.2",
  make(rng) {
    for (;;) {
      // Work in tenths so the choices are exact.
      const right = rng.int(25, 95);
      if (right % 10 === 0) continue;
      const a = Math.floor((right / 10 - 0.05 - rng.next() * 0.25) ** 2);
      const b = Math.ceil((right / 10 + 0.05 + rng.next() * 0.25) ** 2);
      const gap = rng.int(4, 6);
      if (isSquare(a) || isSquare(b)) continue;
      // Every wrong choice must be clearly outside the two roots.
      if ((right - gap) / 10 > Math.sqrt(a) - 0.04 || (right + gap) / 10 < Math.sqrt(b) + 0.04) continue;
      const at = rng.int(0, 3);
      const square = (tenths: number) => (tenths * tenths) / 100;
      const options = [0, 1, 2, 3].map((i) => {
        const tenths = right + (i - at) * gap;
        const low = i < at;
        return {
          text: (tenths / 10).toFixed(1),
          key: i,
          note: md`\(${(tenths / 10).toFixed(1)}^2 = ${square(tenths)}\), which is ${low ? md`less than ${a}. So this number is less than \(\sqrt{${a}}\)` : md`more than ${b}. So this number is more than \(\sqrt{${b}}\)`}.`,
        };
      });
      return {
        standard: "NC.8.NS.2",
        type: "mc",
        calculator: false,
        difficulty: 2,
        prompt: md`Which number is between \(\sqrt{${a}}\) and \(\sqrt{${b}}\)?`,
        ...mcFields(
          { text: options[at]!.text, key: at },
          options.filter((_, i) => i !== at),
        ),
        explanation: md`Square each choice and look for a result between ${a} and ${b}. \(${options[at]!.text}^2 = ${square(right)}\), so ${options[at]!.text} is between \(\sqrt{${a}}\) and \(\sqrt{${b}}\).`,
      };
    }
  },
};

export const generators: Generator[] = [
  solveSquare,
  solveCube,
  countIrrational,
  repeatingToFraction,
  nearestWhole,
  consecutiveWholes,
  betweenRoots,
];
