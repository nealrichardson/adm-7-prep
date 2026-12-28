import { readFileSync } from "node:fs";
import { UNIT_CONTENT } from "../src/content/units";
import { compareAnswers, questionSheet, unitItems, type Answers } from "./proofread-lib";

const [unit, command, file] = process.argv.slice(2);
const content = UNIT_CONTENT[Number(unit)];
if (!content || !(command === "questions" || (command === "compare" && file))) {
  console.error("Usage: npx tsx scripts/proofread.ts <unit> questions | compare <answers.json>");
  process.exit(2);
}
const items = unitItems(content);

if (command === "questions") {
  console.log(questionSheet(items));
} else {
  const r = compareAnswers(items, JSON.parse(readFileSync(file!, "utf8")) as Answers);
  const list = (title: string, lines: string[]) => lines.length && console.log(`\n${title} (${lines.length})\n${lines.map((l) => `- ${l}`).join("\n")}`);
  console.log(`${r.solved} of ${items.length} questions solved, ${r.mismatches.length} mismatches.`);
  list("Mismatches", r.mismatches);
  list("Not solved", r.missing);
  list("Unknown ids", r.unknown);
  list("Notes", r.notes);
  if (r.mismatches.length || r.missing.length || r.unknown.length) process.exit(1);
}
