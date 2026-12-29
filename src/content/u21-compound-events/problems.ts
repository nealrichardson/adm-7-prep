import type { Problem } from "../../engine/types";
import { fig } from "../../visuals/figure";
import { md } from "../helpers";

/** NC.7.SP.8: probabilities of compound events from sample spaces and simulations. */
export const problems: Problem[] = [
  {
    id: "7.SP.8-01",
    standard: "NC.7.SP.8",
    type: "numeric",
    calculator: false,
    difficulty: 1,
    prompt: md`A lunch cart sells lunch boxes. Each box has one wrap, one side, and one drink.

- There are 5 kinds of wraps.
- There are 2 kinds of sides.
- There are 3 kinds of drinks.

How many different lunch boxes are possible?`,
    unit: "lunch boxes",
    answer: "30",
    explanation: md`In a tree diagram, 5 branches each split into 2, and each of those splits into 3. Multiply: \(5 \times 2 \times 3 = 30\).`,
  },
  {
    id: "7.SP.8-02",
    standard: "NC.7.SP.8",
    type: "mc",
    calculator: false,
    difficulty: 1,
    prompt: md`Gabe flips a coin (H or T). Then he picks one of three cards labeled 7, 8, and 9. Which list shows the sample space?`,
    choices: [md`H, T, 7, 8, 9`, md`H7, H8, H9`, md`H7, T8, H9, T7`, md`H7, H8, H9, T7, T8, T9`],
    answer: "D",
    explanation: md`Each side of the coin goes with each of the 3 cards. That makes \(2 \times 3 = 6\) outcomes: H7, H8, H9, T7, T8, T9.

${fig({
  kind: "tree",
  alt: "A tree diagram. It starts with 2 branches, H and T. Each one splits into 3 branches: 7, 8, and 9.",
  heads: ["Coin", "Card"],
  children: ["H", "T"].map((label) => ({ label, children: ["7", "8", "9"].map((l) => ({ label: l })) })),
})}`,
    distractorNotes: {
      A: md`This lists the results of each part by itself. Each outcome needs a coin side **and** a card.`,
      B: md`This has only the outcomes for heads. Tails can also go with each card.`,
      C: md`This list isn't organized, so it misses some outcomes, such as H8 and T9.`,
    },
  },
  {
    id: "7.SP.8-03",
    standard: "NC.7.SP.8",
    type: "numeric",
    calculator: false,
    difficulty: 2,
    prompt: md`Paulo draws a tree diagram to show every outfit he can make with one shirt, one pair of pants, and one pair of shoes.

- The tree starts with 5 branches for the shirts.
- Each of those branches splits into 2 branches for the pants.
- Each of those branches splits again for the shoes.
- The finished tree shows 40 different outfits.

How many pairs of shoes does Paulo have?`,
    unit: "pairs",
    answer: "4",
    explanation: md`After the shirts and pants there are \(5 \times 2 = 10\) branches. Each splits into the same number of shoe branches to make 40 outfits, and \(40 \div 10 = 4\). Check: \(5 \times 2 \times 4 = 40\). ✓`,
  },
  {
    id: "7.SP.8-04",
    standard: "NC.7.SP.8",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`Farah rolls a white number cube and a green number cube. Each cube has sides numbered 1 to 6. She records each outcome as (white, green). How many outcomes are in the event "the sum of the two numbers is less than 5"?`,
    choices: [md`3 outcomes`, md`4 outcomes`, md`6 outcomes`, md`10 outcomes`],
    answer: "C",
    explanation: md`The sum can be 2, 3, or 4. A sum of 2: (1, 1). A sum of 3: (1, 2), (2, 1). A sum of 4: (1, 3), (2, 2), (3, 1). That is \(1 + 2 + 3 = 6\) outcomes.`,
    distractorNotes: {
      A: md`This counts the **sums** (2, 3, and 4), not the outcomes that make them.`,
      B: md`This counts (1, 2) and (2, 1) as one outcome, and (1, 3) and (3, 1) as one. The cubes are different colors, so the order matters.`,
      D: md`This includes the 4 outcomes with a sum of 5. "Less than 5" does not include 5.`,
    },
  },
  {
    id: "7.SP.8-05",
    standard: "NC.7.SP.8",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`A coin is flipped three times. An event is made up of these outcomes.

HHH, HHT, HTH, THH

Which choice describes the event?`,
    choices: [
      md`At least two flips land on heads.`,
      md`Exactly two flips land on heads.`,
      md`At most two flips land on heads.`,
      md`The first flip lands on heads.`,
    ],
    answer: "A",
    explanation: md`HHT, HTH, and THH each have 2 heads, and HHH has 3 heads. These are all of the outcomes with 2 **or more** heads, so the event is "at least two heads."

The tree diagram shows all 8 outcomes. Follow each path to check.

${fig({
  kind: "tree",
  alt: "A tree diagram with 3 flips. Each branch splits into H and T, so there are 8 paths: HHH, HHT, HTH, HTT, THH, THT, TTH, and TTT.",
  heads: ["1st", "2nd", "3rd"],
  children: ["H", "T"].map((a) => ({ label: a, children: ["H", "T"].map((b) => ({ label: b, children: [{ label: "H" }, { label: "T" }] })) })),
})}`,
    distractorNotes: {
      B: md`HHH has 3 heads, so it isn't in this event.`,
      C: md`"At most two" means two or fewer. HHH has 3 heads.`,
      D: md`THH starts with tails. Also, HTT starts with heads and isn't in the list.`,
    },
  },
  {
    id: "7.SP.8-06",
    standard: "NC.7.SP.8",
    type: "numeric",
    calculator: false,
    difficulty: 1,
    prompt: md`Zara flips a fair coin and spins the spinner shown. The sections of the spinner are equal.

${fig({ kind: "spinner", alt: "A spinner with 5 equal sections numbered 1 to 5.", sectors: [{ label: "1" }, { label: "2" }, { label: "3" }, { label: "4" }, { label: "5" }] })}

What is the probability that the coin lands on tails and the spinner lands on an odd number?`,
    answer: "3/10",
    explanation: md`There are \(2 \times 5 = 10\) equally likely outcomes. The outcomes in the event are T1, T3, and T5. The probability is \(\tfrac{3}{10}\).`,
  },
  {
    id: "7.SP.8-07",
    standard: "NC.7.SP.8",
    type: "mc",
    calculator: false,
    difficulty: 1,
    prompt: md`Four cards are labeled M, A, T, and H. Beth picks one card at random and rolls a number cube with sides numbered 1 to 6. What is the probability that she picks the card labeled A and rolls a 6?`,
    choices: [md`\(\tfrac{1}{24}\)`, md`\(\tfrac{1}{10}\)`, md`\(\tfrac{1}{6}\)`, md`\(\tfrac{5}{12}\)`],
    answer: "A",
    explanation: md`There are \(4 \times 6 = 24\) equally likely outcomes. Only one of them is A with 6, so the probability is \(\tfrac{1}{24}\).`,
    distractorNotes: {
      B: md`This adds 4 + 6 to count the outcomes. Each card goes with 6 rolls, so multiply.`,
      C: md`This is the probability of rolling a 6. She also has to pick the card labeled A.`,
      D: md`This adds \(\tfrac14 + \tfrac16\). Both things have to happen, so the probability must be less than either one.`,
    },
  },
  {
    id: "7.SP.8-08",
    standard: "NC.7.SP.8",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`Two spinners each have 4 equal sections numbered 1 to 4. Both spinners are spun, and the two numbers are multiplied. The table shows the products.

| | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| **1** | 1 | 2 | 3 | 4 |
| **2** | 2 | 4 | 6 | 8 |
| **3** | 3 | 6 | 9 | 12 |
| **4** | 4 | 8 | 12 | 16 |

What is the probability that the product is greater than 6?`,
    choices: [md`\(\tfrac14\)`, md`\(\tfrac38\)`, md`\(\tfrac49\)`, md`\(\tfrac12\)`],
    answer: "B",
    explanation: md`The table has \(4 \times 4 = 16\) equally likely outcomes. The products greater than 6 are 8, 8, 9, 12, 12, and 16. That is 6 outcomes, so the probability is \(\tfrac{6}{16} = \tfrac38\).`,
    distractorNotes: {
      A: md`This counts 8 and 12 only once each. Each of them appears twice in the table.`,
      C: md`This uses the 9 **different** products, but they aren't equally likely. Count all 16 boxes.`,
      D: md`This includes the two 6s. "Greater than 6" does not include 6.`,
    },
  },
  {
    id: "7.SP.8-09",
    standard: "NC.7.SP.8",
    type: "numeric",
    calculator: false,
    difficulty: 2,
    prompt: md`Two number cubes, each with sides numbered 1 to 6, are rolled. What is the probability that ***at least*** one of the cubes lands on 5?`,
    answer: "11/36",
    explanation: md`There are \(6 \times 6 = 36\) outcomes. The first cube is 5 in 6 of them, and the second cube is 5 in 6 of them. But (5, 5) is in both groups, so count it once: \(6 + 6 - 1 = 11\). The probability is \(\tfrac{11}{36}\). Check: there are \(5 \times 5 = 25\) outcomes with no 5s, and \(36 - 25 = 11\). ✓`,
  },
  {
    id: "7.SP.8-10",
    standard: "NC.7.SP.8",
    type: "mc",
    calculator: false,
    difficulty: 3,
    prompt: md`Ava and Ben play a game with two number cubes, each with sides numbered 1 to 6. They roll both cubes and subtract the smaller number from the larger number.

- Ava wins if the difference is 0, 1, or 2.
- Ben wins if the difference is 3, 4, or 5.

Which statement is true?`,
    choices: [
      md`Each player is equally likely to win, because each player wins with 3 of the 6 differences.`,
      md`Ben is more likely to win. The probability that he wins is \(\tfrac23\).`,
      md`Ava is more likely to win. The probability that she wins is \(\tfrac57\).`,
      md`Ava is more likely to win. The probability that she wins is \(\tfrac23\).`,
    ],
    answer: "D",
    explanation: md`Make a table of all 36 outcomes and count each difference. A difference of 0 happens 6 ways, 1 happens 10 ways, and 2 happens 8 ways. So Ava wins in \(6 + 10 + 8 = 24\) outcomes, and her probability is \(\tfrac{24}{36} = \tfrac23\). Ben wins in the other 12 outcomes, so his probability is \(\tfrac13\).`,
    distractorNotes: {
      A: md`The 6 differences are not equally likely. For example, a difference of 1 can happen 10 ways, but a difference of 5 can happen only 2 ways.`,
      B: md`This switches the players. Ben wins in only 12 of the 36 outcomes.`,
      C: md`This counts rolls like (2, 4) and (4, 2) as one outcome, which gives 15 out of 21. They are two different outcomes.`,
    },
  },
  {
    id: "7.SP.8-11",
    standard: "NC.7.SP.8",
    type: "numeric",
    calculator: true,
    difficulty: 3,
    prompt: md`At a food truck, a "surprise meal" has one main dish, one side, and one drink. Each is picked at random.

- There are 8 main dishes. Theo likes 5 of them.
- There are 6 sides. Theo likes 5 of them.
- There are 5 drinks. Theo likes 3 of them.

What is the probability that Theo's surprise meal has ***at least*** one item that he does ***not*** like?`,
    answer: "11/16",
    explanation: md`There are \(8 \times 6 \times 5 = 240\) possible meals. It's easier to count the meals where he likes **everything**: \(5 \times 5 \times 3 = 75\). All the other meals have at least one item he doesn't like: \(240 - 75 = 165\). The probability is \(\tfrac{165}{240} = \tfrac{11}{16}\).`,
  },
  {
    id: "7.SP.8-12",
    standard: "NC.7.SP.8",
    type: "mc",
    calculator: false,
    difficulty: 1,
    prompt: md`A deck has 5 cards, each with a different animal on it. Ruby picks a card at random and keeps it. Then she picks a second card at random. An outcome tells which card is first and which card is second. How many outcomes are in the sample space?`,
    choices: [md`9 outcomes`, md`10 outcomes`, md`20 outcomes`, md`25 outcomes`],
    answer: "C",
    explanation: md`There are 5 choices for the first card. She keeps it, so there are 4 choices for the second card: \(5 \times 4 = 20\) outcomes.`,
    distractorNotes: {
      A: md`This adds 5 + 4. Each first card goes with 4 second cards, so multiply.`,
      B: md`This ignores the order. "Bear, then fox" and "fox, then bear" are different outcomes here.`,
      D: md`This is \(5 \times 5\), which would be right if she put the first card **back**.`,
    },
  },
  {
    id: "7.SP.8-13",
    standard: "NC.7.SP.8",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`A jar holds 2 green marbles and 3 yellow marbles. Diego takes out one marble at random and does ***not*** put it back. Then he takes out a second marble at random. What is the probability that both marbles are yellow?`,
    choices: [md`\(\tfrac{6}{25}\)`, md`\(\tfrac{3}{10}\)`, md`\(\tfrac{9}{25}\)`, md`\(\tfrac{3}{5}\)`],
    answer: "B",
    explanation: md`There are \(5 \times 4 = 20\) outcomes. There are 3 ways to draw yellow first. Then 2 yellow marbles are left: \(3 \times 2 = 6\) ways to draw yellow both times. The probability is \(\tfrac{6}{20} = \tfrac{3}{10}\).`,
    distractorNotes: {
      A: md`Only 4 marbles are left for the second draw. The sample space has \(5 \times 4 = 20\) outcomes, not 25.`,
      C: md`This is the answer if he puts the first marble **back**. He doesn't.`,
      D: md`This is the probability that the **first** marble is yellow. The second one has to be yellow too.`,
    },
  },
  {
    id: "7.SP.8-14",
    standard: "NC.7.SP.8",
    type: "numeric",
    calculator: true,
    difficulty: 2,
    prompt: md`A coin purse holds 9 quarters and 16 dimes. Simone takes out one coin at random, looks at it, and ***puts it back***. Then she takes out a coin at random again. What is the probability that the first coin is a quarter and the second coin is a dime?`,
    answer: "144/625",
    explanation: md`The first coin goes back, so there are 25 coins each time: \(25 \times 25 = 625\) outcomes. There are 9 ways to get a quarter first and 16 ways to get a dime second: \(9 \times 16 = 144\). The probability is \(\tfrac{144}{625}\).`,
  },
  {
    id: "7.SP.8-15",
    standard: "NC.7.SP.8",
    type: "numeric",
    calculator: false,
    difficulty: 2,
    prompt: md`Four students are in a robotics club: Anh, Brooke, Carlos, and Dina. Two different students will be chosen at random to go to a contest. What is the probability that Anh is one of the two students?`,
    answer: "1/2",
    explanation: md`List the pairs: Anh and Brooke, Anh and Carlos, Anh and Dina, Brooke and Carlos, Brooke and Dina, Carlos and Dina. There are 6 equally likely pairs, and Anh is in 3 of them. The probability is \(\tfrac36 = \tfrac12\).`,
  },
  {
    id: "7.SP.8-16",
    standard: "NC.7.SP.8",
    type: "mc",
    calculator: true,
    difficulty: 2,
    prompt: md`A drawer holds 8 black socks and 6 white socks. Malik takes out one sock at random. Without putting it back, he takes out another sock at random. What is the probability that the two socks are the same color?`,
    choices: [md`\(\tfrac{48}{91}\)`, md`\(\tfrac{25}{49}\)`, md`\(\tfrac{43}{91}\)`, md`\(\tfrac{4}{13}\)`],
    answer: "C",
    explanation: md`There are \(14 \times 13 = 182\) outcomes. Both black: \(8 \times 7 = 56\) ways. Both white: \(6 \times 5 = 30\) ways. That is \(56 + 30 = 86\) outcomes with matching socks. The probability is \(\tfrac{86}{182} = \tfrac{43}{91}\).`,
    distractorNotes: {
      A: md`This is the probability that the socks are **different** colors.`,
      B: md`This is \(\tfrac{100}{196}\), the answer if he puts the first sock **back**. He doesn't.`,
      D: md`This counts only two black socks. Two white socks match too.`,
    },
  },
  {
    id: "7.SP.8-17",
    standard: "NC.7.SP.8",
    type: "mc",
    calculator: false,
    difficulty: 1,
    prompt: md`The probability of winning a ring-toss game is \(\tfrac13\). Keisha wants to use a simulation to model playing the game. Which choice could she use to model ***one*** game?`,
    choices: [
      md`Flip a coin. Heads means a win.`,
      md`Roll a number cube with sides numbered 1 to 6. A 1 or a 2 means a win.`,
      md`Roll a number cube with sides numbered 1 to 6. A 3 means a win.`,
      md`Roll a number cube with sides numbered 1 to 6. A 1, a 2, or a 3 means a win.`,
    ],
    answer: "B",
    explanation: md`The chance of a win has to be \(\tfrac13\). Two of the 6 sides are 1 or 2, and \(\tfrac26 = \tfrac13\).`,
    distractorNotes: {
      A: md`Heads has a probability of \(\tfrac12\), not \(\tfrac13\).`,
      C: md`Rolling a 3 has a probability of \(\tfrac16\). It takes 2 of the 6 sides to make \(\tfrac13\).`,
      D: md`Three of the 6 sides make \(\tfrac36 = \tfrac12\), not \(\tfrac13\).`,
    },
  },
  {
    id: "7.SP.8-18",
    standard: "NC.7.SP.8",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`The chance of rain is 30% on Saturday and 30% on Sunday. The weather on one day does not affect the other day. Mr. Abara wants to estimate the probability that it rains on ***both*** days. He will use a computer to pick random digits from 0 to 9. Which simulation should he use?`,
    choices: [
      md`Let 0 to 3 mean rain. Pick 1 digit for each trial.`,
      md`Let 0 to 3 mean rain. Pick 2 digits for each trial.`,
      md`Let 0 to 2 mean rain. Pick 1 digit for each trial.`,
      md`Let 0 to 2 mean rain. Pick 2 digits for each trial.`,
    ],
    answer: "D",
    explanation: md`30% is 3 out of 10, so 3 digits should mean rain: 0, 1, and 2. There are 2 days, so each trial needs 2 digits, one for each day.`,
    distractorNotes: {
      A: md`The digits 0 to 3 are 4 digits, which is 40%. Also, one digit models only one day.`,
      B: md`Two digits match the two days, but 0 to 3 is **4** digits, which is 40%.`,
      C: md`These digits match 30%, but one digit models only one day. He needs a digit for each day.`,
    },
  },
  {
    id: "7.SP.8-19",
    standard: "NC.7.SP.8",
    type: "numeric",
    calculator: false,
    difficulty: 2,
    prompt: md`At a café, 40% of the customers order tea. The owner uses random digits to model the next two customers.

- The digits 0 to 3 mean that a customer orders tea.
- The digits 4 to 9 mean that a customer does not order tea.
- Each trial is 2 digits, one for each customer.

The results of 20 trials are shown.

| | | | | |
|---|---|---|---|---|
| 47 | 08 | 91 | 26 | 75 |
| 13 | 60 | 88 | 52 | 39 |
| 04 | 97 | 71 | 35 | 22 |
| 56 | 18 | 83 | 40 | 69 |

Based on the simulation, what is the probability that ***at least*** one of the next two customers orders tea?`,
    answer: "7/10",
    explanation: md`Look for trials with at least one digit from 0 to 3. It's faster to find the trials with **no** such digit: 47, 75, 88, 97, 56, and 69. That is 6 trials, so \(20 - 6 = 14\) trials have at least one tea order. The estimate is \(\tfrac{14}{20} = \tfrac{7}{10}\).`,
  },
  {
    id: "7.SP.8-20",
    standard: "NC.7.SP.8",
    type: "mc",
    calculator: true,
    difficulty: 2,
    prompt: md`Each of two traffic lights is equally likely to be red or green when Lena gets to it. She models the two lights by flipping a fair coin twice. Heads means red, and tails means green. The table shows the results of 250 trials.

| Result | Frequency |
|---|---|
| Heads, heads | 66 |
| Heads, tails | 61 |
| Tails, heads | 64 |
| Tails, tails | 59 |

Which choice gives the probability that ***both*** lights are red, based on the simulation and in theory?`,
    choices: [
      md`Simulation: \(\tfrac{33}{125}\); theoretical: \(\tfrac14\)`,
      md`Simulation: \(\tfrac{33}{125}\); theoretical: \(\tfrac13\)`,
      md`Simulation: \(\tfrac14\); theoretical: \(\tfrac{33}{125}\)`,
      md`Simulation: \(\tfrac14\); theoretical: \(\tfrac14\)`,
    ],
    answer: "A",
    explanation: md`Simulation: both flips were heads in 66 of the 250 trials, and \(\tfrac{66}{250} = \tfrac{33}{125}\). Theoretical: HH is one of 4 equally likely outcomes (HH, HT, TH, TT), so the probability is \(\tfrac14\). The two are close, but a simulation doesn't have to match exactly.`,
    distractorNotes: {
      B: md`This treats 0, 1, and 2 red lights as equally likely. One red light can happen in two ways, so there are 4 equally likely outcomes.`,
      C: md`This switches the two. The simulation uses the **table**, and the theoretical probability uses the sample space.`,
      D: md`The simulation's estimate comes from the table: 66 out of 250 trials. It doesn't have to equal the theoretical probability.`,
    },
  },
];
