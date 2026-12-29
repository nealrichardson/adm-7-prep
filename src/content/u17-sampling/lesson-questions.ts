import type { LessonQuestion } from "../../engine/types";
import { fig } from "../../visuals/figure";
import { md } from "../helpers";

/**
 * Questions for passing each Unit 17 lesson. They are separate from the authored
 * problems, which are saved for quizzes and checks. Numbers are friendly enough
 * to do without a calculator.
 */

export const populations: LessonQuestion[] = [
  {
    type: "mc",
    prompt: md`A baker wants to know if the 200 rolls she made today are soft enough. She tastes 6 of the rolls. What is the sample?`,
    choices: [
      md`The 6 rolls she tastes`,
      md`The 194 rolls she does not taste`,
      md`The 200 rolls she made today`,
      md`All the rolls she has ever made`,
    ],
    answer: "A",
    explanation: md`The sample is the part she actually tests: the 6 rolls she tastes.`,
    distractorNotes: {
      B: md`These are the rolls she did **not** test. The sample is the part she tests.`,
      C: md`This is the **population**, the whole group she wants to know about.`,
      D: md`She wants to know only about today's rolls, and she tests only 6 of them.`,
    },
  },
  {
    type: "numeric",
    prompt: md`A lake has 90 ducks. A scientist wants to know how much the ducks at the lake weigh. She weighs 15 of the ducks. How many ducks are in the ***population***?`,
    unit: "ducks",
    answer: "90",
    explanation: md`The population is the whole group she wants to know about: all 90 ducks at the lake. The 15 ducks she weighs are the sample.`,
  },
  {
    type: "mc",
    prompt: md`A mayor wants to know what the adults in her city think of a new park. Her staff calls 300 adults in the city. What is the population?`,
    choices: [
      md`The 300 adults who are called`,
      md`The mayor's staff`,
      md`All the people who visit the new park`,
      md`All the adults in the city`,
    ],
    answer: "D",
    explanation: md`The mayor's question is about the adults in her city, so the population is all the adults in the city.`,
    distractorNotes: {
      A: md`These adults are the **sample**.`,
      B: md`The staff **collects** the answers. The question isn't about them.`,
      C: md`The mayor wants to hear from the city's adults, even those who don't visit the park.`,
    },
  },
  {
    type: "numeric",
    prompt: md`A theater sold 500 tickets for a play. After the play, 45 people in the audience fill out a survey. Of those people, 30 say they loved the play. How many people are in the ***sample***?`,
    unit: "people",
    answer: "45",
    explanation: md`The sample is everyone who answered the survey: 45 people. The 30 people who loved the play are only part of the sample.`,
  },
  {
    type: "mc",
    prompt: md`Which of these is a ***sample*** of the players in a soccer league?`,
    choices: [
      md`Every player in the league`,
      md`Two players from each team in the league`,
      md`The parents who watch the games`,
      md`Every player in a different league`,
    ],
    answer: "B",
    explanation: md`A sample is a part of the population. Two players from each team are some, but not all, of the league's players.`,
    distractorNotes: {
      A: md`That's the whole **population**, not a part of it.`,
      C: md`The parents aren't players, so they aren't part of this population.`,
      D: md`A sample has to come from the population you're asking about.`,
    },
  },
  {
    type: "mc",
    prompt: md`A scientist wants to know the mean height of the 40,000 pine trees in a forest. Why does it make sense to measure only a sample of the trees?`,
    choices: [
      md`A sample always gives an exact answer.`,
      md`The trees she measures do not belong to the population.`,
      md`Measuring all the trees would take too much time.`,
      md`She wants to know only about the trees she measures.`,
    ],
    answer: "C",
    explanation: md`Measuring 40,000 trees would take a very long time. Measuring a sample is much faster, and it can still give a good estimate.`,
    distractorNotes: {
      A: md`A sample gives an **estimate**. It may be a little off.`,
      B: md`The trees in the sample are part of the population. That's why they tell her about it.`,
      D: md`She wants to know about **all** 40,000 trees. The sample helps her estimate their mean height.`,
    },
  },
  {
    type: "mc",
    prompt: md`Rosa asks 25 of the 140 members of a hiking club how far they hiked last month. Which statement is true?`,
    choices: [
      md`The population is 25 members, and the sample is 140 members.`,
      md`The population is 140 members, and the sample is 25 members.`,
      md`The population is 165 members, and the sample is 25 members.`,
      md`The population is 140 members, and the sample is 115 members.`,
    ],
    answer: "B",
    explanation: md`The whole club, 140 members, is the population. The 25 members she asks are the sample.`,
    distractorNotes: {
      A: md`These are switched. The population is the bigger group.`,
      C: md`This adds 140 and 25. The 25 members are already part of the 140.`,
      D: md`115 is the number of members she did **not** ask.`,
    },
  },
  {
    type: "mc",
    prompt: md`Kofi reads 12 pages of a 300-page book and counts the spelling mistakes. He uses the result to estimate the number of mistakes in the book. What is the population?`,
    choices: [
      md`The 300 pages of the book`,
      md`The 12 pages Kofi reads`,
      md`The mistakes on the 12 pages`,
      md`All the books Kofi has read`,
    ],
    answer: "A",
    explanation: md`A population doesn't have to be people. Kofi wants to know about the whole book, so the population is all 300 pages.`,
    distractorNotes: {
      B: md`These 12 pages are the **sample**.`,
      C: md`This is what he **counts** in the sample. The population is the whole group he wants to know about.`,
      D: md`He wants to know about this one book only.`,
    },
  },
  {
    type: "numeric",
    prompt: md`There are 28 students in each of the 5 science classes at a school. A teacher wants to know about all the students in the science classes. She surveys 4 students from each class. How many students are in the ***sample***?`,
    unit: "students",
    answer: "20",
    explanation: md`She surveys 4 students from each of 5 classes: \(4 \times 5 = 20\). (The population is \(28 \times 5 = 140\) students.)`,
  },
];

