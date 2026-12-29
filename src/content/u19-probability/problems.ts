import type { Problem } from "../../engine/types";
import { fig } from "../../visuals/figure";
import { md } from "../helpers";

/** NC.7.SP.5: probability is a number from 0 to 1 that tells how likely an event is. */
const sp5: Problem[] = [
  {
    id: "7.SP.5-01",
    standard: "NC.7.SP.5",
    type: "mc",
    calculator: false,
    difficulty: 1,
    prompt: md`The probability that a pumpkin seed will sprout is 0.92. Which choice ***best*** describes this event?`,
    choices: [md`impossible`, md`unlikely`, md`likely`, md`certain`],
    answer: "C",
    explanation: md`0.92 is greater than \(\tfrac12\) and close to 1, so the seed is likely to sprout. It isn't certain, because 0.92 is less than 1.`,
    distractorNotes: {
      A: md`An impossible event has a probability of exactly 0.`,
      B: md`An unlikely event has a probability **less** than \(\tfrac12\). 0.92 is greater than \(\tfrac12\).`,
      D: md`0.92 is close to 1, but only a probability of exactly 1 is certain.`,
    },
  },
  {
    id: "7.SP.5-02",
    standard: "NC.7.SP.5",
    type: "mc",
    calculator: false,
    difficulty: 1,
    prompt: md`Which number ***cannot*** be the probability of an event?`,
    choices: [md`\(0\)`, md`\(\tfrac{3}{8}\)`, md`\(0.99\)`, md`\(1.2\)`],
    answer: "D",
    explanation: md`A probability is always from 0 to 1. Since 1.2 is greater than 1, it can't be a probability.`,
    distractorNotes: {
      A: md`0 is allowed. It's the probability of an impossible event.`,
      B: md`A probability can be a fraction, and \(\tfrac38\) is between 0 and 1.`,
      C: md`0.99 is very close to 1, but it isn't greater than 1. It belongs to a very likely event.`,
    },
  },
  {
    id: "7.SP.5-03",
    standard: "NC.7.SP.5",
    type: "mc",
    calculator: false,
    difficulty: 1,
    prompt: md`A box holds 12 crayons, and all of them are green. Nadia picks one crayon without looking. What is the probability that the crayon is green?`,
    choices: [md`\(1\)`, md`\(\tfrac{1}{2}\)`, md`\(\tfrac{1}{12}\)`, md`\(0\)`],
    answer: "A",
    explanation: md`Every crayon is green, so picking green is certain. A certain event has a probability of 1.`,
    distractorNotes: {
      B: md`\(\tfrac12\) means as likely as not. Here there is no way to pick a crayon that isn't green.`,
      C: md`\(\tfrac{1}{12}\) is the chance of picking one special crayon out of 12. But all 12 crayons are green.`,
      D: md`0 means impossible. This event is the opposite: it must happen.`,
    },
  },
  {
    id: "7.SP.5-04",
    standard: "NC.7.SP.5",
    type: "numeric",
    calculator: false,
    difficulty: 1,
    prompt: md`An event is just as likely to happen as it is not to happen. What is the probability of the event? Write your answer as a fraction or a decimal.`,
    answer: "1/2",
    explanation: md`The probability is halfway between impossible (0) and certain (1). That is \(\tfrac12\), or 0.5.`,
  },
  {
    id: "7.SP.5-05",
    standard: "NC.7.SP.5",
    type: "numeric",
    calculator: false,
    difficulty: 1,
    prompt: md`The faces of a number cube are numbered 1 through 6. The cube is rolled once. What is the probability of rolling a number greater than 8?`,
    answer: "0",
    explanation: md`The greatest number on the cube is 6, so rolling a number greater than 8 is impossible. The probability of an impossible event is 0.`,
  },
  {
    id: "7.SP.5-06",
    standard: "NC.7.SP.5",
    type: "mc",
    calculator: false,
    difficulty: 1,
    prompt: md`Cards numbered 1 through 9 are placed in a hat. Owen picks one card without looking. Which event is certain?`,
    choices: [
      md`picking a card with a 9`,
      md`picking a card with an odd number`,
      md`picking a card with a number greater than 1`,
      md`picking a card with a number less than 10`,
    ],
    answer: "D",
    explanation: md`Every card, from 1 through 9, has a number less than 10. So this event must happen.`,
    distractorNotes: {
      A: md`This is possible, but only one of the cards has a 9.`,
      B: md`Some of the cards have even numbers, such as 2 and 4.`,
      C: md`This is very likely, but he could pick the 1. The number 1 is not **greater** than 1.`,
    },
  },
  {
    id: "7.SP.5-07",
    standard: "NC.7.SP.5",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`The table shows the probability that each of four runners will finish a race in under 10 minutes.

| Runner | Probability |
|---|---|
| Gus | 72% |
| Hana | \(\tfrac{3}{4}\) |
| Ivy | 0.7 |
| Jamal | \(\tfrac{2}{3}\) |

Which runner is ***most*** likely to finish in under 10 minutes?`,
    choices: [md`Gus`, md`Hana`, md`Ivy`, md`Jamal`],
    answer: "B",
    explanation: md`Write each one as a decimal: Gus 0.72, Hana 0.75, Ivy 0.70, Jamal about 0.67. The greatest is 0.75, so Hana is most likely.`,
    distractorNotes: {
      A: md`72 looks like the biggest number, but 72% is 0.72, and \(\tfrac34 = 0.75\).`,
      C: md`0.7 is the same as 70%. That is less than 72%, and less than \(\tfrac34 = 75\%\).`,
      D: md`\(\tfrac23\) is about 0.67. It's only one part away from a whole, but so is \(\tfrac34\), and fourths are smaller than thirds.`,
    },
  },
  {
    id: "7.SP.5-08",
    standard: "NC.7.SP.5",
    type: "mc",
    calculator: true,
    difficulty: 2,
    prompt: md`The probabilities of three events are shown.

- Event P: 0.4
- Event Q: \(\tfrac{3}{8}\)
- Event R: 35%

Which list shows the events in order from ***least*** likely to ***most*** likely?`,
    choices: [md`R, Q, P`, md`Q, R, P`, md`P, R, Q`, md`P, Q, R`],
    answer: "A",
    explanation: md`Write each one as a decimal: P is 0.4, Q is \(3 \div 8 = 0.375\), and R is 0.35. From least to greatest: 0.35, 0.375, 0.4. That is R, Q, P.`,
    distractorNotes: {
      B: md`This reads \(\tfrac38\) as 0.3. Divide: \(3 \div 8 = 0.375\), which is more than 0.35.`,
      C: md`This reads 0.4 as 4%. But 0.4 is 40%, so P is the most likely.`,
      D: md`This list goes from **most** likely to least likely.`,
    },
  },
  {
    id: "7.SP.5-09",
    standard: "NC.7.SP.5",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`A jar holds these buttons.

- 2 red buttons
- 3 blue buttons
- 15 yellow buttons

Lucia picks one button without looking. Which statement ***best*** describes picking a yellow button?`,
    choices: [
      md`It is unlikely, because yellow is only 1 of the 3 colors.`,
      md`It is as likely as not, because the button is yellow or it isn't.`,
      md`It is likely, because more than half of the buttons are yellow.`,
      md`It is certain, because there are more yellow buttons than any other color.`,
    ],
    answer: "C",
    explanation: md`There are \(2 + 3 + 15 = 20\) buttons, and half of 20 is 10. Since 15 is more than half, yellow is likely. It isn't certain, because she could pick red or blue.`,
    distractorNotes: {
      A: md`This counts colors instead of buttons. 15 of the 20 buttons are yellow.`,
      B: md`There are two things that can happen, but they aren't equally likely. 15 buttons are yellow, and only 5 are not.`,
      D: md`She could still pick one of the 5 buttons that aren't yellow, so it isn't certain.`,
    },
  },
  {
    id: "7.SP.5-10",
    standard: "NC.7.SP.5",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`A weather app says that the probability of a thunderstorm tonight is 0.15. Which statement is true?`,
    choices: [
      md`There will not be a thunderstorm tonight.`,
      md`A thunderstorm is unlikely, but it could happen.`,
      md`A thunderstorm is as likely to happen as not.`,
      md`A thunderstorm is likely, but it might not happen.`,
    ],
    answer: "B",
    explanation: md`0.15 is much closer to 0 than to 1, so a thunderstorm is unlikely. The probability isn't 0, so a thunderstorm is still possible.`,
    distractorNotes: {
      A: md`Only a probability of 0 means that it can't happen. 0.15 is small, but it isn't 0.`,
      C: md`"As likely as not" means a probability of 0.5.`,
      D: md`0.15 is only 15%. A likely event has a probability greater than 0.5.`,
    },
  },
  {
    id: "7.SP.5-11",
    standard: "NC.7.SP.5",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`Event G has a probability of \(\tfrac{1}{12}\). Event H has a probability of \(\tfrac{7}{8}\). Which statement is true?`,
    choices: [
      md`Event H is more likely, because \(\tfrac{7}{8}\) is closer to 1.`,
      md`Event G is more likely, because 12 is greater than 8.`,
      md`Both events are unlikely, because both probabilities are less than 1.`,
      md`Event H is certain, because \(\tfrac{7}{8}\) is almost 1.`,
    ],
    answer: "A",
    explanation: md`\(\tfrac{1}{12}\) is close to 0, so Event G is unlikely. \(\tfrac78\) is close to 1, so Event H is likely. Event H is more likely.`,
    distractorNotes: {
      B: md`A bigger denominator means smaller parts. \(\tfrac{1}{12}\) is a very small number.`,
      C: md`Compare with \(\tfrac12\), not 1. \(\tfrac78\) is more than \(\tfrac12\), so Event H is likely.`,
      D: md`Almost 1 isn't enough. Only a probability of exactly 1 is certain.`,
    },
  },
  {
    id: "7.SP.5-12",
    standard: "NC.7.SP.5",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`The spinner shown has 8 equal sections.

${fig({ kind: "spinner", alt: "A spinner with 8 equal sections. In order, they are blue, orange, blue, green, blue, green, blue, and green.", sectors: [{ label: "Blue", color: 1 }, { label: "Orange", color: 2 }, { label: "Blue", color: 1 }, { label: "Green", color: 3 }, { label: "Blue", color: 1 }, { label: "Green", color: 3 }, { label: "Blue", color: 1 }, { label: "Green", color: 3 }] })}

The spinner is spun once. Which event is as likely to happen as not?`,
    choices: [
      md`landing on orange`,
      md`landing on blue`,
      md`landing on green`,
      md`landing on orange or blue`,
    ],
    answer: "B",
    explanation: md`"As likely as not" means exactly half of the sections. Half of 8 is 4, and 4 sections are blue.`,
    distractorNotes: {
      A: md`Orange is only 1 of the 8 sections, so landing on orange is unlikely.`,
      C: md`Green is 3 of the 8 sections. That's close to half, but it's less than half.`,
      D: md`Orange and blue together make 5 of the 8 sections, which is more than half.`,
    },
  },
  {
    id: "7.SP.5-13",
    standard: "NC.7.SP.5",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`Mr. Abara will put 10 pens in a box. A student will pick one pen without looking. He wants picking a black pen to be likely, but ***not*** certain. Which pens should he put in the box?`,
    choices: [
      md`2 black pens and 8 blue pens`,
      md`5 black pens and 5 blue pens`,
      md`8 black pens and 2 blue pens`,
      md`10 black pens and 0 blue pens`,
    ],
    answer: "C",
    explanation: md`Likely means that more than half of the pens are black, so there must be more than 5. Not certain means that at least one pen is blue. Only 8 black and 2 blue fits both.`,
    distractorNotes: {
      A: md`Here, picking a **blue** pen is likely. Picking black is unlikely.`,
      B: md`With exactly half black pens, black is as likely as not.`,
      D: md`If all 10 pens are black, then picking black is certain.`,
    },
  },
  {
    id: "7.SP.5-14",
    standard: "NC.7.SP.5",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`Talia is sure that her team will win its next game. She says, "The probability that we win is 130%." Which statement is true?`,
    choices: [
      md`Talia's number makes sense, because a sure event has a probability greater than 100%.`,
      md`Talia's number makes sense, because a probability can be any positive number.`,
      md`Talia's number does not make sense, because a probability cannot be greater than 100%.`,
      md`Talia's number does not make sense, because a probability cannot be written as a percent.`,
    ],
    answer: "C",
    explanation: md`The greatest probability is 1, or 100%, and it means that an event is certain. Nothing can be more likely than certain, so 130% is not possible.`,
    distractorNotes: {
      A: md`A sure event has a probability of **exactly** 100%.`,
      B: md`A probability must be from 0 to 1, so not every positive number works.`,
      D: md`Percents are fine for probabilities, as long as they are from 0% to 100%.`,
    },
  },
  {
    id: "7.SP.5-15",
    standard: "NC.7.SP.5",
    type: "numeric",
    calculator: false,
    difficulty: 2,
    prompt: md`The point on the number line shows the probability of an event.

${fig({
  kind: "numberLine",
  alt: "A number line from 0 to 1, divided into 8 equal parts. A point is at the 5th tick mark to the right of 0.",
  min: 0,
  max: 1,
  step: 0.125,
  labelEvery: 1,
  points: [{ at: 0.625 }],
})}

What is the probability of the event? Write your answer as a fraction or a decimal.`,
    answer: "5/8",
    explanation: md`There are 8 equal parts from 0 to 1, so each part is \(\tfrac18\). The point is 5 parts to the right of 0. That is \(\tfrac58\), or 0.625. It's a little more than \(\tfrac12\), so the event is likely.`,
  },
  {
    id: "7.SP.5-16",
    standard: "NC.7.SP.5",
    type: "numeric",
    calculator: false,
    difficulty: 2,
    prompt: md`A bag holds 26 beads. Some are silver, and the rest are gold. Tomas will pick one bead without looking. Picking a silver bead is as likely to happen as not. How many beads are silver?`,
    unit: "beads",
    answer: "13",
    explanation: md`"As likely as not" means that exactly half of the beads are silver. Half of 26 is 13.`,
  },
  {
    id: "7.SP.5-17",
    standard: "NC.7.SP.5",
    type: "mc",
    calculator: true,
    difficulty: 2,
    prompt: md`Four students each entered a different raffle. The table shows the probability that each student wins.

| Student | Probability |
|---|---|
| Ana | 15% |
| Ben | \(\tfrac{1}{6}\) |
| Cam | 0.2 |
| Dee | \(\tfrac{1}{8}\) |

Which student is ***least*** likely to win?`,
    choices: [md`Ana`, md`Ben`, md`Cam`, md`Dee`],
    answer: "D",
    explanation: md`Write each one as a decimal: Ana 0.15, Ben about 0.167, Cam 0.2, Dee 0.125. The least is 0.125, so Dee is least likely to win.`,
    distractorNotes: {
      A: md`15% is 0.15. That is less than \(\tfrac16\) and 0.2, but \(\tfrac18 = 0.125\) is even less.`,
      B: md`6 is less than 8, but sixths are **bigger** than eighths. So \(\tfrac16\) is greater than \(\tfrac18\).`,
      C: md`0.2 is 20%, not 2%. It's the greatest of the four.`,
    },
  },
  {
    id: "7.SP.5-18",
    standard: "NC.7.SP.5",
    type: "numeric",
    calculator: false,
    difficulty: 3,
    prompt: md`A bag holds these marbles.

- 6 red marbles
- 9 blue marbles
- 5 green marbles

Kira will add only red marbles to the bag. She wants picking a red marble to be as likely to happen as not. How many red marbles should she add?`,
    unit: "marbles",
    answer: "8",
    explanation: md`"As likely as not" means that the number of red marbles equals the number that are **not** red. There are \(9 + 5 = 14\) marbles that aren't red, so she needs 14 red marbles. She has 6, so she adds \(14 - 6 = 8\). Check: 14 of the 28 marbles are red, which is half. ✓`,
  },
  {
    id: "7.SP.5-19",
    standard: "NC.7.SP.5",
    type: "mc",
    calculator: false,
    difficulty: 3,
    prompt: md`A box holds 20 tiles. One tile will be picked without looking.

- Picking a red tile is as likely to happen as not.
- Picking a blue tile is unlikely, but possible.
- Picking a blue tile is more likely than picking a yellow tile.

Which tiles could be in the box?`,
    choices: [
      md`10 red, 7 blue, and 3 yellow tiles`,
      md`10 red, 10 blue, and 0 yellow tiles`,
      md`10 red, 3 blue, and 7 yellow tiles`,
      md`12 red, 5 blue, and 3 yellow tiles`,
    ],
    answer: "A",
    explanation: md`Red must be half of 20, which is 10. Blue must be more than 0 but less than 10. And there must be more blue than yellow. Only 10 red, 7 blue, and 3 yellow fits all three clues.`,
    distractorNotes: {
      B: md`With 10 blue tiles out of 20, blue is as likely as not. It should be unlikely.`,
      C: md`Here yellow is more likely than blue. The third clue says the opposite.`,
      D: md`12 of 20 is more than half, so red would be likely, not as likely as not.`,
    },
  },
  {
    id: "7.SP.5-20",
    standard: "NC.7.SP.5",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`It is very unlikely, but not impossible, that a package will get lost in the mail. Which number could be the probability that a package gets lost?`,
    choices: [md`0`, md`0.02`, md`0.5`, md`0.98`],
    answer: "B",
    explanation: md`Very unlikely means close to 0. Not impossible means greater than 0. So 0.02 is the best fit.`,
    distractorNotes: {
      A: md`A probability of 0 would mean that a package can **never** get lost.`,
      C: md`0.5 would mean that a package is as likely to get lost as not.`,
      D: md`0.98 is close to 1. That could be the probability that a package does **not** get lost.`,
    },
  },
];

