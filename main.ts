// omelette-01 — One Pan, One Perfect Omelette (make.fun)
// Writes one complete omelette recipe as plain text to entry.txt.
// The text is the whole entry: exact amounts, timed steps with heat,
// two variation ideas and three tips for a fluffy, golden omelette.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_CHARS = 1000;

const ENTRY = [
  "GOLDEN 3-EGG OMELETTE (serves 1)",
  "",
  "You need: 3 large eggs, 1 tbsp cold water, 1/4 tsp fine salt, pinch black pepper, 15g butter, 30g grated Gruyere, 1 tbsp chopped chives, 4 cherry tomatoes halved.",
  "",
  "1. Whisk eggs, water, salt and pepper 20 sec until streak-free.",
  "2. Melt butter in a 20cm pan over medium heat, 1 min, until foamy and nutty.",
  "3. Pour in eggs, stir gently with a spatula 20 sec, then stop.",
  "4. After 40 sec, when the top is just wet, scatter cheese, chives, tomatoes on one half.",
  "5. Fold, slide onto a warm plate, rest 30 sec. About 4 minutes.",
  "",
  "VARIATIONS",
  "1. Kimchi-cheddar: swap Gruyere for 30g sharp cheddar and add 2 tbsp chopped kimchi, squeezed dry.",
  "2. Miso-mushroom: fry 50g sliced mushrooms in the butter 2 min first, whisk 1/2 tsp white miso into the eggs.",
  "",
  "TIPS",
  "1. Cold water, not milk, makes steam that puffs the eggs.",
  "2. Take the pan off the heat 10 sec before it looks done — it finishes on the plate.",
  "3. Never brown the butter past foaming or the eggs turn rubbery.",
].join("\n");

function fail(message: string): never {
  throw new Error(`omelette-01 gate failed: ${message}`);
}

function sectionLines(entry: string, heading: string): string[] {
  const lines = entry.split("\n");
  const start = lines.indexOf(heading);
  if (start === -1) fail(`missing required section: ${heading}`);
  const out: string[] = [];
  for (let i = start + 1; i < lines.length; i++) {
    if (lines[i].trim() === "") break;
    out.push(lines[i]);
  }
  return out;
}

function countNumbered(lines: string[]): number {
  return lines.filter((line) => /^\d+\.\s/.test(line)).length;
}

// --- Self-validate the competition gates before writing anything. ---
if (ENTRY.length < 1 || ENTRY.length > MAX_CHARS) {
  fail(`entry is ${ENTRY.length} characters, limit is ${MAX_CHARS}`);
}
if (ENTRY.trim().length === 0) {
  fail("entry is only whitespace");
}
for (const section of ["You need:", "VARIATIONS", "TIPS"]) {
  if (!ENTRY.includes(section)) fail(`missing required section: ${section}`);
}
// Exact amounts for the eggs, the fillings and the extras.
for (const amount of ["3 large eggs", "15g butter", "30g grated Gruyere", "1 tbsp cold water", "1/4 tsp fine salt"]) {
  if (!ENTRY.includes(amount)) fail(`missing exact amount: ${amount}`);
}
// Step-by-step cooking with times and heat.
for (const step of ["1. Whisk", "2. Melt butter", "3. Pour in eggs", "4. After 40 sec", "5. Fold"]) {
  if (!ENTRY.includes(step)) fail(`missing cooking step: ${step}`);
}
if (!ENTRY.includes("medium heat")) fail("missing heat level");
if (!ENTRY.includes("sec") || !ENTRY.includes("min")) fail("missing cooking times");
// Two variation ideas, numbered 1 and 2.
const variations = sectionLines(ENTRY, "VARIATIONS");
if (countNumbered(variations) !== 2) {
  fail(`expected 2 variations, found ${countNumbered(variations)}`);
}
for (const variation of ["Kimchi-cheddar", "Miso-mushroom"]) {
  if (!ENTRY.includes(variation)) fail(`missing variation: ${variation}`);
}
// Three tips for fluffy, golden, never rubbery, numbered 1 to 3.
const tips = sectionLines(ENTRY, "TIPS");
if (countNumbered(tips) !== 3) {
  fail(`expected 3 tips, found ${countNumbered(tips)}`);
}
for (const tip of ["puffs the eggs", "finishes on the plate", "eggs turn rubbery"]) {
  if (!ENTRY.includes(tip)) fail(`missing tip: ${tip}`);
}

// --- Write the entry. Paths are built from import.meta.url and the
// environment, never from a relative path: the grader runs from elsewhere.
const repoDir = dirname(fileURLToPath(import.meta.url));
const rawOut = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outDir = rawOut.startsWith("/") ? rawOut : resolve(repoDir, rawOut);
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
console.log(`omelette-01: wrote ${outPath} (${ENTRY.length} chars)`);
