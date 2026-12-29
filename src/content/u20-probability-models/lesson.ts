import type { LessonCard } from "../../engine/types";
import { fig } from "../../visuals/figure";
import { md } from "../helpers";
import { missingProbability, modelFromData, theoryOrExperiment, uniformModel } from "./generators";
import { addToOne, equallyLikely, fromData, theoryAndResults } from "./lesson-questions";

/** "7.SP.7-01" and so on. */
const sp7 = (...ns: number[]) => ns.map((n) => `7.SP.7-${String(n).padStart(2, "0")}`);

export const cards: LessonCard[] = [
  {
    id: "equally-likely-outcomes",
    title: "Equally likely outcomes",
    body: md`
A **probability model** has two parts:

- a list of all the possible **outcomes**, and
- the probability of each outcome.

If every outcome has the **same** probability, the model is **uniform**. A fair number cube is a good example. It has 6 equally likely outcomes, so each one has a probability of \(\tfrac16\).

An **event** is the outcome or group of outcomes you care about. In a uniform model, just count:

\[P(\text{event}) = \frac{\text{outcomes in the event}}{\text{all outcomes}}\]

\(P(\text{event})\) is a short way to write "the probability of the event."

> A bag has 4 red, 5 blue, and 1 green marble. One is chosen at random. What is the probability that it is red?

There are \(4 + 5 + 1 = 10\) marbles, and 4 of them are red. So \(P(\text{red}) = \tfrac{4}{10} = \tfrac25\).

**Watch out:** divide by **all** the marbles, not just the ones that aren't red. And don't say \(\tfrac13\) because there are 3 colors. Each *marble* is equally likely. Each *color* is not.

**Working backwards.** Suppose 20 students are in a room and \(P(\text{plays chess}) = \tfrac14\) for a student chosen at random. Then \(\tfrac14 \times 20 = 5\) students play chess.
`,
    check: {
      type: "mc",
      prompt: md`A box has 3 red pencils and 5 blue pencils. One pencil is chosen at random. What is the probability that it is red?`,
      choices: [md`\(\tfrac38\)`, md`\(\tfrac12\)`, md`\(\tfrac35\)`, md`\(\tfrac58\)`],
      answer: "A",
      explanation: md`There are \(3 + 5 = 8\) pencils, and 3 of them are red. The probability is \(\tfrac38\).`,
      distractorNotes: {
        B: md`There are 2 colors, but they are not equally likely. Count the pencils.`,
        C: md`This compares red to blue. Divide by **all** 8 pencils.`,
        D: md`This is the probability of choosing **blue**.`,
      },
    },
    practice: {
      questions: equallyLikely,
      generators: [uniformModel],
      quiz: sp7(1, 2, 7, 8, 17),
    },
  },
  {
    id: "probabilities-add-to-one",
    title: "Probabilities add to 1",
    body: md`
Outcomes don't have to be equally likely. When they aren't, the model is **non-uniform**. This spinner has sections of different sizes, and the table shows a model for it.

${fig({ kind: "spinner", alt: "A spinner with four sections of different sizes. From largest to smallest, they are star, moon, cloud, and sun.", sectors: [{ label: "Star", size: 4, color: 1 }, { label: "Moon", size: 3, color: 2 }, { label: "Cloud", size: 2, color: 3 }, { label: "Sun", size: 1, color: 2 }] })}

| Section | Star | Moon | Cloud | Sun |
|---|---|---|---|---|
| Probability | 0.4 | 0.3 | 0.2 | ? |

Every probability model follows two rules:

1. Each probability is from 0 to 1.
2. The probabilities of all the outcomes **add to 1**, because one of them has to happen.

**Find a missing probability.** The known ones add to \(0.4 + 0.3 + 0.2 = 0.9\). So \(P(\text{sun}) = 1 - 0.9 = 0.1\).

**Find the probability of an event.** Add the outcomes in the event:

\[P(\text{star or cloud}) = 0.4 + 0.2 = 0.6\]

**Find "not."** Subtract from 1:

\[P(\text{not moon}) = 1 - 0.3 = 0.7\]

**Two missing values.** Find how much is left, then split it up. Suppose 0.3 is left for A and B, and A is twice as likely as B. That's 3 equal shares of 0.1. So \(P(A) = 0.2\) and \(P(B) = 0.1\).
`,
    check: {
      type: "numeric",
      prompt: md`A game has only three endings: win, lose, or tie. The probability of a win is 0.5, and the probability of a loss is 0.3. What is the probability of a tie?`,
      answer: "0.2",
      explanation: md`Win and lose add to \(0.5 + 0.3 = 0.8\). All three add to 1, so a tie has a probability of \(1 - 0.8 = 0.2\).`,
    },
    practice: {
      questions: addToOne,
      generators: [missingProbability],
      quiz: sp7(3, 4, 9, 10, 11, 19, 20),
    },
  },
  {
    id: "models-from-data",
    title: "Building a model from data",
    body: md`
What is the probability that a tossed bottle cap lands with its open side up? You can't just count equal parts. The two ways to land may not be equally likely.

Instead, **collect data**. Toss the cap many times and use the results as your model:

\[P(\text{outcome}) \approx \frac{\text{times it happened}}{\text{total number of trials}}\]

A **trial** is one try, like one toss. The sign \(\approx\) means "is about." A probability found this way is an **experimental probability**. It's the relative frequency from Unit 19, used as a probability.

> A cap was tossed 50 times.
>
> | Result | Frequency |
> |---|---|
> | Open side up | 31 |
> | Open side down | 17 |
> | On its edge | 2 |

- \(P(\text{up}) \approx \tfrac{31}{50} = 0.62\)
- \(P(\text{down}) \approx \tfrac{17}{50} = 0.34\)
- \(P(\text{edge}) \approx \tfrac{2}{50} = 0.04\)

Check: \(0.62 + 0.34 + 0.04 = 1\). ✓ It's a real probability model, and you can use it like any other. For example, \(P(\text{not up}) \approx 1 - 0.62 = 0.38\).

**Watch out:** if the total isn't given, add the frequencies to find it.
`,
    check: {
      type: "numeric",
      prompt: md`A cone-shaped party hat was tossed 40 times. It landed on its side 30 times and on its base 10 times. Based on the results, what is the probability that the hat lands on its side?`,
      answer: "3/4",
      explanation: md`It landed on its side 30 times in 40 tosses: \(\tfrac{30}{40} = \tfrac34\).`,
    },
    practice: {
      questions: fromData,
      generators: [modelFromData],
      quiz: sp7(6, 12, 18),
    },
  },
  {
    id: "theory-and-experiment",
    title: "Theory and experiment",
    body: md`
There are two ways to get a probability:

- **Theoretical probability** is what the model says *should* happen. You find it by thinking, such as counting equal parts.
- **Experimental probability** is what *did* happen. You find it from results.

> A spinner has 4 equal sections, and one is red. Omar spins it 20 times and gets red 7 times.

- Theoretical: \(P(\text{red}) = \tfrac14 = 0.25\)
- Experimental: \(P(\text{red}) = \tfrac{7}{20} = 0.35\)

The model predicts about \(\tfrac14 \times 20 = 5\) reds. Omar got 2 more than that.

**Why don't they match?**

1. **Chance.** Random results bounce around. With only a few trials, a gap like Omar's is normal, and nobody made a mistake.
2. **The model could be wrong.** Maybe the sections aren't really equal, or a cube isn't fair.

**How can you tell which?** Do many more trials. If the model is right, the experimental probability usually gets **closer** to the theoretical one. If there is still a big gap after hundreds of trials, the model is probably wrong.

**Chance has no memory.** After 5 heads in a row, a fair coin still has a probability of \(\tfrac12\) of landing on heads. Tails is not "due."
`,
    check: {
      type: "mc",
      prompt: md`A fair coin is tossed 50 times. It lands on heads 29 times. What is the ***experimental*** probability of heads?`,
      choices: [md`\(\tfrac{21}{50}\)`, md`\(\tfrac12\)`, md`\(\tfrac{29}{50}\)`, md`\(\tfrac{29}{21}\)`],
      answer: "C",
      explanation: md`Experimental probability comes from the results: 29 heads in 50 tosses is \(\tfrac{29}{50}\).`,
      distractorNotes: {
        A: md`This is the experimental probability of **tails**.`,
        B: md`This is the **theoretical** probability. It doesn't use the results.`,
        D: md`This compares heads to tails. Divide by all 50 tosses. A probability can't be more than 1.`,
      },
    },
    practice: {
      questions: theoryAndResults,
      generators: [theoryOrExperiment],
      quiz: sp7(5, 13, 14, 15, 16),
    },
  },
];