export const randomOrBiased: LessonQuestion[] = [
  {
    type: "mc",
    prompt: md`There are 90 people at a party. The host wants to choose 5 of them at random. Which method is random?`,
    choices: [
      md`Choose the 5 people closest to the door.`,
      md`Choose the 5 oldest people.`,
      md`Mix all 90 names in a bowl and draw 5 without looking.`,
      md`Choose the first 5 people who raise their hands.`,
    ],
    answer: "C",
    explanation: md`Drawing names without looking gives each of the 90 people the same chance.`,
    distractorNotes: {
      A: md`People far from the door have no chance of being picked.`,
      B: md`Younger people have no chance of being picked.`,
      D: md`People who don't raise their hands have no chance of being picked.`,
    },
  },
  {
    type: "mc",
    prompt: md`A town wants to know how many books its residents read each year. A worker asks 80 people who are leaving the library. Why is this sample likely to be biased?`,
    choices: [
      md`People at a library probably read more than most residents.`,
      md`People at a library probably read less than most residents.`,
      md`A sample should never have more than 50 people.`,
      md`A sample should include every person in the town.`,
    ],
    answer: "A",
    explanation: md`People go to a library to get books, so readers are more likely to be there. The sample favors people who read a lot.`,
    distractorNotes: {
      B: md`It's the other way around. Libraries attract readers.`,
      C: md`There is no rule like this. The problem is **where** the people were asked.`,
      D: md`Then it would be the whole population, not a sample.`,
    },
  },
  {
    type: "numeric",
    prompt: md`In a school, 70% of the students take the bus. A sample of 50 students has the same makeup as the school. How many students in the sample take the bus?`,
    unit: "students",
    answer: "35",
    explanation: md`The sample should have the same share: 70% of 50 is \(0.70 \times 50 = 35\) students.`,
  },
  {
    type: "mc",
    prompt: md`Marta picks a random sample from a list of all the nurses at one hospital. She asks how many hours they work each week. Which group can she draw a conclusion about?`,
    choices: [
      md`All the workers at the hospital`,
      md`All the nurses at the hospital`,
      md`All the nurses in the country`,
      md`All the patients at the hospital`,
    ],
    answer: "B",
    explanation: md`Her sample came from the nurses at this hospital. So her conclusion is about the nurses at this hospital, and no one else.`,
    distractorNotes: {
      A: md`Doctors and other workers weren't on her list, so they had no chance of being picked.`,
      C: md`Nurses at other hospitals weren't on her list. Their hours may be different.`,
      D: md`Patients weren't on her list at all.`,
    },
  },
  {
    type: "mc",
    prompt: md`A website asks its visitors, "Do you like our new design?" Anyone who wants to can answer. Why might the results be biased?`,
    choices: [
      md`The website should ask only people who like the design.`,
      md`The question has only two possible answers.`,
      md`Every visitor is forced to answer.`,
      md`People with strong opinions are more likely to answer.`,
    ],
    answer: "D",
    explanation: md`When people choose for themselves whether to answer, people who care a lot are more likely to do it. The rest are left out.`,
    distractorNotes: {
      A: md`That would make the bias worse.`,
      B: md`A yes-or-no question is fine. The problem is **who** answers.`,
      C: md`It's the opposite. Visitors answer only if they want to.`,
    },
  },
  {
    type: "mc",
    prompt: md`Which sample is the ***best*** one for learning about all the workers at a large store?`,
    choices: [
      md`100 workers who work the night shift`,
      md`60 workers chosen by a computer from a list of all the workers`,
      md`80 workers who come to a store picnic`,
      md`120 customers who shop at the store`,
    ],
    answer: "B",
    explanation: md`The computer gives every worker the same chance, so this is a random sample. It's the smallest group here, but it's the only one that is fair to all the workers.`,
    distractorNotes: {
      A: md`Workers on other shifts are left out.`,
      C: md`Workers who can't or don't go to the picnic are left out.`,
      D: md`Customers aren't workers, so they aren't in the population. A bigger group doesn't fix that.`,
    },
  },
  {
    type: "numeric",
    prompt: md`A farm has 300 animals. Of these, 100 are goats and the rest are chickens. A sample of 30 animals has the same makeup as the farm. How many ***chickens*** are in the sample?`,
    unit: "chickens",
    answer: "20",
    explanation: md`There are \(300 - 100 = 200\) chickens, which is \(\tfrac{200}{300} = \tfrac23\) of the animals. In the sample, \(\tfrac23 \times 30 = 20\) are chickens.`,
  },
];

