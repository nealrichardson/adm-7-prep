import type { LessonCard } from "../../engine/types";
import { fig } from "../../visuals/figure";
import { md } from "../helpers";
import { combinedSolids, coneVolume, cylinderVolume, missingDimension, sphereVolume } from "./generators";
import { combining, cones, cylinders, siloExample, spheres, workingBackward } from "./lesson-questions";

/** "8.G.9-01" and so on. */
const g9 = (...ns: number[]) => ns.map((n) => `8.G.9-${String(n).padStart(2, "0")}`);

export const cards: LessonCard[] = [
  {
    id: "cylinder-volume",
    title: "Cylinders: base area times height",
    body: md`
**Volume** is how much space is inside a solid. It is measured in **cubic** units.

A cylinder is a stack of equal circles. So its volume is the area of the circle times the height:

\[V = \pi r^2 h\]

${fig({ kind: "solid", shape: "cylinder", alt: "A cylinder with a diameter of 6 centimeters and a height of 20 centimeters.", r: 3, h: 20, labels: { diameter: "6 cm", h: "20 cm" } })}

1. Find the **radius**. Here 6 cm goes all the way across, so it's the diameter. The radius is half: \(6 \div 2 = 3\) cm.
2. Square the radius: \(3^2 = 3 \times 3 = 9\).
3. Multiply by the height: \(V = \pi (9)(20) = 180\pi\) cubic centimeters.

**Two ways to give the answer**
- **In terms of \(\pi\):** stop at \(180\pi\). This is exact.
- **Approximate:** multiply by 3.14, or use the \(\pi\) key on a calculator. \(180 \times 3.14 = 565.2\), or about 565 cubic centimeters.

The \(\pi\) key is a little more exact than 3.14, so the last digits can be different. Wait until the end to round.

**Using a volume.** Once you know the volume, you can multiply or divide to change units. If 1 cubic foot is 7.5 gallons, a 10-cubic-foot tank holds \(10 \times 7.5 = 75\) gallons.
`,
    check: {
      type: "mc",
      prompt: md`A cylinder has a radius of 3 inches and a height of 5 inches. What is the volume of the cylinder, in terms of \(\pi\)?`,
      choices: [md`\(15\pi\) cubic inches`, md`\(30\pi\) cubic inches`, md`\(45\pi\) cubic inches`, md`\(180\pi\) cubic inches`],
      answer: "C",
      explanation: md`\(V = \pi r^2 h = \pi (3^2)(5) = \pi (9)(5) = 45\pi\) cubic inches.`,
      distractorNotes: {
        A: md`This is \(3 \times 5\). Square the radius first.`,
        B: md`This uses \(3 \times 2\) for \(3^2\). Squaring means \(3 \times 3 = 9\).`,
        D: md`This uses 6 (twice the radius) in place of 3.`,
      },
    },
    practice: {
      questions: cylinders,
      generators: [cylinderVolume],
      quiz: g9(1, 2, 4, 5),
    },
  },
  {
    id: "cone-volume",
    title: "Cones: one third of a cylinder",
    body: md`
Take a cone and a cylinder with the **same radius** and the **same height**. Fill the cone with water and pour it into the cylinder. It takes exactly **3** cones to fill the cylinder. So a cone is one third of the cylinder:

\[V = \tfrac13 \pi r^2 h\]

${fig({ kind: "solid", shape: "cone", alt: "A cone with a radius of 7 inches, a height of 24 inches measured straight up from the center, and a slant height of 25 inches along the side.", r: 7, h: 24, labels: { r: "7 in.", h: "24 in.", slant: "25 in." } })}

- The **height** goes straight up from the center of the base to the tip: 24 in.
- The **slant height** runs along the side: 25 in. It is ***not*** in the volume formula.

\[V = \tfrac13 \pi (7^2)(24) = \tfrac13 \pi (1{,}176) = 392\pi \text{ cubic inches}\]

**Tip:** you can take the third of any one number. Here \(24 \div 3 = 8\), and \(49 \times 8 = 392\).

If you know the cylinder's volume, you don't need the formula. A cylinder that holds 60 cups matches a cone that holds \(60 \div 3 = 20\) cups.
`,
    check: {
      type: "numeric",
      prompt: md`A cylinder has a volume of 45 cubic feet. A cone has the same radius and the same height as the cylinder. What is the volume of the cone, in cubic feet?`,
      unit: "cubic feet",
      answer: "15",
      explanation: md`The cone is one third of the cylinder: \(45 \div 3 = 15\) cubic feet.`,
    },
    practice: {
      questions: cones,
      generators: [coneVolume],
      quiz: g9(6, 7, 8, 9, 10),
    },
  },
  {
    id: "sphere-volume",
    title: "Spheres: four thirds of pi r cubed",
    body: md`
A **sphere** is a ball. It has no separate height, so its volume uses only the radius:

\[V = \tfrac43 \pi r^3\]

The radius is **cubed**: \(r^3 = r \times r \times r\).

${fig({ kind: "solid", shape: "sphere", alt: "A sphere with a diameter of 30 centimeters.", r: 15, labels: { diameter: "30 cm" } })}

1. Find the radius: \(30 \div 2 = 15\) cm.
2. Cube it: \(15 \times 15 \times 15 = 3{,}375\).
3. Multiply by \(\tfrac43\): \(3{,}375 \div 3 = 1{,}125\), and \(1{,}125 \times 4 = 4{,}500\).

The volume is \(4{,}500\pi\) cubic centimeters.

**Half a sphere** (a *hemisphere*) is just what it sounds like. Find the whole sphere, then divide by 2: \(4{,}500\pi \div 2 = 2{,}250\pi\).

**How the three solids are related.** Suppose a cone and a sphere each fit exactly inside the same cylinder. The sphere touches the top, the bottom, and the side. Then:

| Solid | Share of the cylinder |
|---|---|
| Cone | \(\tfrac13\) |
| Sphere | \(\tfrac23\) |
| Cylinder | 1 whole |

So if that cylinder holds 60 cubic inches, the cone holds 20 and the sphere holds 40.
`,
    check: {
      type: "mc",
      prompt: md`A sphere has a radius of 3 meters. What is the volume of the sphere, in terms of \(\pi\)?`,
      choices: [md`\(12\pi\) cubic meters`, md`\(27\pi\) cubic meters`, md`\(36\pi\) cubic meters`, md`\(108\pi\) cubic meters`],
      answer: "C",
      explanation: md`\(V = \tfrac43 \pi r^3 = \tfrac43 \pi (3^3) = \tfrac43 \pi (27) = 36\pi\) cubic meters.`,
      distractorNotes: {
        A: md`This squares the radius. For a sphere, cube it: \(3 \times 3 \times 3 = 27\).`,
        B: md`This leaves out the \(\tfrac43\).`,
        D: md`This multiplies 27 by 4 but doesn't divide by 3.`,
      },
    },
    practice: {
      questions: spheres,
      generators: [sphereVolume],
      quiz: g9(11, 12, 13, 14),
    },
  },
  {
    id: "volume-missing-dimension",
    title: "Working backward from the volume",
    body: md`
Sometimes you know the volume and need the height or the radius. Write the formula, fill in what you know, and solve.

**Missing height.** A cylinder has a volume of \(63\pi\) cubic feet and a radius of 3 feet.

\[\pi (3^2) h = 63\pi\]

Divide both sides by \(\pi\): \(9h = 63\). So \(h = 7\) feet.

**Missing radius.** A cone has a volume of \(50\pi\) cubic inches and a height of 6 inches.

\[\tfrac13 \pi r^2 (6) = 50\pi\]

1. Divide both sides by \(\pi\): \(\tfrac13 r^2 (6) = 50\).
2. Multiply both sides by 3 to clear the \(\tfrac13\): \(6r^2 = 150\).
3. Divide by 6: \(r^2 = 25\).
4. What number times itself is 25? \(r = 5\) inches.

If the question asks for the **diameter**, double the radius: 10 inches.

**Sphere.** If \(\tfrac43 \pi r^3 = 36\pi\), divide by \(\pi\) and multiply by \(\tfrac34\): \(r^3 = 27\). Now find the number you **cube** to get 27. Since \(3 \times 3 \times 3 = 27\), \(r = 3\).

**No \(\pi\) in the volume?** Then \(\pi\) doesn't cancel. If a cylinder with a radius of 2 cm holds 100 cubic centimeters, then \(h = 100 \div (3.14 \times 4) = 100 \div 12.56\), or about 8.0 cm.
`,
    check: {
      type: "numeric",
      prompt: md`A cylinder has a volume of \(72\pi\) cubic inches and a radius of 3 inches. What is the height of the cylinder, in inches?`,
      unit: "inches",
      answer: "8",
      explanation: md`\(\pi (3^2) h = 72\pi\). Divide by \(\pi\): \(9h = 72\). So \(h = 8\) inches.`,
    },
    practice: {
      questions: workingBackward,
      generators: [missingDimension],
      quiz: g9(15, 16, 17, 18),
    },
  },
  {
    id: "combined-and-compared-solids",
    title: "Combining and comparing solids",
    body: md`
**Combined solids.** Split the shape into parts you know. **Add** parts that are joined. **Subtract** parts that are cut out or empty.

A tower is a cylinder with a cone on top. Here is the side view.

${siloExample}

The radius of both parts is \(6 \div 2 = 3\) feet.

- Cylinder: \(\pi (3^2)(8) = 72\pi\)
- Cone: \(\tfrac13 \pi (3^2)(4) = 12\pi\)
- Total: \(72\pi + 12\pi = 84\pi\) cubic feet

**Things packed in a can.** When balls just fit in a stack, the can has the same radius as a ball, and its height is all of the diameters added together. The empty space is the can minus the balls.

**Changing the size.** The height is used once in \(\pi r^2 h\), but the radius is **squared**.

| Change to a cylinder or cone | Volume is multiplied by |
|---|---|
| Height × 2 | 2 |
| Radius × 2 | \(2^2 = 4\) |
| Radius × 3 | \(3^2 = 9\) |

If two things change, multiply both effects. Double the radius **and** double the height: \(4 \times 2 = 8\) times the volume.
`,
    check: {
      type: "numeric",
      prompt: md`A toy is made of a cylinder with a cone on top. The cylinder and the cone have the same radius and the same height. The volume of the cylinder is 60 cubic centimeters. What is the volume of the whole toy, in cubic centimeters?`,
      unit: "cubic centimeters",
      answer: "80",
      explanation: md`The cone is one third of the cylinder: \(60 \div 3 = 20\). Add the parts: \(60 + 20 = 80\) cubic centimeters.`,
    },
    practice: {
      questions: combining,
      generators: [combinedSolids],
      quiz: g9(3, 19, 20),
    },
  },
];
