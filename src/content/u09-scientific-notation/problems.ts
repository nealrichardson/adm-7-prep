import type { Problem } from "../../engine/types";
import { md } from "../helpers";

/** NC.8.EE.3: estimate and compare large and small quantities as a single digit times a power of 10. */
export const problems: Problem[] = [
  {
    id: "8.EE.3-01",
    standard: "NC.8.EE.3",
    type: "mc",
    calculator: false,
    difficulty: 1,
    prompt: md`A reservoir holds 40,000,000 gallons of water. Which expression represents the number of gallons in the reservoir?`,
    choices: [md`\(7 \times 10^4\)`, md`\(4 \times 10^6\)`, md`\(4 \times 10^7\)`, md`\(4 \times 10^8\)`],
    answer: "C",
    explanation: md`There are 7 zeros after the 4, so \(40{,}000{,}000 = 4 \times 10^7\).`,
    distractorNotes: {
      A: md`This switches the digit and the exponent. The 4 goes in front, and the number of zeros is the exponent.`,
      B: md`This is 4 **million**. The number is 40 million, so there are 7 zeros after the 4.`,
      D: md`This counts all 8 digits. Count only the 7 zeros after the 4.`,
    },
  },
  {
    id: "8.EE.3-02",
    standard: "NC.8.EE.3",
    type: "numeric",
    calculator: false,
    difficulty: 1,
    prompt: md`A website had \(9 \times 10^5\) visitors last year. What is this number of visitors written in standard form?`,
    unit: "visitors",
    answer: "900000",
    explanation: md`\(10^5 = 100{,}000\), so \(9 \times 10^5 = 900{,}000\). There are 5 zeros after the 9.`,
  },
  {
    id: "8.EE.3-03",
    standard: "NC.8.EE.3",
    type: "numeric",
    calculator: false,
    difficulty: 1,
    prompt: md`The number 0.00006 can be written as \(6 \times 10^n\). What is the value of \(n\)?`,
    answer: "-5",
    explanation: md`The 6 is 5 places after the decimal point, so \(0.00006 = 6 \times 10^{\ng 5}\). So \(n = \ng 5\).`,
  },
  {
    id: "8.EE.3-04",
    standard: "NC.8.EE.3",
    type: "mc",
    calculator: false,
    difficulty: 1,
    prompt: md`Which number is equal to \(3 \times 10^{\ng 4}\)?`,
    choices: [md`30,000`, md`0.0003`, md`0.00003`, md`⁻30,000`],
    answer: "B",
    explanation: md`The exponent is \(\ng 4\), so the 3 goes 4 places after the decimal point: 0.0003.`,
    distractorNotes: {
      A: md`This is \(3 \times 10^4\). A negative exponent makes a small number.`,
      C: md`This puts 4 zeros after the decimal point. The 3 itself should be in the 4th place.`,
      D: md`The negative sign is in the **exponent**. It makes the number small, not negative.`,
    },
  },
  {
    id: "8.EE.3-05",
    standard: "NC.8.EE.3",
    type: "mc",
    calculator: false,
    difficulty: 1,
    prompt: md`Which list is in order from least to greatest?`,
    choices: [
      md`\(2 \times 10^{\ng 4}\), \(5 \times 10^{\ng 7}\), \(8 \times 10^{\ng 4}\)`,
      md`\(2 \times 10^{\ng 4}\), \(8 \times 10^{\ng 4}\), \(5 \times 10^{\ng 7}\)`,
      md`\(8 \times 10^{\ng 4}\), \(2 \times 10^{\ng 4}\), \(5 \times 10^{\ng 7}\)`,
      md`\(5 \times 10^{\ng 7}\), \(2 \times 10^{\ng 4}\), \(8 \times 10^{\ng 4}\)`,
    ],
    answer: "D",
    explanation: md`Compare the exponents first. \(\ng 7\) is less than \(\ng 4\), so \(5 \times 10^{\ng 7}\) is the least. The other two exponents match, so compare the digits: 2 is less than 8.`,
    distractorNotes: {
      A: md`This uses only the digits 2, 5, and 8. Compare the exponents first.`,
      B: md`This treats \(\ng 7\) as greater than \(\ng 4\). But \(5 \times 10^{\ng 7} = 0.0000005\) is the smallest number.`,
      C: md`This list goes from **greatest** to **least**.`,
    },
  },
  {
    id: "8.EE.3-06",
    standard: "NC.8.EE.3",
    type: "numeric",
    calculator: false,
    difficulty: 1,
    prompt: md`Company A made \(8 \times 10^6\) pencils last year. Company B made \(2 \times 10^4\) pencils last year. How many times as many pencils did Company A make as Company B?`,
    answer: "400",
    explanation: md`Divide the digits: \(8 \div 2 = 4\). Subtract the exponents: \(6 - 4 = 2\). So Company A made \(4 \times 10^2 = 400\) times as many pencils.`,
  },
  {
    id: "8.EE.3-07",
    standard: "NC.8.EE.3",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`The average distance from Earth to the Moon is about 384,400 kilometers. Which is the ***best*** estimate of this distance?`,
    choices: [
      md`\(4 \times 10^6\) kilometers`,
      md`\(4 \times 10^5\) kilometers`,
      md`\(3 \times 10^5\) kilometers`,
      md`\(4 \times 10^4\) kilometers`,
    ],
    answer: "B",
    explanation: md`The next digit after the 3 is 8, so round up: 384,400 is about 400,000. There are 5 zeros after the 4, so the estimate is \(4 \times 10^5\) kilometers.`,
    distractorNotes: {
      A: md`This counts all 6 digits. Count only the 5 digits after the first one.`,
      C: md`The next digit is 8, so the 3 rounds **up** to 4.`,
      D: md`This is only 40,000. The rounded number is 400,000, which has 5 zeros.`,
    },
  },
  {
    id: "8.EE.3-08",
    standard: "NC.8.EE.3",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`A tiny drop of water from a spray bottle has a mass of 0.0000318 gram. Which is the ***best*** estimate of the mass of the drop?`,
    choices: [
      md`\(3 \times 10^{\ng 5}\) gram`,
      md`\(4 \times 10^{\ng 5}\) gram`,
      md`\(3 \times 10^{\ng 4}\) gram`,
      md`\(3 \times 10^5\) grams`,
    ],
    answer: "A",
    explanation: md`The next digit after the 3 is 1, so the 3 stays: 0.0000318 is about 0.00003. The 3 is 5 places after the decimal point, so the estimate is \(3 \times 10^{\ng 5}\) gram.`,
    distractorNotes: {
      B: md`The next digit is 1, which is less than 5. The 3 doesn't round up.`,
      C: md`This counts the 4 zeros after the decimal point. The 3 is in the **5th** place.`,
      D: md`This is 300,000 grams, much too heavy for a drop. A small number needs a negative exponent.`,
    },
  },
  {
    id: "8.EE.3-09",
    standard: "NC.8.EE.3",
    type: "numeric",
    calculator: false,
    difficulty: 2,
    prompt: md`People have played an online puzzle 968,000,000 times. The ***best*** estimate of this number, written as a single digit times a power of 10, is \(1 \times 10^n\). What is the value of \(n\)?`,
    answer: "9",
    explanation: md`The next digit after the 9 is 6, so round up. 968,000,000 is about 1,000,000,000, which has 9 zeros. So the estimate is \(1 \times 10^9\), and \(n = 9\).`,
  },
  {
    id: "8.EE.3-10",
    standard: "NC.8.EE.3",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`The whale tank at an aquarium holds \(2 \times 10^6\) liters of water, which is 4 times as much as the seal tank holds. How much water does the seal tank hold?`,
    choices: [
      md`\(5 \times 10^7\) liters`,
      md`\(8 \times 10^6\) liters`,
      md`\(5 \times 10^6\) liters`,
      md`\(5 \times 10^5\) liters`,
    ],
    answer: "D",
    explanation: md`The seal tank holds less, so divide by 4: \(2{,}000{,}000 \div 4 = 500{,}000\), which is \(5 \times 10^5\) liters. Check: \(4 \times 500{,}000 = 2{,}000{,}000\). ✓`,
    distractorNotes: {
      A: md`\(2 \div 4 = 0.5\). To change 0.5 to 5, the exponent goes **down** by 1, not up.`,
      B: md`This **multiplies** by 4. The whale tank holds more, so divide to find the seal tank.`,
      C: md`\(2 \div 4\) is 0.5, not 5. \(0.5 \times 10^6\) is 500,000.`,
    },
  },
  {
    id: "8.EE.3-11",
    standard: "NC.8.EE.3",
    type: "numeric",
    calculator: false,
    difficulty: 2,
    prompt: md`Two objects are measured under a microscope.

- A red blood cell is about \(8 \times 10^{\ng 6}\) meter wide.
- A large virus is about \(2 \times 10^{\ng 7}\) meter wide.

About how many times as wide is the red blood cell as the virus?`,
    answer: "40",
    explanation: md`Divide the digits: \(8 \div 2 = 4\). Subtract the exponents: \(\ng 6 - (\ng 7) = \ng 6 + 7 = 1\). So the cell is about \(4 \times 10^1 = 40\) times as wide.`,
  },
  {
    id: "8.EE.3-12",
    standard: "NC.8.EE.3",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`The table shows the ***approximate*** speeds of light and sound.

| | Speed (meters per second) |
|---|---|
| Light | \(3 \times 10^8\) |
| Sound in air | \(3 \times 10^2\) |

About how many times as fast as sound does light travel?`,
    choices: [md`10,000 times`, md`1,000,000 times`, md`3,000,000 times`, md`10,000,000,000 times`],
    answer: "B",
    explanation: md`Divide the digits: \(3 \div 3 = 1\). Subtract the exponents: \(8 - 2 = 6\). So light is about \(1 \times 10^6 = 1{,}000{,}000\) times as fast.`,
    distractorNotes: {
      A: md`This divides the exponents: \(8 \div 2 = 4\). To divide powers of 10, **subtract** the exponents.`,
      C: md`This forgets to divide the digits: \(3 \div 3 = 1\), not 3.`,
      D: md`This **adds** the exponents. To divide powers of 10, subtract them: \(8 - 2 = 6\).`,
    },
  },
  {
    id: "8.EE.3-13",
    standard: "NC.8.EE.3",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`Imani says that 0.0008 is equal to \(8 \times 10^{\ng 3}\) because there are 3 zeros after the decimal point. Which statement is true?`,
    choices: [
      md`Imani is correct.`,
      md`Imani is not correct. The number is equal to \(8 \times 10^4\).`,
      md`Imani is not correct. The number is equal to \(8 \times 10^{\ng 4}\).`,
      md`Imani is not correct. The number is equal to \(8 \times 10^{\ng 5}\).`,
    ],
    answer: "C",
    explanation: md`The 8 is in the 4th place after the decimal point, so \(0.0008 = 8 \times 10^{\ng 4}\). Imani counted the zeros but not the place where the 8 is. Her number, \(8 \times 10^{\ng 3}\), is 0.008.`,
    distractorNotes: {
      A: md`\(8 \times 10^{\ng 3}\) is 0.008, which has only 2 zeros after the decimal point.`,
      B: md`\(8 \times 10^4\) is 80,000. A small number needs a negative exponent.`,
      D: md`This counts all 5 digits, even the 0 in front of the decimal point. Count only the places after it.`,
    },
  },
  {
    id: "8.EE.3-14",
    standard: "NC.8.EE.3",
    type: "numeric",
    calculator: false,
    difficulty: 2,
    prompt: md`A factory makes \(5 \times 10^6\) paper clips in one day. The factory packs the paper clips in boxes of 1,000. How many boxes does the factory fill in one day?`,
    unit: "boxes",
    answer: "5000",
    explanation: md`\(5 \times 10^6 = 5{,}000{,}000\). Then \(5{,}000{,}000 \div 1{,}000 = 5{,}000\) boxes.`,
  },
  {
    id: "8.EE.3-15",
    standard: "NC.8.EE.3",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`Which expression is ***not*** equal to 3,000,000?`,
    choices: [md`\(3{,}000 \times 10^4\)`, md`\(300 \times 10^4\)`, md`\(30 \times 10^5\)`, md`\(3 \times 10^6\)`],
    answer: "A",
    explanation: md`Write each one in standard form. \(3{,}000 \times 10^4 = 30{,}000{,}000\), which is 30 million. The other three all equal 3,000,000.`,
    distractorNotes: {
      B: md`\(300 \times 10{,}000 = 3{,}000{,}000\), so this one **is** equal.`,
      C: md`\(30 \times 100{,}000 = 3{,}000{,}000\), so this one **is** equal.`,
      D: md`\(3 \times 1{,}000{,}000 = 3{,}000{,}000\), so this one **is** equal.`,
    },
  },
  {
    id: "8.EE.3-16",
    standard: "NC.8.EE.3",
    type: "mc",
    calculator: false,
    difficulty: 2,
    prompt: md`The table shows the number of times four apps were downloaded.

| App | Downloads |
|---|---|
| Bird Spotter | \(6 \times 10^6\) |
| Kite Maker | 30,000,000 |
| Moon Map | \(2 \times 10^5\) |
| Star Quiz | 900,000 |

Which statement is true?`,
    choices: [
      md`Kite Maker has 5 times as many downloads as Bird Spotter.`,
      md`Bird Spotter has 3 times as many downloads as Moon Map.`,
      md`Moon Map has more downloads than Star Quiz.`,
      md`Star Quiz has more downloads than Bird Spotter.`,
    ],
    answer: "A",
    explanation: md`Write every number the same way: \(6 \times 10^6\), \(3 \times 10^7\), \(2 \times 10^5\), and \(9 \times 10^5\). Kite Maker compared to Bird Spotter is \(30{,}000{,}000 \div 6{,}000{,}000 = 5\) times as many.`,
    distractorNotes: {
      B: md`This divides only the digits, \(6 \div 2\). With the powers of 10, it's \(3 \times 10^1 = 30\) times as many.`,
      C: md`Moon Map has \(2 \times 10^5 = 200{,}000\) downloads, which is less than 900,000.`,
      D: md`This compares the 9 and the 6. But 900,000 is less than \(6 \times 10^6 = 6{,}000{,}000\).`,
    },
  },
  {
    id: "8.EE.3-17",
    standard: "NC.8.EE.3",
    type: "numeric",
    calculator: true,
    difficulty: 2,
    prompt: md`A city library system has 7,120,000 books. A school library has 7,960 books. Estimate each number as a single digit times a power of 10. Based on your estimates, about how many times as many books does the city library system have as the school library?`,
    answer: "875",
    explanation: md`7,120,000 is about \(7 \times 10^6\), and 7,960 is about \(8 \times 10^3\). Divide the digits: \(7 \div 8 = 0.875\). Subtract the exponents: \(6 - 3 = 3\). So the city has about \(0.875 \times 10^3 = 875\) times as many books.`,
  },
  {
    id: "8.EE.3-18",
    standard: "NC.8.EE.3",
    type: "numeric",
    calculator: false,
    difficulty: 2,
    prompt: md`One sheet of paper is \(1 \times 10^{\ng 4}\) meter thick. What is the height, in meters, of a stack of 1,000 sheets of this paper?`,
    unit: "meters",
    answer: "0.1",
    explanation: md`\(1 \times 10^{\ng 4} = 0.0001\). Then \(0.0001 \times 1{,}000 = 0.1\) meter.`,
  },
  {
    id: "8.EE.3-19",
    standard: "NC.8.EE.3",
    type: "numeric",
    calculator: true,
    difficulty: 3,
    prompt: md`Three farms grow blueberries.

- Farm A grew \(9 \times 10^4\) pounds of blueberries.
- Farm A grew 36 times as many pounds as Farm B.
- Farm C grew \(8 \times 10^6\) pounds of blueberries.

How many times as many pounds of blueberries did Farm C grow as Farm B?`,
    answer: "3200",
    explanation: md`Find Farm B first: \(90{,}000 \div 36 = 2{,}500\) pounds. Then compare Farm C to Farm B: \(8 \times 10^6 = 8{,}000{,}000\), and \(8{,}000{,}000 \div 2{,}500 = 3{,}200\). So Farm C grew 3,200 times as many pounds.`,
  },
  {
    id: "8.EE.3-20",
    standard: "NC.8.EE.3",
    type: "mc",
    calculator: true,
    difficulty: 3,
    prompt: md`A person's heart beats about 100,000 times each day. Which is the ***best*** estimate of the number of times the person's heart beats in 80 years? (Use 1 year = 365 days.)`,
    choices: [
      md`\(3 \times 10^{10}\) times`,
      md`\(3 \times 10^9\) times`,
      md`\(4 \times 10^7\) times`,
      md`\(8 \times 10^6\) times`,
    ],
    answer: "B",
    explanation: md`Find the number of days: \(80 \times 365 = 29{,}200\). Then find the number of beats: \(29{,}200 \times 100{,}000 = 2{,}920{,}000{,}000\). The next digit after the 2 is 9, so round up to 3,000,000,000, which is \(3 \times 10^9\).`,
    distractorNotes: {
      A: md`This counts all 10 digits of 2,920,000,000. Count only the 9 digits after the first one.`,
      C: md`This is the number of beats in only **1** year: \(365 \times 100{,}000 = 36{,}500{,}000\).`,
      D: md`This multiplies 100,000 by 80. But 100,000 is the number of beats each **day**, so change 80 years to days first.`,
    },
  },
];
