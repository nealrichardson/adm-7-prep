import type { Problem } from "../../engine/types";
import { fig } from "../../visuals/figure";
import { md } from "../helpers";

/** NC.7.SP.1: populations, samples, and when a generalization is valid. */
const sp1: Problem[] = [
  {
    id: "7.SP.1-01",
    standard: "NC.7.SP.1",
    type: "mc",
    calculator: false,
    difficulty: 1,
    prompt: md`A park ranger wants to know the mean length of the trout in Fern Lake. She catches and measures 60 trout from the lake. What is the population?`,
    choices: [
      md`All the fish in Fern Lake`,
      md`All the trout in Fern Lake`,
      md`The 60 trout the ranger measures`,
      md`All the trout in the state`,
    ],
    answer: "B",
    explanation: md`The population is the whole group the ranger wants to know about: all the trout in Fern Lake. The 60 trout she measures are the sample.`,
    distractorNotes: {
      A: md`She wants to know only about the **trout**, not every kind of fish.`,
      C: md`These 60 trout are the **sample**, the part she measures.`,
      D: md`She wants to know only about the trout in **this lake**.`,
    },
  },
  {
    id: "7.SP.1-02",
    standard: "NC.7.SP.1",
    type: "mc",
    calculator: false,
    difficulty: 1,
    prompt: md`A candle shop makes 900 candles in one day. The owner wants to know if that day's candles weigh the right amount. She chooses 45 of the candles at random and weighs them. What is the sample?`,
    choices: [
      md`The 45 candles the owner weighs`,
      md`The 855 candles the owner does not weigh`,
      md`The 900 candles made that day`,
      md`All the candles the shop has ever made`,
    ],
    answer: "A",
    explanation: md`The sample is the part of the population that is actually measured: the 45 candles the owner weighs. The population is all 900 candles made that day.`,
    distractorNotes: {
      B: md`This is \(900 - 45\), the candles she did **not** measure.`,
      C: md`This is the **population**, the whole group she wants to know about.`,
      D: md`She wants to know only about the candles made that day, and she weighs only 45 of them.`,
    },
  },
  {
    id: "7.SP.1-03",
    standard: "NC.7.SP.1",
    type: "numeric",
    calculator: false,
    difficulty: 1,
    prompt: md`A library wants to know how often its members read.

- The library has 3,200 members.
- It chooses 150 members at random and asks them how often they read.
- Of the members it asks, 96 say they read every day.

How many people are in the sample?`,
    unit: "people",
    answer: "150",
    explanation: md`The sample is everyone the library asks: 150 members. The population is all 3,200 members. The 96 members who read every day are only part of the sample.`,
  },
  {
    id: "7.SP.1-04",
    standard: "NC.7.SP.1",
    type: "mc",
    calculator: false,
    difficulty: 1,
    prompt: md`Coach Rivera has 60 runners on her team. She wants to choose a random sample of 12 runners. Which method gives a random sample?`,
    choices: [
      md`Choose the first 12 runners who arrive at practice.`,
      md`Choose 12 runners who volunteer.`,
      md`Choose the 12 fastest runners.`,
      md`Put all 60 names in a bag, mix them, and draw 12 without looking.`,
    ],
    answer: "D",
    explanation: md`In a random sample, every runner has the same chance of being chosen. Drawing from all 60 names without looking does that.`,
    distractorNotes: {
      A: md`Runners who come later have no chance of being chosen.`,
      B: md`Runners who don't volunteer have no chance of being chosen.`,
      C: md`Slower runners have no chance of being chosen.`,
    },
  },
  {
    id: "7.SP.1-05",
    standard: "NC.7.SP.1",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`A town wants to know what percent of its residents would use a new skate park. Which is the ***best*** way to choose 100 people to survey?`,
    choices: [
      md`Survey 100 people who are shopping at a skateboard store.`,
      md`Survey 100 people chosen at random from a list of all the town's residents.`,
      md`Survey 100 students chosen at random from the town's middle school.`,
      md`Post the survey online and use the first 100 answers.`,
    ],
    answer: "B",
    explanation: md`The population is all the town's residents. Choosing at random from a list of **all** the residents gives everyone the same chance, so the sample should represent the town.`,
    distractorNotes: {
      A: md`People at a skateboard store are more likely to want a skate park.`,
      C: md`"At random" isn't enough. This sample leaves out everyone who isn't at the middle school, such as adults.`,
      D: md`People choose for themselves whether to answer. Those who care most about the park will probably answer first.`,
    },
  },
  {
    id: "7.SP.1-06",
    standard: "NC.7.SP.1",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`A gym opens at 5:30 a.m. The manager wants to know what time the gym's members would like it to open. He surveys the first 50 members who come in one morning. Why is this sample likely to be biased?`,
    choices: [
      md`It has fewer people than the population.`,
      md`It does not include people who are not members.`,
      md`It leaves out members who come later in the day.`,
      md`It gives every member the same chance of being chosen.`,
    ],
    answer: "C",
    explanation: md`The first members of the morning are early risers. They are more likely to want an early opening time. Members who come later have no chance of being asked.`,
    distractorNotes: {
      A: md`That's true of samples in general. A small sample can still be fair if it's chosen at random.`,
      B: md`The manager wants to know about **members**, so other people don't belong in the sample.`,
      D: md`That would make it a random sample, but it isn't true here. Only the first 50 could be chosen.`,
    },
  },
  {
    id: "7.SP.1-07",
    standard: "NC.7.SP.1",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`Dana wants to learn about pets.

- She chooses 80 students at random from a list of all the 7th graders at Oak Middle School.
- In her sample, 75% of the students have a pet.

Which conclusion is valid?`,
    choices: [
      md`About 75% of the 7th graders at Oak Middle School have a pet.`,
      md`About 75% of all the students at Oak Middle School have a pet.`,
      md`About 75% of all the 7th graders in the state have a pet.`,
      md`Exactly 75% of the 7th graders at Oak Middle School have a pet.`,
    ],
    answer: "A",
    explanation: md`Dana chose at random from the 7th graders at Oak Middle School. So her sample represents that group only. A sample gives an estimate, so the conclusion should say "about."`,
    distractorNotes: {
      B: md`Students in other grades weren't on her list, so the sample may not represent them.`,
      C: md`Students at other schools weren't on her list. Pets may be more or less common there.`,
      D: md`The group is right, but a sample gives an **estimate**. It can't show the exact percent.`,
    },
  },
  {
    id: "7.SP.1-08",
    standard: "NC.7.SP.1",
    type: "numeric",
    calculator: false,
    difficulty: 2,
    prompt: md`A theater group has 180 members. Of these, 108 are children and the rest are adults. The director wants to survey a sample of 30 members that has the same makeup as the group. How many ***adults*** should be in the sample?`,
    unit: "adults",
    answer: "12",
    explanation: md`There are \(180 - 108 = 72\) adults. The share of adults is \(72 \div 180 = 0.40\), or 40%. The sample should also be 40% adults: \(0.40 \times 30 = 12\).`,
  },
  {
    id: "7.SP.1-09",
    standard: "NC.7.SP.1",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`A city wants to estimate the percent of its residents who ride the train each week. A worker surveys 200 people who are waiting at train stations. How will the estimate ***most likely*** compare to the true percent?`,
    choices: [
      md`It will be too high, because people at a train station are more likely to ride the train.`,
      md`It will be too low, because many residents were not at a train station.`,
      md`It will be about right, because 200 is a large number of people.`,
      md`It will be about right, because the worker did not know the people.`,
    ],
    answer: "A",
    explanation: md`People waiting at a train station are there to ride a train. The sample has too many riders and leaves out most people who never ride. So the estimate will be too high.`,
    distractorNotes: {
      B: md`It's true that many residents weren't there. But the ones left out are mostly people who **don't** ride, so the estimate is too high, not too low.`,
      C: md`A large sample can still be biased. What matters most is **how** the people were chosen.`,
      D: md`Asking strangers doesn't make a sample random. The place still favors people who ride.`,
    },
  },
  {
    id: "7.SP.1-10",
    standard: "NC.7.SP.1",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`Two students want to know the favorite sport of the 800 students at their school.

- Ava surveys 60 students chosen at random from a list of all the students.
- Ben surveys 200 students as they leave a basketball game.

Whose results are more likely to represent the whole school?`,
    choices: [
      md`Ben's, because a larger sample is always better.`,
      md`Ben's, because students at a game know more about sports.`,
      md`Ava's, because a smaller sample is always better.`,
      md`Ava's, because every student had the same chance of being chosen.`,
    ],
    answer: "D",
    explanation: md`Ava's sample is random, so it should look like the whole school. Ben's sample is larger, but it favors students who like basketball.`,
    distractorNotes: {
      A: md`A larger sample helps only if it's chosen fairly. Ben's sample favors basketball fans.`,
      B: md`The goal is to learn what **all** the students like. Students at a basketball game are more likely to say basketball.`,
      C: md`Ava's results are better, but not because her sample is small. They're better because it's **random**.`,
    },
  },
  {
    id: "7.SP.1-11",
    standard: "NC.7.SP.1",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`The table shows the number of students in each grade at a school.

| Grade | Number of students |
|---|---|
| 6th | 150 |
| 7th | 250 |
| 8th | 100 |

Which sample of 50 students ***best*** matches the makeup of the school?`,
    choices: [
      md`17 sixth graders, 17 seventh graders, 16 eighth graders`,
      md`10 sixth graders, 25 seventh graders, 15 eighth graders`,
      md`15 sixth graders, 25 seventh graders, 10 eighth graders`,
      md`0 sixth graders, 50 seventh graders, 0 eighth graders`,
    ],
    answer: "C",
    explanation: md`The school has \(150 + 250 + 100 = 500\) students. That's 30% sixth graders, 50% seventh graders, and 20% eighth graders. In a sample of 50, that's \(0.30 \times 50 = 15\), \(0.50 \times 50 = 25\), and \(0.20 \times 50 = 10\).`,
    distractorNotes: {
      A: md`This splits the sample evenly. But the grades aren't the same size, so their parts of the sample shouldn't be either.`,
      B: md`This switches the 6th and 8th grades. There are more 6th graders than 8th graders.`,
      D: md`This uses only the largest grade. The other grades would be left out.`,
    },
  },
  {
    id: "7.SP.1-12",
    standard: "NC.7.SP.1",
    type: "numeric",
    calculator: false,
    difficulty: 1,
    prompt: md`At a campground, 35% of the campsites are cabins. The rest are tent sites. A sample of 60 campsites has the same makeup as the campground. How many ***cabins*** are in the sample?`,
    unit: "cabins",
    answer: "21",
    explanation: md`The sample has the same share of cabins as the campground. 35% of 60 is \(0.35 \times 60 = 21\) cabins.`,
  },
  {
    id: "7.SP.1-13",
    standard: "NC.7.SP.1",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`A factory wants to know how long its light bulbs last. To test a bulb, a worker leaves it on until it burns out. Which is the ***best*** reason to test a sample of the bulbs instead of all of them?`,
    choices: [
      md`A sample gives a more exact answer than testing all the bulbs.`,
      md`Testing all the bulbs would leave no bulbs to sell.`,
      md`The bulbs in a sample last longer than the other bulbs.`,
      md`A sample does not need to be like the population.`,
    ],
    answer: "B",
    explanation: md`Every tested bulb burns out. If the factory tested them all, it would have nothing to sell. A random sample gives a good estimate and uses up only a few bulbs.`,
    distractorNotes: {
      A: md`Testing the whole population would be **more** exact. A sample gives an estimate.`,
      C: md`Being chosen for a sample doesn't change how long a bulb lasts.`,
      D: md`A sample is useful only if it **is** like the population.`,
    },
  },
  {
    id: "7.SP.1-14",
    standard: "NC.7.SP.1",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`Priya wants to know how many hours of sleep the students at her school get. She plans to ask the 25 students in her 8th-grade homeroom. Which change would ***best*** improve her plan?`,
    choices: [
      md`Ask the same 25 students on two different days.`,
      md`Ask the students in all the 8th-grade homerooms.`,
      md`Ask 60 students chosen at random from a list of the whole school.`,
      md`Ask 60 students who come to school early.`,
    ],
    answer: "C",
    explanation: md`Priya's population is the whole school. Choosing at random from a list of the whole school gives students in every grade the same chance.`,
    distractorNotes: {
      A: md`Asking the same students again still leaves out everyone else in the school.`,
      B: md`This sample is larger, but it still has only 8th graders. Students in other grades may sleep more or less.`,
      D: md`Students who come early probably wake up earlier, so this sample is biased.`,
    },
  },
  {
    id: "7.SP.1-15",
    standard: "NC.7.SP.1",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`A radio host asks listeners to call in and say whether the city should build a new stadium.

- 900 people call.
- 82% of the callers say yes.

The host says, "About 82% of the people in our city want a new stadium." Which statement is true?`,
    choices: [
      md`The conclusion is valid, because 900 is a large sample.`,
      md`The conclusion is valid, because any listener could call.`,
      md`The conclusion is not valid, because a sample can never be used to describe a city.`,
      md`The conclusion is not valid, because the callers chose themselves and may not represent the city.`,
    ],
    answer: "D",
    explanation: md`Only people who listen to the show and care enough to call are in the sample. They may feel very differently from the rest of the city, so the conclusion isn't valid.`,
    distractorNotes: {
      A: md`A large sample can still be biased. These callers weren't chosen at random.`,
      B: md`People who don't listen to the show had no chance to be in the sample. And listeners who care a lot are more likely to call.`,
      C: md`A **random** sample of the city could be used. The problem is how this sample was chosen.`,
    },
  },
  {
    id: "7.SP.1-16",
    standard: "NC.7.SP.1",
    type: "numeric",
    calculator: false,
    difficulty: 1,
    prompt: md`A machine fills 1,500 boxes of cereal in one day. A worker checks every 25th box, starting with the 25th box. How many boxes are in the worker's sample?`,
    unit: "boxes",
    answer: "60",
    explanation: md`The worker checks 1 box out of every 25: \(1{,}500 \div 25 = 60\) boxes. The population is all 1,500 boxes.`,
  },
  {
    id: "7.SP.1-17",
    standard: "NC.7.SP.1",
    type: "mc",
    calculator: false,
    difficulty: 3,
    prompt: md`At a grocery store, 60% of the shoppers come on weekdays and 40% come on weekends. The manager asks 100 shoppers if they want the store to stay open later. The table shows the results.

| Shoppers | Number asked | Number who said yes |
|---|---|---|
| Weekday | 20 | 4 |
| Weekend | 80 | 64 |

The manager says that about 68% of all the store's shoppers want the store to stay open later. Which statement about this estimate is true?`,
    choices: [
      md`It is likely too high, because weekend shoppers make up too much of the sample.`,
      md`It is likely too high, because weekday shoppers make up too much of the sample.`,
      md`It is likely too low, because weekend shoppers make up too little of the sample.`,
      md`It is likely about right, because the sample has both kinds of shoppers.`,
    ],
    answer: "A",
    explanation: md`Weekend shoppers are 40% of all shoppers but 80% of the sample. They also said yes much more often: \(64 \div 80 = 80\%\), compared with \(4 \div 20 = 20\%\) for weekday shoppers. With too many weekend shoppers, the estimate comes out too high.

If the sample of 100 had the right makeup, about 20% of 60 weekday shoppers and 80% of 40 weekend shoppers would say yes. That's \(12 + 32 = 44\), or about 44%.`,
    distractorNotes: {
      B: md`Weekday shoppers are 60% of all shoppers but only 20% of the sample. That's too **little**, not too much.`,
      C: md`Weekend shoppers are 40% of all shoppers but 80% of the sample. That's too **much**, not too little.`,
      D: md`Having both kinds isn't enough. Each kind should have about the same share in the sample as in the population.`,
    },
  },
  {
    id: "7.SP.1-18",
    standard: "NC.7.SP.1",
    type: "numeric",
    calculator: true,
    difficulty: 3,
    prompt: md`The table shows the number of students in each grade at a school.

| Grade | Number of students |
|---|---|
| 6th | 210 |
| 7th | 240 |
| 8th | 150 |

Mr. Haddad surveys a sample that has the same makeup as the school. His sample has 28 sixth graders. How many students are in the ***whole*** sample?`,
    unit: "students",
    answer: "80",
    explanation: md`The school has \(210 + 240 + 150 = 600\) students. The share of 6th graders is \(210 \div 600 = 0.35\), or 35%. So 28 students are 35% of the sample: \(28 \div 0.35 = 80\) students. Check: 35% of 80 is 28. ✓`,
  },
  {
    id: "7.SP.1-19",
    standard: "NC.7.SP.1",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`A newspaper wants to know if the voters in a county support a new bridge.

- The county has 52,000 voters.
- The newspaper calls 1,000 of the voters, chosen at random.
- Of the voters it calls, 620 support the bridge.

Which choice describes the population and the sample?`,
    choices: [
      md`Population: the 1,000 voters who are called; Sample: the 620 voters who support the bridge`,
      md`Population: the 1,000 voters who are called; Sample: the 52,000 voters in the county`,
      md`Population: the 52,000 voters in the county; Sample: the 620 voters who support the bridge`,
      md`Population: the 52,000 voters in the county; Sample: the 1,000 voters who are called`,
    ],
    answer: "D",
    explanation: md`The newspaper wants to know about all 52,000 voters in the county, so they are the population. The sample is everyone it calls: 1,000 voters.`,
    distractorNotes: {
      A: md`The 1,000 voters are the **sample**. The 620 voters are only the part of the sample that said yes.`,
      B: md`These are switched. The population is the whole group, and the sample is part of it.`,
      C: md`The population is right. But the sample is **everyone** who was called, not just those who support the bridge.`,
    },
  },
  {
    id: "7.SP.1-20",
    standard: "NC.7.SP.1",
    type: "mc",
    calculator: false,
    difficulty: 1,
    prompt: md`A principal wants to know how much time the students at her school spend on homework. Which sample is ***least*** likely to represent all the students?`,
    choices: [
      md`50 students chosen by a computer from a list of all the students`,
      md`50 students who go to the after-school homework club`,
      md`50 students whose names are drawn from a box with every student's name`,
      md`50 students whose ID numbers are chosen at random from all the ID numbers`,
    ],
    answer: "B",
    explanation: md`Students in a homework club may spend more time on homework than other students do. Students who aren't in the club have no chance of being chosen. The other three samples are all random.`,
    distractorNotes: {
      A: md`This is a random sample, so it's likely to represent the school. The question asks which is ***least*** likely.`,
      C: md`Every student has the same chance of being drawn, so this is a random sample.`,
      D: md`Every student has an ID number, so every student has the same chance. This is a random sample.`,
    },
  },
];

