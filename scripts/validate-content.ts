import { UNIT_CONTENT, UNIT_META } from "../src/content/units";
import { validateContent } from "../src/content/validate";

const units = UNIT_META.flatMap((meta) => {
  const content = UNIT_CONTENT[meta.id];
  return content ? [{ meta, content }] : [];
});
const errors = validateContent(units);
const problems = units.reduce((n, u) => n + u.content.problems.length, 0);
const unreviewed = units.filter((u) => !u.content.reviewed).map((u) => u.meta.id);

if (errors.length) {
  console.error(errors.map((e) => `✗ ${e}`).join("\n"));
  console.error(`\n${errors.length} content error(s).`);
  process.exit(1);
}
console.log(`✓ ${units.length} units, ${problems} authored problems, generators checked.`);
if (unreviewed.length) console.log(`  Not yet reviewed (hidden in production): units ${unreviewed.join(", ")}`);
