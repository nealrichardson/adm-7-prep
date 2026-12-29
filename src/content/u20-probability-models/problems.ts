import type { Problem } from "../../engine/types";
import { fig } from "../../visuals/figure";
import { md } from "../helpers";

/** NC.7.SP.7: probability models, and theoretical compared with experimental probability. */
export const problems: Problem[] = [
  {
    id: "7.SP.7-01",
    standard: "NC.7.SP.7",
    type: "mc",
    calculator: false,
    difficulty: 1,
    prompt: md`A tray holds these muffins.

- 5 blueberry muffins
- 4 banana muffins
- 6 corn muffins
- 3 bran muffins

Keisha chooses a muffin at random. What is the probability that she chooses a corn muffin?`,
    choices: [md`\(\tfrac14\)`, md`\(\tfrac13\)`, md`\(\tfrac12\)`, md`\(\tfrac23\)`],
    answer: "B",
    explanation: md`There are \(5 + 4 + 6 + 3 = 18\) muffins, and 6 are corn: \(\tfrac{6}{18} = \tfrac13\).`,
    distractorNotes: {
      A: md`There are 4 kinds of muffins, but the kinds are not equally likely. Count the muffins.`,
      C: md`This is \(\tfrac{6}{12}\), corn compared to the other muffins. Divide by all 18.`,
      D: md`This is the probability that the muffin is **not** corn.`,
    },
  },
  {
    id: "7.SP.7-02",
    standard: "NC.7.SP.7",
    type: "numeric",
    calculator: false,
    difficulty: 1,
    prompt: md`Fifteen tiles are numbered 1 through 15. One tile is chosen at random. What is the probability that the number on the tile is a multiple of 4?`,
    answer: "1/5",
    explanation: md`The multiples of 4 from 1 to 15 are 4, 8, and 12. That's 3 of the 15 tiles: \(\tfrac{3}{15} = \tfrac15\).`,
  },
  {
    id: "7.SP.7-03",
    standard: "NC.7.SP.7",
    type: "mc",
    calculator: false,
    difficulty: 1,
    prompt: md`A spinner can stop on only three colors: red, blue, or green. Which set of probabilities could be a probability model for the spinner?`,
    choices: [
      md`Red: 0.2, blue: 0.3, green: 0.4`,
      md`Red: 0.4, blue: 0.4, green: 0.3`,
      md`Red: 0.6, blue: 0.5, green: ⁻0.1`,
      md`Red: 0.55, blue: 0.3, green: 0.15`,
    ],
    answer: "D",
    explanation: md`Each probability must be from 0 to 1, and they must add to 1. Only the last set does both: \(0.55 + 0.3 + 0.15 = 1\).`,
    distractorNotes: {
      A: md`These add to 0.9. All the probabilities must add to 1.`,
      B: md`These add to 1.1. All the probabilities must add to 1.`,
      C: md`These do add to 1, but a probability can't be negative.`,
    },
  },
  {
    id: "7.SP.7-04",
    standard: "NC.7.SP.7",
    type: "numeric",
    calculator: false,
    difficulty: 1,
    prompt: md`The table shows a probability model for when a train arrives.

| Arrival | Probability |
|---|---|
| Early | ? |
| On time | 0.65 |
| Late | 0.22 |

What is the probability that the train arrives early?`,
    answer: "0.13",
    explanation: md`On time and late add to \(0.65 + 0.22 = 0.87\). All three add to 1, so early is \(1 - 0.87 = 0.13\).`,
  },
  {
    id: "7.SP.7-05",
    standard: "NC.7.SP.7",
    type: "mc",
    calculator: false,
    difficulty: 1,
    prompt: md`The spinner shown has 5 equal sections.

${fig({ kind: "spinner", alt: "A spinner with 5 equal sections, labeled star, moon, sun, cloud, and tree.", sectors: [{ label: "Star" }, { label: "Moon" }, { label: "Sun" }, { label: "Cloud" }, { label: "Tree" }] })}

Mateo spins the spinner 60 times. It lands on the star 18 times. What is the ***experimental*** probability of landing on the star?`,
    choices: [md`\(\tfrac15\)`, md`\(\tfrac{3}{10}\)`, md`\(\tfrac37\)`, md`\(\tfrac{7}{10}\)`],
    answer: "B",
    explanation: md`Experimental probability uses the results: 18 stars in 60 spins is \(\tfrac{18}{60} = \tfrac{3}{10}\).`,
    distractorNotes: {
      A: md`This is the **theoretical** probability, from the 5 equal sections.`,
      C: md`This is \(\tfrac{18}{42}\), stars compared to the other spins. Divide by all 60 spins.`,
      D: md`This is the experimental probability of **not** landing on the star.`,
    },
  },
  {
    id: "7.SP.7-06",
    standard: "NC.7.SP.7",
    type: "numeric",
    calculator: false,
    difficulty: 1,
    prompt: md`Imani recorded the kind of each bird that came to her feeder. The bar graph shows her results.

${fig({
  kind: "bars",
  alt: "A bar graph of the birds at a feeder. Chickadee: 21. Cardinal: 12. Finch: 27.",
  xLabel: "Bird",
  yLabel: "Number of birds",
  yStep: 3,
  bars: [{ label: "Chickadee", value: 21 }, { label: "Cardinal", value: 12 }, { label: "Finch", value: 27 }],
})}

Based on her results, what is the probability that the next bird to come is a finch?`,
    answer: "9/20",
    explanation: md`Imani saw \(21 + 12 + 27 = 60\) birds, and 27 were finches: \(\tfrac{27}{60} = \tfrac{9}{20}\), or 0.45.`,
  },
  {
    id: "7.SP.7-07",
    standard: "NC.7.SP.7",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`In which situation should a ***uniform*** probability model be used?`,
    choices: [
      md`A bead is chosen at random from a bag of 3 red beads and 5 blue beads. The outcomes are red and blue.`,
      md`A paper cup is tossed. The outcomes are upside down, right side up, and on its side.`,
      md`A name is chosen at random from a list of 28 different names. The outcomes are the 28 names.`,
      md`A letter is chosen at random from the word BANANA. The outcomes are B, A, and N.`,
    ],
    answer: "C",
    explanation: md`In a uniform model, every outcome is equally likely. Each of the 28 names has the same probability, \(\tfrac{1}{28}\). In the other situations, some outcomes are more likely than others.`,
    distractorNotes: {
      A: md`Each **bead** is equally likely, but blue \(\left(\tfrac58\right)\) is more likely than red \(\left(\tfrac38\right)\).`,
      B: md`Three outcomes don't have to be equally likely. A cup's shape makes it land some ways more often than others.`,
      D: md`BANANA has 1 B, 3 A's, and 2 N's, so the three letters are not equally likely.`,
    },
  },
  {
    id: "7.SP.7-08",
    standard: "NC.7.SP.7",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`There are 24 students in an art class. One student is chosen at random. The probability that the student rides the bus is \(\tfrac38\). How many students in the class do ***not*** ride the bus?`,
    choices: [md`9 students`, md`15 students`, md`16 students`, md`21 students`],
    answer: "B",
    explanation: md`\(\tfrac38 \times 24 = 9\) students ride the bus. So \(24 - 9 = 15\) students do not.`,
    distractorNotes: {
      A: md`9 students **do** ride the bus. The question asks how many do not.`,
      C: md`This subtracts the 8 in \(\tfrac38\) from 24. Find \(\tfrac38\) **of** 24 first.`,
      D: md`This subtracts the 3 in \(\tfrac38\) from 24. Find \(\tfrac38\) **of** 24 first.`,
    },
  },
  {
    id: "7.SP.7-09",
    standard: "NC.7.SP.7",
    type: "numeric",
    calculator: false,
    difficulty: 2,
    prompt: md`Every player at a fair booth wins one prize.

- The prize is a sticker, a cap, or a T-shirt.
- The probability of winning a sticker is 0.55.
- A player is twice as likely to win a T-shirt as a cap.

What is the probability that a player wins a T-shirt?`,
    answer: "0.3",
    explanation: md`The cap and T-shirt share what's left: \(1 - 0.55 = 0.45\). The T-shirt gets 2 shares and the cap gets 1, so one share is \(0.45 \div 3 = 0.15\). The T-shirt's probability is \(2 \times 0.15 = 0.3\). Check: \(0.55 + 0.15 + 0.3 = 1\). ✓`,
  },
  {
    id: "7.SP.7-10",
    standard: "NC.7.SP.7",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`A music app picks each song at random from four kinds of music.

- The probability of rock is \(\tfrac14\).
- The probability of jazz is \(\tfrac13\).
- The probability of country is \(\tfrac18\).
- The rest of the time, it picks hip-hop.

What is the probability that the next song is hip-hop?`,
    choices: [md`\(\tfrac45\)`, md`\(\tfrac{17}{24}\)`, md`\(\tfrac{7}{24}\)`, md`\(\tfrac14\)`],
    answer: "C",
    explanation: md`Use a common denominator of 24: \(\tfrac{6}{24} + \tfrac{8}{24} + \tfrac{3}{24} = \tfrac{17}{24}\). All four add to 1, so hip-hop is \(\tfrac{24}{24} - \tfrac{17}{24} = \tfrac{7}{24}\).`,
    distractorNotes: {
      A: md`This adds the tops and the bottoms: \(\tfrac{3}{15} = \tfrac15\), then \(1 - \tfrac15\). Use a common denominator to add fractions.`,
      B: md`This is the probability of the other three kinds together. Subtract it from 1.`,
      D: md`There are four kinds of music, but they are not equally likely.`,
    },
  },
  {
    id: "7.SP.7-11",
    standard: "NC.7.SP.7",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`The table shows a probability model for the number of goals a soccer team scores in a game.

| Number of goals | Probability |
|---|---|
| 0 | 0.18 |
| 1 | 0.34 |
| 2 | 0.27 |
| 3 | 0.13 |
| 4 or more | 0.08 |

What is the probability that the team scores ***at least*** 2 goals in a game?`,
    choices: [md`0.21`, md`0.27`, md`0.48`, md`0.79`],
    answer: "C",
    explanation: md`"At least 2" means 2 or more: \(0.27 + 0.13 + 0.08 = 0.48\).`,
    distractorNotes: {
      A: md`This is **more than** 2 goals. "At least 2" includes 2.`,
      B: md`This is **exactly** 2 goals. "At least 2" includes 3, 4, and more.`,
      D: md`This is **at most** 2 goals: 0, 1, or 2.`,
    },
  },
  {
    id: "7.SP.7-12",
    standard: "NC.7.SP.7",
    type: "numeric",
    calculator: true,
    difficulty: 2,
    prompt: md`Rosa tossed a small box many times and recorded how it landed.

| Result | Frequency |
|---|---|
| On a large face | 128 |
| On a medium face | 46 |
| On a small face | 26 |

Based on her results, what is the probability that the box does ***not*** land on a large face on the next toss?`,
    answer: "0.36",
    explanation: md`Rosa made \(128 + 46 + 26 = 200\) tosses. The box did not land on a large face \(46 + 26 = 72\) times: \(\tfrac{72}{200} = 0.36\), or \(\tfrac{9}{25}\).`,
  },
  {
    id: "7.SP.7-13",
    standard: "NC.7.SP.7",
    type: "mc",
    calculator: true,
    difficulty: 2,
    prompt: md`Hugo rolled a fair number cube, with faces numbered 1 to 6. He rolled it 90 times. It landed on 5 or 6 a total of 36 times.

Which statement about the probability of landing on 5 or 6 is true?`,
    choices: [
      md`The experimental probability is \(\tfrac{1}{15}\) greater than the theoretical probability.`,
      md`The experimental probability is \(\tfrac{1}{15}\) less than the theoretical probability.`,
      md`The experimental probability is \(\tfrac{7}{30}\) greater than the theoretical probability.`,
      md`The experimental probability is equal to the theoretical probability.`,
    ],
    answer: "A",
    explanation: md`Theoretical: 2 of the 6 faces, so \(\tfrac26 = \tfrac13\). Experimental: \(\tfrac{36}{90} = \tfrac25\). The experimental probability is greater, by \(\tfrac25 - \tfrac13 = \tfrac{6}{15} - \tfrac{5}{15} = \tfrac{1}{15}\).`,
    distractorNotes: {
      B: md`This switches the two. The **experimental** probability is \(\tfrac{36}{90} = \tfrac25\), which is greater than \(\tfrac13\).`,
      C: md`This uses \(\tfrac16\) as the theoretical probability. The event is 5 **or** 6, so it's \(\tfrac26\).`,
      D: md`A fair cube doesn't always match its theoretical probability. That would take exactly 30 rolls of 5 or 6.`,
    },
  },
  {
    id: "7.SP.7-14",
    standard: "NC.7.SP.7",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`Priya tossed a fair coin 10 times. It landed on heads 7 times. Which statement ***best*** explains why the experimental probability of heads is not equal to the theoretical probability?`,
    choices: [
      md`The theoretical probability of heads for the coin has changed to \(\tfrac{7}{10}\).`,
      md`Priya made a mistake, because a fair coin always lands on heads exactly 5 times in 10 tosses.`,
      md`Heads is more likely than tails when any coin is tossed.`,
      md`In a small number of tosses, chance can make the results different from what is expected.`,
    ],
    answer: "D",
    explanation: md`The theoretical probability is \(\tfrac12\), and the experimental probability is \(\tfrac{7}{10}\). With only 10 tosses, a gap like this is normal. With many more tosses, the two would probably be closer.`,
    distractorNotes: {
      A: md`Results don't change the theoretical probability. The coin is fair, so it's still \(\tfrac12\).`,
      B: md`5 heads is what you expect, but it won't happen every time.`,
      C: md`On a fair coin, heads and tails are equally likely.`,
    },
  },
  {
    id: "7.SP.7-15",
    standard: "NC.7.SP.7",
    type: "numeric",
    calculator: false,
    difficulty: 2,
    prompt: md`The spinner shown has 8 equal sections.

${fig({ kind: "spinner", alt: "A spinner with 8 equal sections. In order, they are blue, orange, green, blue, green, orange, blue, and green.", sectors: [{ label: "Blue", color: 1 }, { label: "Orange", color: 2 }, { label: "Green", color: 3 }, { label: "Blue", color: 1 }, { label: "Green", color: 3 }, { label: "Orange", color: 2 }, { label: "Blue", color: 1 }, { label: "Green", color: 3 }] })}

- The spinner is spun 120 times.
- In 51 of the spins, it lands on blue.

How many ***more*** times did the spinner land on blue than the theoretical probability predicts?`,
    unit: "times",
    answer: "6",
    explanation: md`3 of the 8 sections are blue, so the theoretical probability of blue is \(\tfrac38\). It predicts \(\tfrac38 \times 120 = 45\) spins on blue. The spinner landed on blue 51 times: \(51 - 45 = 6\) more.`,
  },
  {
    id: "7.SP.7-16",
    standard: "NC.7.SP.7",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`Quinn rolled a number cube 600 times. The table shows the results.

| Number | Frequency |
|---|---|
| 1 | 98 |
| 2 | 103 |
| 3 | 99 |
| 4 | 101 |
| 5 | 149 |
| 6 | 50 |

Which conclusion is ***best*** supported by the results?`,
    choices: [
      md`The cube is probably fair, because every number came up at least once.`,
      md`The cube is probably fair, because 600 rolls are too few to show anything.`,
      md`The cube is probably not fair, because no number came up exactly 100 times.`,
      md`The cube is probably not fair, because 5 came up far more often than expected and 6 came up far less often.`,
    ],
    answer: "D",
    explanation: md`A fair cube should land on each number about \(\tfrac16 \times 600 = 100\) times. The results for 1, 2, 3, and 4 are close to 100. But 149 fives and 50 sixes are very far from 100. After so many rolls, that's strong evidence that the cube isn't fair.`,
    distractorNotes: {
      A: md`An unfair cube can still land on every number. Look at **how often** each one came up.`,
      B: md`600 is a lot of rolls. Gaps as big as these are very unlikely with a fair cube.`,
      C: md`Even a fair cube won't give exactly 100 of each number. Small gaps like 98 and 103 are normal.`,
    },
  },
  {
    id: "7.SP.7-17",
    standard: "NC.7.SP.7",
    type: "numeric",
    calculator: false,
    difficulty: 2,
    prompt: md`Each letter of the word STATISTICS is written on its own card. The cards are mixed, and one card is chosen at random. What is the probability that the letter on the card is S or T?`,
    answer: "3/5",
    explanation: md`There are 10 cards. 3 of them have an S and 3 have a T, so \(3 + 3 = 6\) cards match: \(\tfrac{6}{10} = \tfrac35\).`,
  },
  {
    id: "7.SP.7-18",
    standard: "NC.7.SP.7",
    type: "mc",
    calculator: true,
    difficulty: 2,
    prompt: md`Nadia can't see how a spinner is divided. A computer spins it 200 times and gives her these results.

| Color | Frequency |
|---|---|
| Red | 98 |
| Blue | 52 |
| Green | 50 |

Which probability model ***best*** fits the results?`,
    choices: [
      md`Red: 0.5, blue: 0.25, green: 0.25`,
      md`Red: 0.4, blue: 0.3, green: 0.3`,
      md`Red: 0.98, blue: 0.52, green: 0.5`,
      md`Red: \(\tfrac13\), blue: \(\tfrac13\), green: \(\tfrac13\)`,
    ],
    answer: "A",
    explanation: md`Divide each frequency by 200: red is \(\tfrac{98}{200} = 0.49\), blue is \(\tfrac{52}{200} = 0.26\), and green is \(\tfrac{50}{200} = 0.25\). The model with 0.5, 0.25, and 0.25 is very close, and its probabilities add to 1.`,
    distractorNotes: {
      B: md`These add to 1, but this model predicts only \(0.4 \times 200 = 80\) reds. There were 98.`,
      C: md`This divides by 100, but there were 200 spins. These probabilities add to 2, so they can't be a model.`,
      D: md`Three colors don't have to be equally likely. Red came up almost twice as often as each of the others.`,
    },
  },
  {
    id: "7.SP.7-19",
    standard: "NC.7.SP.7",
    type: "mc",
    calculator: false,
    difficulty: 3,
    prompt: md`A board game comes with 120 tokens. One token is chosen at random.

- The probability that it is square is 0.35.
- The probability that it is round is 0.4.
- The rest of the tokens are star-shaped or moon-shaped.
- There are 4 times as many stars as moons.

How many moon-shaped tokens are there?`,
    choices: [md`6 tokens`, md`15 tokens`, md`24 tokens`, md`30 tokens`],
    answer: "A",
    explanation: md`Stars and moons together have a probability of \(1 - 0.35 - 0.4 = 0.25\). That's \(0.25 \times 120 = 30\) tokens. Stars get 4 shares and moons get 1, so there are 5 shares: \(30 \div 5 = 6\) moons. Check: \(42 + 48 + 24 + 6 = 120\). ✓`,
    distractorNotes: {
      B: md`This splits the 30 tokens evenly. There are 4 times as many stars as moons.`,
      C: md`24 is the number of **stars**.`,
      D: md`30 is the number of stars and moons **together**.`,
    },
  },
  {
    id: "7.SP.7-20",
    standard: "NC.7.SP.7",
    type: "numeric",
    calculator: false,
    difficulty: 3,
    prompt: md`A basket has 6 apples and 14 pears. Wes adds more apples to the basket. Now, when one piece of fruit is chosen at random, the probability that it is an apple is \(\tfrac35\). How many apples did Wes add?`,
    unit: "apples",
    answer: "15",
    explanation: md`The probability of a pear is now \(1 - \tfrac35 = \tfrac25\). There are still 14 pears, and they are \(\tfrac25\) of the fruit. So \(\tfrac15\) of the fruit is 7 pieces, and the basket has \(5 \times 7 = 35\) pieces. That's \(35 - 14 = 21\) apples, so Wes added \(21 - 6 = 15\). Check: \(\tfrac{21}{35} = \tfrac35\). ✓`,
  },
];
