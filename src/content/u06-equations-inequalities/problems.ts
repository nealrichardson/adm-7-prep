import type { Problem } from "../../engine/types";
import { fig } from "../../visuals/figure";
import { md } from "../helpers";

/** NC.7.EE.4: write and solve two-step equations and inequalities. */
export const problems: Problem[] = [
  {
    id: "7.EE.4-01",
    standard: "NC.7.EE.4",
    type: "numeric",
    calculator: false,
    difficulty: 1,
    prompt: md`What is the value of \(x\) in the equation shown below?

\[5x - 7 = 28\]`,
    answer: "7",
    explanation: md`Add 7 to both sides: \(5x = 35\). Divide both sides by 5: \(x = 7\). Check: \(5(7) - 7 = 35 - 7 = 28\). ✓`,
  },
  {
    id: "7.EE.4-02",
    standard: "NC.7.EE.4",
    type: "mc",
    calculator: false,
    difficulty: 1,
    prompt: md`What is the value of \(x\) in the equation \(\ng 3(x + 4) = 18\)?`,
    choices: [md`\(\ng 10\)`, md`\(\ng 2\)`, md`2`, md`10`],
    answer: "A",
    explanation: md`Divide both sides by \(\ng 3\): \(x + 4 = \ng 6\). Subtract 4 from both sides: \(x = \ng 10\). Check: \(\ng 3(\ng 10 + 4) = \ng 3(\ng 6) = 18\). ✓`,
    distractorNotes: {
      B: md`After dividing, \(x + 4 = \ng 6\). Undo the +4 by **subtracting** 4, not adding it.`,
      C: md`This divides by 3 instead of \(\ng 3\). \(18 \div (\ng 3) = \ng 6\), not 6.`,
      D: md`This has two mistakes: it divides by 3 instead of \(\ng 3\), and then adds 4 instead of subtracting it.`,
    },
  },
  {
    id: "7.EE.4-03",
    standard: "NC.7.EE.4",
    type: "numeric",
    calculator: false,
    difficulty: 2,
    prompt: md`What is the value of \(x\) in the equation shown below?

\[\tfrac{2}{3}x + 5 = 1\]`,
    answer: "-6",
    explanation: md`Subtract 5 from both sides: \(\tfrac23 x = \ng 4\). To undo multiplying by \(\tfrac23\), multiply both sides by \(\tfrac32\): \(x = \ng 4 \cdot \tfrac32 = \ng 6\). Check: \(\tfrac23(\ng 6) + 5 = \ng 4 + 5 = 1\). ✓`,
  },
  {
    id: "7.EE.4-04",
    standard: "NC.7.EE.4",
    type: "mc",
    calculator: false,
    difficulty: 1,
    prompt: md`Which value of \(x\) is ***not*** a solution to the inequality \(3x + 4 \le 19\)?`,
    choices: [md`6`, md`5`, md`0`, md`\(\ng 6\)`],
    answer: "A",
    explanation: md`Substitute each value. When \(x = 6\), \(3(6) + 4 = 22\), and 22 is **not** less than or equal to 19. The other values give 19, 4, and \(\ng 14\), which all work.`,
    distractorNotes: {
      B: md`\(3(5) + 4 = 19\). The symbol \(\le\) means "less than **or equal to**," so 5 is a solution.`,
      C: md`\(3(0) + 4 = 4\), and 4 is less than 19. So 0 **is** a solution.`,
      D: md`\(3(\ng 6) + 4 = \ng 14\), and \(\ng 14\) is less than 19. So \(\ng 6\) **is** a solution.`,
    },
  },
  {
    id: "7.EE.4-05",
    standard: "NC.7.EE.4",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`Omar solved the equation \(\ng 2x + 9 = \ng 5\). His work is shown.

- Step 1: \(\ng 2x = \ng 14\)
- Step 2: \(x = \ng 7\)

Which statement is true?`,
    choices: [
      md`Omar solved the equation correctly.`,
      md`Omar made a mistake in Step 1. It should be \(\ng 2x = 4\).`,
      md`Omar made a mistake in Step 1. It should be \(\ng 2x = 14\).`,
      md`Omar made a mistake in Step 2. It should be \(x = 7\).`,
    ],
    answer: "D",
    explanation: md`Step 1 subtracts 9 from both sides: \(\ng 5 - 9 = \ng 14\), so it is correct. Step 2 divides by \(\ng 2\). A negative divided by a negative is positive: \(\ng 14 \div (\ng 2) = 7\). Check: \(\ng 2(7) + 9 = \ng 14 + 9 = \ng 5\). ✓`,
    distractorNotes: {
      A: md`Check \(x = \ng 7\): \(\ng 2(\ng 7) + 9 = 14 + 9 = 23\), not \(\ng 5\).`,
      B: md`This **adds** 9 to the right side. To undo +9, subtract 9 from both sides.`,
      C: md`\(\ng 5 - 9 = \ng 14\). Taking 9 away from a negative number makes it even lower.`,
    },
  },
  {
    id: "7.EE.4-06",
    standard: "NC.7.EE.4",
    type: "mc",
    calculator: false,
    difficulty: 1,
    prompt: md`Seven less than 4 times a number, \(n\), is 21. Which equation could be used to find the number?`,
    choices: [md`\(7 - 4n = 21\)`, md`\(4n - 7 = 21\)`, md`\(4(n - 7) = 21\)`, md`\(7n - 4 = 21\)`],
    answer: "B",
    explanation: md`"4 times a number" is \(4n\). "Seven less than" that means start with \(4n\) and take away 7: \(4n - 7 = 21\).`,
    distractorNotes: {
      A: md`"Seven less than \(4n\)" starts with \(4n\) and takes away 7. This does it in the wrong order.`,
      C: md`This takes 7 away from the number **before** multiplying. Only the number is multiplied by 4.`,
      D: md`This switches the 7 and the 4. The number is multiplied by 4.`,
    },
  },
  {
    id: "7.EE.4-07",
    standard: "NC.7.EE.4",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`Priya rented a karaoke room for a party.

- She paid $14 to reserve the room.
- She paid $9.50 for each hour she used the room.
- She paid a total of $52.
- Let \(h\) represent the number of hours.

Which equation can be used to find the number of hours Priya used the room?`,
    choices: [md`\(14h + 9.5 = 52\)`, md`\(9.5(h + 14) = 52\)`, md`\(9.5h + 14 = 52\)`, md`\(23.5h = 52\)`],
    answer: "C",
    explanation: md`The cost for \(h\) hours is \(9.5h\). The $14 is paid only once, so add it once: \(9.5h + 14 = 52\). (The solution is \(h = 4\) hours.)`,
    distractorNotes: {
      A: md`This switches the two amounts. The $9.50 is the cost for **each hour**, so it multiplies \(h\).`,
      B: md`This multiplies the 14 by 9.5 too. The $14 is a one-time cost.`,
      D: md`This charges the $14 again every hour. She pays it only once.`,
    },
  },
  {
    id: "7.EE.4-08",
    standard: "NC.7.EE.4",
    type: "numeric",
    calculator: false,
    difficulty: 2,
    prompt: md`A coach buys 6 uniforms. Each uniform is made up of one jersey and one $7 cap. The total cost of the uniforms is $138. What is the cost, in dollars, of one jersey?`,
    unit: "dollars",
    answer: "16",
    explanation: md`Let \(j\) be the cost of a jersey. One uniform costs \(j + 7\), so \(6(j + 7) = 138\). Divide by 6: \(j + 7 = 23\). Subtract 7: \(j = 16\). Check: \(6(16 + 7) = 6 \cdot 23 = 138\). ✓`,
  },
  {
    id: "7.EE.4-09",
    standard: "NC.7.EE.4",
    type: "mc",
    calculator: true,
    difficulty: 2,
    prompt: md`The perimeter of a rectangular rug is 41 feet. The length of the rug is 12.5 feet. What is the width of the rug?`,
    choices: [md`8 feet`, md`14.25 feet`, md`16 feet`, md`28.5 feet`],
    answer: "A",
    explanation: md`Let \(w\) be the width. The perimeter is \(2(w + 12.5) = 41\). Divide by 2: \(w + 12.5 = 20.5\). Subtract 12.5: \(w = 8\) feet. Check: \(2(8 + 12.5) = 41\). ✓`,
    distractorNotes: {
      B: md`This takes away only one length before dividing by 2. A rectangle has **two** lengths.`,
      C: md`16 feet is **both** widths together: \(41 - 25 = 16\). Divide by 2 to get one width.`,
      D: md`This is \(41 - 12.5\). The perimeter counts two lengths and two widths.`,
    },
  },
  {
    id: "7.EE.4-10",
    standard: "NC.7.EE.4",
    type: "numeric",
    calculator: false,
    difficulty: 2,
    prompt: md`A candle is 25 centimeters tall. When it is lit, it gets 1.5 centimeters shorter each hour. After how many hours will the candle be 13 centimeters tall?`,
    unit: "hours",
    answer: "8",
    explanation: md`Let \(h\) be the number of hours. The height is \(25 - 1.5h\), so \(25 - 1.5h = 13\). Subtract 25 from both sides: \(\ng 1.5h = \ng 12\). Divide by \(\ng 1.5\): \(h = 8\). Check: \(25 - 1.5(8) = 25 - 12 = 13\). ✓`,
  },
  {
    id: "7.EE.4-11",
    standard: "NC.7.EE.4",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`Mr. Lopez buys 6 tickets to a play and 6 snack boxes. Each snack box costs $2.75. He pays a total of $57. He uses the equation shown, where \(t\) is a number of dollars.

\[6(t + 2.75) = 57\]

The solution to the equation is \(t = 6.75\). What does the solution mean?`,
    choices: [
      md`All 6 tickets together cost $6.75.`,
      md`Each ticket costs $6.75.`,
      md`One ticket and one snack box together cost $6.75.`,
      md`Each ticket costs $6.75 more than a snack box.`,
    ],
    answer: "B",
    explanation: md`Inside the parentheses, \(t + 2.75\) is the cost of one ticket plus one snack box. So \(t\) is the cost of **one ticket**, $6.75. Check: \(6(6.75 + 2.75) = 6(9.50) = 57\). ✓`,
    distractorNotes: {
      A: md`The 6 outside the parentheses counts the tickets. All 6 tickets cost \(6 \cdot 6.75 = 40.50\) dollars.`,
      C: md`One ticket and one snack box together is \(t + 2.75\), or $9.50.`,
      D: md`In \(t + 2.75\), \(t\) is the whole price of a ticket, not the difference between two prices.`,
    },
  },
  {
    id: "7.EE.4-12",
    standard: "NC.7.EE.4",
    type: "mc",
    calculator: true,
    difficulty: 3,
    prompt: md`Leah builds two towers out of blocks. The heights of the towers add up to 75 inches. The taller tower is 4.5 inches taller than twice the height of the shorter tower. What is the height of the ***taller*** tower?`,
    choices: [md`23.5 inches`, md`39.75 inches`, md`47 inches`, md`51.5 inches`],
    answer: "D",
    explanation: md`Let \(s\) be the height of the shorter tower. The taller tower is \(2s + 4.5\). Together they make 75 inches: \(s + 2s + 4.5 = 75\), so \(3s + 4.5 = 75\). Subtract 4.5: \(3s = 70.5\). Divide by 3: \(s = 23.5\). The taller tower is \(2(23.5) + 4.5 = 51.5\) inches. Check: \(23.5 + 51.5 = 75\). ✓`,
    distractorNotes: {
      A: md`23.5 inches is the height of the **shorter** tower. Go back and see what the question asks for.`,
      B: md`This makes the taller tower only 4.5 inches taller than the shorter one. It is 4.5 inches taller than **twice** the shorter one.`,
      C: md`47 inches is twice the height of the shorter tower. The taller tower is 4.5 inches more than that.`,
    },
  },
  {
    id: "7.EE.4-13",
    standard: "NC.7.EE.4",
    type: "mc",
    calculator: false,
    difficulty: 1,
    prompt: md`Which inequality does the graph show?

${fig({ kind: "numberLine", alt: "An open circle at ⁻3 with an arrow to the left.", min: -8, max: 2, ranges: [{ to: -3, openTo: true }] })}`,
    choices: [md`\(x \ge \ng 3\)`, md`\(x > \ng 3\)`, md`\(x \le \ng 3\)`, md`\(x < \ng 3\)`],
    answer: "D",
    explanation: md`The arrow points left, toward smaller numbers, so \(x\) is **less than** \(\ng 3\). The circle is open, so \(\ng 3\) itself is not included. The inequality is \(x < \ng 3\).`,
    distractorNotes: {
      A: md`This graph has an arrow to the **right** and a **closed** circle.`,
      B: md`Greater than \(\ng 3\) means an arrow to the **right**.`,
      C: md`The symbol \(\le\) includes \(\ng 3\), so its graph has a **closed** circle.`,
    },
  },
  {
    id: "7.EE.4-14",
    standard: "NC.7.EE.4",
    type: "mc",
    calculator: false,
    difficulty: 1,
    prompt: md`Which choice is the solution to the inequality shown below?

\[\ng 4x + 3 < 23\]`,
    choices: [md`\(x > \ng 6.5\)`, md`\(x < \ng 5\)`, md`\(x > \ng 5\)`, md`\(x < 5\)`],
    answer: "C",
    explanation: md`Subtract 3 from both sides: \(\ng 4x < 20\). Divide both sides by \(\ng 4\) and flip the symbol: \(x > \ng 5\). Check with \(x = 0\): \(\ng 4(0) + 3 = 3\), and \(3 < 23\). ✓`,
    distractorNotes: {
      A: md`This adds 3 to 23. To undo +3, **subtract** 3 from both sides.`,
      B: md`When you divide both sides by a negative number, the symbol has to flip.`,
      D: md`This divides by 4 instead of \(\ng 4\).`,
    },
  },
  {
    id: "7.EE.4-15",
    standard: "NC.7.EE.4",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`Which graph shows the solution to \(2 - 3x \ge 14\)?`,
    choices: [
      fig({ kind: "numberLine", alt: "An open circle at ⁻4 with an arrow to the right.", min: -9, max: 1, ranges: [{ from: -4, openFrom: true }] }),
      fig({ kind: "numberLine", alt: "A closed circle at ⁻4 with an arrow to the right.", min: -9, max: 1, ranges: [{ from: -4 }] }),
      fig({ kind: "numberLine", alt: "A closed circle at ⁻4 with an arrow to the left.", min: -9, max: 1, ranges: [{ to: -4 }] }),
      fig({ kind: "numberLine", alt: "An open circle at ⁻4 with an arrow to the left.", min: -9, max: 1, ranges: [{ to: -4, openTo: true }] }),
    ],
    answer: "C",
    explanation: md`Subtract 2 from both sides: \(\ng 3x \ge 12\). Divide by \(\ng 3\) and flip the symbol: \(x \le \ng 4\). The symbol \(\le\) includes \(\ng 4\), so the circle is closed. Smaller numbers are to the left, so the arrow points left.`,
    distractorNotes: {
      A: md`This has two mistakes: the symbol has to flip when you divide by \(\ng 3\), and \(\ng 4\) is included in the solution.`,
      B: md`This is the graph of \(x \ge \ng 4\). The symbol has to flip when you divide by \(\ng 3\).`,
      D: md`The solution is \(x \le \ng 4\). "Or equal to" means \(\ng 4\) is included, so the circle is closed.`,
    },
  },
  {
    id: "7.EE.4-16",
    standard: "NC.7.EE.4",
    type: "numeric",
    calculator: false,
    difficulty: 2,
    prompt: md`What is the ***greatest*** integer that is a solution to the inequality \(7x - 5 < 30\)?`,
    answer: "4",
    explanation: md`Add 5 to both sides: \(7x < 35\). Divide by 7: \(x < 5\). The number 5 is not included, so the greatest integer that works is 4. Check: \(7(4) - 5 = 23\), and \(23 < 30\). ✓ But \(7(5) - 5 = 30\), and 30 is not less than 30.`,
  },
  {
    id: "7.EE.4-17",
    standard: "NC.7.EE.4",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`Sofia is raising money for a music program.

- She wants to raise at least $300.
- She has already raised $60.
- She will earn $8 for each tote bag she sells.
- Let \(t\) represent the number of tote bags.

Which inequality can be used to find the number of tote bags Sofia needs to sell?`,
    choices: [md`\(8t + 60 \le 300\)`, md`\(8t + 60 \ge 300\)`, md`\(60t + 8 \ge 300\)`, md`\(8(t + 60) \ge 300\)`],
    answer: "B",
    explanation: md`Selling \(t\) bags earns \(8t\) dollars. Add the $60 she already has: \(8t + 60\). "At least $300" means $300 or more, so \(8t + 60 \ge 300\).`,
    distractorNotes: {
      A: md`This says she raises $300 or **less**. "At least" means that much or more.`,
      C: md`This switches the 60 and the 8. She earns $8 for **each** bag, so 8 multiplies \(t\).`,
      D: md`This multiplies the $60 by 8 too. She already has the $60, so add it only once.`,
    },
  },
  {
    id: "7.EE.4-18",
    standard: "NC.7.EE.4",
    type: "numeric",
    calculator: true,
    difficulty: 2,
    prompt: md`An elevator can carry at most 1,500 pounds. A worker who weighs 180 pounds wants to ride with some boxes. Each box weighs 42.5 pounds. What is the ***greatest*** number of boxes the worker can take on one ride?`,
    unit: "boxes",
    answer: "31",
    explanation: md`Let \(b\) be the number of boxes: \(42.5b + 180 \le 1500\). Subtract 180: \(42.5b \le 1320\). Divide by 42.5: \(b \le 31.05\ldots\) The number of boxes must be whole, and 32 is too many, so the greatest number is 31. Check: 31 boxes and the worker weigh \(42.5(31) + 180 = 1497.5\) pounds. ✓`,
  },
  {
    id: "7.EE.4-19",
    standard: "NC.7.EE.4",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`A bag holds 90 cups of dog food. Kenji's dog eats 6 cups each day. The inequality shows when there will be fewer than 24 cups left in the bag, where \(d\) is the number of days.

\[90 - 6d < 24\]

When will there be fewer than 24 cups left?`,
    choices: [md`After more than 4 days`, md`Before 11 days have passed`, md`After more than 11 days`, md`After more than 19 days`],
    answer: "C",
    explanation: md`Subtract 90 from both sides: \(\ng 6d < \ng 66\). Divide by \(\ng 6\) and flip the symbol: \(d > 11\). It makes sense: the bag gets emptier as **more** days pass. After 11 days there are exactly 24 cups left, and after that there are fewer.`,
    distractorNotes: {
      A: md`This divides 24 by 6 and ignores the 90 cups in the full bag. After 4 days, there are still 66 cups left.`,
      B: md`This forgets to flip the symbol. In the first few days the bag is still nearly full.`,
      D: md`This adds 90 and 24. Subtract 90 from both sides: \(24 - 90 = \ng 66\).`,
    },
  },
  {
    id: "7.EE.4-20",
    standard: "NC.7.EE.4",
    type: "numeric",
    calculator: true,
    difficulty: 3,
    prompt: md`Mateo will bowl 4 games. His scores in the first 3 games are 112, 97, and 105. He wants the mean (average) of his 4 scores to be at least 110. What is the ***least*** score he can get in the last game to reach his goal?`,
    answer: "126",
    explanation: md`Let \(x\) be his last score. The first 3 scores add up to \(112 + 97 + 105 = 314\). The mean is the total divided by 4, so \(\dfrac{x + 314}{4} \ge 110\). Multiply both sides by 4: \(x + 314 \ge 440\). Subtract 314: \(x \ge 126\). The least score is 126. Check: \(440 \div 4 = 110\). ✓`,
  },
];
