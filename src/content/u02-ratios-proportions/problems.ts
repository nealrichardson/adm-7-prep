import type { Problem } from "../../engine/types";
import { fig } from "../../visuals/figure";
import { md } from "../helpers";

/** NC.7.RP.1: unit rates, including ratios of fractions. */
const rp1: Problem[] = [
  {
    id: "7.RP.1-01",
    standard: "NC.7.RP.1",
    type: "numeric",
    calculator: false,
    difficulty: 1,
    prompt: md`A hose fills \(\tfrac{3}{4}\) of a barrel in \(\tfrac{1}{8}\) of an hour. How many barrels does the hose fill per hour?`,
    unit: "barrels",
    answer: "6",
    explanation: md`Divide barrels by hours: \(\tfrac34 \div \tfrac18 = \tfrac34 \times 8 = 6\) barrels per hour.`,
  },
  {
    id: "7.RP.1-02",
    standard: "NC.7.RP.1",
    type: "mc",
    calculator: false,
    difficulty: 1,
    prompt: md`Priya paddles a kayak \(\tfrac{3}{4}\) mile in \(\tfrac{1}{2}\) hour. What is her speed?`,
    choices: [
      md`\(\tfrac{3}{8}\) mile per hour`,
      md`\(\tfrac{2}{3}\) mile per hour`,
      md`\(1\tfrac{1}{4}\) miles per hour`,
      md`\(1\tfrac{1}{2}\) miles per hour`,
    ],
    answer: "D",
    explanation: md`Divide miles by hours: \(\tfrac34 \div \tfrac12 = \tfrac34 \times 2 = \tfrac64 = 1\tfrac12\) miles per hour.`,
    distractorNotes: {
      A: md`This multiplies \(\tfrac34 \times \tfrac12\). To find the miles in 1 hour, divide.`,
      B: md`This divides hours by miles. It is the number of hours for 1 mile.`,
      C: md`This adds \(\tfrac34 + \tfrac12\). To find a unit rate, divide.`,
    },
  },
  {
    id: "7.RP.1-03",
    standard: "NC.7.RP.1",
    type: "mc",
    calculator: false,
    difficulty: 1,
    prompt: md`A trail mix recipe uses \(\tfrac{2}{3}\) cup of raisins for every \(\tfrac{1}{4}\) cup of sunflower seeds. How many cups of raisins are used per cup of sunflower seeds?`,
    choices: [md`\(2\tfrac{2}{3}\) cups`, md`\(\tfrac{11}{12}\) cup`, md`\(\tfrac{3}{8}\) cup`, md`\(\tfrac{1}{6}\) cup`],
    answer: "A",
    explanation: md`Divide raisins by seeds: \(\tfrac23 \div \tfrac14 = \tfrac23 \times 4 = \tfrac83 = 2\tfrac23\) cups of raisins.`,
    distractorNotes: {
      B: md`This adds \(\tfrac23 + \tfrac14\). To find the amount for 1 cup of seeds, divide.`,
      C: md`This divides seeds by raisins. It is the cups of seeds per cup of raisins.`,
      D: md`This multiplies \(\tfrac23 \times \tfrac14\). To find the amount for 1 cup of seeds, divide.`,
    },
  },
  {
    id: "7.RP.1-04",
    standard: "NC.7.RP.1",
    type: "numeric",
    calculator: true,
    difficulty: 1,
    prompt: md`Theo types 171 words in \(4\tfrac{1}{2}\) minutes. How many words does he type per minute?`,
    unit: "words",
    answer: "38",
    explanation: md`Divide words by minutes: \(171 \div 4.5 = 38\) words per minute.`,
  },
  {
    id: "7.RP.1-05",
    standard: "NC.7.RP.1",
    type: "mc",
    calculator: false,
    difficulty: 1,
    prompt: md`A painter covers \(\tfrac{5}{6}\) of a wall with \(\tfrac{2}{3}\) of a gallon of paint. Which expression gives the number of walls the painter can cover per gallon?`,
    choices: [
      md`\(\tfrac{5}{6} \times \tfrac{2}{3}\)`,
      md`\(\tfrac{2}{3} \div \tfrac{5}{6}\)`,
      md`\(\tfrac{5}{6} \div \tfrac{2}{3}\)`,
      md`\(\tfrac{5}{6} - \tfrac{2}{3}\)`,
    ],
    answer: "C",
    explanation: md`Walls **per gallon** means walls divided by gallons: \(\tfrac56 \div \tfrac23\). (That equals \(1\tfrac14\) walls.)`,
    distractorNotes: {
      A: md`This multiplies. To find the amount for 1 gallon, divide by the number of gallons.`,
      B: md`This gives gallons per wall. The unit after "per" is the one you divide by.`,
      D: md`This subtracts. A unit rate comes from dividing.`,
    },
  },
  {
    id: "7.RP.1-06",
    standard: "NC.7.RP.1",
    type: "numeric",
    calculator: true,
    difficulty: 1,
    prompt: md`Mrs. Silva pays $6.20 for \(2\tfrac{1}{2}\) pounds of grapes. What is the cost per pound, in dollars?`,
    unit: "dollars",
    answer: "2.48",
    explanation: md`Divide dollars by pounds: \(6.20 \div 2.5 = 2.48\). The grapes cost $2.48 per pound.`,
  },
  {
    id: "7.RP.1-07",
    standard: "NC.7.RP.1",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`Kwame mows \(\tfrac{2}{5}\) of a lawn in \(\tfrac{1}{3}\) hour. At this rate, how long will it take him to mow the ***whole*** lawn?`,
    choices: [md`\(\tfrac{2}{15}\) hour`, md`\(\tfrac{5}{6}\) hour`, md`\(1\tfrac{1}{5}\) hours`, md`\(1\tfrac{2}{3}\) hours`],
    answer: "B",
    explanation: md`The question asks for hours per lawn, so divide hours by lawns: \(\tfrac13 \div \tfrac25 = \tfrac13 \times \tfrac52 = \tfrac56\) hour. That makes sense: \(\tfrac25\) is a little less than half the lawn, so the whole lawn takes more than twice \(\tfrac13\) hour.`,
    distractorNotes: {
      A: md`This multiplies \(\tfrac25 \times \tfrac13\). The whole lawn has to take longer than \(\tfrac13\) hour.`,
      C: md`This divides lawns by hours. It is the number of **lawns** he mows in 1 hour.`,
      D: md`This multiplies \(\tfrac13\) by 5, as if he had mowed only \(\tfrac15\) of the lawn. He mowed \(\tfrac25\).`,
    },
  },
  {
    id: "7.RP.1-08",
    standard: "NC.7.RP.1",
    type: "numeric",
    calculator: false,
    difficulty: 2,
    prompt: md`A 3D printer uses \(\tfrac{3}{8}\) meter of plastic thread in \(\tfrac{1}{4}\) minute. At this rate, how many meters of thread will it use in 6 minutes?`,
    unit: "meters",
    answer: "9",
    explanation: md`Find the rate for 1 minute: \(\tfrac38 \div \tfrac14 = \tfrac38 \times 4 = \tfrac32\) meters. Then multiply by 6 minutes: \(\tfrac32 \times 6 = 9\) meters.`,
  },
  {
    id: "7.RP.1-09",
    standard: "NC.7.RP.1",
    type: "mc",
    calculator: true,
    difficulty: 2,
    prompt: md`Four friends mix berry syrup and water to make drinks.

| Name | Syrup (cups) | Water (cups) |
|---|---|---|
| Ana | \(\tfrac{1}{2}\) | \(\tfrac{3}{4}\) |
| Ben | \(\tfrac{3}{4}\) | \(1\tfrac{1}{4}\) |
| Cal | \(\tfrac{2}{3}\) | \(1\tfrac{1}{3}\) |
| Dee | \(\tfrac{5}{8}\) | 1 |

Whose drink has the ***most*** syrup per cup of water?`,
    choices: [md`Ana's`, md`Ben's`, md`Cal's`, md`Dee's`],
    answer: "A",
    explanation: md`Divide syrup by water for each drink.

- Ana: \(\tfrac12 \div \tfrac34 = \tfrac23 \approx 0.67\)
- Ben: \(\tfrac34 \div 1\tfrac14 = \tfrac35 = 0.6\)
- Cal: \(\tfrac23 \div 1\tfrac13 = \tfrac12 = 0.5\)
- Dee: \(\tfrac58 \div 1 = 0.625\)

Ana's drink has the most syrup per cup of water.`,
    distractorNotes: {
      B: md`Ben uses the most syrup in all, but he also uses a lot of water. His rate is only 0.6 cup of syrup per cup of water.`,
      C: md`Cal uses the most water, so his drink is the weakest: 0.5 cup of syrup per cup of water.`,
      D: md`Dee's rate is easy to see, 0.625, and she uses more syrup than Ana. But Ana uses less water, so her rate is higher: about 0.67.`,
    },
  },
  {
    id: "7.RP.1-10",
    standard: "NC.7.RP.1",
    type: "numeric",
    calculator: false,
    difficulty: 2,
    prompt: md`A candle is 12 inches tall. It burns down \(\tfrac{3}{5}\) inch in \(\tfrac{1}{2}\) hour. At this rate, how many hours will it take the whole candle to burn?`,
    unit: "hours",
    answer: "10",
    explanation: md`The candle burns \(\tfrac35 \div \tfrac12 = \tfrac65\) inches per hour. Divide the height by the rate: \(12 \div \tfrac65 = 12 \times \tfrac56 = 10\) hours.`,
  },
  {
    id: "7.RP.1-11",
    standard: "NC.7.RP.1",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`Yusuf roller-skates \(\tfrac{1}{4}\) mile in \(1\tfrac{1}{2}\) minutes. What is his speed in miles per ***hour***?`,
    choices: [md`6 miles per hour`, md`10 miles per hour`, md`15 miles per hour`, md`22.5 miles per hour`],
    answer: "B",
    explanation: md`In 1 minute he goes \(\tfrac14 \div \tfrac32 = \tfrac14 \times \tfrac23 = \tfrac16\) mile. There are 60 minutes in an hour: \(\tfrac16 \times 60 = 10\) miles per hour.`,
    distractorNotes: {
      A: md`This divides minutes by miles. It takes him 6 **minutes per mile**.`,
      C: md`This is \(\tfrac14 \times 60\), as if he went \(\tfrac14\) mile every minute. It takes him \(1\tfrac12\) minutes.`,
      D: md`This multiplies \(\tfrac14\) by \(1\tfrac12\) instead of dividing, and then multiplies by 60.`,
    },
  },
  {
    id: "7.RP.1-12",
    standard: "NC.7.RP.1",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`Sana pushes a stroller \(\tfrac{3}{5}\) mile in \(\tfrac{1}{4}\) hour. She does this calculation:

\[\frac{3}{5} \div \frac{1}{4} = \frac{12}{5}\]

What does \(\tfrac{12}{5}\) represent?`,
    choices: [
      md`the number of hours it takes her to go 1 mile`,
      md`the number of hours it takes her to go \(\tfrac{3}{5}\) mile`,
      md`the number of miles she goes in \(\tfrac{1}{4}\) hour`,
      md`the number of miles she goes in 1 hour`,
    ],
    answer: "D",
    explanation: md`She divided miles by hours, so the answer is miles **per hour**. At this rate, she goes \(\tfrac{12}{5} = 2\tfrac25\) miles in 1 hour.`,
    distractorNotes: {
      A: md`That would be hours divided by miles: \(\tfrac14 \div \tfrac35 = \tfrac{5}{12}\).`,
      B: md`That time is given in the problem: \(\tfrac14\) hour.`,
      C: md`That distance is given in the problem: \(\tfrac35\) mile.`,
    },
  },
  {
    id: "7.RP.1-13",
    standard: "NC.7.RP.1",
    type: "mc",
    calculator: true,
    difficulty: 2,
    prompt: md`A store sells bags of rice in four sizes.

| Size | Price |
|---|---|
| \(2\tfrac{1}{2}\) pounds | $6.75 |
| \(2\tfrac{1}{4}\) pounds | $6.48 |
| \(1\tfrac{1}{2}\) pounds | $3.90 |
| \(\tfrac{3}{4}\) pound | $2.10 |

Which size has the ***lowest*** cost per pound?`,
    choices: [
      md`the \(2\tfrac{1}{2}\)-pound bag`,
      md`the \(2\tfrac{1}{4}\)-pound bag`,
      md`the \(1\tfrac{1}{2}\)-pound bag`,
      md`the \(\tfrac{3}{4}\)-pound bag`,
    ],
    answer: "C",
    explanation: md`Divide each price by the number of pounds.

- \(6.75 \div 2.5 = 2.70\)
- \(6.48 \div 2.25 = 2.88\)
- \(3.90 \div 1.5 = 2.60\)
- \(2.10 \div 0.75 = 2.80\)

The \(1\tfrac12\)-pound bag costs the least per pound, $2.60.`,
    distractorNotes: {
      A: md`The biggest bag isn't always the best buy. This one costs $2.70 per pound.`,
      B: md`This bag has the smallest answer if you divide pounds by dollars, but that means you get the **least** rice for each dollar. It costs $2.88 per pound, the most of all.`,
      D: md`This bag has the lowest **price**, but you get very little rice. It costs $2.80 per pound.`,
    },
  },
  {
    id: "7.RP.1-14",
    standard: "NC.7.RP.1",
    type: "numeric",
    calculator: true,
    difficulty: 2,
    prompt: md`Nadia builds \(3\tfrac{3}{8}\) sections of a fence in \(1\tfrac{1}{4}\) hours. At this rate, how many sections can she build in 5 hours?`,
    unit: "sections",
    answer: "13.5",
    explanation: md`Her rate is \(3\tfrac38 \div 1\tfrac14 = 3.375 \div 1.25 = 2.7\) sections per hour. In 5 hours she can build \(2.7 \times 5 = 13.5\) sections.`,
  },
  {
    id: "7.RP.1-15",
    standard: "NC.7.RP.1",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`On a trail map, \(\tfrac{3}{4}\) inch represents \(4\tfrac{1}{2}\) miles. How many miles does 1 inch represent?`,
    choices: [md`\(3\tfrac{3}{8}\) miles`, md`\(3\tfrac{3}{4}\) miles`, md`\(5\tfrac{1}{4}\) miles`, md`6 miles`],
    answer: "D",
    explanation: md`Divide miles by inches: \(4\tfrac12 \div \tfrac34 = \tfrac92 \times \tfrac43 = \tfrac{36}{6} = 6\) miles per inch.`,
    distractorNotes: {
      A: md`This multiplies \(4\tfrac12 \times \tfrac34\). One inch is longer than \(\tfrac34\) inch, so it has to represent more than \(4\tfrac12\) miles.`,
      B: md`This subtracts \(4\tfrac12 - \tfrac34\). To find the miles for 1 inch, divide.`,
      C: md`This adds \(4\tfrac12 + \tfrac34\). Inches and miles can't be added. Divide instead.`,
    },
  },
  {
    id: "7.RP.1-16",
    standard: "NC.7.RP.1",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`A tractor plows \(\tfrac{5}{8}\) acre in \(1\tfrac{1}{4}\) hours. Leo says the tractor plows 2 acres per hour. Which statement is true?`,
    choices: [
      md`Leo is correct, because \(1\tfrac{1}{4} \div \tfrac{5}{8} = 2\).`,
      md`Leo is not correct. He should have multiplied to get \(\tfrac{25}{32}\) acre per hour.`,
      md`Leo is not correct. He found hours per acre. The rate is \(\tfrac{1}{2}\) acre per hour.`,
      md`Leo is not correct. He should have added to get \(1\tfrac{7}{8}\) acres per hour.`,
    ],
    answer: "C",
    explanation: md`Acres per hour means acres divided by hours: \(\tfrac58 \div 1\tfrac14 = \tfrac58 \times \tfrac45 = \tfrac12\) acre per hour. Leo divided hours by acres, so his 2 means 2 hours per acre.`,
    distractorNotes: {
      A: md`The division is right, but it is hours ÷ acres. That gives hours per acre. The tractor needs more than 1 hour for less than 1 acre, so it can't plow 2 acres in an hour.`,
      B: md`A unit rate comes from dividing, not from multiplying \(\tfrac58 \times 1\tfrac14\).`,
      D: md`A unit rate comes from dividing. Acres and hours can't be added.`,
    },
  },
  {
    id: "7.RP.1-17",
    standard: "NC.7.RP.1",
    type: "numeric",
    calculator: false,
    difficulty: 2,
    prompt: md`An art teacher makes light blue paint. She mixes \(\tfrac{2}{3}\) cup of white paint with every \(\tfrac{1}{6}\) cup of blue paint. How many cups of white paint should she mix with \(1\tfrac{3}{4}\) cups of blue paint?`,
    unit: "cups",
    answer: "7",
    explanation: md`White per cup of blue: \(\tfrac23 \div \tfrac16 = \tfrac23 \times 6 = 4\) cups. For \(1\tfrac34\) cups of blue: \(4 \times \tfrac74 = 7\) cups of white.`,
  },
  {
    id: "7.RP.1-18",
    standard: "NC.7.RP.1",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`Two friends go jogging.

- Ivan jogs \(1\tfrac{1}{2}\) miles in \(\tfrac{1}{4}\) hour.
- Rosa jogs \(2\tfrac{3}{4}\) miles in \(\tfrac{1}{2}\) hour.

Which statement is true?`,
    choices: [
      md`Ivan jogs \(\tfrac{1}{2}\) mile per hour faster than Rosa.`,
      md`Ivan jogs \(1\tfrac{1}{4}\) miles per hour faster than Rosa.`,
      md`Rosa jogs \(\tfrac{1}{2}\) mile per hour faster than Ivan.`,
      md`Rosa jogs \(1\tfrac{1}{4}\) miles per hour faster than Ivan.`,
    ],
    answer: "A",
    explanation: md`Ivan: \(1\tfrac12 \div \tfrac14 = 6\) miles per hour. Rosa: \(2\tfrac34 \div \tfrac12 = 5\tfrac12\) miles per hour. Ivan is faster by \(6 - 5\tfrac12 = \tfrac12\) mile per hour.`,
    distractorNotes: {
      B: md`\(1\tfrac14\) miles is the difference in their **distances**. Find each speed first.`,
      C: md`The difference is right, but the names are swapped. Ivan's speed is 6 miles per hour, and Rosa's is \(5\tfrac12\).`,
      D: md`This compares only the distances. Rosa went farther, but she also jogged for more time.`,
    },
  },
  {
    id: "7.RP.1-19",
    standard: "NC.7.RP.1",
    type: "numeric",
    calculator: false,
    difficulty: 3,
    prompt: md`Two pumps can fill a fish tank.

- Pump A fills \(\tfrac{1}{4}\) of the tank in \(\tfrac{1}{2}\) hour.
- Pump B fills \(\tfrac{1}{6}\) of the tank in \(\tfrac{2}{3}\) hour.

The tank is empty, and both pumps are turned on. How many hours will it take to fill the tank?`,
    unit: "hours",
    answer: "4/3",
    explanation: md`Find how much of the tank each pump fills per hour.

- Pump A: \(\tfrac14 \div \tfrac12 = \tfrac12\) tank per hour
- Pump B: \(\tfrac16 \div \tfrac23 = \tfrac16 \times \tfrac32 = \tfrac14\) tank per hour

Together they fill \(\tfrac12 + \tfrac14 = \tfrac34\) tank per hour. The time for 1 tank is \(1 \div \tfrac34 = \tfrac43 = 1\tfrac13\) hours.`,
  },
  {
    id: "7.RP.1-20",
    standard: "NC.7.RP.1",
    type: "mc",
    calculator: true,
    difficulty: 3,
    prompt: md`Mr. Cho is planting grass seed on a rectangular lawn.

- He uses \(\tfrac{3}{4}\) pound of seed for every \(4\tfrac{1}{2}\) square yards.
- The lawn is 14 yards long and 3 yards wide.
- The seed costs $3.80 per pound.

How much will the seed for the whole lawn cost?`,
    choices: [md`$47.29`, md`$35.47`, md`$26.60`, md`$21.53`],
    answer: "C",
    explanation: md`Each pound covers \(4\tfrac12 \div \tfrac34 = 6\) square yards. The lawn's area is \(14 \times 3 = 42\) square yards, so he needs \(42 \div 6 = 7\) pounds. The cost is \(7 \times 3.80 = 26.60\) dollars.`,
    distractorNotes: {
      A: md`This multiplies \(4\tfrac12 \times \tfrac34\) to find how much 1 pound covers. Divide square yards by pounds instead.`,
      B: md`This acts as if a full pound covers only \(4\tfrac12\) square yards. It takes just \(\tfrac34\) pound to cover that much.`,
      D: md`This uses the lawn's perimeter, 34 yards. Seed covers the **area**: \(14 \times 3 = 42\) square yards.`,
    },
  },
];

