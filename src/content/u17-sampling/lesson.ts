import type { LessonCard } from "../../engine/types";
import { fig } from "../../visuals/figure";
import { md } from "../helpers";
import { combineSamples, predictFromSample, representativeMakeup, spreadOfEstimates } from "./generators";
import { estimating, populations, randomOrBiased, severalSamples } from "./lesson-questions";

/** "7.SP.1-01" and so on. */
const sp1 = (...ns: number[]) => ns.map((n) => `7.SP.1-${String(n).padStart(2, "0")}`);
const sp2 = (...ns: number[]) => ns.map((n) => `7.SP.2-${String(n).padStart(2, "0")}`);

export const cards: LessonCard[] = [
  {
    id: "populations-and-samples",
    title: "Populations and samples",
    body: md`
Suppose you want to know something about a big group, but you can't ask everyone.

- The **population** is the ***whole*** group you want to know about.
- A **sample** is the part of the population you actually ask or measure.

> A zoo has 350 birds. A vet wants to know the typical weight of the zoo's birds. She weighs 40 of them.

- Population: all 350 birds at the zoo.
- Sample: the 40 birds she weighs.

**To find the population, ask: "Who or what is the question about?"** The vet's question is about the zoo's birds. It isn't about all the animals at the zoo, or all the birds in the world.

**Why use a sample?** It saves time and money. Sometimes it's the only choice. If you have to crack an egg to test it, you can't test every egg and still sell them!

A sample gives an **estimate**, not a perfect answer.
`,
    check: {
      type: "mc",
      prompt: md`Owen wants to know the favorite season of the students at his school. He asks 35 students at his school. What is the population?`,
      choices: [
        md`The 35 students Owen asks`,
        md`All the students at Owen's school`,
        md`All the students in Owen's state`,
        md`The four seasons`,
      ],
      answer: "B",
      explanation: md`Owen's question is about the students at his school, so the population is **all** the students at his school. The 35 students he asks are the sample.`,
      distractorNotes: {
        A: md`These 35 students are the **sample**, the part of the population he asks.`,
        C: md`This group is too big. Owen wants to know only about his own school.`,
        D: md`The seasons are the possible **answers**. The population is the group the question is about.`,
      },
    },
    practice: {
      questions: populations,
      generators: [],
      quiz: sp1(1, 2, 3, 13, 16, 19),
    },
  },
  {
    id: "random-or-biased",
    title: "Random or biased?",
    body: md`
A sample is **representative** if it is like a small copy of the population. You can trust a conclusion about a population only if the sample represents it.

**The best way to get one is to choose at random.** In a **random sample**, every member of the population has the same chance of being picked. For example:

- Put every name in a hat, mix them up, and draw some without looking.
- Number everyone on a list and let a computer pick the numbers.

A **biased** sample favors some part of the population. Watch for these:

| How the sample was chosen | What goes wrong |
|---|---|
| Ask your friends | Friends often like the same things. |
| Ask people at a soccer game about sports | People who like soccer are more likely to be there. |
| Let people choose to answer an online poll | People with strong opinions answer more often. |

**Bigger doesn't fix bias.** Asking 500 people at a soccer game is still asking only people at a soccer game. A smaller random sample is better.

**Same makeup.** If 60% of a club's members are adults, a representative sample is about 60% adults. In a sample of 20, that's \(0.60 \times 20 = 12\) adults.

**Don't stretch your conclusion.** A random sample of the 7th graders at one school tells you about the 7th graders at ***that*** school. It doesn't tell you about 8th graders or other schools.
`,
    check: {
      type: "mc",
      prompt: md`Lena wants to know which music the students at her school like ***best***. Which sample is most likely to represent all the students?`,
      choices: [
        md`40 students at a jazz band practice`,
        md`40 students who are friends with Lena`,
        md`40 students in line for a rock concert`,
        md`40 students drawn at random from a list of the whole school`,
      ],
      answer: "D",
      explanation: md`Drawing from a list of the whole school gives every student the same chance of being picked. That makes a random sample.`,
      distractorNotes: {
        A: md`Students in a jazz band are more likely to choose jazz.`,
        B: md`Friends often like the same music as each other.`,
        C: md`Students in this line are more likely to choose rock.`,
      },
    },
    practice: {
      questions: randomOrBiased,
      generators: [representativeMakeup],
      quiz: sp1(4, 5, 6, 7, 8, 9, 10, 11, 12, 14, 15, 17, 18, 20),
    },
  },
  {
    id: "estimating-from-a-sample",
    title: "Estimating from a sample",
    body: md`
A random sample should look a lot like its population. So the **share** in the sample is a good estimate of the share in the population.

> A town has 3,000 homes. In a random sample of 60 homes, 21 have a pet. About how many homes in the town have a pet?

1. Find the share in the sample: \(21 \div 60 = 0.35\), or 35%.
2. Take the same share of the population: \(0.35 \times 3{,}000 = 1{,}050\).

About **1,050 homes** have a pet.

**Another way: scale up.** The town has \(3{,}000 \div 60 = 50\) times as many homes as the sample. So multiply: \(21 \times 50 = 1{,}050\).

**You can estimate a mean, too.** In a random sample of 4 boxes of oranges, the boxes hold 18, 21, 20, and 21 oranges. The sample mean is \(80 \div 4 = 20\) oranges. So 100 boxes should hold about \(100 \times 20 = 2{,}000\) oranges.

**If the sample is in a dot plot,** each dot is one member of the sample. Two dots above 21 mean that 21 came up twice, so add it twice when you find the mean.

**Say "about."** A sample gives an estimate. The exact number for the population is probably a little different.
`,
    check: {
      type: "numeric",
      prompt: md`In a random sample of 10 students, 3 have a sister. The school has 200 students. Based on the sample, about how many students at the school have a sister?`,
      unit: "students",
      answer: "60",
      explanation: md`The share in the sample is \(3 \div 10 = 0.3\). Take the same share of the school: \(0.3 \times 200 = 60\) students.`,
    },
    practice: {
      questions: estimating,
      generators: [predictFromSample],
      quiz: sp2(1, 2, 3, 4, 5, 6, 7, 19, 20),
    },
  },
  {
    id: "comparing-samples",
    title: "Comparing several samples",
    body: md`
Take two random samples from the same population, and you'll probably get two different answers. That's normal! It's called **variation**. It doesn't mean anyone made a mistake.

Four students each take a random sample of 50 beads from the same huge jar:

| Student | Red beads | Percent red |
|---|---|---|
| Ana | 16 | 32% |
| Bo | 14 | 28% |
| Cam | 17 | 34% |
| Dee | 13 | 26% |

**Look at the spread.** The estimates go from 26% to 34%. They are only \(34 - 26 = 8\) percentage points apart. Close estimates tell you that one sample is probably not far off.

**Put the samples together.** There are \(16 + 14 + 17 + 13 = 60\) red beads out of \(4 \times 50 = 200\) beads. That's \(60 \div 200 = 30\%\). When the samples are the same size, you can also find the mean of the percents: \((32 + 28 + 34 + 26) \div 4 = 30\).

So about 30% of the beads in the jar are red. A value like 60% is hard to believe, because no sample came close to it.

**Bigger random samples vary less.** Samples of 200 beads would usually give estimates that are closer together than samples of 10 beads. In these dot plots, each dot is the percent red in one sample:

${fig({
  kind: "dotPlot",
  alt: "Two dot plots with 10 dots each. Samples of 10 beads: the dots go from 10 to 50 percent. Samples of 200 beads: the dots go from 26 to 34 percent. Both are centered at 30 percent.",
  min: 0,
  max: 60,
  step: 2,
  labelEvery: 10,
  axisLabel: "Percent red",
  rows: [
    { name: "Samples of 10 beads", values: [10, 20, 20, 30, 30, 30, 30, 40, 40, 50] },
    { name: "Samples of 200 beads", values: [26, 28, 28, 30, 30, 30, 30, 32, 32, 34] },
  ],
})}
`,
    check: {
      type: "mc",
      prompt: md`Two students each take a random sample of 40 students from the same school. In one sample, 45% have a bike. In the other sample, 50% have a bike. Which is the ***best*** explanation for the difference?`,
      choices: [
        md`One of the students must have made a mistake.`,
        md`The two samples came from different populations.`,
        md`Random samples from the same population usually vary a little.`,
        md`One of the samples was larger than the other.`,
      ],
      answer: "C",
      explanation: md`The two samples have different students in them, so small differences are normal. This is called variation.`,
      distractorNotes: {
        A: md`Nobody has to make a mistake. Different random samples give slightly different results.`,
        B: md`Both samples came from the same school.`,
        D: md`Both samples have 40 students.`,
      },
    },
    practice: {
      questions: severalSamples,
      generators: [combineSamples, spreadOfEstimates],
      quiz: sp2(8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18),
    },
  },
];
