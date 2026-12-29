import type { LessonCard } from "../../engine/types";
import { md } from "../helpers";
import { scatter, small, twoWay } from "./figures";
import { associationType, fitEquation, interpretModel, missingCount, percentOfGroup, predictWithModel } from "./generators";
import { counting, fitting, modeling, reading, relative } from "./lesson-questions";

/** ids(1, 4) gives "8.SP.1-04", and so on. */
const ids = (standard: 1 | 2 | 3 | 4, ...ns: number[]) => ns.map((n) => `8.SP.${standard}-${String(n).padStart(2, "0")}`);
const range = (from: number, to: number) => Array.from({ length: to - from + 1 }, (_, i) => from + i);

export const cards: LessonCard[] = [
  {
    id: "scatter-plots-and-association",
    title: "Scatter plots and association",
    body: md`
A **scatter plot** shows two measurements for each person or thing. Each point is one of them. This plot shows some students' heights and shoe sizes. The lowest point is a student who is 56 inches tall and wears size 4.

${scatter({ x: [54, 72], y: [0, 14], step: [2, 1], labelEvery: [2, 2], small: true, breakX: true, xLabel: "Height (inches)", yLabel: "Shoe size", points: [[56, 4], [58, 5], [60, 5], [62, 7], [64, 7], [66, 9], [68, 9], [70, 11]] })}

The zigzag means that the axis skips some numbers. Here, it skips from 0 to 54.

When two measurements are connected, they have an **association**. Look at the points from left to right:

**Positive linear:** the points go up, close to a straight line.

${small([[1, 1], [2, 3], [3, 3], [4, 5], [5, 5], [6, 7], [7, 7], [8, 9]])}

**Negative linear:** the points go down, close to a straight line.

${small([[1, 9], [2, 7], [3, 7], [4, 5], [5, 5], [6, 3], [7, 3], [8, 1]])}

**Nonlinear:** the points follow a curve.

${small([[1, 9], [2, 6], [3, 4], [4, 2], [5, 2], [6, 2], [7, 4], [8, 6], [9, 9]])}

**No association:** the points have no pattern.

${small([[1, 4], [2, 8], [3, 1], [4, 9], [5, 3], [6, 6], [7, 9], [8, 2], [9, 5]])}

An association is about the **overall** trend. The points don't have to be exactly on a line, and a pair of points can go the other way.

**Two more words to know**
- A **cluster** is a group of points that are close together.
- An **outlier** is a point that is far from the pattern of the others. The highest or lowest point isn't an outlier if it fits the pattern.

**Tip:** if the data are in a table, put the \(x\)-values in order before you look for a trend.
`,
    check: {
      type: "mc",
      prompt: md`People who live farther from their job tend to spend more time getting to work. What kind of association is there between the distance and the time?`,
      choices: [
        md`Positive, because both go up together`,
        md`Positive, because short trips are good`,
        md`Negative, because long trips are bad`,
        md`No association`,
      ],
      answer: "A",
      explanation: md`As the distance goes up, the time tends to go up too. When both go up together, the association is positive.`,
      distractorNotes: {
        B: md`"Positive" doesn't mean "good." It means that both quantities go up together.`,
        C: md`"Negative" doesn't mean "bad." It means that one quantity goes down as the other goes up.`,
        D: md`Knowing the distance helps you guess the time, so there is an association.`,
      },
    },
    practice: {
      questions: reading,
      generators: [associationType],
      quiz: ids(1, ...range(1, 20)),
    },
  },
  {
    id: "drawing-a-line-of-fit",
    title: "Lines of fit",
    body: md`
When the points on a scatter plot have a **linear** association, you can draw a **line of fit** to show the trend. If the points follow a curve or have no pattern, a line doesn't make sense.

A good line of fit:
- goes in the same direction as the points and is just as steep;
- is close to all of the points;
- has about half of the points above it and half below it.

It does **not** have to go through any of the points. If there is an outlier, follow the trend of the other points.

${scatter({ x: [0, 10], y: [0, 20], step: [1, 1], labelEvery: [1, 2], xLabel: "Hours of practice", yLabel: "Levels finished", points: [[1, 4], [2, 9], [3, 8], [4, 12], [5, 12], [6, 16], [7, 16], [8, 20]], line: [[0, 3], [8, 19]] })}

The closer the points are to the line, the better the line models the data.

**Finding the equation.** Write \(y = mx + b\), where \(m\) is the slope and \(b\) is the \(y\)-intercept.

1. The line above meets the \(y\)-axis at 3, so \(b = 3\).
2. It goes from (0, 3) to (8, 19), so \(m = \dfrac{19 - 3}{8 - 0} = \dfrac{16}{8} = 2\).
3. The equation is \(y = 2x + 3\).

If the line isn't drawn, imagine it. Where would it meet the \(y\)-axis? Does it go up or down, and how fast?

**If you know two points but not \(b\)**, find the slope first. Then put one of the points into \(y = mx + b\). For a line through (2, 11) and (6, 23), \(m = \dfrac{12}{4} = 3\). Then \(11 = 3(2) + b\), so \(b = 5\).

**How far off is a point?** Compare the real value with the line's value at the same \(x\). At 2 hours, the line gives \(2(2) + 3 = 7\) levels. The real point is (2, 9), so it's \(9 - 7 = 2\) levels above the line.

**Watch out:** if the \(y\)-axis has a zigzag, the numbers at the bottom don't start at 0.
`,
    check: {
      type: "mc",
      prompt: md`Which line fits the data ***best***?`,
      choices: [
        small([[1, 8], [2, 8], [3, 6], [4, 6], [5, 4], [6, 4], [7, 2]], [[0, 0], [9, 9]]),
        small([[1, 8], [2, 8], [3, 6], [4, 6], [5, 4], [6, 4], [7, 2]], [[0, 9.5], [9, 0.5]]),
        small([[1, 8], [2, 8], [3, 6], [4, 6], [5, 4], [6, 4], [7, 2]], [[0, 5.5], [9, 5.5]]),
        small([[1, 8], [2, 8], [3, 6], [4, 6], [5, 4], [6, 4], [7, 2]], [[0, 5], [5, 0]]),
      ],
      answer: "B",
      explanation: md`The points go down from left to right. The line in choice B goes down with them, stays close to all of the points, and has points on both sides.`,
      distractorNotes: {
        A: md`This line goes **up**, but the points go down.`,
        C: md`This line is flat, but the points go down.`,
        D: md`This line is just as steep as the trend, but all of the points are above it.`,
      },
    },
    practice: {
      questions: fitting,
      generators: [fitEquation],
      quiz: ids(2, ...range(1, 20)),
    },
  },
  {
    id: "using-a-linear-model",
    title: "Using a linear model",
    body: md`
The equation of a line of fit is a **linear model**. You can use it to make predictions.

> Data from a taco stand are modeled by \(y = 12x + 30\), where \(x\) is the number of hours the stand is open and \(y\) is the number of tacos sold.

**Predict \(y\).** How many tacos does the model predict for 5 hours?

\[y = 12(5) + 30 = 60 + 30 = 90\]

**Find \(x\).** How long would it take to sell 126 tacos? Now you know \(y\), so solve an equation:

\[\begin{aligned} 126 &= 12x + 30 \\ 96 &= 12x \\ 8 &= x \end{aligned}\]

**What does the slope mean?** The slope is the number multiplied by \(x\). It tells how much \(y\) changes, on average, each time \(x\) goes up by 1. The stand sells about **12 more tacos for each hour** it is open. A negative slope means that \(y\) goes **down**.

So for 3 more hours, the model predicts \(3 \times 12 = 36\) more tacos.

**What does the \(y\)-intercept mean?** It is the value of \(y\) when \(x = 0\). Here, about **30 tacos are sold at 0 hours**, maybe because people order before the stand opens.

**Be careful**
- The equation can be written in the other order. In \(y = 50 - 4x\), the slope is \(\ng 4\) and the \(y\)-intercept is 50.
- Sometimes the \(y\)-intercept has no real meaning. If \(x\) is a person's height, then \(x = 0\) can't happen.
- A model is most trustworthy inside the range of its data. Far outside it, the trend may not continue.
- A prediction isn't exact. If the stand really sold 97 tacos in 5 hours, that is \(97 - 90 = 7\) more than the model predicts.
`,
    check: {
      type: "mc",
      prompt: md`The equation \(y = 7x + 20\) models the number of seashells, \(y\), in a collection after \(x\) trips to the beach. What does the slope mean?`,
      choices: [
        md`There were about 7 shells before the first trip.`,
        md`There were about 20 shells before the first trip.`,
        md`Each trip adds about 7 shells.`,
        md`Each trip adds about 20 shells.`,
      ],
      answer: "C",
      explanation: md`The slope is 7, the number multiplied by \(x\). Each time \(x\) goes up by 1 trip, \(y\) goes up by about 7 shells.`,
      distractorNotes: {
        A: md`The number of shells before the first trip is the \(y\)-intercept, 20.`,
        B: md`This is the meaning of the \(y\)-intercept. The slope tells how \(y\) **changes**.`,
        D: md`20 is the \(y\)-intercept. The slope is the number multiplied by \(x\).`,
      },
    },
    practice: {
      questions: modeling,
      generators: [interpretModel, predictWithModel],
      quiz: ids(3, ...range(1, 20)),
    },
  },
  {
    id: "two-way-tables",
    title: "Two-way tables",
    body: md`
A scatter plot shows two **measurements**. A **two-way table** shows two **categories**, like a person's grade and favorite sport.

${twoWay(["6th grade", "7th grade"], ["Soccer", "Tennis"], [[22, 13], [18, 27]])}

- Each cell inside the table counts people who fit **both** its row and its column. 13 students are in 6th grade **and** like tennis best.
- Each row adds up to its total, and so does each column. There are 35 students in 6th grade, and 40 students like soccer best.
- The number in the corner is the **grand total**, everyone who was asked: 80.

**Finding a missing number.** Subtract what you know from the total. If the 27 were missing, you could use its row, \(45 - 18 = 27\), or its column, \(40 - 13 = 27\).

**Building a table from a description**

> A club has 60 members. 25 of them ski, 32 of them skate, and 10 do both. How many do neither?

1. Put in the totals first: 60 in all, 25 who ski, and 32 who skate.
2. "Both" goes in the cell where "Ski" and "Skate" meet: 10.
3. Subtract to fill in the rest.

${twoWay(["Ski", "Don't ski"], ["Skate", "Don't skate"], [[10, 15], [22, 13]])}

There are \(60 - 25 = 35\) members who don't ski, and \(32 - 10 = 22\) of them skate. So \(35 - 22 = 13\) do neither.

**Most common mistake:** putting a total inside the table. 25 members ski, but that includes the 10 who also skate, so 25 is a **total**.
`,
    check: {
      type: "numeric",
      prompt: md`The two-way table shows the drinks sold at a game. How many adults bought water?

${twoWay(["Adults", "Kids"], ["Water", "Lemonade"], [[34, 12], [16, 29]])}`,
      unit: "adults",
      answer: "34",
      explanation: md`Find the "Adults" row and the "Water" column. They meet at 34.`,
    },
    practice: {
      questions: counting,
      generators: [missingCount],
      quiz: ids(4, ...range(1, 5)),
    },
  },
  {
    id: "relative-frequency-in-two-way-tables",
    title: "Relative frequency",
    body: md`
A **relative frequency** is a part of a total, written as a fraction, a decimal, or a percent. In a two-way table, the big question is **which total?**

${twoWay(["Morning class", "Evening class"], ["Yoga", "Dance"], [[24, 16], [12, 48]])}

The same 24 people can give three different answers:

- **By row:** what percent of the ***morning*** people take yoga? Divide by the row total: \(\tfrac{24}{40} = 60\%\).
- **By column:** what percent of the ***yoga*** people come in the morning? Divide by the column total: \(\tfrac{24}{36} \approx 67\%\).
- **Overall:** what percent of ***all*** the people take yoga in the morning? Divide by the grand total: \(\tfrac{24}{100} = 24\%\).

**Tip:** look at the words right after "percent of the." They tell you which total goes on the bottom.

If you know the percent and the total, multiply to get the count. 20% of the 60 evening people is \(0.20 \times 60 = 12\) people.

**Is there an association?** Compare the percents for the two groups.

- Morning: \(\tfrac{24}{40} = 60\%\) take yoga.
- Evening: \(\tfrac{12}{60} = 20\%\) take yoga.

The percents are very different, so there **is** an association between the time of day and the class. Morning people are more likely to take yoga. The difference is \(60 - 20 = 40\) **percentage points**.

If the percents were the same, or almost the same, there would be **no association**.

**Watch out:** compare percents, not counts. A bigger group can have a bigger count even when its percent is smaller.
`,
    check: {
      type: "numeric",
      prompt: md`The two-way table shows the pets that some families adopted.

${twoWay(["Has a yard", "No yard"], ["Dog", "Cat"], [[30, 10], [15, 45]])}

What percent of the families that ***have a yard*** adopted a dog?`,
      unit: "percent",
      answer: "75",
      explanation: md`The question is about families with a yard, so divide by that row's total, 40: \(\tfrac{30}{40} = \tfrac34 = 75\%\).`,
    },
    practice: {
      questions: relative,
      generators: [percentOfGroup],
      quiz: ids(4, ...range(6, 20)),
    },
  },
];
