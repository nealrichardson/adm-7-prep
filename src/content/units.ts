import type { StandardCode, UnitContent } from "../engine/types";
import { unit01 } from "./u01-rational-numbers";
import { unit02 } from "./u02-ratios-proportions";
import { unit03 } from "./u03-percents";
import { unit04 } from "./u04-linear-expressions";
import { unit05 } from "./u05-multi-step-rational";
import { unit06 } from "./u06-equations-inequalities";
import { unit07 } from "./u07-exponents";
import { unit08 } from "./u08-roots-irrationals";
import { unit09 } from "./u09-scientific-notation";
import { unit10 } from "./u10-scientific-notation-operations";
import { unit11 } from "./u11-linear-equations";
import { unit12 } from "./u12-scale-drawings";
import { unit13 } from "./u13-building-triangles";
import { unit14 } from "./u14-angle-relationships";
import { unit15 } from "./u15-circles";
import { unit16 } from "./u16-area-volume";
import { unit17 } from "./u17-sampling";
import { unit18 } from "./u18-comparing-populations";
import { unit19 } from "./u19-probability";
import { unit20 } from "./u20-probability-models";
import { unit21 } from "./u21-compound-events";
import { unit22 } from "./u22-rigid-transformations";
import { unit23 } from "./u23-dilations-similarity";
import { unit24 } from "./u24-pythagorean";
import { unit25 } from "./u25-round-volumes";
import { unit26 } from "./u26-functions";
import { unit27 } from "./u27-linear-functions";
import { unit28 } from "./u28-modeling";
import { unit29 } from "./u29-systems";
import { unit30 } from "./u30-bivariate-data";

export type PartId = "A" | "B" | "C" | "D" | "E" | "F" | "G" | "H";

export type UnitMeta = {
  id: number;
  part: PartId;
  title: string;
  /** A few words that fit beside the unit's place on the map. */
  mapTitle: string;
  standards: StandardCode[];
  /** Review units cover grade-7 standards Advanced Math 6 has probably taught (offer "Test out"). */
  reviewUnit?: boolean;
};

export const PARTS: Record<PartId, string> = {
  A: "Number & ratio review",
  B: "Expressions & equations",
  C: "Numbers & exponents",
  D: "Geometry (grade 7)",
  E: "Statistics & probability (grade 7)",
  F: "Geometry (grade 8)",
  G: "Functions & systems",
  H: "Bivariate data",
};