export const estimating: LessonQuestion[] = [
  {
    type: "mc",
    prompt: md`A random sample of the visitors at a museum shows that 25% of them are children. There are 800 visitors today. Based on the sample, about how many are children?`,
    choices: [md`25 visitors`, md`32 visitors`, md`200 visitors`, md`600 visitors`],
    answer: "C",
    explanation: md`Take the same share of the population: 25% of 800 is \(0.25 \times 800 = 200\) visitors.`,
    distractorNotes: {
      A: md`25 is the **percent**. Find 25% **of** 800.`,
      B: md`This divides 800 by 25. To find a percent of a number, multiply: \(0.25 \times 800\).`,
      D: md`This is 75% of 800, the visitors who are **not** children.`,
    },
  },
  {
    type: "numeric",
    prompt: md`In a random sample of 20 pens from a box, 1 pen does not work. There are 300 pens in the box. Based on the sample, about how many pens in the box do not work?`,
    unit: "pens",
    answer: "15",
    explanation: md`The box has \(300 \div 20 = 15\) times as many pens as the sample. So about \(1 \times 15 = 15\) pens do not work.`,
  },
  {
    type: "numeric",
    prompt: md`Eli picks 5 bags of pretzels at random. The bags hold 9, 11, 10, 12, and 8 pretzels. Based on his sample, what is the ***best*** estimate of the mean number of pretzels in all the bags?`,
    unit: "pretzels",
    answer: "10",
    explanation: md`Use the sample mean: \((9 + 11 + 10 + 12 + 8) \div 5 = 50 \div 5 = 10\) pretzels.`,
  },
  {
    type: "mc",
    prompt: md`In a random sample of 50 seeds, 40 seeds sprout. A farmer plants 1,000 of the same kind of seed. Which is the ***best*** prediction?`,
    choices: [
      md`Exactly 800 seeds will sprout.`,
      md`About 800 seeds will sprout.`,
      md`About 200 seeds will sprout.`,
      md`About 990 seeds will sprout.`,
    ],
    answer: "B",
    explanation: md`The share that sprouts is \(40 \div 50 = 80\%\). 80% of 1,000 is 800. A sample gives an estimate, so say "about."`,
    distractorNotes: {
      A: md`The number is right, but a sample can't promise an **exact** result.`,
      C: md`This is the number that will probably **not** sprout.`,
      D: md`This subtracts 10, the number that didn't sprout in the sample. Use the same **share**, 80%, instead.`,
    },
  },
  {
    type: "numeric",
    prompt: md`In a random sample of 25 campers, 10 chose archery. Based on the sample, about what percent of all the campers chose archery?`,
    unit: "percent",
    answer: "40",
    explanation: md`The share in the sample is \(10 \div 25 = 0.40 = 40\%\). The population should be about the same.`,
  },
];