/** NC.7.SP.2: estimating from random samples and judging how much samples vary. */
const sp2: Problem[] = [
  {
    id: "7.SP.2-01",
    standard: "NC.7.SP.2",
    type: "numeric",
    calculator: false,
    difficulty: 1,
    prompt: md`There are 600 students at a school. In a random sample of 50 students, 18 bring their lunch from home. Based on the sample, about how many students at the school bring their lunch from home?`,
    unit: "students",
    answer: "216",
    explanation: md`The school has \(600 \div 50 = 12\) times as many students as the sample. So about \(18 \times 12 = 216\) students bring their lunch.`,
  },
  {
    id: "7.SP.2-02",
    standard: "NC.7.SP.2",
    type: "mc",
    calculator: false,
    difficulty: 1,
    prompt: md`A store has 1,000 umbrellas. A worker checks a random sample of 40 umbrellas and finds that 8 of them are broken. Based on the sample, about how many of the store's umbrellas are broken?`,
    choices: [md`25 umbrellas`, md`200 umbrellas`, md`800 umbrellas`, md`968 umbrellas`],
    answer: "B",
    explanation: md`The share that is broken is \(8 \div 40 = 0.20\), or 20%. 20% of 1,000 is \(0.20 \times 1{,}000 = 200\) umbrellas.`,
    distractorNotes: {
      A: md`\(1{,}000 \div 40 = 25\) tells how many times as big the population is. Now multiply 25 by the 8 broken umbrellas.`,
      C: md`This is the number that are probably **not** broken.`,
      D: md`This subtracts \(40 - 8 = 32\) from 1,000. Use the same **share**, 20%, not the same difference.`,
    },
  },
  {
    id: "7.SP.2-03",
    standard: "NC.7.SP.2",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`A jar holds 500 buttons. Malik takes a random sample of 60 buttons. The bar graph shows the results.

${fig({
  kind: "bars",
  alt: "A bar graph of the buttons in the sample. Red: 21. Blue: 15. Green: 24.",
  xLabel: "Color",
  yLabel: "Number of buttons",
  yStep: 3,
  bars: [{ label: "Red", value: 21 }, { label: "Blue", value: 15 }, { label: "Green", value: 24 }],
})}

Based on the sample, about how many ***more*** green buttons than blue buttons are in the jar?`,
    choices: [md`9 buttons`, md`75 buttons`, md`125 buttons`, md`200 buttons`],
    answer: "B",
    explanation: md`Green: \(24 \div 60 = 40\%\), and 40% of 500 is 200. Blue: \(15 \div 60 = 25\%\), and 25% of 500 is 125. The difference is \(200 - 125 = 75\) buttons.`,
    distractorNotes: {
      A: md`This is the difference in the **sample**, \(24 - 15\). The question asks about the whole jar.`,
      C: md`This is the estimate for the **blue** buttons. Now compare it with green.`,
      D: md`This is the estimate for the **green** buttons. Now subtract the blue ones.`,
    },
  },
  {
    id: "7.SP.2-04",
    standard: "NC.7.SP.2",
    type: "numeric",
    calculator: true,
    difficulty: 2,
    prompt: md`A truck carries 150 crates of apples. A worker weighs a random sample of 6 crates. Each dot shows the weight of one crate.

${fig({
  kind: "dotPlot",
  alt: "A dot plot of crate weights, in pounds. There is 1 dot at 38, 1 dot at 39, 1 dot at 40, 1 dot at 41, and 2 dots at 44.",
  min: 36,
  max: 46,
  axisLabel: "Weight (pounds)",
  rows: [{ values: [38, 39, 40, 41, 44, 44] }],
})}

Based on the sample mean, what is the ***best*** estimate of the total weight, in pounds, of all 150 crates?`,
    unit: "pounds",
    answer: "6150",
    explanation: md`The sample mean is \((38 + 39 + 40 + 41 + 44 + 44) \div 6 = 246 \div 6 = 41\) pounds. If each crate weighs about 41 pounds, then 150 crates weigh about \(150 \times 41 = 6{,}150\) pounds.`,
  },
  {
    id: "7.SP.2-05",
    standard: "NC.7.SP.2",
    type: "mc",
    calculator: true,
    difficulty: 2,
    prompt: md`A town has 12,000 voters. In a random sample of 80 voters, 52 say they will vote for a new fire station. Which is the ***best*** prediction of the number of voters in the town who will vote for the fire station?`,
    choices: [md`4,200 voters`, md`6,240 voters`, md`7,800 voters`, md`9,600 voters`],
    answer: "C",
    explanation: md`The share in the sample is \(52 \div 80 = 0.65\), or 65%. 65% of 12,000 is \(0.65 \times 12{,}000 = 7{,}800\) voters.`,
    distractorNotes: {
      A: md`This uses the 28 voters in the sample who did **not** say yes.`,
      B: md`This is 52**%** of 12,000. But 52 is a number of people out of 80, not a percent.`,
      D: md`This is 80**%** of 12,000. But 80 is the size of the sample, not a percent.`,
    },
  },
  {
    id: "7.SP.2-06",
    standard: "NC.7.SP.2",
    type: "mc",
    calculator: false,
    difficulty: 1,
    prompt: md`There are 240 students in a marching band. In a random sample of 30 of these students, 10 play a brass instrument. Which statement about the whole band is ***best*** supported by the sample?`,
    choices: [
      md`Exactly 10 students play a brass instrument.`,
      md`About 10 students play a brass instrument.`,
      md`Exactly 80 students play a brass instrument.`,
      md`About 80 students play a brass instrument.`,
    ],
    answer: "D",
    explanation: md`The band has \(240 \div 30 = 8\) times as many students as the sample, and \(10 \times 8 = 80\). The sample gives an estimate, so the best statement is "about 80 students."`,
    distractorNotes: {
      A: md`10 is the number in the **sample**, not in the whole band.`,
      B: md`"About" is right, but 10 is the number in the **sample**. Scale it up to the whole band.`,
      C: md`80 is a good estimate, but a sample can't show the **exact** number.`,
    },
  },
  {
    id: "7.SP.2-07",
    standard: "NC.7.SP.2",
    type: "numeric",
    calculator: true,
    difficulty: 3,
    prompt: md`A scientist wants to estimate the number of turtles in a pond.

- She catches 60 turtles, puts a tag on each one, and lets them go.
- After the turtles have mixed together again, she catches a random sample of 50 turtles.
- In this sample, 12 turtles have tags.

Based on the sample, what is the ***best*** estimate of the number of turtles in the pond?`,
    unit: "turtles",
    answer: "250",
    explanation: md`In the sample, \(12 \div 50 = 0.24\), or 24%, of the turtles have tags. So about 24% of all the turtles in the pond should have tags. She tagged 60 turtles, so 60 is about 24% of the total: \(60 \div 0.24 = 250\) turtles.`,
  },
  {
    id: "7.SP.2-08",
    standard: "NC.7.SP.2",
    type: "mc",
    calculator: false,
    difficulty: 1,
    prompt: md`Jun takes a random sample of students and estimates the mean number of texts that students send each day. Then he takes 5 more random samples of the same size from the same school. Which is the ***best*** reason to take more samples?`,
    choices: [
      md`To make every sample give the same estimate`,
      md`To see how much the estimates vary from sample to sample`,
      md`To change the population he is studying`,
      md`To make sure he finds the exact mean for the school`,
    ],
    answer: "B",
    explanation: md`Each random sample gives a slightly different estimate. Several samples show how much the estimates vary, so Jun can tell how far off one estimate might be.`,
    distractorNotes: {
      A: md`Random samples have different people in them, so the estimates will usually **differ**.`,
      C: md`All the samples come from the same school, so the population stays the same.`,
      D: md`More samples give a better estimate, but it's still an estimate. He'd have to ask everyone to be sure of the exact mean.`,
    },
  },
  {
    id: "7.SP.2-09",
    standard: "NC.7.SP.2",
    type: "numeric",
    calculator: false,
    difficulty: 1,
    prompt: md`Four random samples of 100 residents are taken from the same city. The table shows the percent of each sample that owns a car.

| Sample | Percent that owns a car |
|---|---|
| 1 | 64% |
| 2 | 68% |
| 3 | 61% |
| 4 | 67% |

How many percentage points apart are the greatest and least estimates?`,
    unit: "percentage points",
    answer: "7",
    explanation: md`The greatest estimate is 68% and the least is 61%: \(68 - 61 = 7\) percentage points.`,
  },
  {
    id: "7.SP.2-10",
    standard: "NC.7.SP.2",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`A town has 900 dogs. A vet takes three different random samples of 40 dogs and counts the dogs that weigh more than 50 pounds.

| Sample | Dogs over 50 pounds |
|---|---|
| 1 | 14 |
| 2 | 10 |
| 3 | 12 |

Based on all three samples together, about how many dogs in the town weigh more than 50 pounds?`,
    choices: [md`810 dogs`, md`315 dogs`, md`270 dogs`, md`225 dogs`],
    answer: "C",
    explanation: md`Together, \(14 + 10 + 12 = 36\) dogs out of \(3 \times 40 = 120\) weigh more than 50 pounds. That's \(36 \div 120 = 0.30\), or 30%. 30% of 900 is \(0.30 \times 900 = 270\) dogs.`,
    distractorNotes: {
      A: md`This uses 36 out of **40**. The three samples together have 120 dogs.`,
      B: md`This uses only sample 1, which has the **most** dogs over 50 pounds.`,
      D: md`This uses only sample 2, which has the **fewest** dogs over 50 pounds.`,
    },
  },
  {
    id: "7.SP.2-11",
    standard: "NC.7.SP.2",
    type: "numeric",
    calculator: false,
    difficulty: 2,
    prompt: md`Five random samples of 30 workers are taken from the same company. Each dot shows the mean travel time to work for one sample.

${fig({
  kind: "dotPlot",
  alt: "A dot plot of five sample means, in minutes. There is 1 dot at 24, 2 dots at 25, 1 dot at 27, and 1 dot at 29.",
  min: 22,
  max: 31,
  axisLabel: "Mean travel time (minutes)",
  rows: [{ values: [24, 25, 25, 27, 29] }],
})}

Use the mean of the five sample means to estimate the mean travel time, in minutes, for all the workers at the company.`,
    unit: "minutes",
    answer: "26",
    explanation: md`All the samples are the same size, so find the mean of the sample means: \((24 + 25 + 25 + 27 + 29) \div 5 = 130 \div 5 = 26\) minutes.`,
  },
  {
    id: "7.SP.2-12",
    standard: "NC.7.SP.2",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`Four students each took 100 tiles from the same large bin and counted the white tiles. Three of the students mixed the bin and chose tiles at random. One student did not. The table shows the results.

| Student | White tiles |
|---|---|
| Kim | 22 |
| Leo | 19 |
| Mia | 21 |
| Noah | 47 |

Which student ***most likely*** did not choose tiles at random?`,
    choices: [md`Kim`, md`Leo`, md`Mia`, md`Noah`],
    answer: "D",
    explanation: md`Random samples of the same size from the same bin should give similar results. Kim, Leo, and Mia all got close to 20 white tiles. Noah's 47 is very far from the others, so his sample probably wasn't random.`,
    distractorNotes: {
      A: md`Kim has the most of the three close results, but 22 is still near 19 and 21. Small differences are normal.`,
      B: md`Leo has the fewest white tiles, but 19 is close to 21 and 22. Small differences are normal.`,
      C: md`Mia's 21 is close to Kim's 22 and Leo's 19. Look for the result that is far from the others.`,
    },
  },
  {
    id: "7.SP.2-13",
    standard: "NC.7.SP.2",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`Two groups study the same school of 2,000 students. They estimate the percent of students who play an instrument.

- Group 1 takes 20 random samples of 100 students each.
- Group 2 takes 20 random samples of 10 students each.

How will the two groups' estimates ***most likely*** compare?`,
    choices: [
      md`Group 1's estimates will be closer together, because larger random samples vary less.`,
      md`Group 2's estimates will be closer together, because smaller random samples vary less.`,
      md`Both groups' estimates will vary by the same amount, because they study the same school.`,
      md`Both groups' estimates will vary by the same amount, because each group takes 20 samples.`,
    ],
    answer: "A",
    explanation: md`In a sample of 10, one student changes the result by 10 percentage points. In a sample of 100, one student changes it by only 1 percentage point. So estimates from the larger samples are usually closer together.`,
    distractorNotes: {
      B: md`It's the other way around. In a small sample, one or two unusual students change the result a lot.`,
      C: md`The school is the same, but the **sample size** also affects how much the estimates vary.`,
      D: md`The number of samples is the same. What matters here is the **size** of each sample.`,
    },
  },
  {
    id: "7.SP.2-14",
    standard: "NC.7.SP.2",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`Five random samples of 50 visitors are taken at a science fair. The percent of visitors in each sample who came with a family member is shown below.

42%, 46%, 44%, 40%, 48%

Which conclusion about all the visitors is ***best*** supported by the samples?`,
    choices: [
      md`No estimate can be made, because the samples gave different percents.`,
      md`Exactly 44% came with a family member, because 44% is the mean of the samples.`,
      md`About 48% came with a family member, because the largest estimate is the best one.`,
      md`About 44% came with a family member, and the true percent is probably close to that.`,
    ],
    answer: "D",
    explanation: md`The mean is \((42 + 46 + 44 + 40 + 48) \div 5 = 220 \div 5 = 44\). Every sample is within 4 percentage points of 44%, so the true percent is probably close to 44%.`,
    distractorNotes: {
      A: md`Random samples almost always differ a little. These are close together, so they give a useful estimate.`,
      B: md`44% is the mean of the samples, but it's still an **estimate**. The exact percent could be a little higher or lower.`,
      C: md`The largest estimate isn't better than the others. The other four samples are all lower, so 48% is probably too high.`,
    },
  },
  {
    id: "7.SP.2-15",
    standard: "NC.7.SP.2",
    type: "mc",
    calculator: true,
    difficulty: 2,
    prompt: md`All the students at a school will vote for a new mascot. Before the vote, three random samples of 60 students are asked which mascot they will choose. The table shows the results.

| Sample | Owl | Fox | Bear |
|---|---|---|---|
| 1 | 28 | 20 | 12 |
| 2 | 31 | 18 | 11 |
| 3 | 29 | 21 | 10 |

Which conclusion is ***best*** supported by the samples?`,
    choices: [
      md`The owl will probably get the most votes.`,
      md`The owl will probably get about 88% of the votes.`,
      md`The fox and the bear will probably get about the same number of votes.`,
      md`The bear will not get any votes.`,
    ],
    answer: "A",
    explanation: md`The owl was the top choice in all three samples. Together, \(28 + 31 + 29 = 88\) out of 180 students chose it, or about 49%. The fox got \(59\) out of 180 (about 33%), and the bear got \(33\) out of 180 (about 18%).`,
    distractorNotes: {
      B: md`88 is the **number** of students who chose the owl, out of 180. As a percent, that's about 49%.`,
      C: md`The fox beat the bear in all three samples: 59 students to 33 in all.`,
      D: md`The bear came in last, but it got 10 to 12 votes in every sample. Last place isn't zero.`,
    },
  },
  {
    id: "7.SP.2-16",
    standard: "NC.7.SP.2",
    type: "mc",
    calculator: false,
    difficulty: 3,
    prompt: md`A company says that 30% of its snack packs have a prize inside. Five students each open a random sample of 40 packs. The table shows the results.

| Student | Packs with a prize |
|---|---|
| Aisha | 5 |
| Brandon | 7 |
| Carlos | 4 |
| Devi | 6 |
| Erin | 6 |

Which conclusion is ***best*** supported by the results?`,
    choices: [
      md`The claim is probably false, because every sample had far fewer than 12 prizes.`,
      md`The claim is probably false, because the five samples did not all have the same number of prizes.`,
      md`The claim is probably true, because the five samples had similar numbers of prizes.`,
      md`The claim is probably true, because the students found 28 prizes, which is close to 30.`,
    ],
    answer: "A",
    explanation: md`If the claim were true, a sample of 40 packs should have about \(0.30 \times 40 = 12\) prizes. The samples had only 4 to 7. Together, the students found \(5 + 7 + 4 + 6 + 6 = 28\) prizes in \(5 \times 40 = 200\) packs, which is only \(28 \div 200 = 14\%\). That's far below 30%.`,
    distractorNotes: {
      B: md`Random samples normally differ a little, even when a claim is true. The problem is that **all** of them are far below 12.`,
      C: md`The samples do agree with each other. But they agree on about 14%, not 30%.`,
      D: md`28 is the **number** of prizes in 200 packs. As a percent, that's 14%, not close to 30%.`,
    },
  },
  {
    id: "7.SP.2-17",
    standard: "NC.7.SP.2",
    type: "numeric",
    calculator: false,
    difficulty: 2,
    prompt: md`There are 2,000 people at a concert. Four random samples of 80 people are asked if they bought a T-shirt. The table shows the results.

| Sample | People who bought a T-shirt |
|---|---|
| 1 | 26 |
| 2 | 30 |
| 3 | 28 |
| 4 | 24 |

Each sample is used to predict how many people at the concert bought a T-shirt. What is the difference between the greatest prediction and the least prediction?`,
    unit: "people",
    answer: "150",
    explanation: md`The concert has \(2{,}000 \div 80 = 25\) times as many people as each sample. The greatest prediction is \(30 \times 25 = 750\) people. The least is \(24 \times 25 = 600\) people. The difference is \(750 - 600 = 150\) people.`,
  },
  {
    id: "7.SP.2-18",
    standard: "NC.7.SP.2",
    type: "numeric",
    calculator: false,
    difficulty: 2,
    prompt: md`Hana and Theo each take a random sample of 25 cars from the same huge parking lot. No car is in both samples. Hana finds 9 silver cars. Theo finds 11 silver cars. Based on both samples together, about what percent of the cars in the parking lot are silver?`,
    unit: "percent",
    answer: "40",
    explanation: md`Together they found \(9 + 11 = 20\) silver cars out of \(25 + 25 = 50\) cars. \(20 \div 50 = 0.40\), or 40%.`,
  },
  {
    id: "7.SP.2-19",
    standard: "NC.7.SP.2",
    type: "mc",
    calculator: true,
    difficulty: 2,
    prompt: md`A town has 500 families. The dot plot shows a random sample of 20 families. Each dot is one family.

${fig({
  kind: "dotPlot",
  alt: "A dot plot of the number of bikes owned by each family. There are 6 dots at 0, 8 dots at 1, 4 dots at 2, and 2 dots at 3.",
  min: 0,
  max: 5,
  axisLabel: "Number of bikes",
  rows: [{ values: [0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3] }],
})}

Based on the sample, which is the ***best*** estimate of the total number of bikes owned by the town's families?`,
    choices: [md`350 bikes`, md`440 bikes`, md`550 bikes`, md`750 bikes`],
    answer: "C",
    explanation: md`Count the bikes in the sample: \(6(0) + 8(1) + 4(2) + 2(3) = 0 + 8 + 8 + 6 = 22\) bikes. The mean is \(22 \div 20 = 1.1\) bikes per family. For 500 families, that's about \(500 \times 1.1 = 550\) bikes.`,
    distractorNotes: {
      A: md`This estimates the number of **families** that own a bike: \(\tfrac{14}{20} \times 500\). Some of those families own more than one.`,
      B: md`This multiplies the 22 bikes by the 20 families in the sample. The town is \(500 \div 20 = 25\) times as big as the sample, so multiply by 25.`,
      D: md`This uses 1.5 bikes per family, the mean of 0, 1, 2, and 3. But more families own 0 or 1 bikes than 2 or 3.`,
    },
  },
  {
    id: "7.SP.2-20",
    standard: "NC.7.SP.2",
    type: "numeric",
    calculator: false,
    difficulty: 1,
    prompt: md`A bakery had 1,800 customers this week. In a random sample of these customers, 15% bought a bagel. Based on the sample, about how many of this week's customers bought a bagel?`,
    unit: "customers",
    answer: "270",
    explanation: md`Use the same percent for the population: \(0.15 \times 1{,}800 = 270\) customers. Or find 10% (180) and 5% (90), and add: \(180 + 90 = 270\).`,
  },
];

export const problems: Problem[] = [...sp1, ...sp2];