/** All 30 units in teaching order (see plans/IMPLEMENTATION_PLAN.md). */
export const UNIT_META: UnitMeta[] = [
  { id: 1, part: "A", title: "Operations with rational numbers", mapTitle: "Rational numbers", standards: ["NC.7.NS.1", "NC.7.NS.2", "NC.7.NS.3"], reviewUnit: true },
  { id: 2, part: "A", title: "Ratios, unit rates & proportional relationships", mapTitle: "Ratios & unit rates", standards: ["NC.7.RP.1", "NC.7.RP.2"], reviewUnit: true },
  { id: 3, part: "A", title: "Percents & multi-step ratio problems", mapTitle: "Percents", standards: ["NC.7.RP.3"], reviewUnit: true },
  { id: 4, part: "B", title: "Linear expressions", mapTitle: "Linear expressions", standards: ["NC.7.EE.1", "NC.7.EE.2"] },
  { id: 5, part: "B", title: "Multi-step problems with rational numbers", mapTitle: "Multi-step problems", standards: ["NC.7.EE.3"] },
  { id: 6, part: "B", title: "Writing & solving equations and inequalities", mapTitle: "Equations & inequalities", standards: ["NC.7.EE.4"] },
  { id: 7, part: "C", title: "Integer exponent rules", mapTitle: "Exponent rules", standards: ["NC.8.EE.1"] },
  { id: 8, part: "C", title: "Roots & irrational numbers", mapTitle: "Roots & irrationals", standards: ["NC.8.EE.2", "NC.8.NS.1", "NC.8.NS.2"] },
  { id: 9, part: "C", title: "Scientific notation: estimating & comparing", mapTitle: "Scientific notation", standards: ["NC.8.EE.3"] },
  { id: 10, part: "C", title: "Scientific notation: operations", mapTitle: "Scientific notation math", standards: ["NC.8.EE.4"] },
  { id: 11, part: "C", title: "Solving linear equations & inequalities", mapTitle: "Linear equations", standards: ["NC.8.EE.7"] },
  { id: 12, part: "D", title: "Scale drawings", mapTitle: "Scale drawings", standards: ["NC.7.G.1"] },
  { id: 13, part: "D", title: "Building triangles", mapTitle: "Building triangles", standards: ["NC.7.G.2"] },
  { id: 14, part: "D", title: "Angle relationships", mapTitle: "Angle relationships", standards: ["NC.7.G.5"] },
  { id: 15, part: "D", title: "Circles: circumference & area", mapTitle: "Circles", standards: ["NC.7.G.4"], reviewUnit: true },
  { id: 16, part: "D", title: "Area, surface area & volume", mapTitle: "Area & volume", standards: ["NC.7.G.6"] },
  { id: 17, part: "E", title: "Sampling & inference", mapTitle: "Sampling", standards: ["NC.7.SP.1", "NC.7.SP.2"] },
  { id: 18, part: "E", title: "Comparing populations", mapTitle: "Comparing groups", standards: ["NC.7.SP.3", "NC.7.SP.4"] },
  { id: 19, part: "E", title: "Probability & relative frequency", mapTitle: "Probability", standards: ["NC.7.SP.5", "NC.7.SP.6"] },
  { id: 20, part: "E", title: "Probability models", mapTitle: "Probability models", standards: ["NC.7.SP.7"] },
  { id: 21, part: "E", title: "Compound events", mapTitle: "Compound events", standards: ["NC.7.SP.8"] },
  { id: 22, part: "F", title: "Rigid transformations & congruence", mapTitle: "Slides, flips & turns", standards: ["NC.8.G.2", "NC.8.G.3"] },
  { id: 23, part: "F", title: "Dilations & similarity", mapTitle: "Dilations & similarity", standards: ["NC.8.G.3", "NC.8.G.4"] },
  { id: 24, part: "F", title: "The Pythagorean theorem", mapTitle: "Pythagorean theorem", standards: ["NC.8.G.6", "NC.8.G.7", "NC.8.G.8"] },
  { id: 25, part: "F", title: "Volume of cylinders, cones & spheres", mapTitle: "Cylinders & spheres", standards: ["NC.8.G.9"] },
  { id: 26, part: "G", title: "What is a function?", mapTitle: "What is a function?", standards: ["NC.8.F.1"] },
  { id: 27, part: "G", title: "Linear functions in tables, graphs & equations", mapTitle: "Linear functions", standards: ["NC.8.F.2", "NC.8.F.3"] },
  { id: 28, part: "G", title: "Modeling with linear functions", mapTitle: "Linear models", standards: ["NC.8.F.4", "NC.8.F.5"] },
  { id: 29, part: "G", title: "Systems of equations by graphing", mapTitle: "Systems of equations", standards: ["NC.8.EE.8"] },
  { id: 30, part: "H", title: "Scatter plots, lines of fit & two-way tables", mapTitle: "Scatter plots", standards: ["NC.8.SP.1", "NC.8.SP.2", "NC.8.SP.3", "NC.8.SP.4"] },
];

/** Units that have content written. Add new units here as they are authored. */
export const UNIT_CONTENT: Partial<Record<number, UnitContent>> = {
  1: unit01,
  2: unit02,
  3: unit03,
  4: unit04,
  5: unit05,
  6: unit06,
  7: unit07,
  8: unit08,
  9: unit09,
  10: unit10,
  11: unit11,
  12: unit12,
  13: unit13,
  14: unit14,
  15: unit15,
  16: unit16,
  17: unit17,
  18: unit18,
  19: unit19,
  20: unit20,
  21: unit21,
  22: unit22,
  23: unit23,
  24: unit24,
  25: unit25,
  26: unit26,
  27: unit27,
  28: unit28,
  29: unit29,
  30: unit30,
};

