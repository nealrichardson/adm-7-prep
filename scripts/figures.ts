/**
 * Draw figures to PNG files so an author without a browser window can look at them.
 *   npx tsx scripts/figures.ts <unit | examples> <output dir> [generator seeds, default 2]
 * Needs a Chromium: Playwright's headless shell, or set CHROMIUM to its path.
 */
import { existsSync, mkdirSync, readdirSync, readFileSync } from "node:fs";
import { homedir } from "node:os";
import { join, resolve } from "node:path";
import { chromium } from "playwright-core";
import { UNIT_CONTENT } from "../src/content/units";
import { makeGenerated } from "../src/engine/scheduler";
import { FIGURE_EXAMPLES } from "../src/visuals/examples";
import { renderFigure, replaceFigures } from "../src/visuals/figure";
import type { FigureSpec } from "../src/visuals/types";

const [what, dir, seeds = "2"] = process.argv.slice(2);
const content = UNIT_CONTENT[Number(what)];
if (!dir || !(what === "examples" || content)) {
  console.error("Usage: npx tsx scripts/figures.ts <unit | examples> <output dir> [generator seeds]");
  process.exit(2);
}

const found: [string, FigureSpec][] = what === "examples" ? Object.entries(FIGURE_EXAMPLES) : [];
const collect = (id: string, text?: string) => void replaceFigures(text ?? "", (s) => (found.push([id, s]), ""));
const question = (id: string, q: { prompt: string; choices?: string[]; explanation: string }) => {
  collect(id, q.prompt);
  q.choices?.forEach((c, i) => collect(`${id} choice ${"ABCD"[i]}`, c));
  collect(`${id} explanation`, q.explanation);
};
if (content) {
  for (const c of content.cards) {
    collect(`lesson ${c.id}`, c.body);
    [...(c.check ? [c.check] : []), ...(c.practice?.questions ?? [])].forEach((q, i) => question(`${c.id}/${i + 1}`, q));
  }
  for (const p of content.problems) question(p.id, p);
  for (const g of content.generators) for (let s = 1; s <= Number(seeds); s++) question(`${g.id} seed ${s}`, makeGenerated(g, s));
}

function browserPath(): string {
  if (process.env.CHROMIUM) return process.env.CHROMIUM;
  for (const cache of [join(homedir(), "Library/Caches/ms-playwright"), join(homedir(), ".cache/ms-playwright")])
    for (const v of existsSync(cache) ? readdirSync(cache).filter((d) => d.startsWith("chromium_headless_shell")) : [])
      for (const sub of readdirSync(join(cache, v)).filter((d) => d.startsWith("chrome")))
        for (const exe of ["chrome-headless-shell", "headless_shell"]) if (existsSync(join(cache, v, sub, exe))) return join(cache, v, sub, exe);
  throw new Error("No Chromium found. Set CHROMIUM to its path.");
}

mkdirSync(dir, { recursive: true });
const css = readFileSync(new URL("../src/styles/app.css", import.meta.url), "utf8");
const browser = await chromium.launch({ executablePath: browserPath() });
const page = await browser.newPage({ viewport: { width: 1080, height: 800 } });
const PER_SHEET = 12;
for (let i = 0; i < found.length; i += PER_SHEET) {
  const cells = found.slice(i, i + PER_SHEET).map(([id, s]) => `<div style="border:1px solid #ccc;padding:6px;background:#fff"><b style="font-size:12px">${id}</b>${renderFigure(s)}</div>`);
  await page.setContent(`<style>${css}</style><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;padding:6px">${cells.join("")}</div>`);
  const file = resolve(dir, `figures-${String(i / PER_SHEET + 1).padStart(2, "0")}.png`);
  await page.screenshot({ path: file, fullPage: true });
  console.log(file);
}
await browser.close();
console.log(`${found.length} figures.`);