/** NC.7.SP.6: estimate probability by relative frequency, and predict counts from it. */
const sp6: Problem[] = [
  {
    id: "7.SP.6-01",
    standard: "NC.7.SP.6",
    type: "numeric",
    calculator: false,
    difficulty: 1,
    prompt: md`Priya checked her mailbox on 40 days. She got mail on 26 of those days. What is the relative frequency of getting mail? Write your answer as a fraction or a decimal.`,
    answer: "13/20",
    explanation: md`Divide the number of days she got mail by the total number of days: \(\tfrac{26}{40} = \tfrac{13}{20} = 0.65\).`,
  },
  {
    id: "7.SP.6-02",
    standard: "NC.7.SP.6",
    type: "mc",
    calculator: false,
    difficulty: 1,
    prompt: md`Malik took 24 free throws at practice. He made 18 of them. What is the relative frequency of making a free throw?`,
    choices: [md`\(\tfrac{1}{4}\)`, md`\(\tfrac{1}{3}\)`, md`\(\tfrac{3}{4}\)`, md`\(\tfrac{4}{3}\)`],
    answer: "C",
    explanation: md`He made 18 out of 24 free throws: \(\tfrac{18}{24} = \tfrac34\).`,
    distractorNotes: {
      A: md`This is the relative frequency of **missing**: \(\tfrac{6}{24}\).`,
      B: md`This compares misses with makes, \(\tfrac{6}{18}\). Use makes out of the total.`,
      D: md`This is upside down, \(\tfrac{24}{18}\). A relative frequency can't be greater than 1.`,
    },
  },
  {
    id: "7.SP.6-03",
    standard: "NC.7.SP.6",
    type: "numeric",
    calculator: false,
    difficulty: 1,
    prompt: md`The table shows the animals that were adopted from a shelter last month.

| Animal | Frequency |
|---|---|
| Dog | 26 |
| Cat | 18 |
| Rabbit | 6 |

What is the relative frequency of cats? Write your answer as a fraction or a decimal.`,
    answer: "9/25",
    explanation: md`Add to find the total: \(26 + 18 + 6 = 50\) animals. The relative frequency of cats is \(\tfrac{18}{50} = \tfrac{9}{25} = 0.36\).`,
  },
  {
    id: "7.SP.6-04",
    standard: "NC.7.SP.6",
    type: "numeric",
    calculator: false,
    difficulty: 1,
    prompt: md`The probability that a light bulb from a factory is broken is 0.04. The factory makes 500 light bulbs. How many of the light bulbs should be expected to be broken?`,
    unit: "light bulbs",
    answer: "20",
    explanation: md`Multiply the probability by the number of light bulbs: \(0.04 \times 500 = 20\).`,
  },
  {
    id: "7.SP.6-05",
    standard: "NC.7.SP.6",
    type: "mc",
    calculator: false,
    difficulty: 1,
    prompt: md`The probability that a wheel stops on a prize is \(\tfrac{1}{5}\). The wheel is spun 60 times. About how many times should it be expected to stop on a prize?`,
    choices: [md`5 times`, md`12 times`, md`48 times`, md`55 times`],
    answer: "B",
    explanation: md`Multiply the probability by the number of spins: \(\tfrac15 \times 60 = 12\) times.`,
    distractorNotes: {
      A: md`The 5 in \(\tfrac15\) means 1 out of every 5 spins, not 5 times in all.`,
      C: md`This is how many times it should be expected **not** to stop on a prize: \(\tfrac45 \times 60\).`,
      D: md`This subtracts 5 from 60. Multiply \(\tfrac15\) by 60 instead.`,
    },
  },
  {
    id: "7.SP.6-06",
    standard: "NC.7.SP.6",
    type: "mc",
    calculator: false,
    difficulty: 1,
    prompt: md`Four students each toss the same kind of paper cup and count how many times it lands on its side. Whose results give the ***best*** estimate of the probability that the cup lands on its side?`,
    choices: [
      md`Arlo: 6 out of 10 tosses`,
      md`Bree: 33 out of 50 tosses`,
      md`Chen: 71 out of 100 tosses`,
      md`Dina: 682 out of 1,000 tosses`,
    ],
    answer: "D",
    explanation: md`In the long run, the relative frequency gets close to the real probability. Dina did the most tosses, so her results give the best estimate: about 0.68.`,
    distractorNotes: {
      A: md`10 is an easy number to work with, but 10 tosses is too few to trust.`,
      B: md`50 tosses is better than 10, but Dina did 20 times as many tosses as Bree.`,
      C: md`Chen has the greatest relative frequency, 0.71. That doesn't make it the best estimate. The number of trials does.`,
    },
  },
  {
    id: "7.SP.6-07",
    standard: "NC.7.SP.6",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`The bar graph shows the birds that visited a feeder in one morning.

${fig({
  kind: "bars",
  alt: "A bar graph of the birds at a feeder. Finch: 21. Cardinal: 12. Chickadee: 18. Blue jay: 9.",
  xLabel: "Bird",
  yLabel: "Number of birds",
  yStep: 3,
  bars: [{ label: "Finch", value: 21 }, { label: "Cardinal", value: 12 }, { label: "Chickadee", value: 18 }, { label: "Blue jay", value: 9 }],
})}

Based on the graph, how many of the next 400 birds to visit the feeder should be expected to be chickadees?`,
    choices: [md`72 birds`, md`100 birds`, md`120 birds`, md`140 birds`],
    answer: "C",
    explanation: md`Total: \(21 + 12 + 18 + 9 = 60\) birds. The relative frequency of chickadees is \(\tfrac{18}{60} = 0.3\). Then \(0.3 \times 400 = 120\) birds.`,
    distractorNotes: {
      A: md`This uses 18% of 400. But 18 is out of **60** birds, not 100.`,
      B: md`This splits 400 evenly among the 4 kinds of birds. The graph shows that they don't all visit equally often.`,
      D: md`This is the prediction for **finches**: \(\tfrac{21}{60} \times 400\).`,
    },
  },
  {
    id: "7.SP.6-08",
    standard: "NC.7.SP.6",
    type: "numeric",
    calculator: true,
    difficulty: 2,
    prompt: md`A company tested 150 phone chargers, and 3 of them did not work. The company will ship 4,000 chargers. Based on the test, how many of these chargers should be expected ***not*** to work?`,
    unit: "chargers",
    answer: "80",
    explanation: md`The relative frequency of a charger that doesn't work is \(\tfrac{3}{150} = 0.02\). Then \(0.02 \times 4{,}000 = 80\) chargers.`,
  },
  {
    id: "7.SP.6-09",
    standard: "NC.7.SP.6",
    type: "mc",
    calculator: true,
    difficulty: 2,
    prompt: md`Leo picked a ticket from a box, recorded its color, and put it back. He did this many times. The table shows his results.

| Color | Frequency |
|---|---|
| Orange | 9 |
| Purple | 15 |
| White | 16 |

What is the relative frequency of picking a ticket that is ***not*** purple?`,
    choices: [md`25%`, md`37.5%`, md`40%`, md`62.5%`],
    answer: "D",
    explanation: md`Total: \(9 + 15 + 16 = 40\) picks. The tickets that weren't purple: \(9 + 16 = 25\). The relative frequency is \(\tfrac{25}{40} = 0.625 = 62.5\%\).`,
    distractorNotes: {
      A: md`25 is how **many** picks were not purple. Divide by the total, 40, to get the relative frequency.`,
      B: md`This is the relative frequency of purple: \(\tfrac{15}{40}\).`,
      C: md`This counts only the white tickets, \(\tfrac{16}{40}\). Orange tickets aren't purple either.`,
    },
  },
  {
    id: "7.SP.6-10",
    standard: "NC.7.SP.6",
    type: "mc",
    calculator: true,
    difficulty: 2,
    prompt: md`A science class drops a plastic cone again and again. The table shows how many times the cone has landed on its base.

| Total drops | Times on its base |
|---|---|
| 20 | 11 |
| 100 | 38 |
| 500 | 208 |
| 2,000 | 821 |

Which is the ***best*** estimate of the probability that the cone lands on its base?`,
    choices: [md`0.38`, md`0.41`, md`0.44`, md`0.55`],
    answer: "B",
    explanation: md`The most drops give the best estimate. \(821 \div 2{,}000 = 0.4105\), which is about 0.41.`,
    distractorNotes: {
      A: md`This uses the row for 100 drops. The row for 2,000 drops is a better guide.`,
      C: md`This averages the relative frequencies of the four rows. The rows with few drops shouldn't count as much.`,
      D: md`This uses the first row, \(\tfrac{11}{20}\). Only 20 drops is too few to trust.`,
    },
  },
  {
    id: "7.SP.6-11",
    standard: "NC.7.SP.6",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`The probability that a customer at a shoe store uses a coupon is 0.3. The store expects 200 customers on Saturday. Which is the ***best*** prediction?`,
    choices: [
      md`Exactly 30 customers will use a coupon.`,
      md`Exactly 60 customers will use a coupon.`,
      md`About 30 customers will use a coupon.`,
      md`About 60 customers will use a coupon.`,
    ],
    answer: "D",
    explanation: md`\(0.3 \times 200 = 60\). Probability tells what to expect in the long run, so the real number will probably be **about** 60, not exactly 60.`,
    distractorNotes: {
      A: md`0.3 means 30 out of every **100**, and there are 200 customers. Also, the number won't always match exactly.`,
      B: md`60 is the right number, but a probability can't promise an exact count.`,
      C: md`0.3 means 30 out of every **100** customers. There are 200 customers.`,
    },
  },
  {
    id: "7.SP.6-12",
    standard: "NC.7.SP.6",
    type: "numeric",
    calculator: false,
    difficulty: 2,
    prompt: md`Ms. Farrow gave a quiz to 60 students, and 45 of them passed. She will give the same quiz to 200 more students. Based on these results, how many of the 200 students should she expect ***not*** to pass?`,
    unit: "students",
    answer: "50",
    explanation: md`\(60 - 45 = 15\) students did not pass. The relative frequency of not passing is \(\tfrac{15}{60} = \tfrac14\). Then \(\tfrac14 \times 200 = 50\) students.`,
  },
  {
    id: "7.SP.6-13",
    standard: "NC.7.SP.6",
    type: "mc",
    calculator: true,
    difficulty: 2,
    prompt: md`The table shows the results of an archery contest.

| Archer | Hits | Total shots |
|---|---|---|
| Ada | 24 | 30 |
| Beto | 33 | 55 |
| Cora | 7 | 10 |
| Dov | 30 | 40 |

Which archer has the greatest relative frequency of hits?`,
    choices: [md`Ada`, md`Beto`, md`Cora`, md`Dov`],
    answer: "A",
    explanation: md`Divide hits by total shots. Ada: \(24 \div 30 = 0.8\). Beto: \(33 \div 55 = 0.6\). Cora: \(7 \div 10 = 0.7\). Dov: \(30 \div 40 = 0.75\). Ada's is the greatest.`,
    distractorNotes: {
      B: md`Beto has the most hits, but he also took the most shots. His relative frequency is only 0.6.`,
      C: md`Cora has the fewest misses, but she took only 10 shots. Her relative frequency is 0.7.`,
      D: md`Dov has the biggest difference between hits and misses, 20. But his relative frequency is 0.75, less than 0.8.`,
    },
  },
  {
    id: "7.SP.6-14",
    standard: "NC.7.SP.6",
    type: "numeric",
    calculator: false,
    difficulty: 2,
    prompt: md`Simone rolled a number cube many times. The table shows her results.

| Number | Frequency |
|---|---|
| 1 | 8 |
| 2 | 11 |
| 3 | 9 |
| 4 | 12 |
| 5 | 7 |
| 6 | 13 |

Based on the table, what is the relative frequency of rolling an even number? Write your answer as a fraction or a decimal.`,
    answer: "3/5",
    explanation: md`Total: \(8 + 11 + 9 + 12 + 7 + 13 = 60\) rolls. Even numbers (2, 4, and 6): \(11 + 12 + 13 = 36\) rolls. The relative frequency is \(\tfrac{36}{60} = \tfrac35 = 0.6\).`,
  },
  {
    id: "7.SP.6-15",
    standard: "NC.7.SP.6",
    type: "mc",
    calculator: true,
    difficulty: 2,
    prompt: md`Out of the last 250 trips on a ferry, 40 trips were late. Based on these results, about how many of the next 75 trips should be expected to be late?`,
    choices: [md`12 trips`, md`30 trips`, md`40 trips`, md`63 trips`],
    answer: "A",
    explanation: md`The relative frequency of a late trip is \(\tfrac{40}{250} = 0.16\). Then \(0.16 \times 75 = 12\) trips.`,
    distractorNotes: {
      B: md`This takes 75% of 40. But 75 is a number of trips, not a percent.`,
      C: md`40 trips were late out of 250. There are only 75 trips this time, so expect fewer.`,
      D: md`This is how many trips should be expected to be on time: \(75 - 12\).`,
    },
  },
  {
    id: "7.SP.6-16",
    standard: "NC.7.SP.6",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`Amara wants to know the probability that a new spinner lands on a heart. The table shows the relative frequency as she keeps spinning.

| Total spins | Relative frequency of a heart |
|---|---|
| 10 | 0.5 |
| 100 | 0.29 |
| 1,000 | 0.252 |
| 5,000 | 0.249 |

Which conclusion is ***best*** supported by the table?`,
    choices: [
      md`The probability is about 0.5, because that was the first result.`,
      md`The probability keeps going down, so it will reach 0 after enough spins.`,
      md`The probability is about 0.25, because the relative frequency settles near 0.25.`,
      md`The probability can't be estimated, because the results are all different.`,
    ],
    answer: "C",
    explanation: md`As the number of spins grows, the relative frequency settles close to the real probability. Here it settles near 0.25.`,
    distractorNotes: {
      A: md`The first result comes from only 10 spins. A small number of trials can be far off.`,
      B: md`The drops are getting smaller: from 0.252 to 0.249 is almost no change. The numbers are settling down, not heading to 0.`,
      D: md`Results almost always differ a little. What matters is that they settle near one number.`,
    },
  },
  {
    id: "7.SP.6-17",
    standard: "NC.7.SP.6",
    type: "numeric",
    calculator: true,
    difficulty: 2,
    prompt: md`A bakery kept track of how many customers bought a muffin.

- On Monday, 14 out of 40 customers bought a muffin.
- On Tuesday, 31 out of 80 customers bought a muffin.

What is the relative frequency of buying a muffin for both days together? Write your answer as a fraction or a decimal.`,
    answer: "3/8",
    explanation: md`Customers who bought a muffin: \(14 + 31 = 45\). Total customers: \(40 + 80 = 120\). The relative frequency is \(\tfrac{45}{120} = \tfrac38 = 0.375\). (Don't average the two days' relative frequencies. Tuesday had more customers, so it counts more.)`,
  },
  {
    id: "7.SP.6-18",
    standard: "NC.7.SP.6",
    type: "mc",
    calculator: true,
    difficulty: 2,
    prompt: md`Based on her past games, the probability that Reese throws a strike is 64%. She will throw 75 pitches in her next game. About how many strikes should she expect to throw?`,
    choices: [md`27 strikes`, md`48 strikes`, md`64 strikes`, md`117 strikes`],
    answer: "B",
    explanation: md`Multiply the probability by the number of pitches: \(0.64 \times 75 = 48\) strikes.`,
    distractorNotes: {
      A: md`This is how many pitches should be expected **not** to be strikes: \(75 - 48\).`,
      C: md`64% means 64 out of every **100** pitches. She will throw only 75.`,
      D: md`This divides 75 by 0.64. She can't throw more strikes than pitches, so multiply.`,
    },
  },
  {
    id: "7.SP.6-19",
    standard: "NC.7.SP.6",
    type: "numeric",
    calculator: true,
    difficulty: 3,
    prompt: md`A school fair has a duck pond game.

- Each player pays $1.00 to play.
- Each winner gets a prize that costs the school $2.50.
- Of the first 80 players, 12 won a prize.

Based on these results, how much money should the school expect to have left after it pays for the prizes for the next 600 players, in dollars?`,
    unit: "dollars",
    answer: "375",
    explanation: md`The relative frequency of winning is \(\tfrac{12}{80} = 0.15\). Expect \(0.15 \times 600 = 90\) winners. Prizes cost \(90 \times 2.50 = 225\) dollars. The players pay \(600 \times 1 = 600\) dollars. That leaves \(600 - 225 = 375\) dollars.`,
  },
  {
    id: "7.SP.6-20",
    standard: "NC.7.SP.6",
    type: "mc",
    calculator: true,
    difficulty: 3,
    prompt: md`A farmer tested 96 sunflower seeds, and 72 of them grew into plants. He wants to have about 180 sunflower plants. Based on the test, how many seeds should he plant?`,
    choices: [md`240 seeds`, md`225 seeds`, md`204 seeds`, md`135 seeds`],
    answer: "A",
    explanation: md`The relative frequency of growing is \(\tfrac{72}{96} = 0.75\). He needs 0.75 of the seeds to be 180, so the number of seeds is \(180 \div 0.75 = 240\). Check: \(0.75 \times 240 = 180\). ✓`,
    distractorNotes: {
      B: md`This adds 25% of 180. But 25% of the **seeds** won't grow, and there are more than 180 seeds.`,
      C: md`This adds 24, the number of seeds that failed in the test. With more seeds, more will fail.`,
      D: md`This multiplies \(180 \times 0.75\). He needs to plant **more** than 180 seeds, not fewer.`,
    },
  },
];

export const problems: Problem[] = [...sp5, ...sp6];