export type Unit = UnitMeta & { content: UnitContent };

/** Units with content, in teaching order. Unreviewed units only if asked for. */
export function availableUnits(includeUnreviewed: boolean): Unit[] {
  return UNIT_META.flatMap((m) => {
    const content = UNIT_CONTENT[m.id];
    if (!content || (!content.reviewed && !includeUnreviewed)) return [];
    return [{ ...m, content }];
  });
}

export const STANDARD_NAMES: Partial<Record<StandardCode, string>> = {
  "NC.7.EE.1": "Add, subtract, expand & factor linear expressions",
  "NC.7.EE.2": "Equivalent expressions in context",
  "NC.7.EE.3": "Multi-step problems with rational numbers",
  "NC.7.RP.3": "Percents & multi-step ratio problems",
  "NC.8.EE.1": "Use exponent rules to write equivalent expressions",
  "NC.8.EE.3": "Estimate & compare with powers of 10",
  "NC.8.EE.7": "Solve one-variable linear equations & inequalities",
  "NC.7.SP.7": "Probability models: theory & experiment",
  "NC.7.RP.1": "Unit rates with fractions",
  "NC.7.RP.2": "Proportional relationships",
  "NC.7.EE.4": "Write & solve equations and inequalities",
  "NC.7.SP.1": "Populations, samples & valid conclusions",
  "NC.7.SP.2": "Estimating from random samples",
  "NC.7.SP.5": "Probability as a number from 0 to 1",
  "NC.7.SP.6": "Relative frequency & predicting counts",
  "NC.7.SP.8": "Probability of compound events",
  "NC.7.NS.1": "Add & subtract rational numbers",
  "NC.7.NS.2": "Multiply & divide rational numbers",
  "NC.7.NS.3": "Real-world problems with rational numbers",
  "NC.8.EE.2": "Square roots, cube roots & solving x² = p and x³ = p",
  "NC.8.NS.1": "Rational & irrational numbers",
  "NC.8.NS.2": "Estimating & comparing irrational numbers",
  "NC.8.EE.4": "Operations with scientific notation",
  "NC.7.G.2": "Measures that make one, many, or no triangles",
  "NC.7.G.1": "Scale drawings & scale factors",
  "NC.8.G.9": "Volume of cylinders, cones & spheres",
  "NC.8.F.1": "Functions: exactly one output for each input",
  "NC.7.G.5": "Use angle relationships to write & solve equations",
  "NC.7.G.4": "Circumference & area of circles",
  "NC.7.G.6": "Area, surface area & volume",
  "NC.7.SP.3": "Measures of spread & overlap of two groups",
  "NC.7.SP.4": "Comparing populations with random samples",
  "NC.8.G.2": "Congruence & rigid motions",
  "NC.8.G.3": "Transformations & dilations of figures",
  "NC.8.G.4": "Similar figures through transformations",
  "NC.8.G.6": "Explain the Pythagorean theorem & its converse",
  "NC.8.G.7": "Use the Pythagorean theorem to find lengths",
  "NC.8.G.8": "Distance between points on the coordinate plane",
  "NC.8.F.2": "Compare linear functions shown in different ways",
  "NC.8.F.3": "Linear functions in tables, graphs & equations",
  "NC.8.F.4": "Build & interpret linear models",
  "NC.8.F.5": "Describe graphs & match them to stories",
  "NC.8.EE.8": "Solve systems of equations by graphing",
  "NC.8.SP.1": "Scatter plots & association",
  "NC.8.SP.2": "Lines of fit",
  "NC.8.SP.3": "Using linear models: slope & intercept in context",
  "NC.8.SP.4": "Two-way tables & relative frequency",
};

export function shortCode(code: StandardCode): string {
  return code.replace(/^NC\./, "");
}
