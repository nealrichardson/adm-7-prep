import type { LessonCard } from "../../engine/types";
import { fig } from "../../visuals/figure";
import { md } from "../helpers";
import { countOutcomes, simulationTable, sumOfTwo, twoDevices, twoDraws } from "./generators";
import { compound, listing, replacement, simulating } from "./lesson-questions";

/** "7.SP.8-01" and so on. */
const sp8 = (...ns: number[]) => ns.map((n) => `7.SP.8-${String(n).padStart(2, "0")}`);

export const cards: LessonCard[] = [
  {
    id: "listing-every-outcome",
    title: "Listing every outcome",
    body: md`
A **compound event** has two or more parts, like flipping a coin **and** spinning a spinner. The **sample space** is the set of all possible outcomes.

Say you flip a coin and then spin a spinner with sections 1, 2, and 3. Here are three ways to show the sample space.

**Organized list.** Keep the first part the same until you run out of second parts: H1, H2, H3, T1, T2, T3.

**Table.** Put one part in the rows and the other in the columns:

| | 1 | 2 | 3 |
|---|---|---|---|
| **H** | H1 | H2 | H3 |
| **T** | T1 | T2 | T3 |

**Tree diagram.** Draw a branch for each result of the first part. Then split each branch for the second part. Each path from start to end is one outcome:

${fig({
  kind: "tree",
  alt: "A tree diagram. It starts with 2 branches, H and T. Each one splits into 3 branches: 1, 2, and 3.",
  heads: ["Coin", "Spinner"],
  children: ["H", "T"].map((label) => ({ label, children: ["1", "2", "3"].map((l) => ({ label: l })) })),
})}

The top path is H1, the next one is H2, and so on down to T3.

**Counting without listing.** There are 2 first branches, and each splits into 3, so there are \(2 \times 3 = 6\) outcomes. **Multiply**, don't add. This works for three or more parts too.

An **event** is a group of outcomes. The event "tails and an odd number" is made up of T1 and T3.

Watch for these words when you flip a coin three times: "**exactly** two heads" means 2 heads, "**at least** two heads" means 2 or 3 heads, and "**at most** two heads" means 0, 1, or 2 heads.

**Order counts.** When you roll a white number cube and a green number cube, (2, 5) and (5, 2) are different outcomes.
`,
    check: {
      type: "numeric",
      prompt: md`You flip a coin and then spin a spinner with 4 equal sections: red, blue, green, and gold. How many outcomes are in the sample space?`,
      unit: "outcomes",
      answer: "8",
      explanation: md`The coin has 2 results. Each one goes with 4 colors: \(2 \times 4 = 8\) outcomes.`,
    },
    practice: {
      questions: listing,
      generators: [countOutcomes],
      quiz: sp8(1, 2, 3, 4, 5),
    },
  },
  {
    id: "probability-of-compound-events",
    title: "Probability of compound events",
    body: md`
When all the outcomes are equally likely:

\[\text{probability} = \frac{\text{outcomes in the event}}{\text{outcomes in the sample space}}\]

> Two spinners each have equal sections 1, 2, and 3. What is the probability that the sum is 4?

Make a table of the sums:

| | 1 | 2 | 3 |
|---|---|---|---|
| **1** | 2 | 3 | **4** |
| **2** | 3 | **4** | 5 |
| **3** | **4** | 5 | 6 |

There are \(3 \times 3 = 9\) outcomes, and 3 of them have a sum of 4. The probability is \(\tfrac39 = \tfrac13\).

**Watch out:** the possible sums are 2, 3, 4, 5, and 6, but the probability is **not** \(\tfrac15\). The sums aren't equally likely. A sum of 4 can happen three ways, and a sum of 2 can happen only one way. Count the boxes in the table, not the different sums.

**Read the event carefully:**

- "**At least** one 3" means one 3 or two 3s. That is 5 of the 9 outcomes: (1, 3), (2, 3), (3, 1), (3, 2), (3, 3).
- "Both are 3" is only (3, 3), so the probability is \(\tfrac19\).

**A shortcut for "at least one."** Count the outcomes that ***don't*** work and subtract. Without any 3s there are \(2 \times 2 = 4\) outcomes, and \(9 - 4 = 5\).
`,
    check: {
      type: "numeric",
      prompt: md`Two spinners each have equal sections 1, 2, and 3. What is the probability that the sum is 5?`,
      answer: "2/9",
      explanation: md`There are \(3 \times 3 = 9\) outcomes. Two of them have a sum of 5: (2, 3) and (3, 2). The probability is \(\tfrac29\).`,
    },
    practice: {
      questions: compound,
      generators: [twoDevices, sumOfTwo],
      quiz: sp8(6, 7, 8, 9, 10, 11),
    },
  },
  {
    id: "with-and-without-replacement",
    title: "With and without replacement",
    body: md`
Sometimes you pick two things from the same bag. Ask: does the first one go **back**?

- **With replacement:** it goes back. The second pick has just as many choices as the first.
- **Without replacement:** it stays out. The second pick has one fewer choice.

> A bag holds 2 red tiles and 1 blue tile. You take out two tiles. What is the probability that both are red?

Name the tiles R1, R2, and B, so that every outcome is equally likely.

| First tile | Second tile, **with** replacement | Second tile, **without** replacement |
|---|---|---|
| R1 | R1, R2, B | R2, B |
| R2 | R1, R2, B | R1, B |
| B | R1, R2, B | R1, R2 |

- **With:** \(3 \times 3 = 9\) outcomes. Red both times: \(2 \times 2 = 4\) ways. The probability is \(\tfrac49\).
- **Without:** \(3 \times 2 = 6\) outcomes. Red both times: \(2 \times 1 = 2\) ways. The probability is \(\tfrac26 = \tfrac13\).

Here is a tree diagram for picking **without** replacement. The tile you pick first can't show up on the next branch:

${fig({
  kind: "tree",
  alt: "A tree diagram. The first branches are R1, R2, and B. R1 splits into R2 and B. R2 splits into R1 and B. B splits into R1 and R2.",
  heads: ["1st tile", "2nd tile"],
  children: ["R1", "R2", "B"].map((label) => ({ label, children: ["R1", "R2", "B"].filter((l) => l !== label).map((l) => ({ label: l })) })),
})}

Without replacement, **both** numbers can shrink: there are fewer tiles in the bag, and fewer red ones too.

**Taking two at once** is the same as without replacement. You can't pick the same thing twice.

**If only the pair matters,** you can list pairs without the order. Choosing 2 of the 3 friends Al, Bea, and Cy gives 3 equally likely pairs: Al and Bea, Al and Cy, Bea and Cy.
`,
    check: {
      type: "numeric",
      prompt: md`A bag holds 3 tiles labeled A, B, and C. You take out one tile at random and do ***not*** put it back. Then you take out another tile at random. What is the probability that you get A first and B second?`,
      answer: "1/6",
      explanation: md`There are \(3 \times 2 = 6\) outcomes: AB, AC, BA, BC, CA, CB. One of them is AB, so the probability is \(\tfrac16\).`,
    },
    practice: {
      questions: replacement,
      generators: [twoDraws],
      quiz: sp8(12, 13, 14, 15, 16),
    },
  },
  {
    id: "simulations",
    title: "Using simulations",
    body: md`
A **simulation** uses something simple, like coins, number cubes, or random digits, to act out a real situation. It gives an **estimate** of a probability.

> A plant shop says that 80% of its seeds sprout. You plant 2 seeds. What is the probability that both sprout?

**1. Pick a tool that matches the chance.** 80% is 8 out of 10. Use random digits from 0 to 9. Let the digits 0 to 7 mean "sprouts" and let 8 and 9 mean "doesn't sprout."

**2. Decide what one trial is.** You plant 2 seeds, so one trial is **2 digits**.

**3. Run many trials.** Here are 10 trials:

| Trial | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|
| Digits | 35 | 18 | 60 | 72 | 94 | 07 | 51 | 26 | 89 | 43 |

**4. Find the fraction of trials that work.** Both seeds sprout when both digits are 0 to 7. That is every trial except 18, 94, and 89. So 7 of the 10 trials work, and the estimate is \(\tfrac{7}{10}\).

**Matching the chance:**

| Chance | Tool |
|---|---|
| \(\tfrac12\) | a coin: heads |
| \(\tfrac13\) | a number cube: 1 or 2 |
| 30% | a random digit: 0, 1, or 2 |

Remember that 0 is a digit too. The digits 0 to 2 are **three** digits.

**Estimate or exact?** The **theoretical** probability comes from counting equally likely outcomes. A simulation usually gives something close to it, but not exactly the same. More trials usually give a better estimate.
`,
    check: {
      type: "mc",
      prompt: md`Each kitten in a litter is equally likely to be male or female. Which is one trial of a simulation for a litter of ***3*** kittens?`,
      choices: [
        md`Flip a coin 1 time. Heads means female.`,
        md`Flip a coin 3 times. Heads means female.`,
        md`Roll a number cube 1 time. A 3 means female.`,
        md`Roll a number cube 3 times. A 1 means female.`,
      ],
      answer: "B",
      explanation: md`Each kitten has a \(\tfrac12\) chance of being female, which matches heads on a coin. There are 3 kittens, so one trial is 3 flips.`,
      distractorNotes: {
        A: md`The coin matches the chance, but one flip stands for only one kitten.`,
        C: md`A 3 has a chance of only \(\tfrac16\), and one roll stands for only one kitten.`,
        D: md`Three rolls match the 3 kittens, but the chance of a 1 is \(\tfrac16\), not \(\tfrac12\).`,
      },
    },
    practice: {
      questions: simulating,
      generators: [simulationTable],
      quiz: sp8(17, 18, 19, 20),
    },
  },
];
