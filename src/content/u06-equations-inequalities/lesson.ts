import type { LessonCard } from "../../engine/types";
import { fig } from "../../visuals/figure";
import { md } from "../helpers";
import {
  equationStory,
  graphInequality,
  inequalityStory,
  parenthesesEquation,
  solveInequality,
  twoStepEquation,
  writeEquation,
} from "./generators";
import {
  inequalityMeaning,
  inequalityStories,
  solvingEquations,
  solvingInequalities,
  writingEquations,
} from "./lesson-questions";

/** "7.EE.4-01" and so on. */
const ee4 = (...ns: number[]) => ns.map((n) => `7.EE.4-${String(n).padStart(2, "0")}`);

export const cards: LessonCard[] = [
  {
    id: "two-step-equations",
    title: "Solving two-step equations",
    body: md`
An equation is like a balanced scale. If you do the **same thing to both sides**, it stays balanced. To solve for \(x\), undo what was done to it until \(x\) is alone.

**Type 1: \(px + q = r\).** Undo the adding or subtracting first. Then undo the multiplying.

\[\begin{aligned} 3x - 4 &= 11 \\ 3x &= 15 \quad \text{(add 4)} \\ x &= 5 \quad \text{(divide by 3)} \end{aligned}\]

**Type 2: \(p(x + q) = r\).** Divide by the number outside first. Then undo what's inside.

\[\begin{aligned} \ng 2(x + 7) &= 10 \\ x + 7 &= \ng 5 \quad \text{(divide by } \ng 2) \\ x &= \ng 12 \quad \text{(subtract 7)} \end{aligned}\]

**Fractions.** To undo multiplying by a fraction, multiply by its reciprocal (the fraction flipped over). If \(\tfrac25 x = 6\), then \(x = 6 \cdot \tfrac52 = 15\).

**Always check.** Put your answer back into the first equation: \(3(5) - 4 = 15 - 4 = 11\). ✓
`,
    check: {
      type: "numeric",
      prompt: md`What is the value of \(x\) in the equation \(4x + 3 = 31\)?`,
      answer: "7",
      explanation: md`Subtract 3 from both sides: \(4x = 28\). Divide both sides by 4: \(x = 7\). Check: \(4(7) + 3 = 31\). ✓`,
    },
    practice: {
      questions: solvingEquations,
      generators: [twoStepEquation, parenthesesEquation],
      quiz: ee4(1, 2, 3, 5),
    },
  },
  {
    id: "writing-equations",
    title: "Turning words into equations",
    body: md`
First, name the number you don't know. Then write what the words say.

| Words | Equation |
|---|---|
| 8 more than 5 times a number is 43 | \(5n + 8 = 43\) |
| 8 less than 5 times a number is 32 | \(5n - 8 = 32\) |
| 5 times the sum of a number and 8 is 65 | \(5(n + 8) = 65\) |

**Watch out for "less than."** "8 less than \(5n\)" means start with \(5n\) and take away 8. That's \(5n - 8\), not \(8 - 5n\).

**In a story,** ask: what happens **once**, and what happens **again and again**?

> A skate park charges $6 to get in plus $4 for each hour. Jo paid $18. How many hours did Jo stay?

The $6 is paid once. The $4 is paid for each hour, so it multiplies \(h\):

\[\begin{aligned} 4h + 6 &= 18 \\ 4h &= 12 \\ h &= 3 \end{aligned}\]

Jo stayed 3 hours.

**When something goes down,** start with the first amount and subtract. A cafe has 40 ounces of honey and uses 5 ounces each day. After how many days will 10 ounces be left?

\[\begin{aligned} 40 - 5d &= 10 \\ \ng 5d &= \ng 30 \quad \text{(subtract 40)} \\ d &= 6 \quad \text{(divide by } \ng 5) \end{aligned}\]

After 6 days, 10 ounces will be left.

**Use parentheses when a whole group repeats.** 3 kids each buy a drink and a $2 cookie for $15 in all: \(3(d + 2) = 15\). Here \(d\) is the cost of one drink, so \(d = 3\) dollars.

**Two unknown amounts?** Write both with the same letter. If one rope is \(x\) feet long and another is 5 feet longer, together they are \(x + (x + 5) = 2x + 5\) feet.

Before you answer, reread the question. Did it ask for the number you called \(x\)?
`,
    check: {
      type: "mc",
      prompt: md`Nine more than 3 times a number, \(n\), is 30. Which equation shows this?`,
      choices: [md`\(9n + 3 = 30\)`, md`\(3(n + 9) = 30\)`, md`\(3n + 9 = 30\)`, md`\(3n - 9 = 30\)`],
      answer: "C",
      explanation: md`"3 times a number" is \(3n\). "Nine more than" that is \(3n + 9\). So \(3n + 9 = 30\).`,
      distractorNotes: {
        A: md`This switches the 9 and the 3. The number is multiplied by 3.`,
        B: md`This adds 9 before multiplying. Only the number is multiplied by 3.`,
        D: md`"More than" means add 9, not subtract it.`,
      },
    },
    practice: {
      questions: writingEquations,
      generators: [writeEquation, equationStory],
      quiz: ee4(6, 7, 8, 9, 10, 11, 12),
    },
  },
  {
    id: "inequalities-and-graphs",
    title: "What an inequality says",
    body: md`
An equation like \(x = 3\) has one solution. An **inequality** like \(x > 3\) has endless solutions: 4, 10, 3.5, even 3.001.

| Symbol | Words | Is the number included? |
|---|---|---|
| \(x < 3\) | less than 3, below 3 | no |
| \(x > 3\) | greater than 3, more than 3 | no |
| \(x \le 3\) | **at most** 3, no more than 3 | yes |
| \(x \ge 3\) | **at least** 3, no less than 3 | yes |

"At least" is easy to mix up. "At least 3" means 3 **or more**.

**Graphs.** A number line shows all the solutions at once. Put a circle at the number, then draw an arrow over the solutions.

- **Open circle:** the number is **not** included (\(<\) or \(>\)).
- **Closed circle:** the number **is** included (\(\le\) or \(\ge\)).
- **Arrow to the right:** greater numbers.
- **Arrow to the left:** smaller numbers.

The graph of \(x > 3\) has an open circle at 3 and an arrow to the right:

${fig({ kind: "numberLine", alt: "An open circle at 3 with an arrow to the right.", min: -5, max: 7, ranges: [{ from: 3, openFrom: true }] })}

The graph of \(x \le \ng 1\) has a closed circle at ⁻1 and an arrow to the left:

${fig({ kind: "numberLine", alt: "A closed circle at ⁻1 with an arrow to the left.", min: -7, max: 5, ranges: [{ to: -1 }] })}

**Test a number.** Is 2 a solution to \(4x + 1 \le 9\)? Substitute: \(4(2) + 1 = 9\), and \(9 \le 9\) is true. So yes, it is.
`,
    check: {
      type: "mc",
      prompt: md`Which inequality means "\(n\) is at least 12"?`,
      choices: [md`\(n < 12\)`, md`\(n \le 12\)`, md`\(n > 12\)`, md`\(n \ge 12\)`],
      answer: "D",
      explanation: md`"At least 12" means 12 or more. That's \(n \ge 12\).`,
      distractorNotes: {
        A: md`This means "less than 12."`,
        B: md`This means "at **most** 12," or 12 or less.`,
        C: md`This leaves out 12 itself. "At least 12" includes 12.`,
      },
    },
    practice: {
      questions: inequalityMeaning,
      generators: [graphInequality],
      quiz: ee4(4, 13),
    },
  },
  {
    id: "solving-inequalities",
    title: "Solving inequalities",
    body: md`
Solve an inequality with the same steps you use for an equation:

\[\begin{aligned} 2x + 5 &> 11 \\ 2x &> 6 \quad \text{(subtract 5)} \\ x &> 3 \quad \text{(divide by 2)} \end{aligned}\]

There is **one new rule**. When you multiply or divide both sides by a **negative** number, **flip the symbol**:

\[\begin{aligned} \ng 5x + 2 &\le 22 \\ \ng 5x &\le 20 \quad \text{(subtract 2)} \\ x &\ge \ng 4 \quad \text{(divide by } \ng 5 \text{ and flip)} \end{aligned}\]

**Why?** Start with something true: \(2 < 6\). Multiply both sides by \(\ng 1\) and you get \(\ng 2\) and \(\ng 6\). But \(\ng 2\) is **greater** than \(\ng 6\), so the symbol has to flip: \(\ng 2 > \ng 6\).

**When not to flip:**
- Adding or subtracting never flips the symbol.
- Dividing by a **positive** number doesn't flip it, even if the other side is negative. If \(3x < \ng 12\), then \(x < \ng 4\).

**Check with an easy number.** Is \(x \ge \ng 4\) right? Try \(x = 0\), which should work: \(\ng 5(0) + 2 = 2\), and \(2 \le 22\). ✓
`,
    check: {
      type: "mc",
      prompt: md`Which choice is the solution to \(\ng 2x < 10\)?`,
      choices: [md`\(x < \ng 5\)`, md`\(x > \ng 5\)`, md`\(x < 5\)`, md`\(x > 5\)`],
      answer: "B",
      explanation: md`Divide both sides by \(\ng 2\) and flip the symbol: \(x > \ng 5\). Check with \(x = 0\): \(\ng 2(0) = 0\), and \(0 < 10\). ✓`,
      distractorNotes: {
        A: md`You divided by a negative number, so the symbol has to flip.`,
        C: md`\(10 \div (\ng 2) = \ng 5\), not 5, and the symbol has to flip.`,
        D: md`The symbol did flip, but \(10 \div (\ng 2) = \ng 5\), not 5.`,
      },
    },
    practice: {
      questions: solvingInequalities,
      generators: [solveInequality],
      quiz: ee4(14, 15, 16),
    },
  },
  {
    id: "inequality-stories",
    title: "Inequalities in real life",
    body: md`
Limits and goals are inequalities. A limit uses "at most." A goal uses "at least."

> Nia has $50. She wants to go bowling. Shoes cost $6, and each game costs $7. How many games can she play?

1. **Write it.** The shoes are paid for once, and the games cost \(7g\). She can spend at most $50: \(7g + 6 \le 50\).
2. **Solve it.** \(7g \le 44\), so \(g \le 6\tfrac27\).
3. **Say what it means.** Nia can't play \(\tfrac27\) of a game. She can play **at most 6 games**.

**Which way should you round?** Think about the story, not the rounding rule.

- For a **limit**, go down. 7 games would cost too much.
- For a **goal**, go up. If you need \(n \ge 8.3\) sales, then 8 isn't enough, so you need 9.

**When something goes down,** the number in front of the variable is negative, so watch for the flip.

> A pool holds 800 gallons and drains 50 gallons each minute. When are there fewer than 300 gallons left?

\[\begin{aligned} 800 - 50m &< 300 \\ \ng 50m &< \ng 500 \\ m &> 10 \end{aligned}\]

There are fewer than 300 gallons **after more than 10 minutes**. That makes sense: more time means less water.
`,
    check: {
      type: "mc",
      prompt: md`A packed suitcase can weigh at most 50 pounds. The empty suitcase weighs 8 pounds. Each book weighs 3 pounds. Which inequality can be used to find \(b\), the number of books that can go in the suitcase?`,
      choices: [md`\(3b + 8 \le 50\)`, md`\(3b + 8 \ge 50\)`, md`\(8b + 3 \le 50\)`, md`\(3(b + 8) \le 50\)`],
      answer: "A",
      explanation: md`The books weigh \(3b\) pounds, and the suitcase adds 8. "At most 50" means 50 or less: \(3b + 8 \le 50\).`,
      distractorNotes: {
        B: md`This says the suitcase weighs 50 pounds or **more**. "At most" means that much or less.`,
        C: md`This switches the 8 and the 3. Each **book** weighs 3 pounds.`,
        D: md`This multiplies the suitcase's weight by 3. There is only one suitcase.`,
      },
    },
    practice: {
      questions: inequalityStories,
      generators: [inequalityStory],
      quiz: ee4(17, 18, 19, 20),
    },
  },
];