/** NC.7.RP.2: recognize and represent proportional relationships. */
const rp2: Problem[] = [
  {
    id: "7.RP.2-01",
    standard: "NC.7.RP.2",
    type: "numeric",
    calculator: false,
    difficulty: 1,
    prompt: md`The equation \(w = \tfrac{3}{5}t\) represents a proportional relationship between \(t\) and \(w\). What is the constant of proportionality?`,
    answer: "3/5",
    explanation: md`In an equation of the form \(y = kx\), the constant of proportionality is \(k\), the number multiplied by the variable. Here it is \(\tfrac35\).`,
  },
  {
    id: "7.RP.2-02",
    standard: "NC.7.RP.2",
    type: "mc",
    calculator: false,
    difficulty: 1,
    prompt: md`The table shows a proportional relationship.

| \(x\) | 3 | 5 | 8 |
|---|---|---|---|
| \(y\) | 12 | 20 | 32 |

What is the constant of proportionality, \(\tfrac{y}{x}\)?`,
    choices: [md`\(\tfrac{1}{4}\)`, md`4`, md`8`, md`9`],
    answer: "B",
    explanation: md`Divide \(y\) by \(x\) in any column: \(12 \div 3 = 4\), \(20 \div 5 = 4\), and \(32 \div 8 = 4\).`,
    distractorNotes: {
      A: md`This divides \(x\) by \(y\). The question asks for \(\tfrac{y}{x}\).`,
      C: md`This is how much \(y\) goes up from the first column to the second, \(20 - 12\). Divide \(y\) by \(x\) instead.`,
      D: md`This subtracts \(12 - 3\). The constant is a ratio, so divide.`,
    },
  },
  {
    id: "7.RP.2-03",
    standard: "NC.7.RP.2",
    type: "mc",
    calculator: false,
    difficulty: 1,
    prompt: md`Each row of the table gives different \(y\)-values for the same \(x\)-values.

| \(x\) | 2 | 4 | 6 |
|---|---|---|---|
| Row P | 5 | 7 | 9 |
| Row Q | 8 | 12 | 16 |
| Row R | 4 | 16 | 36 |
| Row S | 6 | 12 | 18 |

Which row shows \(y\)-values that are proportional to \(x\)?`,
    choices: [md`Row P`, md`Row Q`, md`Row R`, md`Row S`],
    answer: "D",
    explanation: md`In Row S, \(6 \div 2 = 3\), \(12 \div 4 = 3\), and \(18 \div 6 = 3\). The ratio is always 3. In every other row, the ratio changes.`,
    distractorNotes: {
      A: md`Here \(y\) is always 3 **more than** \(x\). Proportional means \(y\) is always the same number **times** \(x\).`,
      B: md`\(y\) goes up by 4 each time, but the ratios change: \(8 \div 2 = 4\) and \(12 \div 4 = 3\).`,
      C: md`Here \(x\) is multiplied by **itself**, so the ratio keeps changing: 2, then 4, then 6.`,
    },
  },
  {
    id: "7.RP.2-04",
    standard: "NC.7.RP.2",
    type: "mc",
    calculator: false,
    difficulty: 1,
    prompt: md`A bakery uses 3 eggs for each cake. Which equation represents the number of eggs, \(e\), needed for \(c\) cakes?`,
    choices: [md`\(e = 3c\)`, md`\(c = 3e\)`, md`\(e = c + 3\)`, md`\(c = e + 3\)`],
    answer: "A",
    explanation: md`Multiply the number of cakes by 3 to get the number of eggs: \(e = 3c\). Check with 2 cakes: \(3 \times 2 = 6\) eggs. ✓`,
    distractorNotes: {
      B: md`This swaps the variables. It says there are 3 cakes for each egg.`,
      C: md`This adds 3 eggs once. Every cake needs 3 eggs, so multiply.`,
      D: md`This says there are 3 more cakes than eggs. Every cake needs 3 eggs, so multiply \(c\) by 3.`,
    },
  },
  {
    id: "7.RP.2-05",
    standard: "NC.7.RP.2",
    type: "mc",
    calculator: false,
    difficulty: 1,
    prompt: md`The graph shows the number of gallons of milk that a dairy bottles over time.

${fig({
  kind: "plane",
  alt: "A graph with time in minutes on the x-axis and gallons of milk on the y-axis. A straight line starts at (0, 0) and goes through (5, 20).",
  x: [0, 6],
  y: [0, 24],
  step: [1, 4],
  xLabel: "Time (minutes)",
  yLabel: "Milk (gallons)",
  lines: [{ through: [[0, 0], [5, 20]], ray: true }],
  points: [{ at: [0, 0] }],
})}

What does the point \((0, 0)\) represent?`,
    choices: [
      md`The dairy bottles 1 gallon each minute.`,
      md`The dairy never bottles any milk.`,
      md`In 0 minutes, the dairy bottles 0 gallons.`,
      md`The dairy has 0 gallons of milk left.`,
    ],
    answer: "C",
    explanation: md`In the point \((x, y)\), \(x\) is the number of minutes and \(y\) is the number of gallons. So \((0, 0)\) means 0 gallons in 0 minutes.`,
    distractorNotes: {
      A: md`The rate is shown by the point where \(x = 1\), not by \((0, 0)\). Here that point is \((1, 4)\), so the rate is 4 gallons each minute.`,
      B: md`\((0, 0)\) tells only about the start, 0 minutes. The line shows more milk as time passes.`,
      D: md`\(y\) is the amount bottled so far, not the amount left.`,
    },
  },
  {
    id: "7.RP.2-06",
    standard: "NC.7.RP.2",
    type: "numeric",
    calculator: true,
    difficulty: 1,
    prompt: md`The equation \(c = 2.35f\) represents the cost, \(c\), in dollars, of \(f\) feet of rope. What is the cost, in dollars, of 12 feet of rope?`,
    unit: "dollars",
    answer: "28.2",
    explanation: md`Put 12 in for \(f\): \(c = 2.35 \times 12 = 28.20\). The rope costs $28.20.`,
  },
  {
    id: "7.RP.2-07",
    standard: "NC.7.RP.2",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`The distance a car travels, \(y\) miles, is proportional to the gas it uses, \(x\) gallons. The graph shows the relationship.

${fig({
  kind: "plane",
  alt: "A straight line that starts at (0, 0) and goes through (4, 112).",
  x: [0, 8],
  y: [0, 240],
  step: [1, 20],
  labelEvery: [1, 40],
  xLabel: "Gas (gallons)",
  yLabel: "Distance (miles)",
  lines: [{ through: [[0, 0], [4, 112]], ray: true }],
  points: [{ at: [4, 112], label: "(4, 112)", dir: "nw" }],
})}

Which point on the graph shows the unit rate in miles per gallon?`,
    choices: [md`\((1, 28)\)`, md`\((1, 112)\)`, md`\((4, 28)\)`, md`\((28, 1)\)`],
    answer: "A",
    explanation: md`The unit rate is \(112 \div 4 = 28\) miles per gallon. It is shown by the point where \(x\) is 1 gallon: \((1, 28)\).`,
    distractorNotes: {
      B: md`The car goes 112 miles on **4** gallons, not on 1 gallon.`,
      C: md`28 is the right rate, but it is the distance for 1 gallon, not for 4 gallons.`,
      D: md`This swaps the coordinates. \(x\) is gallons and \(y\) is miles, so 1 gallon goes first.`,
    },
  },
  {
    id: "7.RP.2-08",
    standard: "NC.7.RP.2",
    type: "mc",
    calculator: true,
    difficulty: 2,
    prompt: md`The table shows the weight of different amounts of water.

| Gallons | Weight (pounds) |
|---|---|
| 5 | 41.70 |
| 8 | 66.72 |

Which equation can be used to find the weight, \(w\), in pounds, of \(g\) gallons of water?`,
    choices: [md`\(w = 0.12g\)`, md`\(w = 5.21g\)`, md`\(w = 8.34g\)`, md`\(w = 13.34g\)`],
    answer: "C",
    explanation: md`Divide pounds by gallons: \(41.70 \div 5 = 8.34\). Check the other row: \(66.72 \div 8 = 8.34\). So \(w = 8.34g\).`,
    distractorNotes: {
      A: md`This divides gallons by pounds. To get the weight of 1 gallon, divide pounds by gallons.`,
      B: md`This divides 41.70 by 8. Use two numbers from the **same** row.`,
      D: md`This divides 66.72 by 5. Use two numbers from the **same** row.`,
    },
  },
  {
    id: "7.RP.2-09",
    standard: "NC.7.RP.2",
    type: "numeric",
    calculator: false,
    difficulty: 2,
    prompt: md`The table shows a proportional relationship.

| \(x\) | 6 | 10 | 15 |
|---|---|---|---|
| \(y\) | 9 | 15 | ? |

What is the missing value of \(y\)?`,
    answer: "22.5",
    explanation: md`The constant of proportionality is \(9 \div 6 = 1.5\). Check: \(15 \div 10 = 1.5\). So the missing value is \(1.5 \times 15 = 22.5\).`,
  },
  {
    id: "7.RP.2-10",
    standard: "NC.7.RP.2",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`The table shows the cost of playing games at an arcade.

| Games | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| Cost | $8 | $11 | $14 | $17 |

Is the cost proportional to the number of games?`,
    choices: [
      md`Yes, because the cost goes up by $3 for each game.`,
      md`Yes, because the cost goes up when the number of games goes up.`,
      md`No, because the cost doesn't go up by the same amount for each game.`,
      md`No, because the cost divided by the number of games isn't always the same.`,
    ],
    answer: "D",
    explanation: md`Check the ratios: \(8 \div 1 = 8\), but \(11 \div 2 = 5.5\). They are different, so the cost is not proportional. (The arcade charges $5 to get in plus $3 for each game.)`,
    distractorNotes: {
      A: md`The cost does go up by $3 each time, but that isn't enough. The **ratio** of cost to games has to stay the same.`,
      B: md`Many relationships go up together without being proportional. Check the ratios.`,
      C: md`The answer "no" is right, but the reason is wrong. The cost **does** go up by the same amount, $3.`,
    },
  },
  {
    id: "7.RP.2-11",
    standard: "NC.7.RP.2",
    type: "mc",
    calculator: true,
    difficulty: 2,
    prompt: md`Two machines fold napkins at steady rates.

- For Machine A, the equation \(n = 22.5m\) gives the number of napkins, \(n\), folded in \(m\) minutes.
- The table shows the number of napkins Machine B folds.

| Minutes | 4 | 6 |
|---|---|---|
| Napkins | 98 | 147 |

Which statement is true?`,
    choices: [
      md`Machine A folds 2 more napkins per minute than Machine B.`,
      md`Machine A folds 8 more napkins per minute than Machine B.`,
      md`Machine B folds 2 more napkins per minute than Machine A.`,
      md`Machine B folds 8 more napkins per minute than Machine A.`,
    ],
    answer: "C",
    explanation: md`Machine A folds 22.5 napkins per minute. Machine B folds \(98 \div 4 = 24.5\) napkins per minute. \(24.5 - 22.5 = 2\), so Machine B folds 2 more per minute.`,
    distractorNotes: {
      A: md`The difference is right, but the machines are swapped. Machine B's rate, 24.5, is the larger one.`,
      B: md`8 is the difference after 4 minutes (98 and 90), and the machines are swapped too.`,
      D: md`Machine B is 8 napkins ahead after **4 minutes** (98 and 90). Compare the rates for 1 minute.`,
    },
  },
  {
    id: "7.RP.2-12",
    standard: "NC.7.RP.2",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`During a storm, the depth of new snow, \(y\) inches, is proportional to the time, \(x\) hours, since the storm began. One point on the graph is labeled.

${fig({
  kind: "plane",
  alt: "A straight line that starts at (0, 0) and goes through (1, 2.5).",
  x: [0, 4],
  y: [0, 10],
  step: [1, 0.5],
  labelEvery: [1, 1],
  xLabel: "Time (hours)",
  yLabel: "New snow (inches)",
  lines: [{ through: [[0, 0], [1, 2.5]], ray: true }],
  points: [{ at: [1, 2.5], label: "(1, 2.5)", dir: "se" }],
})}

What does the labeled point mean?`,
    choices: [
      md`There were 2.5 inches of snow when the storm began.`,
      md`The snow falls at a rate of 2.5 inches per hour.`,
      md`The snow falls at a rate of 1 inch every 2.5 hours.`,
      md`The storm lasts for 2.5 hours.`,
    ],
    answer: "B",
    explanation: md`At \((1, 2.5)\), the time is 1 hour and the depth is 2.5 inches. When \(x\) is 1, \(y\) is the unit rate: 2.5 inches per hour.`,
    distractorNotes: {
      A: md`The storm began at \(x = 0\). A proportional relationship passes through \((0, 0)\), so there was no new snow then.`,
      C: md`This swaps the coordinates. \(x\) is hours and \(y\) is inches.`,
      D: md`2.5 is the \(y\)-value, so it is a number of inches, not hours.`,
    },
  },
  {
    id: "7.RP.2-13",
    standard: "NC.7.RP.2",
    type: "numeric",
    calculator: true,
    difficulty: 2,
    prompt: md`The graph shows the amount of fiber in different numbers of servings of a cereal.

${fig({
  kind: "plane",
  alt: "A graph with servings on the x-axis and grams of fiber on the y-axis. A straight line starts at (0, 0). A point is marked at (8, 30).",
  x: [0, 10],
  y: [0, 40],
  step: [1, 5],
  xLabel: "Servings",
  yLabel: "Fiber (grams)",
  lines: [{ through: [[0, 0], [8, 30]], ray: true }],
  points: [{ at: [8, 30] }],
})}

How many grams of fiber are in 1 serving?`,
    unit: "grams",
    answer: "3.75",
    explanation: md`The point \((8, 30)\) is on the line. It means 8 servings have 30 grams of fiber. Divide: \(30 \div 8 = 3.75\) grams per serving.`,
  },
  {
    id: "7.RP.2-14",
    standard: "NC.7.RP.2",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`It takes \(\tfrac{2}{3}\) cup of oats to make 4 granola bars. The number of bars, \(b\), is proportional to the number of cups of oats, \(c\). Which equation represents this relationship?`,
    choices: [md`\(b = \tfrac{1}{6}c\)`, md`\(b = \tfrac{8}{3}c\)`, md`\(b = 4c\)`, md`\(b = 6c\)`],
    answer: "D",
    explanation: md`Find the number of bars per cup: \(4 \div \tfrac23 = 4 \times \tfrac32 = 6\). So \(b = 6c\). Check: \(6 \times \tfrac23 = 4\). ✓`,
    distractorNotes: {
      A: md`This divides cups by bars. That is the cups of oats in 1 bar.`,
      B: md`This multiplies \(4 \times \tfrac23\). To find the bars for 1 cup, divide.`,
      C: md`4 bars come from \(\tfrac23\) cup, not from 1 cup.`,
    },
  },
  {
    id: "7.RP.2-15",
    standard: "NC.7.RP.2",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`The graph shows a proportional relationship.

${fig({
  kind: "plane",
  alt: "A straight line that starts at (0, 0) and keeps going. A point is marked at (6, 4).",
  x: [0, 7],
  y: [0, 5],
  lines: [{ through: [[0, 0], [6, 4]], ray: true }],
  points: [{ at: [0, 0] }, { at: [6, 4] }],
})}

The line keeps going past the edge of the grid. Which point is also on the line?`,
    choices: [md`\((12, 6)\)`, md`\((9, 6)\)`, md`\((8, 6)\)`, md`\((4, 6)\)`],
    answer: "B",
    explanation: md`The line passes through \((6, 4)\), so the constant of proportionality is \(\tfrac{y}{x} = \tfrac46 = \tfrac23\). For \((9, 6)\), \(\tfrac69 = \tfrac23\) too, so it is on the line.`,
    distractorNotes: {
      A: md`This doubles the \(x\)-value but only adds 2 to the \(y\)-value. Doubling both gives \((12, 8)\).`,
      C: md`This adds 2 to both coordinates. Adding doesn't keep the ratio the same: \(\tfrac68\) isn't equal to \(\tfrac46\).`,
      D: md`This swaps the coordinates of \((6, 4)\). Its ratio is \(\tfrac64\), not \(\tfrac46\).`,
    },
  },
  {
    id: "7.RP.2-16",
    standard: "NC.7.RP.2",
    type: "numeric",
    calculator: true,
    difficulty: 2,
    prompt: md`The equation \(d = 2.4h\) gives the distance, \(d\), in kilometers, that a barge travels in \(h\) hours. How many hours does it take the barge to travel 8.4 kilometers?`,
    unit: "hours",
    answer: "3.5",
    explanation: md`The distance is 8.4, so put it in for \(d\): \(8.4 = 2.4h\). Divide both sides by 2.4: \(h = 8.4 \div 2.4 = 3.5\) hours.`,
  },
  {
    id: "7.RP.2-17",
    standard: "NC.7.RP.2",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`Which graph shows a proportional relationship between \(x\) and \(y\) with a constant of proportionality of \(\tfrac{3}{4}\)?`,
    choices: [
      fig({ kind: "plane", small: true, x: [0, 10], y: [0, 10], alt: "A straight line through (0, 0) and (8, 6).", lines: [{ through: [[0, 0], [8, 6]], ray: true }], points: [{ at: [0, 0] }, { at: [8, 6] }] }),
      fig({ kind: "plane", small: true, x: [0, 10], y: [0, 10], alt: "A straight line through (0, 0) and (6, 8).", lines: [{ through: [[0, 0], [6, 8]], ray: true }], points: [{ at: [0, 0] }, { at: [6, 8] }] }),
      fig({ kind: "plane", small: true, x: [0, 10], y: [0, 10], alt: "A straight line from (0, 3) to (4, 0).", paths: [{ points: [[0, 3], [4, 0]] }], points: [{ at: [0, 3] }, { at: [4, 0] }] }),
      fig({ kind: "plane", small: true, x: [0, 10], y: [0, 10], alt: "A straight line through (0, 1) and (8, 7).", lines: [{ through: [[0, 1], [8, 7]], ray: true }], points: [{ at: [0, 1] }, { at: [8, 7] }] }),
    ],
    answer: "A",
    explanation: md`The line in graph A goes through \((0, 0)\) and \((8, 6)\), so it shows a proportional relationship. Its constant is \(\tfrac{y}{x} = \tfrac68 = \tfrac34\).`,
    distractorNotes: {
      B: md`This line goes through \((6, 8)\), so \(\tfrac{y}{x} = \tfrac86 = \tfrac43\). The constant is \(y\) divided by \(x\), not \(x\) divided by \(y\).`,
      C: md`This line crosses the axes at 3 and 4, but it doesn't pass through \((0, 0)\), so it isn't proportional.`,
      D: md`This line does go up \(\tfrac34\) for each 1 to the right, but it starts at \((0, 1)\). A proportional relationship has to pass through \((0, 0)\).`,
    },
  },
  {
    id: "7.RP.2-18",
    standard: "NC.7.RP.2",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`Which situation shows a proportional relationship?`,
    choices: [
      md`A climbing wall costs $20 to join plus $5 for each visit. Compare the total cost and the number of visits.`,
      md`A comic book has 18 pages. Compare the total number of pages and the number of copies printed.`,
      md`Nia is 4 years older than her brother. Compare Nia's age and her brother's age.`,
      md`A square has sides of equal length. Compare the area of the square and its side length.`,
    ],
    answer: "B",
    explanation: md`Each copy has 18 pages, so the total is always 18 times the number of copies. The ratio of pages to copies stays the same.`,
    distractorNotes: {
      A: md`The $20 fee breaks the pattern. One visit costs $25 in all, but two visits cost $30, not $50.`,
      C: md`This relationship adds 4. When the brother is 2, Nia is 6 (3 times his age). When he is 4, she is 8 (only 2 times).`,
      D: md`Doubling the side makes the area 4 times as big. A side of 1 gives an area of 1, and a side of 2 gives an area of 4.`,
    },
  },
  {
    id: "7.RP.2-19",
    standard: "NC.7.RP.2",
    type: "mc",
    calculator: true,
    difficulty: 3,
    prompt: md`The cost of pistachios, \(y\) dollars, is proportional to their weight, \(x\) pounds. The graph of the relationship passes through \((2.5, 21.25)\).

This week, the price of ***each pound*** is $1.50 lower. Which point is on the graph of this week's costs?`,
    choices: [md`\((4, 40)\)`, md`\((4, 34)\)`, md`\((4, 32.5)\)`, md`\((4, 28)\)`],
    answer: "D",
    explanation: md`The old price is \(21.25 \div 2.5 = 8.50\) dollars per pound. This week it is \(8.50 - 1.50 = 7\) dollars per pound, so \(y = 7x\). When \(x = 4\), \(y = 7 \times 4 = 28\).`,
    distractorNotes: {
      A: md`This raises the price by $1.50 per pound. This week's price is **lower**.`,
      B: md`This is the cost of 4 pounds at the old price, $8.50 per pound.`,
      C: md`This takes $1.50 off the **total** for 4 pounds. The price of every pound went down by $1.50.`,
    },
  },
  {
    id: "7.RP.2-20",
    standard: "NC.7.RP.2",
    type: "numeric",
    calculator: false,
    difficulty: 3,
    prompt: md`In a proportional relationship, \(y\) increases by 15 when \(x\) increases from 4 to 10. What is the value of \(y\) when \(x = 14\)?`,
    answer: "35",
    explanation: md`In \(y = kx\), \(y\) goes up by \(k\) each time \(x\) goes up by 1. Here \(x\) goes up by \(10 - 4 = 6\) and \(y\) goes up by 15, so \(k = 15 \div 6 = 2.5\). When \(x = 14\), \(y = 2.5 \times 14 = 35\).`,
  },
];

export const problems: Problem[] = [...rp1, ...rp2];