export const severalSamples: LessonQuestion[] = [
  {
    type: "numeric",
    prompt: md`Three random samples are taken from the same population. They give estimates of 52%, 47%, and 50%. How many percentage points apart are the greatest and least estimates?`,
    unit: "percentage points",
    answer: "5",
    explanation: md`The greatest is 52% and the least is 47%: \(52 - 47 = 5\) percentage points.`,
  },
  {
    type: "numeric",
    prompt: md`Four random samples of the same size are taken from one population. Each dot shows the mean of one sample.

${fig({
  kind: "dotPlot",
  alt: "A dot plot of four sample means, in hours. There is 1 dot at 6, 2 dots at 7, and 1 dot at 8.",
  min: 3,
  max: 11,
  axisLabel: "Sample mean (hours)",
  rows: [{ values: [6, 7, 7, 8] }],
})}

Use the mean of the four sample means to estimate the population mean.`,
    unit: "hours",
    answer: "7",
    explanation: md`The sample means are 6, 7, 7, and 8 hours: \((6 + 7 + 7 + 8) \div 4 = 28 \div 4 = 7\) hours.`,
  },
  {
    type: "mc",
    prompt: md`Which set of estimates shows the ***least*** variation?`,
    choices: [md`10%, 30%, 50%`, md`19%, 20%, 21%`, md`20%, 25%, 30%`, md`5%, 6%, 20%`],
    answer: "B",
    explanation: md`Find how far apart the greatest and least estimates are. For 19%, 20%, 21%, it's only 2 percentage points.`,
    distractorNotes: {
      A: md`These are evenly spaced, but they are \(50 - 10 = 40\) percentage points apart.`,
      C: md`These are \(30 - 20 = 10\) percentage points apart.`,
      D: md`The first two are close, but the whole set covers \(20 - 5 = 15\) percentage points.`,
    },
  },
  {
    type: "mc",
    prompt: md`Sara takes many random samples of the same size from a population. She wants her estimates to be closer together. What should she do?`,
    choices: [
      md`Use a larger random sample each time.`,
      md`Use a smaller random sample each time.`,
      md`Ask only her friends each time.`,
      md`Throw out every estimate she does not like.`,
    ],
    answer: "A",
    explanation: md`Larger random samples vary less, so the estimates are usually closer together.`,
    distractorNotes: {
      B: md`Smaller samples vary **more**. One unusual person changes the result a lot.`,
      C: md`That's a biased sample. The estimates might agree with each other and still be wrong.`,
      D: md`Picking the results you like makes the estimate biased.`,
    },
  },
  {
    type: "numeric",
    prompt: md`Two random samples of 10 cards are taken from a big box of cards. The first sample has 4 gold cards. The second sample has 2 gold cards. Put the two samples together. What percent of the cards in the samples are gold?`,
    unit: "percent",
    answer: "30",
    explanation: md`Together there are \(4 + 2 = 6\) gold cards out of \(10 + 10 = 20\) cards: \(6 \div 20 = 0.30 = 30\%\).`,
  },
];
